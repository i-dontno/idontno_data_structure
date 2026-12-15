#!/usr/bin/env python3
"""
End-to-end tests for the interactive lessons (Playwright + headless Chrome).

    pip install playwright            (uses the Chrome already installed; or run
                                       "python -m playwright install chromium")
    python tools/build.py             (refresh the Blogger exports first)
    python tests/test_lessons.py                  # every lesson that has a data file
    python tests/test_lessons.py --lesson stack   # one lesson

What it checks, for each lesson:
  * plays EVERY slide's explanation sentence by sentence (speechSynthesis is mocked)
    and fails on any page error or any "nothing to mark" warning
  * every pen mark covers its target, underlines sit under it, notes stay inside the slide
  * pause / resume / start over / changing slide while playing / silent "Explain" mode
  * voice list ranking + remembered choice, LOCK_NEXT
  * every activity and the final quiz: right answers, wrong answers, retry, goals, progress
  * phone width (360 px): no sideways scrolling, marks still line up
  * the Blogger export of the lesson (same play-through + activities)
  * theme switching through theme-config.js only (northfall, chalk-mint, forest-lab):
    no NorthFall colour left over in the other themes
  * no hex colour codes outside assets/theme/theme.css
Screenshots go to tests/screenshots/ (theme shots also to assets/theme/screenshots/).
"""
import functools
import http.server
import importlib.util
import io
import os
import re
import socketserver
import sys
import threading

from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
PROJECT = os.path.dirname(HERE)
SITE = os.path.join(PROJECT, 'learn-data-structure')
SHOTS = os.path.join(HERE, 'screenshots')
THEME_SHOTS = os.path.join(SITE, 'assets', 'theme', 'screenshots')
THEMES = ['northfall', 'chalk-mint', 'forest-lab']

spec = importlib.util.spec_from_file_location('build', os.path.join(PROJECT, 'tools', 'build.py'))
build = importlib.util.module_from_spec(spec)
spec.loader.exec_module(build)

# ----------------------------------------------------------------------------
# tiny test bookkeeping
# ----------------------------------------------------------------------------
FAILS, PASSES = [], [0]


def check(cond, msg):
    if cond:
        PASSES[0] += 1
    else:
        FAILS.append(msg)
        print('    FAIL ' + msg)


def section(t):
    print('\n== ' + t)


# ----------------------------------------------------------------------------
# local web server (theme switching needs http to swap theme-config.js)
# ----------------------------------------------------------------------------
class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def start_server():
    handler = functools.partial(QuietHandler, directory=PROJECT)
    httpd = socketserver.ThreadingTCPServer(('127.0.0.1', 0), handler)
    httpd.daemon_threads = True
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd, 'http://127.0.0.1:%d/' % httpd.server_address[1]


# ----------------------------------------------------------------------------
# speech mock: the test decides when each sentence "finishes"
# ----------------------------------------------------------------------------
MOCK_TTS = r"""
(() => {
  const voices = [
    {name:'Microsoft Ravi - English (India)', lang:'en-IN'},
    {name:'Microsoft Neerja Online (Natural) - English (India)', lang:'en-IN'},
    {name:'Google US English', lang:'en-US'},
    {name:'Google हिन्दी', lang:'hi-IN'},
    {name:'Microsoft David - English (United States)', lang:'en-US'}
  ];
  const synth = {
    _cur: null, speaking: false, pending: false, paused: false,
    speak(u) { this._cur = u; this.speaking = true; window.__spoken.push(u.text); window.__utter.push(u); },
    cancel() { this._cur = null; this.speaking = false; window.__cancels++; },
    pause() {}, resume() {},
    getVoices() { return voices; },
    addEventListener() {}, removeEventListener() {}
  };
  window.__spoken = []; window.__utter = []; window.__cancels = 0;
  window.__endCurrent = () => { const u = synth._cur; if (!u) return false; synth._cur = null; synth.speaking = false; if (u.onend) u.onend({}); return true; };
  Object.defineProperty(window, 'speechSynthesis', {value: synth, configurable: true});
  window.SpeechSynthesisUtterance = function (t) { this.text = t; this.lang = ''; this.rate = 1; this.voice = null; this.onend = null; this.onerror = null; };
})();
"""
# a device with no speech engine: remove the API completely so `'speechSynthesis' in window` is false
NO_TTS = "delete Window.prototype.speechSynthesis; delete window.speechSynthesis; delete window.SpeechSynthesisUtterance;"
LOCK = "window.IDN_TEACH = {config: {LOCK_NEXT: true}};"

