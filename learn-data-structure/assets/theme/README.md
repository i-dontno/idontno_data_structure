# Site theme

Every colour in the course is defined **once**, in [`theme.css`](theme.css). Pages, the teacher engine, the lesson visualisers and the Blogger exports all read these variables. No other file contains colour codes.

| Theme | Dark | Light | Accent | Text on accent |
|---|---|---|---|---|
| `northfall` (default) | `#2c3540` Storm Gray | `#dce7f0` Pale Style | `#ffd21f` Sun Yellow | `#2c3540` |
| `chalk-mint` | `#1e3a5f` | `#f6f4ee` | `#7fd8be` | `#1e3a5f` |
| `forest-lab` | `#1f3d36` | `#e6efe9` | `#f4b942` | `#1f3d36` |

| NorthFall | Chalk Mint | Forest Lab |
|---|---|---|
| ![NorthFall](screenshots/stack-northfall-teacher.png) | ![Chalk Mint](screenshots/stack-chalk-mint-teacher.png) | ![Forest Lab](screenshots/stack-forest-lab-teacher.png) |

## Switch the theme (one line)

1. Open [`theme-config.js`](theme-config.js) and change:
   ```js
   window.SITE_THEME = 'northfall';   // or 'chalk-mint', 'forest-lab', …
   ```
   Every page picks it up on the next reload.
2. Rebuild the Blogger exports so they use the new theme too:
   ```
   python tools/build.py
   ```

**Give one page its own theme:** put the attribute on that page's `<html>` tag, for example `<html lang="en" data-theme="forest-lab">`. The config leaves that page alone.

## Add a new theme

1. In `theme.css`, copy the `chalk-mint` block and rename it:
   ```css
   [data-theme="my-theme"] {
     --theme-dark: #……;       /* header, code, dark panels, headings */
     --theme-light: #……;      /* page background, soft cards */
     --theme-accent: #……;     /* buttons, progress bar, highlights */
     --theme-on-accent: #……;  /* text on the accent: must be dark */
     --theme-on-dark: #……;    /* text on dark panels */
   }
   ```
   Only list the variables you change. The rest come from the NorthFall block.
2. Don't set the *derived shades* (`--theme-soft`, `--theme-line`, `--theme-accent-2`, …). They are mixed automatically from your colours.
3. Set `SITE_THEME = 'my-theme'` in `theme-config.js`.
4. Run the contrast check and fix any warning it prints:
   ```
   python tools/build.py --check
   ```

## Readability rules

* Always put **dark text on the accent** colour (`--theme-on-accent`).
* **Never put accent-coloured text on a white or pale background.** On light backgrounds, use `--theme-dark` for text and the accent only for fills, borders and underlines.
* Body text must have a contrast of at least **4.5 : 1**. `tools/build.py` checks every text/background pair the site uses, in every theme, including dark text on the accent. It warns about any pair below 4.5 : 1 (`--strict` makes it fail instead). That check is why the two extra themes set a lighter `--code-comment`.

## The variables

| Variable | Used for |
|---|---|
| `--theme-dark`, `--theme-on-dark` | header, code blocks, chalkboard, dark panels, headings; text on them |
| `--theme-light`, `--theme-surface` | page background; white cards |
| `--theme-accent`, `--theme-on-accent` | buttons, progress, active steps, sticky notes; text on them |
| `--theme-ink`, `--theme-muted` | body text; secondary text |
| `--theme-ok` / `--theme-ok-bg`, `--theme-bad` / `--theme-bad-bg` | right / wrong feedback |
| `--theme-pen` | the teacher's red pen |
| `--code-number`, `--code-string`, `--code-keyword`, `--code-comment`, `--code-output`, `--code-error` | code colours on dark panels |
| `--font-body`, `--font-code`, `--font-hand`, `--radius` | fonts and corner radius |
| derived: `--theme-dark-2`, `--theme-dark-3`, `--theme-soft`, `--theme-line`, `--theme-accent-2`, `--theme-accent-soft`, `--theme-accent-edge`, `--theme-ok-edge`, `--theme-bad-edge`, `--theme-highlight`, `--theme-shadow`, `--theme-veil` | shades mixed from the colours above |

In CSS, write `color: var(--theme-dark)`. In JavaScript that sets colours (SVG drawings, inline styles), use the string `'var(--theme-…)'`, never a colour code. SVG attributes cannot read CSS variables, so set those values with `element.style.setProperty('fill', 'var(--theme-ok)')`. The stack lesson's `S()` helper does this for you.

The one exception is `assets/favicon.svg`. A browser-tab icon is a separate image file and cannot read the page's variables.
