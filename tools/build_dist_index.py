"""Builds dist/index.html: the anchor/index page listing every exported blog in dist/blogger/.
Run: python tools/build_dist_index.py
Output is a Blogger-pasteable fragment (style + markup + script, no <html>), also fine as a local page.
Outline comes from learn-data-structure/assets/data.js; Word Power chapters are found in dist/blogger/wpme/."""
import os, re, json, html
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, 'dist')
s = open(os.path.join(ROOT, 'learn-data-structure/assets/data.js'), encoding='utf8').read()
data = json.loads(s[s.index('{'):s.rindex('}') + 1])
e = lambda t: html.escape(t, quote=True)

cards, urls, n = [], {}, 0
for m in data['modules']:
    items = []
    for l in m['lessons']:
        if l.get('soon') or not os.path.exists(os.path.join(DIST, 'blogger', l['slug'] + '.html')):
            continue
        n += 1
        urls[l['slug']] = 'blogger/%s.html' % l['slug']
        topics = ' | '.join(l['topics'])
        items.append(
            '<a class="ix-card" data-slug="%s" data-mod="%s" data-q="%s" href="blogger/%s.html">'
            '<span class="ix-no">%02d</span><span class="ix-body"><b>%s</b><em>%s</em>'
            '<small>%d sections</small></span><span class="ix-go" aria-hidden="true">&rarr;</span></a>'
            % (l['slug'], m['num'], e((l['title'] + ' ' + l['summary'] + ' ' + topics).lower()),
               l['slug'], n, e(l['title']), e(l['summary']), len(l['topics'])))
    if items:
        cards.append('<section class="ix-mod" data-mod="%s"><h2><span>Module %s</span>%s</h2><div class="ix-grid">%s</div></section>'
                     % (m['num'], m['num'], e(m['title']), ''.join(items)))

wp = []
wdir = os.path.join(DIST, 'blogger', 'wpme')
if os.path.isdir(wdir):
    for f in sorted(os.listdir(wdir)):
        if not f.endswith('.html'):
            continue
        t = open(os.path.join(wdir, f), encoding='utf8').read()
        mm = re.search(r'<h1[^>]*>([^<]+)', t)
        title = (mm.group(1).strip() if mm else f[:-5].replace('-', ' ').title())
        slug = 'wpme/' + f[:-5]
        urls[slug] = 'blogger/wpme/' + f
        wp.append('<a class="ix-card" data-slug="%s" data-mod="W" data-q="%s" href="blogger/wpme/%s">'
                  '<span class="ix-no">WP</span><span class="ix-body"><b>%s</b><em>Guided chapter lesson from Word Power.</em></span>'
                  '<span class="ix-go" aria-hidden="true">&rarr;</span></a>'
                  % (e(slug), e((title + ' word power vocabulary').lower()), f, e(title)))
if wp:
    cards.append('<section class="ix-mod" data-mod="W"><h2><span>Word Power</span>Vocabulary chapters</h2><div class="ix-grid">%s</div></section>' % ''.join(wp))

chips = ''.join('<button type="button" class="ix-chip" data-f="%s">%s</button>' % (m['num'], 'Module ' + m['num'])
                for m in data['modules']) + ('<button type="button" class="ix-chip" data-f="W">Word Power</button>' if wp else '')
total = n + len(wp)
course = data['course']