# alignment of every pen mark / note on the current slide
ALIGN_JS = r"""
(sid) => {
  const s = document.getElementById(sid), sr = s.getBoundingClientRect(), out = [];
  s.querySelectorAll('.t-ink [data-for]').forEach(n => {
    if (n.style.display === 'none') return;
    const kind = n.dataset.kind, sel = n.dataset.for;
    const t = s.querySelector(sel) || document.querySelector(sel);
    if (!t) { out.push('target gone: ' + sel); return; }
    let tr = t.getBoundingClientRect();
    if (n.dataset.line) {
      const [a, b] = n.dataset.line.split('-').map(Number), cs = getComputedStyle(t);
      let lh = parseFloat(cs.lineHeight); if (isNaN(lh)) lh = parseFloat(cs.fontSize) * 1.25;
      const top = tr.top + parseFloat(cs.paddingTop) + parseFloat(cs.borderTopWidth) + (a - 1) * lh - t.scrollTop;
      tr = {left: tr.left + 12, right: tr.right - 12, top: top, bottom: top + (b - a + 1) * lh};
      if (tr.bottom > t.getBoundingClientRect().bottom + 2) out.push('line ' + n.dataset.line + ' is beyond the end of ' + sel);
    }
    const r = n.getBoundingClientRect(), tol = 2.5;
    if (kind === 'c' || kind === 'b' || kind === 'h') {
      if (r.left > tr.left + tol || r.right < tr.right - tol || r.top > tr.top + tol || r.bottom < tr.bottom - tol)
        out.push(kind + ' does not cover ' + sel + (n.dataset.line ? ' line ' + n.dataset.line : ''));
    } else if (kind === 'u') {
      if (Math.abs(r.top - (tr.bottom - 3)) > 3 || r.left > tr.left + tol) out.push('underline not under ' + sel);
    } else if (kind === 'n') {
      if (r.left < sr.left - 1 || r.right > sr.right + 1) out.push('note sticks out of the slide: ' + sel);
      if (r.width < 10 || r.height < 10) out.push('note has no size: ' + sel);
    }
  });
  return out;
}
"""


def sentence(item):
    return item if isinstance(item, str) else item[0]


def acts(item):
    return [] if isinstance(item, str) else item[1:]


def n_marks(item):
    return sum(1 for a in acts(item) if any(k in a for k in ('c', 'u', 'b', 'h', 'n')))


class Page:
    def __init__(self, browser, url, viewport=None, init=None, theme=None):
        self.ctx = browser.new_context(viewport=viewport or {'width': 1280, 'height': 900})
        for s in (init or [MOCK_TTS]):
            self.ctx.add_init_script(s)
        self.pg = self.ctx.new_page()
        self.logs, self.errors = [], []
        self.pg.on('console', lambda m: self.logs.append('%s: %s' % (m.type, m.text)) if m.type in ('warning', 'error') else None)
        self.pg.on('pageerror', lambda e: self.errors.append(str(e)))
        if theme:
            body = re.sub(r"SITE_THEME\s*=\s*'[\w-]+'", "SITE_THEME = '%s'" % theme, build.read(build.THEME_CFG))
            self.pg.route('**/theme-config.js', lambda route: route.fulfill(body=body, content_type='application/javascript'))
        self.pg.goto(url)
        self.pg.wait_for_selector('.t-dock')
        self.L = self.pg.evaluate('JSON.parse(JSON.stringify(window.IDN_TEACH.lesson))')

    def close(self):
        self.ctx.close()

    def ev(self, js, arg=None):
        return self.pg.evaluate(js, arg) if arg is not None else self.pg.evaluate(js)

    def go(self, i):
        self.pg.locator('.t-step').nth(i).click()
        self.pg.wait_for_timeout(120)

    def cur_id(self):
        return self.ev("document.querySelector('.t-slide.t-cur').id")

    def listen_btn(self, sid):
        return self.pg.locator('#%s .t-listen:not(.t-restart)' % sid)

    def spoken(self):
        return self.ev('window.__spoken.length')

    def wait_spoken(self, n, timeout=6000):
        self.pg.wait_for_function('window.__spoken.length >= %d' % n, timeout=timeout)

    def end_sentence(self):
        return self.ev('window.__endCurrent()')

    def marks(self, sid):
        return self.ev("(s) => document.querySelectorAll('#' + s + ' .t-ink [data-for]').length", sid)

    def board_lines(self, sid):
        return self.ev("(s) => document.querySelectorAll('#' + s + ' .t-board > div').length", sid)

    def warnings(self):
        return [l for l in self.logs if 'nothing to mark' in l or 'teacher:' in l]


