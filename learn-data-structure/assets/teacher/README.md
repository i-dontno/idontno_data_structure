# Teacher engine: adding it to a lesson

The engine ([`teacher.js`](teacher.js) + [`teacher.css`](teacher.css)) is shared by every lesson and contains no lesson content. Each lesson provides one data file, `lessons/<slug>/teacher.js`. The engine reads that file and adds:

* slide mode (one section at a time), step buttons, Back / Next, ← → keys, *Show all slides*, *Fullscreen*
* the progress bar ("X of N activities") and learning goals that tick themselves
* activities: warm-up, accordion, hotspots, predict-then-reveal, matching, final quiz, apply-it
* **Listen / Pause / Resume / Start over** with a teacher-style spoken explanation, a caption bar, and on-screen pen marks timed to the voice

[`lessons/stack/`](../../lessons/stack/) is a complete working example. Copy that folder when you start a new lesson.

---

## 1. How a lesson is built (template approach)

Every lesson page is **generated**. Never edit `learn-data-structure/<slug>.html` by hand: it is rebuilt from these parts.

```
learn-data-structure/
  templates/lesson.html      the page structure for EVERY lesson (header, sidebar, crumb, footer, script order)
  assets/data.js             course outline: lesson titles, order, modules (sidebar, crumb, prev/next come from here)
  assets/lesson/lesson.css   styles shared by every lesson (cards, tables, boxes, code, labs, buttons)
  assets/teacher/            this engine (teacher.js + teacher.css)
  assets/theme/              colours and fonts
  lessons/<slug>/
    lesson.json              {"root": "dsa-xx"}: id of the lesson's root element
    content.html             the slides: <section class="sec page" id="…"> … </section>
    style.css                styles ONLY this lesson needs (its special drawings, labs)
    script.js                this lesson's own visualisers and labs (optional, may be empty)
    teacher.js               slides list, goals, activities, quiz and teacher explanations
```

```
python tools/build.py        # writes <slug>.html for the site and dist/blogger/<slug>.html
```

**To add a lesson:** add it to `assets/data.js`, create `lessons/<slug>/` with the five files above, and run the build. **To change the design of every lesson:** edit `templates/lesson.html` or `assets/lesson/lesson.css` once, then rebuild.

### Writing `content.html`

```html
<section class="sec page" id="xx-s1">
  <div class="sec-head"><div class="sec-num">1</div><h2>…</h2></div>
  …content…
  <div class="t-act" data-act="lifo"></div>      <!-- an activity is built here -->
</section>
```

* **Every slide** is a `<section class="sec page">` with an `id`. The Listen button goes into its `.sec-head`. A slide without one gets a small header row.
* Give new slides (warm-up, goals, quiz, use-it) an eyebrow: `<p class="t-eyebrow">Warm-up · not scored</p>`.
* Put `<div data-act="goals"></div>` on the goals slide.
* Buttons with `data-go="slide-id"` jump to that slide (used on the Home overview).
* The template wraps the content in `<div id="<root>" class="dsa">`. Shared styles use `.dsa`; a lesson's own `style.css` may use `#<root>`.

## 2. The teacher data (`lessons/<slug>/teacher.js`)

```js
(window.IDN_TEACH = window.IDN_TEACH || {}).lesson = {
  root: 'dsa-xx',                       // id of the lesson root element
  slides: [                             // in order
    { id: 'xx-home', label: 'Home', badge: '⌂' },
    { id: 'xx-warm', label: 'Warm-up', badge: '★', task: 'warm' },   // task = activity on this slide
    { id: 'xx-s1',   label: 'What is it', task: 'lifo' },            // badge defaults to the .sec-num
    …
  ],
  goals: [ { act: 'lifo', t: 'Explain <b>LIFO</b> …', sub: 'Ticks when …' }, … ],
  doneText: '🏁 Lesson complete! …',    // banner on the last slide when every activity is done
  activities: { warm: {…}, lifo: {…}, … },
  explain: { 'xx-home': [ … ], 'xx-s1': [ … ], … }
};
```

`LOCK_NEXT: true` on the lesson object, or `window.IDN_TEACH = {config: {LOCK_NEXT: true}}` before the data file, makes each slide's `task` compulsory before **Next** works. The default is `false`: no slide is locked.

### Activities

Every activity accepts `title`, `tag` (small label), `intro` and `gateMsg` (the hint shown when `LOCK_NEXT` is on). HTML is allowed in all text.