PAGE = r'''<meta charset="utf-8">
<!-- Blog index · __NAME__. Built by tools/build_dist_index.py.
     BLOGGER: paste this whole file into a Blogger PAGE (or post) in HTML view, then fill the URLS map
     in the <script> at the bottom with each lesson's Blogger address. Anything left blank keeps the local link. -->
<style>
@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&family=Caveat:wght@600;700&display=swap');
#ix{--dark:#2c3540;--light:#dce7f0;--accent:#ffd21f;--surface:#fff;--ink:#1f262e;--muted:#5a6776;--line:#c3d3e0;--soft:#edf3f8;
  font-family:'Nunito',system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;color:var(--ink);line-height:1.5;max-width:1100px;margin:0 auto;padding:0 12px 40px}
#ix *{box-sizing:border-box}
#ix .ix-hero{background:var(--dark);color:var(--light);border-radius:20px;padding:34px 30px 28px;margin:12px 0 18px;position:relative;overflow:hidden}
#ix .ix-hero:after{content:"";position:absolute;right:-40px;top:-40px;width:180px;height:180px;border-radius:50%;background:var(--accent);opacity:.9}
#ix .ix-hero small{display:block;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);font-size:.78rem}
#ix .ix-hero h1{margin:6px 0 8px;font-size:clamp(1.7rem,4vw,2.5rem);line-height:1.15;color:#fff;border:0;padding:0;position:relative;z-index:1}
#ix .ix-hero p{margin:0;max-width:640px;color:var(--light);position:relative;z-index:1}
#ix .ix-stats{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;position:relative;z-index:1}
#ix .ix-stats span{background:rgba(220,231,240,.14);padding:5px 12px;border-radius:99px;font-weight:700;font-size:.88rem;color:var(--light)}
#ix .ix-tools{position:sticky;top:0;z-index:5;background:var(--surface);border:2px solid var(--line);border-radius:16px;padding:10px;margin-bottom:18px;display:flex;gap:10px;flex-wrap:wrap;align-items:center}
#ix .ix-search{flex:1 1 240px;font:inherit;font-weight:600;padding:10px 14px;border:2px solid var(--line);border-radius:12px;background:var(--soft);color:var(--ink)}
#ix .ix-search:focus{outline:3px solid var(--accent);border-color:var(--dark);background:#fff}
#ix .ix-chips{display:flex;gap:6px;flex-wrap:wrap}
#ix .ix-chip{font:inherit;font-weight:700;font-size:.85rem;padding:7px 12px;border-radius:99px;border:2px solid var(--line);background:var(--surface);color:var(--dark);cursor:pointer}
#ix .ix-chip:hover{border-color:var(--dark)}
#ix .ix-chip.on{background:var(--dark);border-color:var(--dark);color:#fff}
#ix .ix-mod{margin:0 0 26px}
#ix .ix-mod h2{margin:0 0 10px;font-size:1.3rem;color:var(--dark);border:0;padding:0;display:flex;align-items:center;gap:10px;flex-wrap:wrap}
#ix .ix-mod h2 span{background:var(--accent);color:var(--dark);font-size:.75rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;padding:3px 10px;border-radius:99px}
#ix .ix-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px}
#ix a.ix-card{display:flex;gap:12px;align-items:center;background:var(--surface);border:2px solid var(--line);border-radius:16px;padding:14px;text-decoration:none;color:var(--ink);transition:transform .15s,border-color .15s,box-shadow .15s}
#ix a.ix-card:hover,#ix a.ix-card:focus-visible{transform:translateY(-2px);border-color:var(--dark);box-shadow:0 6px 0 var(--accent);outline:none}
#ix .ix-no{flex:none;width:44px;height:44px;border-radius:12px;background:var(--dark);color:var(--accent);display:grid;place-items:center;font-weight:800}
#ix .ix-body{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
#ix .ix-body b{font-size:1.02rem;color:var(--dark)}
#ix .ix-body em{font-style:normal;font-size:.88rem;color:var(--muted)}
#ix .ix-body small{font-size:.76rem;font-weight:700;color:var(--muted)}
#ix .ix-go{flex:none;font-size:1.3rem;font-weight:800;color:var(--dark)}
#ix .ix-empty{display:none;text-align:center;padding:30px;border:2px dashed var(--line);border-radius:16px;color:var(--muted);font-weight:700}
#ix .ix-foot{text-align:center;color:var(--muted);font-size:.85rem;margin-top:10px}
@media(max-width:560px){#ix .ix-hero{padding:24px 18px}#ix .ix-grid{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){#ix a.ix-card{transition:none}}
</style>
<div id="ix">
<header class="ix-hero"><small>All blogs in one place</small><h1>__NAME__</h1><p>__TAG__</p>
<div class="ix-stats"><span>__TOTAL__ blogs</span><span>__MODS__ modules</span><span>by __AUTHOR__</span></div></header>
<div class="ix-tools"><input class="ix-search" type="search" placeholder="Search blogs or topics (e.g. heap)" aria-label="Search blogs">
<div class="ix-chips"><button type="button" class="ix-chip on" data-f="all">All</button>__CHIPS__</div></div>
__CARDS__
<div class="ix-empty" id="ix-empty">No blog matches that search. Try a shorter word.</div>
<p class="ix-foot">Open any card to read the lesson. Each blog has its own lesson list inside.</p>
</div>
<script>
(function(){
  /* BLOGGER: put each lesson's Blogger address here, e.g. 'stack': 'https://yourblog.blogspot.com/2026/12/stack.html'.
     Blank entries keep the local relative link. */
  var URLS = __URLS__;
  var root=document.getElementById('ix'); if(!root) return;
  var cards=[].slice.call(root.querySelectorAll('a.ix-card')), mods=[].slice.call(root.querySelectorAll('.ix-mod'));
  cards.forEach(function(c){var u=URLS[c.getAttribute('data-slug')]; if(u && u.indexOf('blogger/')!==0) c.href=u;});
  var q=root.querySelector('.ix-search'), chips=[].slice.call(root.querySelectorAll('.ix-chip')), f='all';
  function apply(){
    var terms=q.value.toLowerCase().split(/\s+/).filter(Boolean), shown=0;
    cards.forEach(function(c){
      var hay=c.getAttribute('data-q'), ok=(f==='all'||c.getAttribute('data-mod')===f)&&terms.every(function(t){return hay.indexOf(t)>-1;});
      c.style.display=ok?'':'none'; if(ok) shown++;
    });
    mods.forEach(function(m){m.style.display=[].some.call(m.querySelectorAll('a.ix-card'),function(c){return c.style.display!=='none';})?'':'none';});
    document.getElementById('ix-empty').style.display=shown?'none':'block';
  }
  q.addEventListener('input',apply);
  chips.forEach(function(b){b.addEventListener('click',function(){f=b.getAttribute('data-f');chips.forEach(function(x){x.classList.toggle('on',x===b);});apply();});});
})();
</script>
'''
out = (PAGE.replace('__NAME__', e(course['name'])).replace('__TAG__', e(course['tagline']))
       .replace('__TOTAL__', str(total)).replace('__MODS__', str(len(data['modules']))).replace('__AUTHOR__', e(course['author']))
       .replace('__CHIPS__', chips).replace('__CARDS__', '\n'.join(cards))
       .replace('__URLS__', '{' + ','.join('\n    %s:""' % json.dumps(k) for k in urls) + '\n  }'))
open(os.path.join(DIST, 'index.html'), 'w', encoding='utf8', newline='\n').write(out)
print('wrote dist/index.html: %d blogs, %d sections' % (total, len(cards)))