# ----------------------------------------------------------------------------
# 1. play every explanation
# ----------------------------------------------------------------------------
def play_all(P, tag, shot_plan=None, shot_dir=SHOTS):
    L = P.L
    for i, d in enumerate(L['slides']):
        sid, items = d['id'], L['explain'].get(d['id'])
        if not items:
            continue
        P.go(i)
        start = P.spoken()
        P.listen_btn(sid).click()
        for k, it in enumerate(items):
            P.wait_spoken(start + k + 1)
            said = P.ev('window.__spoken[window.__spoken.length - 1]')
            check(said == sentence(it), '%s %s #%d: spoke %r' % (tag, sid, k, said[:60]))
            check(P.pg.inner_text('.t-cap-text') == sentence(it), '%s %s #%d: caption out of step' % (tag, sid, k))
            if n_marks(it):
                P.pg.wait_for_timeout(80)
                bad = P.ev(ALIGN_JS, sid)
                check(not bad, '%s %s #%d: %s' % (tag, sid, k, '; '.join(bad)))
            if shot_plan and (sid, k) in shot_plan:
                P.pg.wait_for_timeout(1100)            # let the pen finish drawing and typing
                bad = P.ev(ALIGN_JS, sid)
                check(not bad, '%s %s #%d (screenshot): %s' % (tag, sid, k, '; '.join(bad)))
                P.pg.screenshot(path=os.path.join(shot_dir, '%s-%s-%02d.png' % (tag, sid, k)))
            P.end_sentence()
        P.pg.wait_for_function("(s) => /Listen|Explain/.test(document.querySelector('#' + s + ' .t-listen:not(.t-restart)').textContent)", arg=sid, timeout=4000)
        check('end of this explanation' in P.pg.inner_text('.t-cap-text'), '%s %s: no end-of-explanation caption' % (tag, sid))
    check(not P.errors, '%s: page errors: %s' % (tag, P.errors))
    check(not P.warnings(), '%s: warnings: %s' % (tag, P.warnings()))


def pick_moments(L, count=4):
    """The sentence with the most marks on each of the busiest slides."""
    best = []
    for d in L['slides']:
        items = L['explain'].get(d['id']) or []
        if not items:
            continue
        k = max(range(len(items)), key=lambda j: n_marks(items[j]))
        total = sum(n_marks(x) for x in items)
        if n_marks(items[k]):
            best.append((total, d['id'], k))
    best.sort(reverse=True)
    out = set((sid, k) for _, sid, k in best[:count])
    for d in L['slides']:                         # plus one highlighted code line, if the lesson has one
        items = L['explain'].get(d['id']) or []
        hit = [k for k, it in enumerate(items) if any('line' in a and 'h' in a for a in acts(it))]
        if hit:
            out.add((d['id'], hit[0]))
            break
    return out


