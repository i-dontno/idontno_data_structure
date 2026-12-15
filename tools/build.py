#!/usr/bin/env python3
"""
Build paste-ready Blogger posts and check theme contrast.

    python tools/build.py            # contrast check + build dist/blogger/<slug>.html
    python tools/build.py --check    # contrast check only
    python tools/build.py --strict   # fail (exit 1) if any contrast pair is below 4.5:1

There are two courses (see COURSES): Learn Data Structures (learn-data-structure/)
and Word Power (wpme/). Every lesson that has a folder <course>/lessons/<slug>/ is built twice:
  1. <course>/<slug>.html, the site page: learn-data-structure/templates/lesson.html
     filled with the course outline (<course>/assets/data.js) and the lesson's parts
     (content.html, style.css, script.js, teacher.js, lesson.json)
  2. dist/blogger/[wpme/]<slug>.html, ONE self-contained paste-ready file:
  * <meta charset="utf-8">
  * one <style>: the active theme's variables (from SITE_THEME in theme-config.js),
    the shared lesson styles, the lesson's own styles, then the teacher styles
  * the lesson markup
  * one <script>, wrapped in //<![CDATA[ ... //]]>: the lesson's own script,
    its lesson data and the shared teacher engine
Change SITE_THEME, run this again, and every export is re-themed.
"""
import io
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
PROJECT = os.path.dirname(HERE)
SITE = os.path.join(PROJECT, 'learn-data-structure')
THEME_CSS = os.path.join(SITE, 'assets', 'theme', 'theme.css')
THEME_CFG = os.path.join(SITE, 'assets', 'theme', 'theme-config.js')
TEACHER_CSS = os.path.join(SITE, 'assets', 'teacher', 'teacher.css')
TEACHER_JS = os.path.join(SITE, 'assets', 'teacher', 'teacher.js')
LESSONS = os.path.join(SITE, 'lessons')
OUT = os.path.join(PROJECT, 'dist', 'blogger')

# Each course has its own folder, outline (assets/data.js), lessons/ and export folder.
# They all share the theme, lesson styles, teacher engine and site scripts in
# learn-data-structure/assets/ ("assets" is that folder, as seen from the course's pages).
COURSES = [
    {'id': 'ds', 'site': SITE, 'name': 'Learn Data Structures', 'assets': 'assets',
     'home': 'Course home', 'out': OUT},
    {'id': 'wp', 'site': os.path.join(PROJECT, 'wpme'), 'name': 'Word Power', 'assets': '../learn-data-structure/assets',
     'home': 'Word Power Trainer', 'out': os.path.join(OUT, 'wpme')},
]


def read(p):
    with io.open(p, encoding='utf-8') as f:
        return f.read()


def write(p, s):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with io.open(p, 'w', encoding='utf-8', newline='\n') as f:
        f.write(s)


# ----------------------------------------------------------------------------
# theme.css parsing
# ----------------------------------------------------------------------------
def strip_comments(css):
    return re.sub(r'/\*.*?\*/', '', css, flags=re.S)


def parse_theme(css):
    """Return (font_import, base_vars, {theme: overrides}, derived_vars, base_names)."""
    css = strip_comments(css)
    imp = re.search(r'@import\s+url\([^)]*\)\s*;', css)
    blocks = re.findall(r'([^{}]+)\{([^{}]*)\}', css[imp.end():] if imp else css)
    base, themes, derived, base_names = {}, {}, {}, []
    for sel, body in blocks:
        sel = ' '.join(sel.split())
        decls = dict((k.strip(), v.strip()) for k, v in re.findall(r'(--[\w-]+)\s*:\s*([^;]+);', body))
        names = re.findall(r'\[data-theme="([\w-]+)"\]', sel)
        if sel.startswith(':root') and names:           # the default theme block
            base.update(decls)
            base_names = names
        elif sel.startswith(':root') and '[data-theme]' in sel:   # derived shades
            derived.update(decls)
        elif names:
            for n in names:
                themes.setdefault(n, {}).update(decls)
    return (imp.group(0) if imp else ''), base, themes, derived, base_names


def site_theme():
    m = re.search(r"SITE_THEME\s*=\s*['\"]([\w-]+)['\"]", read(THEME_CFG))
    return m.group(1) if m else 'northfall'


def theme_vars(name, base, themes, derived, base_names):
    if name not in themes and name not in base_names:
        sys.exit('Unknown theme %r. Known: %s' % (name, ', '.join(base_names + sorted(themes))))
    v = dict(base)
    v.update(themes.get(name, {}))
    v.update(derived)
    return v


