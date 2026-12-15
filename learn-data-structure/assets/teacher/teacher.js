/* ==========================================================================
   TEACHER ENGINE (shared by every lesson; contains no lesson content)
   --------------------------------------------------------------------------
   Reads window.IDN_TEACH.lesson (from the lesson's data file) and builds:
   slide mode, step buttons, progress, learning goals, activities and quiz,
   the spoken teacher explanation (Listen / Pause / Resume / Start over),
   the caption bar and the on-screen pen annotations.
   See assets/teacher/README.md for the lesson data format.
   ========================================================================== */
(function () {
  'use strict';
  var NS = window.IDN_TEACH || {};
  var L = NS.lesson;
  if (!L) return;
  var CFG = NS.config || {};
  var root = document.getElementById(L.root);
  if (!root) { if (window.console) console.warn('teacher: lesson root #' + L.root + ' not found'); return; }

  /* LOCK_NEXT = true: each slide's activity must be finished before Next works. */
  var LOCK_NEXT = ('LOCK_NEXT' in L) ? !!L.LOCK_NEXT : !!CFG.LOCK_NEXT;
  var SENTENCE_GAP = 250;
  var reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var P = L.root;

  root.classList.add('lesson');

  /* ---------- small helpers ---------- */
  function $(s, c) { return (c || root).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || root).querySelectorAll(s)); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function warn(what, sel) { if (window.console) console.warn('teacher: nothing to mark at', sel, '(' + what + ')'); }
  var LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  /* ======================================================
     SLIDES
     ====================================================== */
  var defs = [], slides = [];
  (L.slides || []).forEach(function (d) {
    var s = document.getElementById(d.id);
    if (!s) { if (window.console) console.warn('teacher: slide #' + d.id + ' not found'); return; }
    s.classList.add('t-slide');
    defs.push(d); slides.push(s);
  });
  if (!slides.length) return;
  function slideIndex(id) { for (var i = 0; i < defs.length; i++) if (defs[i].id === id) return i; return -1; }
  function slideOf(node) { while (node && node !== root && !(node.classList && node.classList.contains('t-slide'))) node = node.parentNode; return node && node !== root ? node : null; }

  /* ---------- activities found in the page, in slide order ---------- */
  var mounts = $$('[data-act]');
  var TASKS = [], taskSlide = {};
  mounts.forEach(function (m) {
    var k = m.getAttribute('data-act');
    if (k === 'goals') return;
    if (!L.activities || !L.activities[k]) { if (window.console) console.warn('teacher: no activity data for', k); return; }
    TASKS.push(k);
    var s = slideOf(m); taskSlide[k] = s ? slides.indexOf(s) : -1;
  });
  var done = {};

  /* ======================================================
     BUILD THE CHROME: tools bar, step buttons, dock
     ====================================================== */
  var bar = el('div', 't-bar');
  bar.innerHTML =
    '<div class="t-prog"><div class="t-prog-label"><span>Your progress</span><span class="t-prog-txt" aria-live="polite"></span></div>' +
    '<div class="t-track" role="progressbar" aria-label="Activities finished" aria-valuemin="0" aria-valuemax="' + TASKS.length + '" aria-valuenow="0"><i></i></div></div>' +
    '<label class="t-audio t-voice-wrap">🎙 Voice <select class="t-voice t-sel" aria-label="Choose a voice"><option value="">Auto (best available)</option></select></label>' +
    '<label class="t-audio">🔊 Speed <select class="t-rate t-sel" aria-label="Speaking speed"><option value="0.8">Slow</option><option value="1" selected>Normal</option><option value="1.2">Fast</option></select></label>' +
    '<div class="t-tools"><button type="button" class="t-tool t-all-btn">Show all slides</button><button type="button" class="t-tool t-fs-btn">⛶ Fullscreen</button></div>';
  var steps = el('nav', 't-steps');
  steps.setAttribute('aria-label', 'Lesson slides');
  var pills = defs.map(function (d, i) {
    var badge = d.badge;
    if (!badge) { var n = slides[i].querySelector('.sec-num'); badge = n ? n.textContent.trim() : String(i + 1); }
    var b = el('button', 't-step', '<b>' + esc(badge) + '</b>' + esc(d.label || ('Slide ' + (i + 1))));
    b.type = 'button';
    b.addEventListener('click', function () { goTo(i); });
    steps.appendChild(b);
    return b;
  });
  root.insertBefore(steps, root.firstChild);
  root.insertBefore(bar, steps);

  var dock = el('div', 't-dock');
  dock.innerHTML =
    '<div class="t-caption" aria-live="polite"><span class="t-cap-ico" aria-hidden="true">👩‍🏫</span><span class="t-cap-text"></span></div>' +
    '<div class="t-nav"><button class="t-btn ghost t-prev" type="button">← Back</button>' +
    '<div class="t-mid"><div class="t-count-s"></div><div class="t-hint" aria-live="polite"></div></div>' +
    '<button class="t-btn t-next" type="button">Next →</button></div>';
  var dockSpace = el('div', 't-dock-space');
  root.appendChild(dockSpace);
  root.appendChild(dock);
  /* the dock is fixed to the bottom of the screen: line it up with the lesson column and
     leave room under the page (and under the lesson in fullscreen) so nothing hides behind it */
  // room goes on the page's <main> if there is one (so a sidebar still reaches the bottom), else on <body>
  var padHost = (root.closest && root.closest('main')) || document.body;
  var padBase = parseFloat(window.getComputedStyle(padHost).paddingBottom) || 0;
  function placeDock() {
    var r = root.getBoundingClientRect(), h = dock.offsetHeight;
    dock.style.left = Math.max(0, r.left) + 'px';
    dock.style.width = Math.min(r.width, window.innerWidth) + 'px';
    dockSpace.style.height = h + 'px';
    padHost.style.paddingBottom = (padBase + h) + 'px';
  }
  window.addEventListener('resize', placeDock);
  document.addEventListener('fullscreenchange', function () { setTimeout(placeDock, 50); });
  if (window.ResizeObserver) new ResizeObserver(placeDock).observe(dock);
  var cap = $('.t-caption', dock), capText = $('.t-cap-text', dock);
  var btnPrev = $('.t-prev', dock), btnNext = $('.t-next', dock);

  /* ======================================================
     PROGRESS
     ====================================================== */
  function updateProgress() {
    var n = 0;
    TASKS.forEach(function (t) { if (done[t]) n++; });
    $('.t-track i', bar).style.width = (TASKS.length ? n / TASKS.length * 100 : 0) + '%';
    $('.t-track', bar).setAttribute('aria-valuenow', n);
    $('.t-prog-txt', bar).textContent = n + ' of ' + TASKS.length + ' activities';
    pills.forEach(function (p, i) {
      var mine = TASKS.filter(function (t) { return taskSlide[t] === i; });
      p.classList.toggle('done', mine.length > 0 && mine.every(function (t) { return done[t]; }));
    });
    var banner = $('.t-done');
    if (banner) banner.classList.toggle('show', TASKS.length > 0 && n === TASKS.length);
  }
  function markDone(k) {
    if (done[k]) return;
    done[k] = true;
    $$('.t-goal[data-for="' + k + '"]').forEach(function (g) { g.classList.add('done'); });
    updateProgress();
    updateNav();
  }

  /* ======================================================
     SLIDE NAVIGATION
     ====================================================== */
  var cur = 0, maxReached = LOCK_NEXT ? 0 : slides.length - 1;
  var stopSpeech = function () {};
  function gate(i) { return defs[i].task || null; }
  function canLeave(i) { return !LOCK_NEXT || !gate(i) || done[gate(i)]; }
  function slideHasOpenTask(i) { return TASKS.some(function (t) { return taskSlide[t] === i && !done[t]; }); }
  function updateNav() {
    var last = cur === slides.length - 1;
    $('.t-count-s', dock).textContent = 'Slide ' + (cur + 1) + ' of ' + slides.length;
    btnPrev.disabled = cur === 0;
    btnNext.style.visibility = last ? 'hidden' : 'visible';
    btnNext.disabled = !canLeave(cur);
    var hint;
    if (!canLeave(cur)) hint = (L.activities[gate(cur)] && L.activities[gate(cur)].gateMsg) || 'Finish the activity on this slide to continue';
    else if (last) hint = (TASKS.length && TASKS.every(function (t) { return done[t]; })) ? 'All done! 🎉' : '';
    else hint = slideHasOpenTask(cur) ? 'Try the activity here, then press Next' : 'Ready! Press Next';
    $('.t-hint', dock).textContent = hint;
    pills.forEach(function (p, i) {
      p.classList.toggle('here', i === cur);
      if (i === cur) p.setAttribute('aria-current', 'step'); else p.removeAttribute('aria-current');
      p.classList.toggle('locked', i > maxReached);
      p.setAttribute('aria-disabled', i > maxReached ? 'true' : 'false');
    });
  }
  function isFs() { return document.fullscreenElement === root || document.webkitFullscreenElement === root || root.classList.contains('t-pseudo-fs'); }
  function goTo(i) {
    if (i < 0 || i >= slides.length || i > maxReached) return;
    stopSpeech();
    slides[cur].classList.remove('t-cur');
    cur = i;
    slides[cur].classList.add('t-cur');
    updateNav();
    if (root.classList.contains('t-all')) {
      slides[cur].scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    } else if (isFs()) {
      root.scrollTop = 0;
    } else {
      var top = root.getBoundingClientRect().top + window.pageYOffset - 10;
      if (window.pageYOffset > top) window.scrollTo({ top: top, behavior: reduced ? 'auto' : 'smooth' });
    }
    var pill = pills[cur];
    steps.scrollLeft = pill.offsetLeft - steps.offsetLeft - 20;
    reposition();
  }
  btnNext.addEventListener('click', function () {
    if (!canLeave(cur)) return;
    if (cur + 1 > maxReached) maxReached = cur + 1;
    goTo(cur + 1);
  });
  btnPrev.addEventListener('click', function () { goTo(cur - 1); });
  root.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-go], a.t-link') : null;
    if (!t || !root.contains(t)) return;
    var id = t.getAttribute('data-go') || (t.getAttribute('href') || '').replace(/^#/, '');
    var i = slideIndex(id);
    if (i < 0 && /^\d+$/.test(id)) i = parseInt(id, 10);
    if (i < 0) return;
    e.preventDefault();
    if (i > maxReached) maxReached = i;
    goTo(i);
  });
  document.addEventListener('keydown', function (e) {
    var tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA' || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'Escape' && root.classList.contains('t-pseudo-fs')) { pseudoFs(false); return; }
    if (root.classList.contains('t-all')) return;
    var r = root.getBoundingClientRect();
    if (!isFs() && (r.bottom < 0 || r.top > window.innerHeight)) return;
    if (e.key === 'ArrowRight') { if (canLeave(cur)) { if (cur + 1 > maxReached) maxReached = cur + 1; goTo(cur + 1); } }
    else if (e.key === 'ArrowLeft') goTo(cur - 1);
  });

  /* show all / fullscreen */
  var allBtn = $('.t-all-btn', bar), fsBtn = $('.t-fs-btn', bar);
  allBtn.addEventListener('click', function () {
    var on = !root.classList.contains('t-all');
    root.classList.toggle('t-all', on);
    allBtn.classList.toggle('on', on);
    allBtn.textContent = on ? 'One slide at a time' : 'Show all slides';
    goTo(cur);
  });
  function fsLabel() { fsBtn.textContent = isFs() ? '✕ Exit fullscreen' : '⛶ Fullscreen'; fsBtn.classList.toggle('on', isFs()); }
  function pseudoFs(on) { root.classList.toggle('t-pseudo-fs', on); document.documentElement.style.overflow = on ? 'hidden' : ''; fsLabel(); setTimeout(placeDock, 50); }
  fsBtn.addEventListener('click', function () {
    if (isFs()) {
      if (root.classList.contains('t-pseudo-fs')) pseudoFs(false);
      else if (document.exitFullscreen) document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    } else {
      var req = root.requestFullscreen || root.webkitRequestFullscreen;
      if (req) { try { var r = req.call(root); if (r && r.catch) r.catch(function () { pseudoFs(true); }); } catch (err) { pseudoFs(true); } }
      else pseudoFs(true);
    }
    setTimeout(fsLabel, 60);
  });
  document.addEventListener('fullscreenchange', fsLabel);
  document.addEventListener('webkitfullscreenchange', fsLabel);

  /* ======================================================
     LISTEN BUTTONS + VOICE
     ====================================================== */
  var ICON_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
  var ICON_PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
  var ICON_RESTART = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 5V2L7 6l5 4V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z"/></svg>';
  var tts = ('speechSynthesis' in window) && ('SpeechSynthesisUtterance' in window);
  var LABEL = tts ? 'Listen' : 'Explain';
  var voice = null, rate = 1;

  // mode: 'idle' | 'playing' | 'paused'
  function setBtn(b, mode) {
    b.classList.toggle('on', mode === 'playing');
    if (mode === 'playing') { b.innerHTML = ICON_PAUSE + 'Pause'; b.title = 'Pause the explanation'; }
    else if (mode === 'paused') { b.innerHTML = ICON_PLAY + 'Resume'; b.title = 'Continue from where you stopped'; }
    else { b.innerHTML = ICON_PLAY + LABEL; b.title = 'Hear this slide explained by the teacher'; }
    b.setAttribute('aria-label', b.title);
    var rs = b.parentNode.querySelector('.t-restart');
    if (rs) rs.classList.toggle('t-hide', mode === 'idle');
  }
  slides.forEach(function (s, i) {
    var key = defs[i].id;
    var head = null;
    for (var c = 0; c < s.children.length; c++) if (s.children[c].classList.contains('sec-head')) { head = s.children[c]; break; }
    if (!head) { head = el('div', 't-head'); s.insertBefore(head, s.firstChild); }
    head.classList.add('t-has-listen');
    s._tHead = head;
    if (!L.explain || !L.explain[key]) return;
    var wrap = el('span', 't-listen-wrap');
    var b = el('button', 't-listen'); b.type = 'button'; b.setAttribute('data-say', key);
    var rs = el('button', 't-listen t-restart', ICON_RESTART + 'Start over');
    rs.type = 'button'; rs.title = 'Play the explanation from the beginning'; rs.setAttribute('aria-label', rs.title);
    wrap.appendChild(b); wrap.appendChild(rs); head.appendChild(wrap);
    setBtn(b, 'idle');
  });

  if (!tts) {
    root.classList.add('t-no-tts');   // no voices: the explanation still plays as captions + annotations
  } else {
    /* Natural / neural voices first, then Online / Premium, then Google.
       Inside each group: en-IN, then en-GB, then en-US. The choice is remembered. */
    var VOICE_KEY = 'teacher-voice';
    var voiceSel = $('.t-voice', bar), voiceWrap = $('.t-voice-wrap', bar);
    var savedVoice = '';
    try { savedVoice = window.localStorage.getItem(VOICE_KEY) || ''; } catch (e) {}
    var isNatural = function (v) { return /natural|neural|online|premium|enhanced|google/i.test(v.name); };
    var scoreVoice = function (v) {
      var lang = (v.lang || '').replace('_', '-').toLowerCase(), s = 0;
      if (/natural|neural/i.test(v.name)) s += 100;
      else if (/online|premium|enhanced/i.test(v.name)) s += 70;
      else if (/google/i.test(v.name)) s += 50;
      if (lang.indexOf('en-in') === 0) s += 30;
      else if (lang.indexOf('en-gb') === 0) s += 15;
      else if (lang.indexOf('en-us') === 0) s += 10;
      return s;
    };
    var englishVoices = function () {
      return (window.speechSynthesis.getVoices() || []).filter(function (v) {
        return (v.lang || '').toLowerCase().indexOf('en') === 0;
      }).sort(function (a, b) { return scoreVoice(b) - scoreVoice(a); });
    };
    var pickVoice = function () {
      var vs = englishVoices();
      if (!vs.length) { voiceWrap.classList.add('t-hide'); voice = null; return; }
      voiceWrap.classList.remove('t-hide');
      var html = '<option value="">Auto (best available)</option>';
      vs.forEach(function (v) {
        html += '<option value="' + esc(v.name) + '">' + (isNatural(v) ? '★ ' : '') + esc(v.name) + ' (' + esc(v.lang) + ')</option>';
      });
      voiceSel.innerHTML = html;
      var chosen = null;
      if (savedVoice) {
        vs.forEach(function (v) { if (v.name === savedVoice) chosen = v; });
        if (chosen) voiceSel.value = savedVoice;
      }
      voice = chosen || vs[0];
    };
    voiceSel.addEventListener('change', function () {
      savedVoice = voiceSel.value;
      try { window.localStorage.setItem(VOICE_KEY, savedVoice); } catch (e) {}
      pickVoice();
      stopSpeech();
    });
    pickVoice();
    if (window.speechSynthesis.addEventListener) window.speechSynthesis.addEventListener('voiceschanged', pickVoice);
    else window.speechSynthesis.onvoiceschanged = pickVoice;
    window.addEventListener('beforeunload', function () { window.speechSynthesis.cancel(); });
  }
  $('.t-rate', bar).addEventListener('change', function (e) { rate = parseFloat(e.target.value) || 1; });

  /* ======================================================
     THE PEN: circles, underlines, boxes, highlights, notes
     ====================================================== */
  var SVGNS = 'http://www.w3.org/2000/svg';
  var inkItems = [], inkTimers = [];

  function layerOf(card) {
    for (var i = 0; i < card.children.length; i++) if (card.children[i].classList.contains('t-ink')) return card.children[i];
    var l = el('div', 't-ink'); l.setAttribute('aria-hidden', 'true');
    card.appendChild(l);
    return l;
  }
  function relRect(node, card) {
    var r = node.getBoundingClientRect(), c = card.getBoundingClientRect();
    return { x: r.left - c.left, y: r.top - c.top, w: r.width, h: r.height };
  }
  function parseLines(v) {
    if (v === undefined || v === null) return null;
    if (typeof v === 'number') return [v, v];
    if (v.length === 2 && typeof v[0] === 'number') return [v[0], v[1]];
    var m = String(v).split('-');
    return [parseInt(m[0], 10), parseInt(m[1] || m[0], 10)];
  }
  /* rectangle of one line (or a range of lines) inside a <pre> */
  function targetRect(item) {
    var r = relRect(item.el, item.card);
    if (!item.line) return r;
    var cs = window.getComputedStyle(item.el);
    var lh = parseFloat(cs.lineHeight);
    if (isNaN(lh)) lh = parseFloat(cs.fontSize) * 1.25;
    var pt = parseFloat(cs.paddingTop) + parseFloat(cs.borderTopWidth);
    var pl = parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth);
    return { x: r.x + pl - 6, y: r.y + pt + (item.line[0] - 1) * lh - item.el.scrollTop, w: Math.max(40, r.w - 2 * pl + 12), h: (item.line[1] - item.line[0] + 1) * lh };
  }
  function topSafe() { return (isFs() ? root.getBoundingClientRect().top : 0) + steps.offsetHeight + 12; }
  function bottomSafe() { return window.innerHeight - dock.offsetHeight - 24; }
  function ensureVisible(card, rr) {
    var c = card.getBoundingClientRect(), top = c.top + rr.y, bottom = top + rr.h;
    if (top >= topSafe() && bottom <= bottomSafe()) return;
    var target = top - (topSafe() + bottomSafe()) / 2 + Math.min(rr.h, 200) / 2;
    if (isFs()) root.scrollBy({ top: target, behavior: reduced ? 'auto' : 'smooth' });
    else window.scrollBy({ top: target, behavior: reduced ? 'auto' : 'smooth' });
  }
  function typeInto(node, text, timers) {
    var t = node.querySelector('.t'), r = node.querySelector('.r'), i = 0;
    if (reduced) { t.textContent = text; r.textContent = ''; return; }
    var iv = setInterval(function () {
      i += 1;
      t.textContent = text.slice(0, i);
      r.textContent = text.slice(i);
      if (i >= text.length) clearInterval(iv);
    }, 28);
    if (timers) timers.push(iv);
  }
  // hand-drawn shapes (slightly wobbly, ends overlap like a real pen)
  function circlePath(W, H) {
    var cx = W / 2, cy = H / 2, rx = W / 2 - 3, ry = H / 2 - 3, d = '', n = 60, a0 = -2.3, a1 = a0 + Math.PI * 2 + 0.45;
    for (var i = 0; i <= n; i++) {
      var t = a0 + (a1 - a0) * i / n, k = 1 + 0.03 * Math.sin(3 * t) + 0.06 * i / n;
      d += (i ? 'L' : 'M') + (cx + rx * k * Math.cos(t)).toFixed(1) + ',' + (cy + ry * k * Math.sin(t)).toFixed(1);
    }
    return d;
  }
  function boxPath(W, H) { return 'M3,5 L' + (W - 4) + ',2 L' + (W - 1) + ',' + (H - 4) + ' L4,' + (H - 1) + ' L1,6 L' + Math.min(30, W / 3) + ',3'; }
  function underPath(W) { return 'M2,6 Q' + (W * 0.45) + ',11 ' + (W - 2) + ',3'; }

  function place(item) {
    if (!item.el.getBoundingClientRect().width) { item.node.style.display = 'none'; return; }
    var r = targetRect(item);
    item.node.style.display = '';
    if (item.kind === 'n') { placeNote(item, r); return; }
    var px = { c: 12, b: 7, u: 2, h: 3 }[item.kind], py = { c: 9, b: 6, u: 0, h: 1 }[item.kind];
    var W = r.w + 2 * px, H = r.h + 2 * py, top = r.y - py;
    if (item.kind === 'u') { H = 12; top = r.y + r.h - 3; }
    var svg = item.node, sh = item.shape;
    svg.style.left = (r.x - px) + 'px';
    svg.style.top = top + 'px';
    svg.setAttribute('width', W);
    svg.setAttribute('height', H);
    if (item.kind === 'h') {
      sh.setAttribute('width', W); sh.setAttribute('height', H); sh.setAttribute('rx', 3);
    } else {
      sh.setAttribute('d', item.kind === 'c' ? circlePath(W, H) : item.kind === 'b' ? boxPath(W, H) : underPath(W));
    }
    if (!item.drawn && item.kind !== 'h' && !reduced) {
      var len = sh.getTotalLength ? sh.getTotalLength() : 0;
      if (len) {
        sh.style.strokeDasharray = len;
        sh.style.strokeDashoffset = len;
        sh.getBoundingClientRect();
        sh.style.transition = 'stroke-dashoffset .7s ease';
        sh.style.strokeDashoffset = '0';
        setTimeout(function () { sh.style.strokeDasharray = 'none'; sh.style.transition = ''; }, 800);
      }
    }
    item.drawn = true;
  }
  function placeNote(item, r) {
    var n = item.node, nw = n.offsetWidth, nh = n.offsetHeight, cw = item.card.clientWidth, pos = item.pos, Lx, T;
    if (pos === 'right' && r.x + r.w + 14 + nw > cw - 6) pos = 'below';     // no room on the right
    if (pos === 'right') { Lx = r.x + r.w + 14; T = r.y + r.h / 2 - nh / 2; }
    else if (pos === 'above') { Lx = r.x; T = r.y - nh - 10; }
    else if (pos === 'tr') { Lx = r.x + r.w - nw - 10; T = r.y + 8; }
    else if (pos === 'br') { Lx = r.x + r.w - nw - 10; T = r.y + r.h - nh - 8; }
    else { Lx = r.x; T = r.y + r.h + 10; }
    Lx = Math.max(6, Math.min(Lx, cw - nw - 6));
    T = Math.max(4, T);
    n.style.left = Lx + 'px';
    n.style.top = T + 'px';
  }
  function findTarget(sel, card, what) {
    var node = null;
    try { node = (card && card.querySelector(sel)) || root.querySelector(sel); } catch (e) { node = null; }
    if (!node || !node.getBoundingClientRect().width) { warn(what, sel); return null; }
    return node;
  }
  /* is the first solid background behind this element dark? (decides the highlighter style) */
  function onDark(node) {
    for (var n = node; n && n.nodeType === 1; n = n.parentNode) {
      var c = window.getComputedStyle(n).backgroundColor || '', m, rgb = null, a = 1;
      if ((m = c.match(/rgba?\(([^)]+)\)/))) { m = m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat); rgb = m.slice(0, 3); if (m.length > 3) a = m[3]; }
      else if ((m = c.match(/color\(srgb ([^)]+)\)/))) { m = m[1].split(/[\s\/]+/).filter(Boolean).map(parseFloat); rgb = [m[0] * 255, m[1] * 255, m[2] * 255]; if (m.length > 3) a = m[3]; }
      if (rgb && a > 0.5) return (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255 < 0.45;
    }
    return false;
  }
  /* record what each mark points at (used by the tests and handy when debugging) */
  function tag(node, kind, sel, line) {
    node.setAttribute('data-kind', kind);
    node.setAttribute('data-for', sel);
    var ln = parseLines(line);
    if (ln) node.setAttribute('data-line', ln[0] + '-' + ln[1]);
  }
  function addMark(kind, sel, line, card) {
    var node = findTarget(sel, card, kind);
    if (!node) return;
    var c = slideOf(node); if (!c) { warn(kind + ', outside any slide', sel); return; }
    var svg = document.createElementNS(SVGNS, 'svg');
    var sh = document.createElementNS(SVGNS, kind === 'h' ? 'rect' : 'path');
    if (kind === 'h') { sh.setAttribute('class', 'hl'); if (onDark(node)) svg.setAttribute('class', 'on-dark'); }
    tag(svg, kind, sel, line);
    svg.appendChild(sh);
    layerOf(c).appendChild(svg);
    var item = { el: node, node: svg, shape: sh, kind: kind, card: c, drawn: false, line: parseLines(line) };
    inkItems.push(item);
    ensureVisible(c, targetRect(item));
    place(item);
  }
  function addNote(text, sel, pos, line, card) {
    var node = findTarget(sel, card, 'note');
    if (!node) return;
    var c = slideOf(node); if (!c) { warn('note, outside any slide', sel); return; }
    var n = el('div', 't-sticky', '<span class="t"></span><span class="r"></span>');
    tag(n, 'n', sel, line);
    n.querySelector('.r').textContent = text;
    layerOf(c).appendChild(n);
    var item = { el: node, node: n, kind: 'n', card: c, pos: pos || 'below', line: parseLines(line) };
    inkItems.push(item);
    ensureVisible(c, targetRect(item));
    place(item);
    typeInto(n, text, inkTimers);
  }
  function clearInk(card) {
    inkTimers.forEach(clearInterval); inkTimers = [];
    inkItems = inkItems.filter(function (it) {
      if (card && it.card !== card) return true;
      if (it.node.parentNode) it.node.parentNode.removeChild(it.node);
      return false;
    });
  }
  function reposition() { inkItems.forEach(place); }
  if (window.ResizeObserver) {
    var ro = new ResizeObserver(function () { reposition(); });
    slides.forEach(function (s) { ro.observe(s); });
  }
  // a scrolling box inside a slide (wide table, long code) moves its marks too
  slides.forEach(function (s) { s.addEventListener('scroll', reposition, true); });
  window.addEventListener('resize', reposition);

  /* ---------- the chalkboard ---------- */
  function boardOf(card, create) {
    for (var i = 0; i < card.children.length; i++) if (card.children[i].classList.contains('t-board')) return card.children[i];
    if (!create) return null;
    var b = el('div', 't-board');
    b.setAttribute('role', 'note');
    b.setAttribute('aria-label', 'Teacher notes');
    var head = card._tHead;
    if (head && head.parentNode === card) card.insertBefore(b, head.nextSibling); else card.insertBefore(b, card.firstChild);
    return b;
  }
  function boardWrite(card, text, title) {
    var b = boardOf(card, true);
    var line = el('div', title ? 'bt' : 'bl', '<span class="t"></span><span class="r"></span>');
    line.querySelector('.r').textContent = text;
    b.appendChild(line);
    var br = relRect(b, card);
    ensureVisible(card, { x: br.x, y: br.y, w: br.w, h: Math.min(br.h, 160) });
    typeInto(line, text, null);
  }

  /* ---------- teacher actions ---------- */
  function openAcc(card, i) {
    $$('.t-acc-btn', card).forEach(function (b, k) {
      var open = b.getAttribute('aria-expanded') === 'true';
      if ((k === i && !open) || (k !== i && open)) b.click();
    });
  }
  function openHs(card, i) {
    var b = $$('.t-hs', card)[i];
    if (b) b.click(); else warn('hotspot', i);
  }
  function openTab(card, sel) {
    var b = findTarget(sel, card, 'tab');
    if (b && !b.classList.contains('on') && b.getAttribute('aria-selected') !== 'true') b.click();
  }
  function runActs(acts, card) {
    var marks = false, keep = false, i, a;
    for (i = 0; i < acts.length; i++) {
      a = acts[i];
      if (a.c || a.u || a.b || a.h || a.n) marks = true;
      if (a.keep) keep = true;
    }
    if (marks && !keep) clearInk(card);
    for (i = 0; i < acts.length; i++) {
      a = acts[i];
      if (a.tab) openTab(card, a.tab);
      if ('acc' in a) openAcc(card, a.acc);
      if ('hs' in a) openHs(card, a.hs);
    }
    for (i = 0; i < acts.length; i++) {
      a = acts[i];
      if (a.wt) boardWrite(card, a.wt, true);
      if (a.w) boardWrite(card, a.w, false);
      if (a.c) addMark('c', a.c, a.line, card);
      if (a.u) addMark('u', a.u, a.line, card);
      if (a.b) addMark('b', a.b, a.line, card);
      if (a.h) addMark('h', a.h, a.line, card);
      if (a.n) addNote(a.n, a.at, a.p, a.line, card);
    }
  }

  /* ======================================================
     THE PLAYER: one sentence at a time, in step with the pen
     ====================================================== */
  var play = { token: 0, key: null, btn: null, timer: null, u: null };
  var placeOf = {};   // per slide: { i: sentence to continue from }

  function halt() {
    play.token++;
    if (tts) window.speechSynthesis.cancel();
    clearTimeout(play.timer);
  }
  // Pause keeps the place, the pen marks and the chalkboard.
  function pausePlayer() {
    if (!play.key) return;
    halt();
    setBtn(play.btn, 'paused');
    capText.textContent = '⏸ Paused. Press Resume to continue, or Start over to begin again.';
    play.key = null;
    play.btn = null;
  }
  // Leaving the slide pauses it; the place is remembered for when the student comes back.
  stopSpeech = function () { pausePlayer(); cap.classList.remove('show'); };

  function say(text, cb) {
    var fired = false, wd = null;
    function finished() { if (fired) return; fired = true; clearTimeout(wd); cb(); }
    var est = text.length * 70 / rate;
    if (!tts) { wd = setTimeout(finished, Math.max(1800, est)); return; }   // silent mode: captions only
    var u = new SpeechSynthesisUtterance(text);
    if (voice) { u.voice = voice; u.lang = voice.lang; } else { u.lang = 'en-IN'; }
    u.rate = rate;
    u.onend = finished;
    u.onerror = finished;
    play.u = u;                                // keep a reference so the browser doesn't drop it
    window.speechSynthesis.speak(u);
    wd = setTimeout(finished, est * 2.5 + 6000);  // watchdog in case "end" never fires
  }

  // resuming = true: the interrupted sentence's marks are already on screen, so don't draw them twice
  function runFrom(key, btn, resuming) {
    halt();
    var my = play.token, items = L.explain[key] || [], card = slideOf(btn), st = placeOf[key], first = true;
    play.key = key;
    play.btn = btn;
    setBtn(btn, 'playing');
    cap.classList.add('show');
    function next() {
      if (my !== play.token) return;
      if (st.i >= items.length) { finish(); return; }
      var it = items[st.i];
      var text = typeof it === 'string' ? it : it[0];
      var acts = typeof it === 'string' ? [] : it.slice(1);
      capText.textContent = text;
      if (!(resuming && first)) runActs(acts, card);
      first = false;
      say(text, function () {
        if (my !== play.token) return;
        st.i++;
        play.timer = setTimeout(next, SENTENCE_GAP);
      });
    }
    function finish() {
      delete placeOf[key];
      setBtn(btn, 'idle');
      play.key = null;
      play.btn = null;
      capText.textContent = '✓ That is the end of this explanation. Press ' + LABEL + ' to hear it again.';
      play.timer = setTimeout(function () {
        if (my === play.token) { cap.classList.remove('show'); clearInk(card); }
      }, 4000);
    }
    next();
  }
  function startOver(key, btn) {
    pausePlayer();
    var card = slideOf(btn), old = boardOf(card, false);
    clearInk(card);
    if (old) old.parentNode.removeChild(old);
    placeOf[key] = { i: 0 };
    runFrom(key, btn, false);
  }
  $$('.t-listen-wrap').forEach(function (wrap) {
    var b = wrap.querySelector('.t-listen:not(.t-restart)'), rs = wrap.querySelector('.t-restart');
    var key = b.getAttribute('data-say');
    b.addEventListener('click', function () {
      if (play.btn === b) { pausePlayer(); return; }                          // playing → pause
      if (placeOf[key]) { pausePlayer(); runFrom(key, b, true); return; }    // paused → resume
      startOver(key, b);                                                      // idle → start
    });
    rs.addEventListener('click', function () { startOver(key, b); });
  });

  /* ======================================================
     ACTIVITIES
     ====================================================== */
  function header(m, d) {
    if (!d.title) return;
    m.appendChild(el('div', 't-act-title', (d.tag ? '<span>' + esc(d.tag) + '</span>' : '') + d.title));
    if (d.intro) m.appendChild(el('div', 't-act-intro', d.intro));
  }
  function fbBox() { var f = el('div', 't-fb'); f.setAttribute('aria-live', 'polite'); return f; }
  function codeLines(lines) {
    return '<div class="t-code">' + lines.map(function (l) {
      var cls = typeof l === 'string' ? '' : (l[1] || ''), txt = typeof l === 'string' ? l : l[0];
      return '<span class="ln' + (cls ? ' ' + cls : '') + '">' + (txt ? esc(txt) : ' ') + '</span>';
    }).join('') + '</div>';
  }

  var BUILD = {};

  /* Unscored warm-up question: feedback for each option, try again until right. */
  BUILD.warmup = function (m, d, key) {
    header(m, d);
    if (d.html) m.appendChild(el('div', 't-warm-body', d.html));
    m.appendChild(el('div', 't-ask', d.q));
    var opts = el('div', 't-opts'), fb = fbBox();
    d.options.forEach(function (o, i) {
      var b = el('button', 't-opt', '<span class="lt">' + LETTERS[i] + '</span><span>' + o.t + '</span>');
      b.type = 'button';
      b.addEventListener('click', function () {
        b.classList.add(o.ok ? 'right' : 'wrong');
        fb.className = 't-fb show ' + (o.ok ? 'ok' : 'bad');
        fb.innerHTML = (o.ok ? '✓ ' : '✗ ') + o.why + (o.ok ? '' : ' Try again!');
        if (o.ok) { $$('.t-opt', opts).forEach(function (x) { x.disabled = true; }); markDone(key); }
      });
      opts.appendChild(b);
    });
    m.appendChild(opts); m.appendChild(fb);
  };

  /* Accordion of concepts: counts how many cards have been opened. */
  BUILD.accordion = function (m, d, key) {
    header(m, d);
    var seen = 0, n = d.cards.length, count = el('div', 't-count', 'Opened 0 of ' + n);
    count.setAttribute('aria-live', 'polite');
    d.cards.forEach(function (c, i) {
      var box = el('div', 't-acc');
      var pid = P + '-' + key + '-p' + i;
      var b = el('button', 't-acc-btn', '<span class="ico">' + esc(c.ico || String(i + 1)) + '</span><span>' + c.title + (c.sub ? '<span class="sub">' + c.sub + '</span>' : '') + '</span><span class="chev" aria-hidden="true">▾</span>');
      b.type = 'button'; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', pid);
      var panel = el('div', 't-acc-panel', c.html); panel.id = pid;
      b.addEventListener('click', function () {
        var open = b.getAttribute('aria-expanded') === 'true';
        b.setAttribute('aria-expanded', open ? 'false' : 'true');
        panel.classList.toggle('open', !open);
        if (!open && !b.classList.contains('seen')) {
          b.classList.add('seen'); seen++;
          count.textContent = 'Opened ' + seen + ' of ' + n + (seen === n ? ' ✓ Great, you have opened every card!' : '');
          if (seen === n) markDone(key);
        }
      });
      box.appendChild(b); box.appendChild(panel); m.appendChild(box);
    });
    m.appendChild(count);
  };

  /* Hotspots: clickable items that reveal a detail panel. */
  BUILD.hotspots = function (m, d, key) {
    header(m, d);
    var grid = el('div', 't-hs-grid'), detail = el('div', 't-hs-detail', '<p class="empty">' + (d.empty || '👆 Tap an item above to see the details.') + '</p>');
    detail.setAttribute('aria-live', 'polite');
    var seen = {}, cnt = 0, n = d.items.length, count = el('div', 't-count', 'Explored 0 of ' + n);
    d.items.forEach(function (h, i) {
      var b = el('button', 't-hs', (h.em ? '<span class="em" aria-hidden="true">' + h.em + '</span>' : '') + h.label);
      b.type = 'button'; b.setAttribute('data-h', i);
      b.addEventListener('click', function () {
        $$('.t-hs', grid).forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active', 'seen');
        detail.innerHTML = (h.pills || []).map(function (p, k) { return '<span class="t-pill' + (k === 0 ? ' acc' : '') + '">' + p + '</span>'; }).join('') +
          '<div class="ttl">' + h.title + '</div>' + h.html;
        if (!seen[i]) {
          seen[i] = true; cnt++;
          count.textContent = 'Explored ' + cnt + ' of ' + n + (cnt === n ? ' ✓ Nice work!' : '');
          if (cnt === n) markDone(key);
        }
      });
      grid.appendChild(b);
    });
    m.appendChild(grid); m.appendChild(detail); m.appendChild(count);
  };

  /* Predict, then reveal: guess first, then see the result and why. */
  BUILD.predict = function (m, d, key) {
    header(m, d);
    var S = d.steps, i = 0, ans = {};
    var box = el('div', 't-stepper');
    box.innerHTML = '<div class="t-st-top"><span class="t-st-label"></span><span class="t-dots" aria-hidden="true"></span></div>' +
      '<div class="t-st-prompt"></div><div class="t-st-q"></div><div class="t-pchips"></div>' +
      '<div class="t-out"><div class="t-st-print"></div><div class="t-fb show" aria-live="polite"></div></div>' +
      '<div class="t-row"><button class="t-btn ghost t-st-prev" type="button">← Back</button><button class="t-btn t-st-next" type="button">Next →</button></div>';
    m.appendChild(box);
    var dots = $('.t-dots', box);
    S.forEach(function () { dots.appendChild(document.createElement('i')); });
    function render() {
      var s = S[i];
      $('.t-st-label', box).textContent = 'Step ' + (i + 1) + ' of ' + S.length;
      $('.t-st-prompt', box).innerHTML = codeLines(s.prompt);
      $('.t-st-q', box).innerHTML = s.q || d.q || 'What happens?';
      $$('i', dots).forEach(function (dt, k) { dt.className = k === i ? 'cur' : (ans[k] !== undefined ? 'ans' : ''); });
      var chips = $('.t-pchips', box);
      chips.innerHTML = '';
      s.options.forEach(function (o, oi) {
        var c = el('button', 't-pchip', esc(o)); c.type = 'button';
        if (ans[i] !== undefined) {
          c.disabled = true;
          if (oi === s.a) c.classList.add('right'); else if (oi === ans[i]) c.classList.add('wrong');
        }
        c.addEventListener('click', function () { answer(oi); });
        chips.appendChild(c);
      });
      var out = $('.t-out', box);
      if (ans[i] === undefined) out.classList.remove('show');
      else {
        $('.t-st-print', box).innerHTML = codeLines(s.out);
        var ok = ans[i] === s.a, f = $('.t-fb', out);
        f.className = 't-fb show ' + (ok ? 'ok' : 'bad');
        f.innerHTML = (ok ? '✓ Spot on! ' : '✗ You picked <b>' + esc(s.options[ans[i]]) + '</b>. ') + s.why;
        out.classList.add('show');
      }
      $('.t-st-prev', box).disabled = i === 0;
      $('.t-st-next', box).textContent = i === S.length - 1 ? 'Back to start ↺' : 'Next →';
    }
    function answer(oi) {
      if (ans[i] !== undefined) return;
      ans[i] = oi; render();
      if (Object.keys(ans).length === S.length) markDone(key);
    }
    $('.t-st-prev', box).addEventListener('click', function () { if (i > 0) { i--; render(); } });
    $('.t-st-next', box).addEventListener('click', function () { i = (i + 1) % S.length; render(); });
    render();
  };

  /* Matching: drop-downs with right/wrong feedback, a hint for each wrong row,
     a running score and a reset button. mode 'check' waits for a Check button. */
  BUILD.match = function (m, d, key) {
    header(m, d);
    if (d.html) m.appendChild(el('div', 't-match-body', d.html));
    if (d.ask) m.appendChild(el('div', 't-ask', d.ask));
    var box = el('div', 't-match'), row = el('div', 't-row'), fb = fbBox();
    var score = el('span', 't-score'); score.setAttribute('aria-live', 'polite');
    var check = d.mode === 'check';
    var checkBtn = el('button', 't-btn', d.checkLabel || 'Check my answers'); checkBtn.type = 'button';
    var reset = el('button', 't-btn ghost', '↺ Start again'); reset.type = 'button';
    if (check) row.appendChild(checkBtn);
    row.appendChild(score); row.appendChild(reset);
    m.appendChild(box); m.appendChild(row); m.appendChild(fb);
    function build() {
      box.innerHTML = '';
      d.items.forEach(function (it, i) {
        var opts = it.options || d.options;
        var r = el('div', 't-mrow');
        r.setAttribute('data-i', i);
        r.innerHTML = '<span class="val">' + it.v + '</span>' +
          '<select class="t-sel" aria-label="' + esc(it.label || el('div', '', it.v).textContent) + '"><option value="">' + (d.placeholder || 'Choose…') + '</option>' +
          opts.map(function (o) { return '<option value="' + esc(o) + '">' + esc(o) + '</option>'; }).join('') + '</select>' +
          '<span class="st" aria-hidden="true"></span><span class="hint"></span>';
        if (!check) r.querySelector('select').addEventListener('change', judgeAll);
        box.appendChild(r);
      });
      score.textContent = check ? '' : '0 of ' + d.items.length + ' correct';
      fb.className = 't-fb';
    }
    function judge(r, it) {
      var v = r.querySelector('select').value, st = r.querySelector('.st'), hint = r.querySelector('.hint');
      r.classList.remove('right', 'wrong');
      if (!v) { st.textContent = ''; hint.textContent = ''; return null; }
      var ok = v === it.a;
      r.classList.add(ok ? 'right' : 'wrong');
      st.textContent = ok ? '✓' : '✗';
      hint.innerHTML = ok ? ('Correct! ' + it.why) : ('Hint: ' + it.hint);
      return ok;
    }
    function judgeAll() {
      var right = 0, answered = 0;
      $$('.t-mrow', box).forEach(function (r) {
        var res = judge(r, d.items[+r.getAttribute('data-i')]);
        if (res !== null) answered++;
        if (res) right++;
      });
      score.textContent = right + ' of ' + d.items.length + ' correct';
      if (right === d.items.length) {
        fb.className = 't-fb show ok';
        fb.innerHTML = '🎉 ' + (d.doneText || 'All correct!');
        markDone(key);
      } else if (answered === d.items.length || check) {
        fb.className = 't-fb show ' + (check && answered < d.items.length ? 'info' : 'bad');
        fb.innerHTML = check && answered < d.items.length ? 'Choose an answer for every row, then check again.' : 'Good try! Read the hints on the red rows, change your answers and check again.';
      } else fb.className = 't-fb';
    }
    checkBtn.addEventListener('click', judgeAll);
    reset.addEventListener('click', build);
    build();
  };

  /* Final scored quiz: pass mark, unanswered warning, explanation for every
     question, score ring, pass/fail message, review links and retry. */
  BUILD.quiz = function (m, d, key) {
    header(m, d);
    var Q = d.questions, PASS = d.pass || Math.ceil(Q.length * 0.7), picks = {}, submitted = false;
    var res = el('div', 't-result'); res.setAttribute('aria-live', 'polite');
    var list = el('div', 't-quiz'), warnBox = el('div', 't-fb bad'); warnBox.setAttribute('aria-live', 'polite');
    var row = el('div', 't-row');
    var submit = el('button', 't-btn t-quiz-submit', 'Submit answers'); submit.type = 'button';
    var retry = el('button', 't-btn ghost t-hide', '↺ Try the quiz again'); retry.type = 'button';
    row.appendChild(submit); row.appendChild(retry);
    m.appendChild(res); m.appendChild(list); m.appendChild(warnBox); m.appendChild(row);
    function render() {
      list.innerHTML = '';
      Q.forEach(function (item, qi) {
        var q = el('div', 't-q');
        q.innerHTML = '<div class="t-q-n">Question ' + (qi + 1) + ' of ' + Q.length + '</div><div class="t-q-t">' + item.q + '</div>' +
          '<div class="t-opts" role="group" aria-label="Question ' + (qi + 1) + '">' + item.o.map(function (o, oi) {
            return '<button type="button" class="t-opt" data-q="' + qi + '" data-o="' + oi + '" aria-pressed="false"><span class="lt">' + LETTERS[oi] + '</span><span>' + o + '</span></button>';
          }).join('') + '</div><div class="t-fb" aria-live="polite"></div>';
        list.appendChild(q);
      });
      $$('.t-opt', list).forEach(function (b) {
        b.addEventListener('click', function () {
          if (submitted) return;
          var qi = +b.getAttribute('data-q');
          picks[qi] = +b.getAttribute('data-o');
          $$('.t-opt[data-q="' + qi + '"]', list).forEach(function (x) { x.classList.remove('sel'); x.setAttribute('aria-pressed', 'false'); });
          b.classList.add('sel'); b.setAttribute('aria-pressed', 'true');
          warnBox.className = 't-fb bad';
        });
      });
    }
    submit.addEventListener('click', function () {
      var missing = [];
      Q.forEach(function (_, i) { if (!(i in picks)) missing.push(i + 1); });
      if (missing.length) {
        warnBox.className = 't-fb bad show';
        warnBox.innerHTML = 'Please answer every question first. Still unanswered: <b>' + missing.join(', ') + '</b>.';
        return;
      }
      submitted = true;
      var score = 0, review = {};
      $$('.t-q', list).forEach(function (qd, qi) {
        var item = Q[qi], pick = picks[qi], ok = pick === item.a;
        if (ok) score++; else if (item.review) review[item.review] = true;
        $$('.t-opt', qd).forEach(function (b) {
          var oi = +b.getAttribute('data-o');
          b.disabled = true; b.classList.remove('sel');
          if (oi === item.a) b.classList.add('right'); else if (oi === pick) b.classList.add('wrong');
        });
        var f = qd.querySelector('.t-fb');
        f.className = 't-fb show ' + (ok ? 'ok' : 'bad');
        f.innerHTML = (ok ? '✓ Correct. ' : '✗ Not quite. The right answer is <b>' + LETTERS[item.a] + '</b>. ') + item.why;
      });
      var pass = score >= PASS, pct = Math.round(score / Q.length * 100);
      var links = Object.keys(review).map(function (id) {
        var i = slideIndex(id);
        return '<a class="t-link" href="#' + esc(id) + '">' + (i >= 0 ? esc(defs[i].label) : esc(id)) + '</a>';
      });
      res.className = 't-result show ' + (pass ? 'pass' : 'fail');
      res.innerHTML = '<div class="t-ring" style="--pct:' + pct + '%"><span>' + score + '/' + Q.length + '</span></div>' +
        '<div class="big">' + (pass ? 'You passed! 🎉' : 'Not yet. Keep going! 💪') + '</div>' +
        '<p class="t-rp">' + (pass
          ? (score === Q.length ? 'A perfect score! Excellent work.' : 'Great job. You scored ' + pct + '%. Read the feedback below to learn from any mistakes.')
          : 'You scored ' + score + ' out of ' + Q.length + '. You need ' + PASS + ' to pass. Read the feedback under each question, then try again.') + '</p>' +
        (links.length ? '<p class="t-rp">📖 Worth a quick review: ' + links.join(', ') + '</p>' : '');
      markDone(key);
      submit.classList.add('t-hide');
      retry.classList.remove('t-hide');
      res.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    });
    retry.addEventListener('click', function () {
      picks = {}; submitted = false;
      res.className = 't-result';
      retry.classList.add('t-hide');
      submit.classList.remove('t-hide');
      render();
      m.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    });
    render();
  };

  /* Learning goals: each goal ticks itself when its activity is finished. */
  function buildGoals(m) {
    var box = el('div', 't-goals');
    (L.goals || []).forEach(function (g) {
      var d = el('div', 't-goal', '<span class="t-tick" aria-hidden="true">✓</span><div>' + g.t + (g.sub ? '<small>' + g.sub + '</small>' : '') + '</div>');
      if (g.act) d.setAttribute('data-for', g.act);
      if (g.id) d.id = g.id;
      box.appendChild(d);
    });
    m.appendChild(box);
  }

  mounts.forEach(function (m) {
    var k = m.getAttribute('data-act');
    if (k === 'goals') { buildGoals(m); return; }
    var d = L.activities && L.activities[k];
    if (!d) return;
    if (!BUILD[d.type]) { if (window.console) console.warn('teacher: unknown activity type', d.type); return; }
    BUILD[d.type](m, d, k);
  });

  /* lesson-complete banner on the last slide */
  if (L.doneText) {
    var banner = el('div', 't-done', L.doneText);
    banner.setAttribute('role', 'status');
    var last = slides[slides.length - 1];
    last.appendChild(banner);
  }

  /* ---------- start ---------- */
  slides[0].classList.add('t-cur');
  placeDock();
  updateProgress();
  updateNav();
})();