# ----------------------------------------------------------------------------
# 2. pause / resume / start over / slide change / silent mode / voices / lock
# ----------------------------------------------------------------------------
def test_player(browser, url, tag):
    P = Page(browser, url)
    L = P.L
    # a slide with board writing and several marks
    cand = [d for d in L['slides'] if len(L['explain'].get(d['id']) or []) >= 6]
    i = L['slides'].index(cand[min(3, len(cand) - 1)])
    sid, items = L['slides'][i]['id'], L['explain'][L['slides'][i]['id']]
    P.go(i)
    b = P.listen_btn(sid)
    s0 = P.spoken()
    b.click(); P.wait_spoken(s0 + 1); P.end_sentence()
    P.wait_spoken(s0 + 2); P.end_sentence()
    P.wait_spoken(s0 + 3)                     # sentence index 2 is now playing
    P.pg.wait_for_timeout(100)
    marks, lines = P.marks(sid), P.board_lines(sid)
    check(P.pg.locator('#%s .t-restart' % sid).is_visible(), tag + ' player: Start over not shown after starting')
    b.click()                                  # pause
    check('Resume' in b.inner_text(), tag + ' player: button should say Resume after pause')
    check('Paused' in P.pg.inner_text('.t-cap-text'), tag + ' player: caption should say Paused')
    P.pg.wait_for_timeout(700)
    check(P.spoken() == s0 + 3, tag + ' player: speech continued after pause')
    b.click()                                  # resume
    P.wait_spoken(s0 + 4)
    check(P.ev('window.__spoken[window.__spoken.length-1]') == sentence(items[2]), tag + ' player: resume did not restart the interrupted sentence')
    P.pg.wait_for_timeout(100)
    check(P.marks(sid) == marks, tag + ' player: resume redrew marks (%d -> %d)' % (marks, P.marks(sid)))
    check(P.board_lines(sid) == lines, tag + ' player: resume changed the chalkboard')
    P.end_sentence(); P.wait_spoken(s0 + 5)    # now on sentence 3
    # change slide while playing: pauses, remembers the place
    P.go(i + 1)
    check('Resume' in b.inner_text(), tag + ' player: leaving the slide should pause it')
    check(not P.pg.locator('.t-caption').is_visible(), tag + ' player: caption should hide on slide change')
    n = P.spoken()
    P.pg.wait_for_timeout(500)
    check(P.spoken() == n, tag + ' player: speech continued on another slide')
    P.go(i)
    check('Resume' in b.inner_text(), tag + ' player: place not remembered after coming back')
    b.click(); P.wait_spoken(n + 1)
    check(P.ev('window.__spoken[window.__spoken.length-1]') == sentence(items[3]), tag + ' player: did not resume at the right sentence')
    # start over
    P.pg.locator('#%s .t-restart' % sid).click()
    P.wait_spoken(n + 2)
    check(P.ev('window.__spoken[window.__spoken.length-1]') == sentence(items[0]), tag + ' player: Start over did not begin at sentence 1')
    P.pg.wait_for_timeout(100)
    first_lines = sum(1 for a in acts(items[0]) if 'w' in a or 'wt' in a)
    check(P.board_lines(sid) == first_lines, tag + ' player: Start over did not clear the chalkboard (%d lines)' % P.board_lines(sid))
    check(P.marks(sid) == sum(1 for a in acts(items[0]) for k in ('c', 'u', 'b', 'h', 'n') if k in a), tag + ' player: Start over did not clear the marks')
    # play to the end
    for k in range(len(items)):
        P.wait_spoken(n + 2 + k); P.end_sentence()
    P.pg.wait_for_function("(s) => /Listen/.test(document.querySelector('#' + s + ' .t-listen:not(.t-restart)').textContent)", arg=sid)
    check(not P.pg.locator('#%s .t-restart' % sid).is_visible(), tag + ' player: Start over should hide when finished')
    # voices: English only, natural first, remembered
    opts = P.ev("Array.from(document.querySelectorAll('.t-voice option')).map(o => o.textContent)")
    check(opts[1].startswith('★ Microsoft Neerja Online (Natural)'), tag + ' voices: natural en-IN voice should be first, got %r' % opts[1:3])
    check(not any('हिन्दी' in o for o in opts), tag + ' voices: non-English voice listed')
    check([o.split(' (')[0].lstrip('★ ') for o in opts[1:]] == ['Microsoft Neerja Online', 'Google US English', 'Microsoft Ravi - English', 'Microsoft David - English'], tag + ' voices: wrong order %r' % opts)
    P.pg.select_option('.t-voice', 'Google US English')
    P.pg.reload(); P.pg.wait_for_selector('.t-dock')
    check(P.ev("document.querySelector('.t-voice').value") == 'Google US English', tag + ' voices: choice not remembered')
    P.listen_btn(L['slides'][0]['id']).click(); P.wait_spoken(1)
    check(P.ev("window.__utter[0].voice && window.__utter[0].voice.name") == 'Google US English', tag + ' voices: chosen voice not used')
    P.pg.select_option('.t-rate', '0.8'); P.end_sentence(); P.wait_spoken(2)
    check(P.ev('window.__utter[1].rate') == 0.8, tag + ' speed: Slow not applied')
    check(not P.errors, tag + ' player: page errors %s' % P.errors)
    P.close()

    # silent mode: no speech engine at all
    P = Page(browser, url, init=[NO_TTS])
    sid = P.L['slides'][0]['id']
    b = P.listen_btn(sid)
    check('Explain' in b.inner_text(), tag + ' silent: button should say Explain')
    check(not P.pg.locator('.t-voice').is_visible(), tag + ' silent: voice menu should be hidden')
    b.click()
    first = sentence(P.L['explain'][sid][0]); second = sentence(P.L['explain'][sid][1])
    check(P.pg.inner_text('.t-cap-text') == first, tag + ' silent: first caption missing')
    P.pg.wait_for_function('(t) => document.querySelector(".t-cap-text").textContent === t', arg=second, timeout=15000)
    check(True, '')
    check(not P.errors, tag + ' silent: page errors %s' % P.errors)
    P.close()

    # LOCK_NEXT = true
    P = Page(browser, url, init=[MOCK_TTS, LOCK])
    gated = [i for i, d in enumerate(P.L['slides']) if d.get('task')]
    g = gated[0]
    for _ in range(g):
        P.pg.click('.t-next')
    check(P.cur_id() == P.L['slides'][g]['id'], tag + ' lock: could not reach the first gated slide')
    check(P.pg.locator('.t-next').is_disabled(), tag + ' lock: Next should be disabled before the activity is done')
    check('locked' in (P.pg.locator('.t-step').nth(g + 1).get_attribute('class') or ''), tag + ' lock: later steps should be locked')
    complete_activity(P, P.L['slides'][g]['task'])
    check(not P.pg.locator('.t-next').is_disabled(), tag + ' lock: Next should work once the activity is done')
    P.close()