# ----------------------------------------------------------------------------
# colour maths (hex, var(), color-mix in srgb, transparent)
# ----------------------------------------------------------------------------
def hex_rgba(h):
    h = h.lstrip('#')
    if len(h) in (3, 4):
        h = ''.join(c * 2 for c in h)
    r, g, b = int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)
    a = int(h[6:8], 16) / 255 if len(h) == 8 else 1.0
    return (r, g, b, a)


def split_args(s):
    out, depth, cur = [], 0, ''
    for ch in s:
        if ch == '(':
            depth += 1
        elif ch == ')':
            depth -= 1
        if ch == ',' and depth == 0:
            out.append(cur.strip()); cur = ''
        else:
            cur += ch
    out.append(cur.strip())
    return out


def resolve(expr, v, depth=0):
    expr = expr.strip()
    if depth > 20:
        raise ValueError('variable loop at ' + expr)
    if expr.startswith('#'):
        return hex_rgba(expr)
    if expr == 'transparent':
        return (0, 0, 0, 0.0)
    m = re.fullmatch(r'var\(\s*(--[\w-]+)\s*\)', expr)
    if m:
        return resolve(v[m.group(1)], v, depth + 1)
    m = re.fullmatch(r'color-mix\(\s*in srgb\s*,(.*)\)', expr, flags=re.S)
    if m:
        a, b = split_args(m.group(1))

        def part(p):
            pm = re.fullmatch(r'(.*?)\s+([\d.]+)%', p)
            return (pm.group(1), float(pm.group(2)) / 100) if pm else (p, None)
        ca, pa = part(a)
        cb, pb = part(b)
        if pa is None and pb is None:
            pa = pb = 0.5
        elif pa is None:
            pa = 1 - pb
        elif pb is None:
            pb = 1 - pa
        A, B = resolve(ca, v, depth + 1), resolve(cb, v, depth + 1)
        alpha = A[3] * pa + B[3] * pb
        if alpha == 0:
            return (0, 0, 0, 0.0)
        rgb = tuple((A[i] * A[3] * pa + B[i] * B[3] * pb) / alpha for i in range(3))
        return (rgb[0], rgb[1], rgb[2], alpha)
    raise ValueError('cannot resolve colour: ' + expr)


def luminance(rgb):
    def ch(c):
        c = c / 255.0
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return 0.2126 * ch(rgb[0]) + 0.7152 * ch(rgb[1]) + 0.0722 * ch(rgb[2])


def contrast(fg, bg):
    l1, l2 = luminance(fg), luminance(bg)
    hi, lo = max(l1, l2), min(l1, l2)
    return (hi + 0.05) / (lo + 0.05)


def to_hex(c):
    return '#%02x%02x%02x' % tuple(int(round(x)) for x in c[:3])


# text colour, background colour: every pair the site actually uses for text
TEXT_PAIRS = [
    ('--theme-ink', '--theme-surface'), ('--theme-ink', '--theme-light'), ('--theme-ink', '--theme-soft'),
    ('--theme-dark', '--theme-surface'), ('--theme-dark', '--theme-light'), ('--theme-dark', '--theme-soft'),
    ('--theme-dark', '--theme-accent-soft'),
    ('--theme-muted', '--theme-surface'), ('--theme-muted', '--theme-light'), ('--theme-muted', '--theme-soft'),
    ('--theme-on-dark', '--theme-dark'), ('--theme-on-dark', '--theme-dark-2'),
    ('--theme-accent', '--theme-dark'), ('--theme-accent', '--theme-dark-2'),
    ('--theme-ok', '--theme-ok-bg'), ('--theme-bad', '--theme-bad-bg'),
    ('--theme-ok', '--theme-surface'), ('--theme-bad', '--theme-surface'),
    ('--theme-surface', '--theme-ok'), ('--theme-surface', '--theme-bad'),
    ('--code-number', '--theme-dark'), ('--code-string', '--theme-dark'), ('--code-keyword', '--theme-dark'),
    ('--code-comment', '--theme-dark'), ('--code-output', '--theme-dark'), ('--code-output', '--theme-dark-2'),
    ('--code-error', '--theme-dark'),
]
# dark text on the accent colour (buttons, progress, sticky notes, active steps)
ACCENT_PAIRS = [
    ('--theme-on-accent', '--theme-accent'), ('--theme-on-accent', '--theme-accent-2'),
    ('--theme-dark', '--theme-accent'), ('--theme-dark', '--theme-accent-2'),
]


