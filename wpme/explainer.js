/* ==========================================================================
   WORD POWER TRAINER: the explainer (a teacher's voice with captions)
   --------------------------------------------------------------------------
   * "Explain this root": a script made automatically from the chapter data
     (chapter-3.js, chapter-4.js, ...), so new chapters need no extra work.
   * WPX.run(items, owner) plays any list of sentences; the tab guides use it too.
     An item is { t: caption, say: spoken text (default t), el: () => element to
     highlight, rate: speed multiplier }.
   Voices: the same ranking and remembered choice as the course lessons
   (localStorage "teacher-voice"). Without speech, captions play on a timer.
   Colours come from the page variables, which come from the site theme.
   ========================================================================== */
(function () {
  'use strict';
  var TTS = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance !== 'undefined';
  var reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var VOICE_KEY = 'teacher-voice', RATE_KEY = 'wpx-rate';
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k) || ''; localStorage.setItem(k, v); } catch (e) { return ''; } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------------- the caption bar ---------------- */
  var bar = document.createElement('div');
  bar.id = 'xbar'; bar.hidden = true;
  bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Explainer');
  bar.innerHTML =
    '<p class="xcap" aria-live="polite"><span class="xico" aria-hidden="true">👩‍🏫</span><span class="xtext"></span></p>' +
    '<div class="xctl">' +
      '<button type="button" class="xpause">Pause</button>' +
      '<button type="button" class="xstop">Stop</button>' +
      (TTS ? '<label class="xvoice">Voice <select aria-label="Choose a voice"><option value="">Auto (best available)</option></select></label>' : '') +
      '<label>Speed <select class="xrate" aria-label="Speaking speed"><option value="0.8">Slow</option><option value="1">Normal</option><option value="1.2">Fast</option></select></label>' +
    '</div>';
  document.body.appendChild(bar);
  var capText = bar.querySelector('.xtext'), btnPause = bar.querySelector('.xpause'), btnStop = bar.querySelector('.xstop');
  var rateSel = bar.querySelector('.xrate');
  var rate = parseFloat(store(RATE_KEY)) || 1;
  rateSel.value = String(rate);
  if (rateSel.value !== String(rate)) { rate = 1; rateSel.value = '1'; }
  rateSel.addEventListener('change', function () { rate = parseFloat(rateSel.value) || 1; store(RATE_KEY, String(rate)); });

  /* ---------------- voices (same ranking as the lessons) ---------------- */
  var voice = null;
  if (TTS) {
    var voiceSel = bar.querySelector('.xvoice select'), voiceWrap = bar.querySelector('.xvoice');
    var score = function (v) {
      var lang = (v.lang || '').replace('_', '-').toLowerCase(), s = 0;
      if (/natural|neural/i.test(v.name)) s += 100;
      else if (/online|premium|enhanced/i.test(v.name)) s += 70;
      else if (/google/i.test(v.name)) s += 50;
      if (lang.indexOf('en-in') === 0) s += 30; else if (lang.indexOf('en-gb') === 0) s += 15; else if (lang.indexOf('en-us') === 0) s += 10;
      return s;
    };
    var pickVoice = function () {
      var vs = (speechSynthesis.getVoices() || []).filter(function (v) { return (v.lang || '').toLowerCase().indexOf('en') === 0; })
        .sort(function (a, b) { return score(b) - score(a); });
      if (!vs.length) { voiceWrap.hidden = true; voice = null; return; }
      voiceWrap.hidden = false;
      voiceSel.innerHTML = '<option value="">Auto (best available)</option>' + vs.map(function (v) {
        return '<option value="' + esc(v.name) + '">' + (/natural|neural|online|premium|enhanced|google/i.test(v.name) ? '★ ' : '') + esc(v.name) + ' (' + esc(v.lang) + ')</option>';
      }).join('');
      var saved = store(VOICE_KEY), chosen = null;
      vs.forEach(function (v) { if (v.name === saved) chosen = v; });
      if (chosen) voiceSel.value = saved;
      voice = chosen || vs[0];
    };
    voiceSel.addEventListener('change', function () { store(VOICE_KEY, voiceSel.value); pickVoice(); });
    pickVoice();
    if (speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', pickVoice);
    window.addEventListener('beforeunload', function () { speechSynthesis.cancel(); });
  }

  /* ---------------- the player ---------------- */
  var P = { items: null, i: 0, token: 0, playing: false, owner: null, onend: null, hl: null };
  function highlight(el) {
    if (P.hl && P.hl !== el) P.hl.classList.remove('x-on');
    P.hl = el || null;
    if (!el) return;
    el.classList.add('x-on');
    var r = el.getBoundingClientRect(), bottom = window.innerHeight - (bar.hidden ? 0 : bar.offsetHeight) - 16;
    if (r.top < 70 || r.bottom > bottom) el.scrollIntoView({ block: 'center', behavior: reduced ? 'auto' : 'smooth' });
  }
  function ownerLabel(state) {
    var b = P.owner; if (!b || !b.isConnected) return;
    b.classList.toggle('on', state !== 'idle');
    b.setAttribute('aria-pressed', state === 'playing' ? 'true' : 'false');
    var word = state === 'playing' ? '⏸ Pause' : '▶ Resume';
    if (state === 'idle') b.innerHTML = b.dataset.label;
    else if (b.dataset.pre) b.innerHTML = esc(b.dataset.pre) + '<b>' + word + '</b>';
    else b.textContent = word;
  }
  function speak(item, done) {
    var text = item.say || item.t, fired = false, wd = null, r = rate * (item.rate || 1);
    function finish() { if (fired) return; fired = true; clearTimeout(wd); done(); }
    var est = text.length * 70 / r;
    if (!TTS) { wd = setTimeout(finish, Math.max(1800, est)); return; }     // no speech: captions only
    var u = new SpeechSynthesisUtterance(text);
    if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = 'en-IN';
    u.rate = r; u.onend = finish; u.onerror = finish;
    P.u = u;                                                                  // keep a reference so the browser doesn't drop it
    speechSynthesis.speak(u);
    wd = setTimeout(finish, est * 2.5 + 6000);                                // watchdog in case "end" never fires
  }
  function step() {
    var my = P.token;
    if (P.i >= P.items.length) { finish(); return; }
    var item = P.items[P.i], el = item.el ? item.el() : null;
    if (item.el && !el) {
      if (item.skip) { P.i += 1; step(); return; }                            // guide: that part is not on screen now
      stop(); return;                                                         // root: the page changed under us, stop quietly
    }
    capText.textContent = item.t;
    highlight(el);
    speak(item, function () {
      if (my !== P.token) return;
      P.i += 1;
      setTimeout(function () { if (my === P.token) step(); }, 250);
    });
  }
  function halt() { P.token += 1; if (TTS) speechSynthesis.cancel(); }
  function run(items, owner, onend) {
    halt(); ownerLabel('idle');
    P.items = items; P.i = 0; P.owner = owner || null; P.onend = onend || null; P.playing = true;
    bar.hidden = false; btnPause.textContent = 'Pause';
    ownerLabel('playing'); step();
  }
  function pause() {
    if (!P.playing) return;
    halt(); P.playing = false; btnPause.textContent = 'Resume'; ownerLabel('paused');
  }
  function resume() {
    if (P.playing || !P.items) return;
    P.playing = true; btnPause.textContent = 'Pause'; ownerLabel('playing'); P.token += 1; step();
  }
  function stop() {
    halt(); P.playing = false; ownerLabel('idle');
    highlight(null); P.items = null; P.owner = null; bar.hidden = true;
  }
  function finish() {
    var cb = P.onend; P.playing = false; ownerLabel('idle'); highlight(null);
    capText.textContent = '✓ Finished. Press the button again to hear it once more.';
    btnPause.textContent = 'Play again'; P.i = 0; P.done = true;
    if (cb) cb();
  }
  btnPause.addEventListener('click', function () {
    if (P.done) { P.done = false; resume(); return; }
    if (P.playing) pause(); else resume();
  });
  btnStop.addEventListener('click', stop);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !bar.hidden) stop(); });
  // another view, or the page's own pronunciation button, ends the explanation
  window.addEventListener('hashchange', stop);
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-say]')) stop(); }, true);

  /* ---------------- "Explain this root": the script comes from the data ---------------- */
  function chapters() { return window.WPT_CHAPTERS || []; }
  // a root is named "chapter:id", because the same root can appear in two chapters with different words
  function findRoot(key) {
    var k = String(key).split(':'), ch = k[0], id = k.slice(1).join(':'), out = null;
    chapters().forEach(function (c) {
      if (String(c.chapter) !== ch) return;
      c.roots.forEach(function (r) { if (r.id === id) out = { c: c, r: r, words: c.words.filter(function (w) { return w.r === id; }) }; });
    });
    return out;
  }
  // text that reads well aloud: "paidos (ped-)" -> "paidos, also written ped", "a · b" -> "a and b", "x = y" -> "x means y"
  function speakable(s) {
    return String(s).replace(/\(([^)]*?)-?\)/g, ', also written $1,').replace(/\s*·\s*/g, ', and ').replace(/\s*\+\s*/g, ' plus ')
      .replace(/\s*=\s*/g, ' means ').replace(/(^|\s)-(\w)/g, '$1$2').replace(/\s+,/g, ',').replace(/,\s*$/, '');
  }
  function article(w) { return /^[aeiou]/i.test(w) ? 'an ' + w : 'a ' + w; }
  function rootScript(key) {
    var R = findRoot(key); if (!R) return [];
    var r = R.r, ws = R.words, n = ws.length;
    var sel = function (q) { return function () { return document.querySelector(q); }; };
    var rootSel = 'details.root[data-root="' + key + '"]';
    var head = sel(rootSel + ' > summary');
    var items = [
      { t: 'The root “' + r.root + '” comes from ' + r.lang + '. It means “' + r.mean + '”.',
        say: 'The root ' + speakable(r.root) + ' comes from ' + r.lang + '. It means ' + speakable(r.mean) + '.', el: head }
    ];
    if (r.extra) items.push({ t: 'Also useful here: ' + r.extra + '.', say: 'Also useful here: ' + speakable(r.extra) + '.', el: head });
    items.push({ t: 'This root gives us ' + n + ' word' + (n === 1 ? '' : 's') + '. Let us look at each one.', el: head });
    ws.forEach(function (w, k) {
      var card = sel(rootSel + ' .w[data-w="' + w.w.replace(/"/g, '\\"') + '"]');
      var tags = w.core ? ' It is a key word, so learn it first.' : w.teaser ? ' It is a bonus word.' : '';
      items.push({ t: (k + 1) + '. ' + w.w + ' · ' + w.p, say: w.w + '.', el: card, rate: 0.85 });
      items.push({ t: w.w + ' is ' + article(w.pos) + '.' + tags, el: card });
      items.push({ t: 'It means: ' + w.d, el: card });
      if (w.x) items.push({ t: 'For example: ' + w.x, el: card });
      if (w.parts && w.parts !== w.r) items.push({ t: 'Its parts: ' + w.parts + '.', say: 'Its parts: ' + speakable(w.parts) + '.', el: card });
    });
    items.push({ t: 'That was all ' + n + ' word' + (n === 1 ? '' : 's') + ' from “' + r.root + '”. Press the speaker button on any word to hear it again, or Start reviewing to practise them.',
      say: 'That was all ' + n + ' words from ' + speakable(r.root) + '. Press the speaker button on any word to hear it again, or Start reviewing to practise them.', el: head });
    return items;
  }
  /* ---------------- tab guides: how to use each tab ----------------
     Each sentence names the element it explains. A sentence whose element is not on
     screen when its turn comes (say, the grade buttons before a card is turned) is
     skipped, so one guide fits every state of the tab. */
  var GUIDES = {
    learn: [
      ['This is the Learn tab. Here you learn new words through their roots.', '#nav a[href="#learn"]'],
      ['A root is a small word part from Latin or Greek. It is like the Sanskrit roots inside many Hindi and Marathi words: learn one root, and you can guess a whole family of words.', null],
      ['At the top is the word of the day. It changes every day, so come back tomorrow for a new one.', '.wotd'],
      ['Choose a chapter here, or All chapters.', 'main .pick'],
      ['Each row is one root, with its meaning. Click a row to open it and see the words made from it.', 'details.root > summary'],
      ['Inside an open root, press Explain this root, and I will go through every word with you, one by one.', 'details.root[open] [data-explain]'],
      ['On every word, the speaker button says the word aloud, and the bookmark saves it to your list in the Archive.', 'details.root[open] .w .acts'],
      ['The small dot shows your progress with that word: a filled dot means you are learning it, and a green dot means you have mastered it.', 'details.root[open] .w .dot'],
      ['When you have read a few roots, press Start reviewing to practise the words.', '[data-go="review"]']
    ],
    review: [
      ['This is the Review tab. It shows you one word card at a time.', '#card'],
      ['Look at the word, and say its meaning to yourself before you turn the card.', '#card'],
      ['Then press Show meaning. You can also tap the card, or press the space bar.', '[data-act="flip"]'],
      ['Now be honest with yourself: press Didn’t know, Almost, or Knew it.', '[data-grade]'],
      ['Words you know come back after longer and longer gaps: one day, then three, then seven, and more. Words you miss come back in a minute.', '.kbd'],
      ['This is called spaced repetition. It is how good students revise for board exams: a little every day, instead of everything the night before.', null],
      ['Right now, no card is due for review.', '.q h3'],
      ['You can learn ten new words from the chapter you chose.', '[data-act="fresh"]'],
      ['Or practise the words you have already started.', '[data-act="newround"]']
    ],
    quiz: [
      ['The Quiz tab tests you with ten questions on the chapter you choose.', 'main .chap'],
      ['Choose the chapter here.', 'main .pick'],
      ['There are four kinds of question: the word for a meaning, the meaning for a word, what a root means, and words that are easy to mix up.', '.q .note'],
      ['Press Start quiz when you are ready. Your scores are saved on the Progress tab.', '[data-act="startquiz"]'],
      ['Read the question here.', '.q .prompt'],
      ['Then choose one answer. The right answer turns green.', '.q .opts'],
      ['This bar shows how many questions you have finished.', '.q .bar'],
      ['Press this button to go on.', '[data-act="nextq"]'],
      ['Here is your score. Above eighty percent is excellent; otherwise, spend a round on Review and try again.', '.q .stat']
    ],
    archive: [
      ['The Archive lists every word, from A to Z.', 'main .chap'],
      ['Search by a word, a meaning, or a root. For example, type heart to find every word about the heart.', '#asearch'],
      ['Filter by chapter, and by stage: new, learning, mastered, or the words you bookmarked.', '.filters'],
      ['Jump straight to a letter here.', '#az'],
      ['Each row shows the word, how to say it, and its meaning, with the speaker and bookmark buttons.', '.arow'],
      ['Tip: before a test, filter by Bookmarked, and revise just the words you found hard.', '[data-st="bm"]']
    ],
    progress: [
      ['The Progress tab shows how far you have come.', 'main .chap'],
      ['These numbers show the words you have mastered and started, the cards due now, and your best quiz score.', '.stats'],
      ['A word counts as mastered once you recall it correctly four rounds in a row.', '.stats .stat'],
      ['These bars show how much of each chapter you have started.', '.crows'],
      ['And this table lists every word, with its stage, how often you reviewed it, and how often you missed it.', '.scroll'],
      ['If a word shows many misses, bookmark it, and give it extra time.', null]
    ]
  };
  function currentView() { var h = location.hash.slice(1); return GUIDES[h] ? h : 'learn'; }
  function guideScript(v) {
    var visible = function (q) {
      return function () {
        var all = document.querySelectorAll(q);
        for (var i = 0; i < all.length; i++) if (all[i].getClientRects().length) return all[i];
        return null;
      };
    };
    return (GUIDES[v] || []).map(function (g) { return g[1] ? { t: g[0], el: visible(g[1]), skip: true } : { t: g[0] }; });
  }

  function toggleOwn(b) {
    if (P.done) { P.done = false; resume(); } else if (P.playing) pause(); else resume();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-explain],[data-guide]'); if (!b) return;
    e.preventDefault();
    if (P.owner === b && P.items) { toggleOwn(b); return; }
    if (!b.dataset.label) b.dataset.label = b.innerHTML;
    P.done = false;
    run(b.hasAttribute('data-guide') ? guideScript(currentView()) : rootScript(b.dataset.explain), b);
  });

  window.WPX = { run: run, stop: stop, pause: pause, resume: resume, rootScript: rootScript, guideScript: guideScript, speakable: speakable };
})();