# ----------------------------------------------------------------------------
# 3. activities and quiz
# ----------------------------------------------------------------------------
def act_box(P, key):
    return P.pg.locator('[data-act="%s"]' % key)


def goto_task(P, key):
    for i, d in enumerate(P.L['slides']):
        if P.ev("(a) => document.getElementById(a[0]).querySelector('[data-act=\"' + a[1] + '\"]') !== null", [d['id'], key]):
            P.go(i)
            return d['id']


def complete_activity(P, key):
    d = P.L['activities'][key]
    box = act_box(P, key)
    t = d['type']
    if t == 'warmup':
        right = [i for i, o in enumerate(d['options']) if o['ok']][0]
        box.locator('.t-opt').nth(right).click()
    elif t == 'accordion':
        for i in range(len(d['cards'])):
            btn = box.locator('.t-acc-btn').nth(i)
            if 'seen' not in (btn.get_attribute('class') or ''):
                btn.click()
    elif t == 'hotspots':
        for i in range(len(d['items'])):
            box.locator('.t-hs').nth(i).click()
    elif t == 'predict':
        for s in d['steps']:
            chips = box.locator('.t-pchip')
            if not chips.first.is_disabled():
                chips.nth(s['a']).click()
            box.locator('.t-st-next').click()
    elif t == 'match':
        for i, it in enumerate(d['items']):
            box.locator('.t-mrow').nth(i).locator('select').select_option(it['a'])
        if d.get('mode') == 'check':
            box.locator('.t-row .t-btn').first.click()
    elif t == 'quiz':
        for qi, q in enumerate(d['questions']):
            box.locator('.t-opt[data-q="%d"][data-o="%d"]' % (qi, q['a'])).click()
        box.locator('.t-quiz-submit').click()