def contrast_report(min_ratio=4.5):
    imp, base, themes, derived, base_names = parse_theme(read(THEME_CSS))
    names = base_names[:1] + sorted(themes)
    problems = []
    for name in names:
        v = theme_vars(name, base, themes, derived, base_names)
        for kind, pairs in (('text', TEXT_PAIRS), ('accent', ACCENT_PAIRS)):
            for fg, bg in pairs:
                F, B = resolve(v[fg], v), resolve(v[bg], v)
                r = contrast(F, B)
                if r < min_ratio:
                    problems.append('%-11s %-6s %s %s on %s %s = %.2f:1' % (name, kind, fg, to_hex(F), bg, to_hex(B), r))
    return names, problems


# ----------------------------------------------------------------------------
# Blogger export
# ----------------------------------------------------------------------------
def theme_block(name):
    imp, base, themes, derived, base_names = parse_theme(read(THEME_CSS))
    v = dict(base)
    v.update(themes.get(name, {}))
    if name not in themes and name not in base_names:
        sys.exit('Unknown theme %r' % name)
    css = imp + '\n/* theme: %s */\n:root{\n' % name
    css += ''.join('  %s: %s;\n' % (k, val) for k, val in v.items())
    css += '}\n:root{\n' + ''.join('  %s: %s;\n' % (k, val) for k, val in derived.items()) + '}\n'
    return css


# ----------------------------------------------------------------------------
# lessons built from the template
# ----------------------------------------------------------------------------
TEMPLATE = os.path.join(SITE, 'templates', 'lesson.html')
LESSON_CSS = os.path.join(SITE, 'assets', 'lesson', 'lesson.css')
DOT = '<span class="idn-dot"><svg viewBox="0 0 12 12"><path d="M2.5 6.2l2.3 2.3 4.7-5"/></svg></span>'


def esc(t):
    return (t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
             .replace('"', '&quot;').replace("'", '&#x27;'))


def course_lessons(co):
    d = os.path.join(co['site'], 'lessons')
    if not os.path.isdir(d):
        return []
    return sorted(x for x in os.listdir(d) if os.path.isfile(os.path.join(d, x, 'content.html')))


def course_of(slug):
    for co in COURSES:
        if slug in course_lessons(co):
            return co
    raise SystemExit('no course has a lesson called %r' % slug)


def course(co=None):
    """A course outline (single source for titles, order, modules)."""
    import json
    s = read(os.path.join((co or COURSES[0])['site'], 'assets', 'data.js'))
    return json.loads(s[s.index('{'):s.rindex('}') + 1])


def lesson_files(slug):
    d = os.path.join(course_of(slug)['site'], 'lessons', slug)
    return {k: os.path.join(d, f) for k, f in (('content', 'content.html'), ('style', 'style.css'),
            ('script', 'script.js'), ('teacher', 'teacher.js'), ('meta', 'lesson.json'))}


def template_lessons():
    """Every lesson built from the template, in every course (slugs are unique across courses)."""
    out = []
    for co in COURSES:
        out += course_lessons(co)
    if len(out) != len(set(out)):
        raise SystemExit('the same lesson slug is used in two courses: %s' % sorted(s for s in out if out.count(s) > 1))
    return out


def page_path(slug):
    return os.path.join(course_of(slug)['site'], slug + '.html')


def export_path(slug):
    return os.path.join(course_of(slug)['out'], slug + '.html')


def lesson_meta(slug):
    import json
    c = course(course_of(slug))
    order = []
    for m in c['modules']:
        for l in m['lessons']:
            if not l.get('soon'):
                order.append((m, l))
    idx = [l['slug'] for _, l in order].index(slug)
    mod, les = order[idx]
    meta = json.loads(read(lesson_files(slug)['meta']))
    return c, order, idx, mod, les, meta


def sidebar(c, slug):
    out = []
    for m in c['modules']:
        out.append('<h4><span>Module %s</span> · %s</h4><ol>' % (m['num'], esc(m['title'])))
        for l in m['lessons']:
            if l.get('soon'):
                out.append('<li><span class="soon">%s%s<span class="idn-tag">Soon</span></span></li>' % (DOT, esc(l['title'])))
                continue
            cur = l['slug'] == slug
            out.append('<li><a href="%s.html" class="%s" data-lesson="%s"%s>%s%s</a></li>' % (
                l['slug'], 'cur' if cur else '', l['slug'], ' aria-current="page"' if cur else '', DOT, esc(l['title'])))
        out.append('</ol>')
    return '\n'.join(out)


