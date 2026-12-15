#!/usr/bin/env python3
"""
End-to-end tests for the Word Power Trainer explainer (wpme/explainer.js).

    python tests/test_wpme.py

What it checks:
  * "Explain this root" on EVERY root of every chapter: the whole script plays
    sentence by sentence (speechSynthesis is mocked), each sentence highlights the
    root heading or the right word card, and the number of sentences matches the data
  * the button turns into Pause / Resume; the bar's Pause, Stop, Esc
  * changing tab, or pressing a word's own speaker button, stops the explanation
  * starting another root's explanation replaces the first one
  * the Guide button on every tab (and every state of Review and Quiz): sentences
    play in the scripted order, and each one highlights the element it talks about
  * no speech engine: the captions still play on a timer
  * phone width (360 px): no sideways scrolling with the caption bar open
  * no page errors
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import test_lessons as T   # server, speech mock, check(), section()
from playwright.sync_api import sync_playwright

URL = 'wpme/index.html'


class WP:
    def __init__(self, browser, base, init=None, viewport=None):
        self.ctx = browser.new_context(viewport=viewport or {'width': 1280, 'height': 900})
        for s in (init if init is not None else [T.MOCK_TTS]):
            self.ctx.add_init_script(s)
        self.pg = self.ctx.new_page()
        self.errors = []
        self.pg.on('pageerror', lambda e: self.errors.append(str(e)))
        self.pg.goto(base + URL)
        self.pg.wait_for_function('window.WPX && document.querySelector("[data-explain]")')

    def ev(self, js, arg=None):
        return self.pg.evaluate(js, arg)

    def spoken(self):
        return self.ev('window.__spoken.length')

    def end_and_wait(self, n_before):
        """finish the current sentence and wait until the next one starts (or the script ends)"""
        self.ev('window.__endCurrent()')
        self.pg.wait_for_function('(n) => window.__spoken.length > n || document.querySelector("#xbar .xpause").textContent === "Play again"',
                                  arg=n_before, timeout=5000)

    def open_root(self, rid):
        self.ev('(id) => { const d = document.querySelector(`details.root[data-root="${id}"]`); d.open = true; d.scrollIntoView(); }', rid)

    def close(self):
        self.ctx.close()


def chapters(P):
    # a root's key is "chapter:id" (the same root can appear in two chapters)
    return P.ev('() => window.WPT_CHAPTERS.map(c => ({ch: c.chapter, roots: c.roots.map(r => c.chapter + ":" + r.id)}))')


def play_root(P, rid, tag):
    items = P.ev('(id) => window.WPX.rootScript(id).map(i => ({t: i.t, say: i.say || i.t}))', rid)
    words = P.ev('(key) => { const [ch, id] = key.split(":"); return window.WPT_CHAPTERS.find(c => String(c.chapter) === ch).words.filter(w => w.r === id).map(w => w.w); }', rid)
    T.check(len(items) > 0, tag + ': empty script')
    P.open_root(rid)
    start = P.spoken()
    P.pg.click('[data-explain="%s"]' % rid)
    P.pg.wait_for_function('(n) => window.__spoken.length > n', arg=start)
    btn = P.pg.locator('[data-explain="%s"]' % rid)
    T.check(btn.inner_text().strip().endswith('Pause'), tag + ': button should read Pause while playing')
    seen_cards = []
    for k, it in enumerate(items):
        n = P.spoken()
        T.check(P.ev('() => window.__spoken.at(-1)') == it['say'], tag + ': sentence %d spoken wrongly' % (k + 1))
        T.check(P.pg.inner_text('#xbar .xtext') == it['t'], tag + ': caption %d wrong' % (k + 1))
        on = P.ev('() => { const e = document.querySelector(".x-on"); return e ? (e.dataset.w || (e.tagName === "SUMMARY" ? "#root" : e.className)) : null; }')
        T.check(on is not None, tag + ': nothing highlighted at sentence %d' % (k + 1))
        if on and on != '#root':
            T.check(on in words, tag + ': highlighted card %r is not a word of this root' % on)
            if not seen_cards or seen_cards[-1] != on:
                seen_cards.append(on)
        P.end_and_wait(n)
    T.check(seen_cards == words, tag + ': cards were not explained in order: %s' % seen_cards)
    T.check(P.pg.locator('#xbar .xpause').inner_text() == 'Play again', tag + ': bar should offer Play again at the end')
    T.check(P.ev('() => document.querySelectorAll(".x-on").length') == 0, tag + ': highlight left on at the end')
    T.check(btn.inner_text().strip() == '▶ Explain this root', tag + ': button label not restored')
    return len(items)


def play_guide(P, tag, min_sentences=3):
    v = P.ev('() => (location.hash.slice(1) || "learn")')
    items = P.ev('(v) => window.WPX.guideScript(v).map(i => ({t: i.t, sel: !!i.el}))', v)
    start = P.spoken()
    P.pg.click('#guidebtn')
    P.pg.wait_for_function('(n) => window.__spoken.length > n', arg=start)
    T.check('Pause' in P.pg.text_content('#guidebtn'), tag + ': Guide button should read Pause while playing')
    last, played = -1, 0
    while True:
        n = P.spoken()
        cap = P.pg.inner_text('#xbar .xtext')
        idx = next((k for k in range(last + 1, len(items)) if items[k]['t'] == cap), None)
        T.check(idx is not None, tag + ': unexpected or out-of-order sentence %r' % cap[:50])
        if idx is None:
            break
        if items[idx]['sel']:
            T.check(P.ev('() => document.querySelectorAll(".x-on").length') == 1, tag + ': sentence %d should highlight one element' % (idx + 1))
        last, played = idx, played + 1
        P.end_and_wait(n)
        if P.pg.locator('#xbar .xpause').inner_text() == 'Play again':
            break
    T.check(played >= min_sentences, tag + ': only %d sentences played' % played)
    T.check(P.pg.text_content('#guidebtn').strip().endswith('Listen'), tag + ': Guide button label not restored')
    P.pg.click('#xbar .xstop')
    return played


def main():
    httpd, base = T.start_server()
    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome')

        T.section('wpme: explain every root')
        P = WP(browser, base)
        total = 0
        for c in chapters(P):
            P.pg.click('[data-ch="%s"]' % c['ch'])
            P.pg.wait_for_function('(id) => document.querySelector(`[data-explain="${id}"]`)', arg=c['roots'][0])
            for rid in c['roots']:
                total += play_root(P, rid, 'chapter %s / %s' % (c['ch'], rid))
        print('    %d sentences played' % total)
        T.check(not P.errors, 'page errors: %s' % P.errors)
        P.close()

        T.section('wpme: pause, resume, stop, tab change, speaker button, switching roots')
        P = WP(browser, base)
        roots = chapters(P)[-1]['roots']
        a, b = roots[0], roots[1]
        P.open_root(a)
        P.pg.click('[data-explain="%s"]' % a); P.pg.wait_for_function('window.__spoken.length > 0')
        P.pg.click('[data-explain="%s"]' % a)                                   # the button pauses
        T.check(P.pg.locator('[data-explain="%s"]' % a).inner_text().strip().endswith('Resume'), 'button should read Resume when paused')
        T.check(P.pg.locator('#xbar .xpause').inner_text() == 'Resume', 'bar should read Resume when paused')
        n = P.spoken()
        P.pg.click('#xbar .xpause'); P.pg.wait_for_function('(n) => window.__spoken.length > n', arg=n)
        T.check(P.ev('() => window.__spoken.at(-1)') == P.ev('() => window.__spoken.at(-2)'), 'resume should repeat the interrupted sentence')
        P.open_root(b)
        n = P.spoken()
        P.pg.click('[data-explain="%s"]' % b); P.pg.wait_for_function('(n) => window.__spoken.length > n', arg=n)
        T.check(P.pg.locator('[data-explain="%s"]' % a).inner_text().strip() == '▶ Explain this root', 'first root button should reset when another root starts')
        T.check(P.ev('(id) => window.__spoken.at(-1) === window.WPX.rootScript(id)[0].say', b), 'second root should start from its first sentence')
        P.pg.keyboard.press('Escape')
        T.check(P.pg.locator('#xbar').is_hidden(), 'Esc should close the bar')
        T.check(P.ev('() => document.querySelectorAll(".x-on").length') == 0, 'Esc should clear the highlight')
        P.pg.click('[data-explain="%s"]' % b); P.pg.wait_for_timeout(200)
        P.pg.click('#xbar .xstop')
        T.check(P.pg.locator('#xbar').is_hidden(), 'Stop should close the bar')
        P.pg.click('[data-explain="%s"]' % b); P.pg.wait_for_timeout(200)
        P.pg.locator('details.root[data-root="%s"] [data-say]' % b).first.click()
        T.check(P.pg.locator('#xbar').is_hidden(), "a word's speaker button should stop the explanation")
        P.pg.click('[data-explain="%s"]' % b); P.pg.wait_for_timeout(200)
        P.ev('location.hash = "quiz"'); P.pg.wait_for_timeout(300)
        T.check(P.pg.locator('#xbar').is_hidden(), 'changing tab should stop the explanation')
        T.check(not P.errors, 'page errors: %s' % P.errors)
        P.close()

        T.section('wpme: tab guides')
        P = WP(browser, base)
        n = play_guide(P, 'learn', 6)
        P.ev('location.hash = "review"'); P.pg.wait_for_selector('#card')     # a new learner gets ten new cards
        n += play_guide(P, 'review (card)')
        P.pg.click('[data-act="flip"]'); P.pg.wait_for_selector('[data-grade]')
        n += play_guide(P, 'review (card turned)')
        while P.pg.locator('[data-grade="2"]').count():                           # grade the round: "Knew it"
            P.pg.click('[data-grade="2"]')
            if P.pg.locator('[data-act="flip"]').count():
                P.pg.click('[data-act="flip"]')
        P.pg.wait_for_selector('[data-act="newround"]')
        n += play_guide(P, 'review (nothing due)')
        P.ev('location.hash = "quiz"'); P.pg.wait_for_selector('[data-act="startquiz"]')
        n += play_guide(P, 'quiz (start)')
        P.pg.click('[data-act="startquiz"]'); P.pg.wait_for_selector('.q .opts')
        n += play_guide(P, 'quiz (question)')
        P.ev('location.hash = "archive"'); P.pg.wait_for_selector('#asearch')
        n += play_guide(P, 'archive', 5)
        P.ev('location.hash = "progress"'); P.pg.wait_for_selector('.stats')
        n += play_guide(P, 'progress', 5)
        print('    %d guide sentences played' % n)
        T.check(not P.errors, 'page errors: %s' % P.errors)
        P.close()

        T.section('wpme: no speech engine (captions on a timer)')
        P = WP(browser, base, init=[T.NO_TTS])
        rid = chapters(P)[-1]['roots'][0]
        P.open_root(rid)
        P.pg.click('[data-explain="%s"]' % rid)
        first = P.pg.inner_text('#xbar .xtext')
        P.pg.wait_for_function('(t) => document.querySelector("#xbar .xtext").textContent !== t', arg=first, timeout=15000)
        T.check(P.pg.locator('#xbar .xvoice').count() == 0, 'no voice menu without a speech engine')
        T.check(not P.errors, 'page errors: %s' % P.errors)
        P.close()

        T.section('wpme: phone (360 px)')
        P = WP(browser, base, viewport={'width': 360, 'height': 740})
        rid = chapters(P)[-1]['roots'][0]
        P.open_root(rid)
        P.pg.click('[data-explain="%s"]' % rid); P.pg.wait_for_function('window.__spoken.length > 0')
        P.end_and_wait(P.spoken()); P.end_and_wait(P.spoken()); P.end_and_wait(P.spoken())
        sw = P.ev('document.documentElement.scrollWidth')
        T.check(sw <= 360, 'page scrolls sideways (%d > 360)' % sw)
        box = P.pg.locator('#xbar').bounding_box()
        T.check(box['x'] >= 0 and box['x'] + box['width'] <= 360, 'caption bar does not fit the screen')
        os.makedirs(T.SHOTS, exist_ok=True)
        P.pg.screenshot(path=os.path.join(T.PROJECT, 'tests', 'screenshots', 'wpme-explain-phone.png'))
        T.check(not P.errors, 'page errors: %s' % P.errors)
        P.close()

        browser.close()
    httpd.shutdown()
    print('\n%d checks passed, %d failed' % (T.PASSES[0], len(T.FAILS)))
    return 1 if T.FAILS else 0


if __name__ == '__main__':
    sys.exit(main())