def test_activities(P, tag):
    L = P.L
    for key, d in L['activities'].items():
        sid = goto_task(P, key)
        box = act_box(P, key)
        t = d['type']
        name = '%s %s/%s' % (tag, key, t)
        if t == 'warmup':
            wrong = [i for i, o in enumerate(d['options']) if not o['ok']]
            box.locator('.t-opt').nth(wrong[0]).click()
            fb = box.locator('.t-fb')
            check('bad' in fb.get_attribute('class') and 'Try again' in fb.inner_text(), name + ': wrong answer feedback')
            check(not box.locator('.t-opt').nth(wrong[1 % len(wrong)]).is_disabled(), name + ': should allow another try')
            complete_activity(P, key)
            check('ok' in fb.get_attribute('class'), name + ': right answer feedback')
        elif t == 'accordion':
            box.locator('.t-acc-btn').nth(0).click()
            check('Opened 1 of %d' % len(d['cards']) in box.locator('.t-count').inner_text(), name + ': counter after one card')
            box.locator('.t-acc-btn').nth(0).click()                          # close again: still counted once
            box.locator('.t-acc-btn').nth(0).click()
            check('Opened 1 of' in box.locator('.t-count').inner_text(), name + ': re-opening counted twice')
            complete_activity(P, key)
            check('Opened %d of %d' % (len(d['cards']), len(d['cards'])) in box.locator('.t-count').inner_text(), name + ': all cards')
        elif t == 'hotspots':
            box.locator('.t-hs').nth(0).click()
            check(box.locator('.t-hs-detail .ttl').inner_text().strip() != '', name + ': detail panel empty')
            complete_activity(P, key)
            check('Explored %d of %d' % (len(d['items']), len(d['items'])) in box.locator('.t-count').inner_text(), name + ': counter')
        elif t == 'predict':
            s0 = d['steps'][0]
            wrong = [i for i in range(len(s0['options'])) if i != s0['a']][0]
            box.locator('.t-pchip').nth(wrong).click()
            check('bad' in box.locator('.t-out .t-fb').get_attribute('class'), name + ': wrong guess feedback')
            check(box.locator('.t-pchip').nth(s0['a']).get_attribute('class').find('right') >= 0, name + ': right option not shown after a wrong guess')
            box.locator('.t-st-next').click()
            for s in d['steps'][1:]:
                box.locator('.t-pchip').nth(s['a']).click()
                check('ok' in box.locator('.t-out .t-fb').get_attribute('class'), name + ': right guess feedback')
                box.locator('.t-st-next').click()
        elif t == 'match':
            it0 = d['items'][0]
            opts = it0.get('options') or d['options']
            wrong = [o for o in opts if o != it0['a']][0]
            row = box.locator('.t-mrow').nth(0)
            row.locator('select').select_option(wrong)
            if d.get('mode') == 'check':
                box.locator('.t-row .t-btn').first.click()
                check('info' in box.locator(':scope > .t-fb').get_attribute('class'), name + ': partly answered should ask for every row')
            check('wrong' in row.get_attribute('class') and 'Hint' in row.locator('.hint').inner_text(), name + ': wrong row + hint')
            box.locator('.t-row .t-btn.ghost').click()                    # reset
            check(row.locator('select').input_value() == '' and 'wrong' not in (box.locator('.t-mrow').nth(0).get_attribute('class') or ''), name + ': reset')
            complete_activity(P, key)
            check(box.locator('.t-mrow.right').count() == len(d['items']), name + ': all rows right')
            check('ok' in box.locator(':scope > .t-fb').get_attribute('class'), name + ': success feedback')
            check(box.locator('.t-score').inner_text().startswith('%d of %d' % (len(d['items']), len(d['items']))), name + ': score line')
        elif t == 'quiz':
            Q = d['questions']
            box.locator('.t-quiz-submit').click()
            warn = box.locator(':scope > .t-fb.bad')
            check('show' in warn.get_attribute('class') and ', '.join(str(i + 1) for i in range(len(Q))) in warn.inner_text(), name + ': unanswered warning')
            # 3 right, the rest wrong -> fail
            for qi, q in enumerate(Q):
                pick = q['a'] if qi < 3 else (q['a'] + 1) % len(q['o'])
                box.locator('.t-opt[data-q="%d"][data-o="%d"]' % (qi, pick)).click()
            box.locator('.t-quiz-submit').click()
            res = box.locator('.t-result')
            check('fail' in res.get_attribute('class') and '3/%d' % len(Q) in res.inner_text(), name + ': fail result')
            check(box.locator('.t-q .t-fb.ok').count() == 3 and box.locator('.t-q .t-fb.bad').count() == len(Q) - 3, name + ': per-question feedback')
            links = res.locator('a.t-link')
            check(links.count() >= 1, name + ': review links')
            target = links.first.get_attribute('href').lstrip('#')
            links.first.click(); P.pg.wait_for_timeout(150)
            check(P.cur_id() == target, name + ': review link did not open %s' % target)
            goto_task(P, key)
            box.locator('button:has-text("Try the quiz again")').click()
            check(box.locator('.t-opt.sel, .t-opt.right, .t-opt.wrong').count() == 0, name + ': retry did not reset')
            complete_activity(P, key)
            check('pass' in res.get_attribute('class') and '%d/%d' % (len(Q), len(Q)) in res.inner_text(), name + ': pass result')
    total = len(L['activities'])
    check(P.pg.inner_text('.t-prog-txt') == '%d of %d activities' % (total, total), tag + ': progress text %r' % P.pg.inner_text('.t-prog-txt'))
    check(P.pg.locator('.t-goal.done').count() == len(L.get('goals', [])), tag + ': not every goal ticked')
    check(P.pg.locator('.t-step.done').count() == len([d for d in L['slides'] if d.get('task')]), tag + ': step buttons not all marked done')
    if L.get('doneText'):
        P.go(len(L['slides']) - 1)
        check(P.pg.locator('.t-done').is_visible(), tag + ': lesson-complete banner not shown')
    check(not P.errors, tag + ': page errors %s' % P.errors)