| type | fields | done when |
|---|---|---|
| `warmup` (not scored) | `q`, `options: [{t, ok, why}]`, optional `html` | the right option is picked (wrong ones can be retried) |
| `accordion` | `cards: [{ico, title, sub, html}]` | every card has been opened |
| `hotspots` | `items: [{em, label, pills, title, html}]`, `empty` | every item has been opened |
| `predict` | `steps: [{prompt: [lines], q, options, a, out: [lines], why}]` | every step has been guessed |
| `match` | `items: [{v, a, why, hint, options?}]`, `options`, `placeholder`, `doneText`; `mode: 'check'` adds a Check button (use it for *apply-it*) | every row is right |
| `quiz` | `pass`, `questions: [{q, o: [4 options], a, why, review: 'slide-id'}]` | it is submitted |

`prompt` and `out` lines are strings, or `['text', 'c']` for a comment line and `['text', 'err']` for an error line. `a` is the index of the right option. For `match`, `a` is the option text.

## 3. Writing the teacher explanation

Each slide's explanation is a list of sentences. A sentence is a plain string, or an array of the sentence followed by **actions** that run when that sentence starts:

```js
"Plain sentence."
["Sentence with actions.", {c: '#xx-s1 .box.def'}, {n: 'note text', at: '#xx-fig1', p: 'right'}]
```

| action | what it does |
|---|---|
| `{c: sel}` / `{u: sel}` / `{b: sel}` | red-pen circle / underline / rough box, drawn by hand |
| `{h: sel}` | highlighter. Add `line: 3` or `line: [3, 5]` to highlight lines of a `<pre>` |
| `{n: 'text', at: sel, p: 'right'}` | sticky note that types itself. `p`: `right`, `below`, `above`, `tr` (top-right inside), `br` (bottom-right inside). If there is no room on the right, it moves below |
| `{wt: 'title'}` / `{w: 'text'}` | write a title / a line on the chalkboard under the slide heading |
| `{acc: n}` / `{hs: n}` | open accordion card *n* / hotspot *n* on this slide |
| `{tab: sel}` | click a tab button first (so the marks can reach content inside that tab) |
| `{keep: 1}` | keep the previous marks (otherwise a sentence with marks clears the old ones) |

Selectors are looked up inside the current slide first, then the whole lesson. A selector that matches nothing logs `teacher: nothing to mark at …` in the console, and the test suite fails on it.

Don't count a slide's own children with `:nth-child()`: the engine adds the Listen bar and the chalkboard inside the slide, which changes those numbers while the explanation plays. Anchor on headings instead, for example `#xx-s2 > h3:nth-of-type(3) + p + .code-wrap` or `#xx-s4 > .typ-grp + .op + .op`. Inside a table, list or grid, `:nth-child()` is fine. For the same reason, don't start a selector from the slide heading (`.sec-head + …`): the Listen bar is inserted right after it.

**How to write it:**

* **Teach the idea; don't read the slide.** Use everyday Indian examples: kitchen jars, train coaches, a phone's contacts app, attendance registers, a tiffin box, an auto rickshaw. Then tell the student what to do on the slide.
* **Write for the ear.** Use short sentences and no abbreviations. Spell out symbols and numbers ("top equals minus one", "O of n", "square brackets", "s t r").
* **Never reveal quiz or practice answers.** Give clues ("ask yourself: does it touch only the top?"), not answers.
* Keep explanations between 8 and 18 sentences per slide.

## 4. Build and test

```
python tools/build.py              # contrast check + dist/blogger/<slug>.html for every lesson with a data file
python tests/test_lessons.py --lesson xx
```

The test plays every sentence of every slide with a mocked voice. It checks the marks against their targets, exercises pause, resume, start over and every activity, and repeats the checks on a 360 px phone, on the Blogger export and in all three themes. Screenshots go to `tests/screenshots/`.

## Voice notes

* Voices are ranked Natural/Neural → Online/Premium → Google. Within each group the order is en-IN → en-GB → en-US. Students can pick another voice; the choice is remembered on that device.
* On a device with no speech engine, the button says **Explain**. The captions and pen marks then play silently, timed to the length of each sentence.
* The best voices are the "Natural" ones in Microsoft Edge (for example *Microsoft Neerja Online (Natural)*). Chrome on Android uses Google's voices.
