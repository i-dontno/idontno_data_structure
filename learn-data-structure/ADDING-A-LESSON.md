# Adding a new lesson

This is the checklist for adding a lesson to **Learn Data Structures**. The lesson pages are generated, so you never write `<slug>.html` by hand. You write a small folder of parts, run the build, and run the tests.

The full format of the teacher data (activities, quiz, explanations, pen marks) is in [assets/teacher/README.md](assets/teacher/README.md). This file covers the steps and the rules that tie everything together.

---

## 1. Pick the names

| What | Rule | Example |
|---|---|---|
| **slug** | lowercase, hyphens, unique in the whole site; it becomes the file name | `tries` → `tries.html` |
| **root id** | `dsa-` + a short code, used once in the whole site | `dsa-tri` |
| **slide prefix** | the short code; every slide id starts with it | `tri-home`, `tri-s1`, `tri-quiz` |

## 2. Create the lesson folder

Copy a lesson that already uses the slide format, for example `lessons/stack/`, to `lessons/<slug>/`, then rewrite each file:

```
lessons/<slug>/
  content.html   the slides (HTML only, no <style> or <script>)
  style.css      styles used only by this lesson
  script.js      the lesson's own labs and visualisers (may be almost empty)
  teacher.js     slides list, goals, activities, quiz, teacher explanations
  lesson.json    {"root": "dsa-tri"}
```

### content.html

One `<section class="sec page" id="<prefix>-…">` per slide, in this order:

1. `<prefix>-home`: the hero (`<header class="hero">`) and the overview buttons (`<button class="ov" data-go="<prefix>-s1">`)
2. `<prefix>-warm`: the warm-up, an everyday Indian example, ending with `<div class="t-act" data-act="warm"></div>`
3. `<prefix>-goals`: `<div data-act="goals"></div>`
4. `<prefix>-s1` … `<prefix>-sN`: the teaching slides. Each starts with `<div class="sec-head"><div class="sec-num">1</div><div><h2>Title</h2></div></div>`. A slide with an activity ends with `<div class="t-act" data-act="<key>"></div>`
5. `<prefix>-quiz`: `<div data-act="quiz"></div>`
6. `<prefix>-apply`: the "Use it · real life" slide, an activity, a "Big idea" box and the key takeaways

Shared building blocks already styled in `assets/lesson/lesson.css` include `.grid2`, `.mini`, `.box.tip`, `.box.exam`, `.note`, `.wrap` tables, `pre` code blocks and `pre.out` output blocks. Use them before writing new CSS.

### style.css

* Scope every rule to the lesson: `#dsa-tri .my-thing { … }`.
* **No colour codes.** Use the theme roles only: `var(--theme-dark)`, `--theme-surface`, `--theme-soft`, `--theme-line`, `--theme-ink`, `--theme-muted`, `--theme-accent`, `--theme-ok`, `--theme-bad` and so on (see `assets/theme/theme.css`). The accent (yellow) is a fill colour: text on light backgrounds uses ink or dark.
* SVG attributes cannot read `var()`. Set `fill` and `stroke` through `style="fill:var(--theme-ok)"`, not `fill="…"`.
* Children of a CSS grid need `min-width:0`, or long text pushes the page sideways on phones.
* Don't style the teacher's own menus: write `select:not(.t-sel)`, never a bare `select`.

### script.js

* Wrap everything in a function and look things up inside the lesson root (`document.getElementById('dsa-tri')`).
* Never write `]]>` anywhere in the script, because it breaks the Blogger export. Write `a[b[i]] >` with a space.

### teacher.js

Follow [assets/teacher/README.md](assets/teacher/README.md). The house style every lesson follows:

* **Goals:** 4 to 6, each ticked by one activity.
* **Activities:** a warm-up (`warmup`), and on the teaching slides `match`, `predict`, `hotspots` or `accordion`.
* **Final quiz:** 10 questions, pass mark 7, each with `why` and a `review` slide id. Spread the right answers over A to D.
* **"Use it" slide:** a `match` with `mode: 'check'`.
* **Explanations:** an `explain` entry for **every** slide. Use simple English and everyday Indian examples (trains, cricket, the mela, the kirana shop). **Never give away an activity or quiz answer.**
* **Pen-mark selectors:**
  * Don't use `:nth-child` on a slide's own children, and don't start a selector from `.sec-head +`. The engine inserts the Listen bar and the chalkboard there.
  * Anchor on headings instead (`#tri-s2 > h3:nth-of-type(2) + p`), or on ids and classes.
  * Tables with `<thead>` count body rows from 1: `tbody tr:nth-child(1)`.

## 3. Add it to the course outline

Edit `assets/data.js` and add the lesson to the right module, in the order students should take it:

```json
{"slug": "tries", "title": "Tries",
 "summary": "One line for the course home and search.",
 "topics": ["Section titles and key terms, used by the search box"]}
```

This one entry feeds:
* the sidebar lesson list
* the search box
* the progress ring
* the "Lesson X of Y" breadcrumb
* the Previous/Next links

Lessons not written yet can be listed with `"soon": true`.

**Also add a card to the course home** (`learn-data-structure/index.html`), because its lesson cards are written by hand:
1. Copy one `<a class="idn-lcard" …>…</a>` inside the right module.
2. Change its `href`, `data-lesson`, title and summary.
3. Renumber the "Lesson N" labels of the cards that come after it.

The module counts and the progress ticks on that page update by themselves.

## 4. Build

```
python tools/build.py
```

This checks theme contrast and writes:
* `learn-data-structure/<slug>.html`, the site page
* `dist/blogger/<slug>.html`, one self-contained file to paste into Blogger (HTML view)

The build stops with a message if a template placeholder is missing or the script contains `]]>`.

## 5. Test

```
python tests/test_lessons.py --lesson <slug>
```

The test plays every explanation sentence and checks that every pen mark lands on its target. It also covers:
* every activity and the quiz, with right and wrong answers
* pause, resume and silent mode
* the 360 px phone layout
* the Blogger export
* all three themes
* the contrast check
* hex colours outside `theme.css`

Fix everything until it reports **0 failed**. Then open the page in a browser and look at every slide yourself: the tests can't judge whether something looks right.

Screenshots are saved in `tests/screenshots/`.

---

## Quick checklist

- [ ] slug, root id and slide prefix chosen, all unique
- [ ] `lessons/<slug>/` has all five files
- [ ] slides in order: home, warm, goals, s1…sN, quiz, apply
- [ ] no colour codes; SVG colours set through `style`
- [ ] no `]]>` in `script.js`
- [ ] `teacher.js`: 4–6 goals, 10-question quiz (pass 7), an explanation for every slide, no answers given away
- [ ] lesson added to `assets/data.js`
- [ ] lesson card added to the course home (`index.html`), later cards renumbered
- [ ] `python tools/build.py` runs cleanly
- [ ] `python tests/test_lessons.py --lesson <slug>`: 0 failed
- [ ] every slide checked by eye, on desktop and phone

> Word Power chapter lessons (in `wpme/`) are made differently: they are generated by `tools/wordpower.py` from the chapter data and a `notes.json`. See the comment at the top of that script.