# ----------------------------------------------------------------------------
# 4. phone size
# ----------------------------------------------------------------------------
def test_phone(browser, url, tag, moments):
    P = Page(browser, url, viewport={'width': 360, 'height': 740})
    for i, d in enumerate(P.L['slides']):
        P.go(i)
        w = P.ev('[document.documentElement.scrollWidth, window.innerWidth]')
        check(w[0] <= w[1] + 1, '%s phone %s: page scrolls sideways (%d > %d)' % (tag, d['id'], w[0], w[1]))
    for sid, k in sorted(moments):
        i = [d['id'] for d in P.L['slides']].index(sid)
        P.go(i)
        items = P.L['explain'][sid]
        start = P.spoken()
        P.listen_btn(sid).click()
        for j in range(k + 1):
            P.wait_spoken(start + j + 1)
            if j < k:
                P.end_sentence()
        P.pg.wait_for_timeout(1100)
        bad = P.ev(ALIGN_JS, sid)
        check(not bad, '%s phone %s #%d: %s' % (tag, sid, k, '; '.join(bad)))
        P.pg.screenshot(path=os.path.join(SHOTS, '%s-phone-%s-%02d.png' % (tag, sid, k)))
        P.listen_btn(sid).click()                  # pause
    check(not P.errors, tag + ' phone: page errors %s' % P.errors)
    check(not P.warnings(), tag + ' phone: warnings %s' % P.warnings())
    P.close()


# ----------------------------------------------------------------------------
# 5. themes
# ----------------------------------------------------------------------------
PARSE_COLOR = r"""
() => {
  const props = ['color', 'background-color', 'border-top-color', 'border-left-color', 'border-bottom-color', 'fill', 'stroke', 'outline-color'];
  const seen = {};
  document.querySelectorAll('body *').forEach(el => {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none') return;
    props.forEach(p => {
      if (p.startsWith('border') && parseFloat(cs[p.replace('color', 'width')]) === 0) return;
      if ((p === 'fill' || p === 'stroke') && !(el instanceof SVGElement)) return;
      const v = cs.getPropertyValue(p);
      if (v) seen[v] = (seen[v] || '') || (el.tagName.toLowerCase() + (el.className && el.className.baseVal === undefined ? '.' + String(el.className).split(' ')[0] : '') + ' ' + p);
    });
  });
  return seen;
}
"""


def parse_css_color(v):
    v = v.strip()
    m = re.match(r'rgba?\(([^)]+)\)', v)
    if m:
        p = [float(x) for x in re.split(r'[,\s/]+', m.group(1).strip()) if x]
        return (p[0], p[1], p[2], p[3] if len(p) > 3 else 1.0)
    m = re.match(r'color\(srgb\s+([^)]+)\)', v)
    if m:
        p = [x for x in re.split(r'[\s/]+', m.group(1).strip()) if x]
        return (float(p[0]) * 255, float(p[1]) * 255, float(p[2]) * 255, float(p[3]) if len(p) > 3 else 1.0)
    return None


def theme_palette(name):
    imp, base, themes, derived, base_names = build.parse_theme(build.read(build.THEME_CSS))
    v = build.theme_vars(name, base, themes, derived, base_names)
    out = {}
    for k in v:
        if k.startswith('--font') or k == '--radius':
            continue
        try:
            out[k] = build.resolve(v[k], v)
        except Exception:
            pass
    return out


def close_rgb(a, b, tol=2.0):
    return all(abs(a[i] - b[i]) <= tol for i in range(3))


def rel_url(path):
    return os.path.relpath(path, PROJECT).replace('\\', '/')


def test_themes(browser, base_url, slug):
    url = base_url + rel_url(build.page_path(slug))
    north = theme_palette('northfall')
    os.makedirs(THEME_SHOTS, exist_ok=True)
    for theme in THEMES:
        P = Page(browser, url, theme=theme)
        check(P.ev("document.documentElement.getAttribute('data-theme')") == theme, 'theme %s: data-theme not set from config' % theme)
        pal = theme_palette(theme)
        dark = pal['--theme-dark']
        nav_bg = parse_css_color(P.ev("getComputedStyle(document.querySelector('.t-nav')).backgroundColor"))
        check(close_rgb(nav_bg, dark), 'theme %s: dock is %r, expected %s' % (theme, nav_bg, build.to_hex(dark)))
        # NorthFall-only colours = NorthFall values that this theme does not also use
        own = list(pal.values())
        stale = {k: c for k, c in north.items() if c[3] > 0 and not any(close_rgb(c, o) and abs(c[3] - o[3]) < .05 for o in own)}
        idx = {d['id']: i for i, d in enumerate(P.L['slides'])}
        for sid in [d['id'] for d in P.L['slides']]:
            P.go(idx[sid])
            seen = P.ev(PARSE_COLOR)
            for val, where in seen.items():
                c = parse_css_color(val)
                if not c or c[3] == 0:
                    continue
                for k, n in stale.items():
                    if close_rgb(c, n) and abs(c[3] - n[3]) < .05:
                        check(False, 'theme %s %s: %s still uses NorthFall %s (%s)' % (theme, sid, where, k, val))
        P.go(0)
        P.pg.wait_for_timeout(500)                 # let the slide finish sliding in
        P.pg.screenshot(path=os.path.join(THEME_SHOTS, '%s-%s-home.png' % (slug, theme)))
        # an annotated moment so the pen, notes and board are in the shot too
        i = max(range(len(P.L['slides'])), key=lambda j: sum(n_marks(x) for x in (P.L['explain'].get(P.L['slides'][j]['id']) or [])))
        sid = P.L['slides'][i]['id']
        P.go(i)
        P.listen_btn(sid).click()
        items = P.L['explain'][sid]
        k = max(range(len(items)), key=lambda j: n_marks(items[j]))
        for j in range(k + 1):
            P.wait_spoken(j + 1)
            if j < k:
                P.end_sentence()
        P.pg.wait_for_timeout(1100)
        P.pg.screenshot(path=os.path.join(THEME_SHOTS, '%s-%s-teacher.png' % (slug, theme)))
        check(not P.errors, 'theme %s: page errors %s' % (theme, P.errors))
        P.close()