def build_page(slug):
    c, order, idx, mod, les, meta = lesson_meta(slug)
    co = course_of(slug)
    f = lesson_files(slug)
    prev = order[idx - 1][1] if idx > 0 else None
    nxt = order[idx + 1][1] if idx + 1 < len(order) else None
    vals = {
        'slug': slug, 'root': meta['root'], 'title': esc(les['title']),
        'assets': co['assets'], 'course_name': esc(co['name']), 'home_label': esc(co['home']),
        'description': esc(meta.get('description', les.get('summary', ''))),
        'sidebar': sidebar(c, slug),
        'module': 'Module %s · %s' % (mod['num'], esc(mod['title'])),
        'number': str(idx + 1), 'total': str(len(order)),
        'prev': ('<a class="idn-pn prev" href="%s.html"><small>← Previous lesson</small><b>%s</b></a>' % (prev['slug'], esc(prev['title']))) if prev else '<span class="idn-pn prev empty"></span>',
        'next': ('<a class="idn-pn next" href="%s.html"><small>Next lesson →</small><b>%s</b></a>' % (nxt['slug'], esc(nxt['title']))) if nxt else '<span class="idn-pn next empty"></span>',
        'content': read(f['content']).strip('\n'),
    }
    html = read(TEMPLATE)
    for k, v in vals.items():
        html = html.replace('{{%s}}' % k, v)
    left = re.findall(r'\{\{\w+\}\}', html)
    if left:
        raise SystemExit('%s: template placeholders not filled: %s' % (slug, ', '.join(sorted(set(left)))))
    path = page_path(slug)
    write(path, html)
    return path


# ----------------------------------------------------------------------------
# Blogger export: one self-contained file per lesson
# ----------------------------------------------------------------------------
def pin(css, root):
    """Blogger themes style .post-body elements; pinning our selectors to the lesson's
    id keeps the lesson looking the same inside any Blogger template."""
    css = re.sub(r'(?<![\w-])\.dsa(?![\w-])', '#%s.dsa' % root, css)
    return re.sub(r'(?<![\w-])\.lesson(?![\w-])', '#%s.lesson' % root, css)


def export_lesson(slug, theme):
    c, order, idx, mod, les, meta = lesson_meta(slug)
    f = lesson_files(slug)
    root = meta['root']
    css = (theme_block(theme) +
           '\n/* ---- shared lesson styles ---- */\n' + pin(read(LESSON_CSS), root) +
           '\n/* ---- %s styles ---- */\n' % slug + read(f['style']) +
           '\n/* ---- teacher engine styles ---- */\n' + pin(read(TEACHER_CSS), root))
    js = ('/* ---- %s script ---- */\n' % slug + read(f['script']).strip('\n') +
          '\n/* ---- %s teacher data ---- */\n' % slug + read(f['teacher']).strip('\n') +
          '\n/* ---- teacher engine ---- */\n' + read(TEACHER_JS).strip('\n'))
    if ']]>' in js:
        raise SystemExit(slug + ': script contains "]]>" which would break the CDATA wrapper')
    content = re.sub(r'^\s*<!--.*?-->\s*', '', read(f['content']), count=1, flags=re.S).strip('\n')
    out = ('<meta charset="utf-8">\n'
           '<!-- %s · %s. Built by tools/build.py (theme: %s).\n'
           '     Paste this whole file into a Blogger post, in HTML view. -->\n' % (les['title'], course_of(slug)['name'], theme) +
           '<style>\n' + css.strip() + '\n</style>\n' +
           '<div id="%s" class="dsa">\n' % root + content + '\n</div>\n' +
           '<script>\n//<![CDATA[\n' + js + '\n//]]>\n</script>\n')
    path = export_path(slug)
    write(path, out)
    return path


def lessons_with_data():
    return template_lessons()


def main(argv):
    strict = '--strict' in argv
    names, problems = contrast_report()
    print('Contrast check (%s): %s' % (', '.join(names), 'all pairs at least 4.5:1' if not problems else '%d warning(s)' % len(problems)))
    for p in problems:
        print('  WARNING ' + p)
    if '--check' in argv:
        return 1 if (strict and problems) else 0
    theme = site_theme()
    print('Theme: %s' % theme)
    for slug in template_lessons():
        for b in (build_page(slug), export_lesson(slug, theme)):
            print('  built ' + os.path.relpath(b, PROJECT))
    return 1 if (strict and problems) else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