# ----------------------------------------------------------------------------
# 6. no hex colours outside theme.css
# ----------------------------------------------------------------------------
HEX = re.compile(r'(?<![\w&])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b')


def hex_scan():
    hits = {}
    roots = [SITE, os.path.join(PROJECT, 'wpme')]
    files = [os.path.join(PROJECT, 'index.html')]
    for r in roots:
        for dp, dn, fn in os.walk(r):
            dn[:] = [d for d in dn if d not in ('screenshots',)]
            files += [os.path.join(dp, f) for f in fn if f.endswith(('.html', '.css', '.js', '.svg'))]
    theme = os.path.normcase(build.THEME_CSS)
    for f in files:
        if os.path.normcase(f) == theme:
            continue
        n = len(HEX.findall(build.read(f)))
        if n:
            hits[os.path.relpath(f, PROJECT)] = n
    return hits


# ----------------------------------------------------------------------------
def main(argv):
    only = argv[argv.index('--lesson') + 1] if '--lesson' in argv else None
    slugs = [s for s in build.lessons_with_data() if not only or s == only]
    os.makedirs(SHOTS, exist_ok=True)
    httpd, base = start_server()
    with sync_playwright() as p:
        try:
            browser = p.chromium.launch(channel='chrome')
        except Exception:
            browser = p.chromium.launch()
        for slug in slugs:
            url = base + rel_url(build.page_path(slug))
            section('%s: play every explanation (desktop)' % slug)
            P = Page(browser, url)
            moments = pick_moments(P.L)
            play_all(P, slug, shot_plan=moments)
            P.close()
            section('%s: pause, resume, start over, voices, silent mode, LOCK_NEXT' % slug)
            test_player(browser, url, slug)
            section('%s: activities and quiz' % slug)
            P = Page(browser, url)
            test_activities(P, slug)
            P.close()
            section('%s: phone (360 px)' % slug)
            test_phone(browser, url, slug, set(list(sorted(moments))[:3]))
            export = build.export_path(slug)
            if os.path.exists(export):
                section('%s: Blogger export' % slug)
                burl = base + rel_url(export)
                P = Page(browser, burl)
                play_all(P, slug + '-blogger', shot_plan=set(list(sorted(moments))[:2]))
                P.close()
                P = Page(browser, burl)
                test_activities(P, slug + '-blogger')
                P.close()
            else:
                check(False, '%s: no Blogger export (run tools/build.py)' % slug)
        if slugs:
            section('themes (switched through theme-config.js only)')
            test_themes(browser, base, slugs[0])
        browser.close()
    httpd.shutdown()

    section('contrast check')
    names, problems = build.contrast_report()
    check(not problems, 'contrast: ' + '; '.join(problems))
    section('hex colours outside theme.css')
    hits = hex_scan()
    lessons_done = set(slugs)
    for f, n in sorted(hits.items()):
        mine = any(f.replace('\\', '/').endswith('/%s.html' % s) for s in lessons_done) or \
            f.replace('\\', '/').startswith(('learn-data-structure/assets/', 'learn-data-structure/lessons/', 'wpme/lessons/', 'wpme/assets/'))
        if f.replace('\\', '/').endswith('assets/favicon.svg'):
            print('    note  %s: %d (a stand-alone icon file cannot read CSS variables)' % (f, n))
        elif mine:
            check(False, 'hex colours in %s: %d' % (f, n))
        else:
            print('    todo  %s: %d (not converted yet)' % (f, n))

    print('\n%d checks passed, %d failed' % (PASSES[0], len(FAILS)))
    return 1 if FAILS else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
