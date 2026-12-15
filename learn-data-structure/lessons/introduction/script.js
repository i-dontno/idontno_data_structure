/* INTRODUCTION: labs, visualisers and figures for this lesson (runs before the teacher engine). */
(function(){
  var root = document.getElementById('dsa-in');
  if(!root) return;
  function $(id){ return document.getElementById(id); }
  function el(tag, cls, html){ var e=document.createElement(tag); if(cls) e.className=cls; if(html!==undefined) e.innerHTML=html; return e; }
  function each(list, fn){ Array.prototype.forEach.call(list, fn); }
  var NS='http://www.w3.org/2000/svg';
  /* SVG attributes cannot read CSS variables, so var(...) colours and fonts are set as styles */
  function S(tag, at, par){ var e=document.createElementNS(NS, tag); for(var k in at){ var v=at[k]; if(v===null || v===undefined) continue; if((k==='fill'||k==='stroke'||k==='font-family') && String(v).indexOf('var(')===0) e.style.setProperty(k, v); else e.setAttribute(k, v); } if(par) par.appendChild(e); return e; }
  function TX(par, x, y, s, at){ at=at||{}; at.x=x; at.y=y; var e=S('text', at, par); e.textContent=s; return e; }
  function fmtNum(v){
    if(!isFinite(v)) return '\u221e';
    var a=Math.abs(v);
    if(a>=1e9) return v.toExponential(2).replace('e+','e');
    if(Math.abs(v-Math.round(v))<1e-9) return Math.round(v).toLocaleString('en-US');
    return (Math.round(v*100)/100).toLocaleString('en-US');
  }

  /* ---------------- tabs ---------------- */
  each(root.querySelectorAll('.tabs'), function(group){
    var btns = group.querySelectorAll('.tab-btn');
    each(btns, function(b){
      b.addEventListener('click', function(){
        each(btns, function(x){ x.classList.remove('on'); var p=$(x.getAttribute('data-pane')); if(p) p.classList.remove('on'); });
        b.classList.add('on'); var pane=$(b.getAttribute('data-pane')); if(pane) pane.classList.add('on');
      });
    });
  });

  /* ---------------- copy buttons ---------------- */
  each(root.querySelectorAll('.copy-btn'), function(btn){
    btn.addEventListener('click', function(){
      var text = btn.parentNode.querySelector('pre').textContent;
      function done(){ btn.textContent='Copied!'; setTimeout(function(){ btn.textContent='Copy'; },1500); }
      function fallback(){
        var ta=document.createElement('textarea'); ta.value=text; ta.style.position='fixed'; ta.style.opacity='0';
        document.body.appendChild(ta); ta.select();
        try{ document.execCommand('copy'); done(); }catch(e){ btn.textContent='Press Ctrl+C'; }
        document.body.removeChild(ta);
      }
      if(navigator.clipboard && window.isSecureContext){ navigator.clipboard.writeText(text).then(done, fallback); } else { fallback(); }
    });
  });



  /* =================================================================
     CLASSIFICATION EXPLORER
     ================================================================= */
  var NODES=[
    {id:'ds', x:450, y:34, w:190, label:'Data Structures', info:['Data Structures','A way of organising and storing data so that it can be accessed and modified efficiently. Classified first by whether a structure holds a single basic value (primitive) or a collection of values with relationships (non-primitive).']},
    {id:'prim', x:200, y:120, w:170, label:'Primitive', parent:'ds', info:['Primitive data structures','Basic data types supported directly by the language and operated on by machine instructions. Each holds a single value.','Examples: int, float, char, bool, pointer. In Python: int, float, str (character data), bool.']},
    {id:'nonp', x:640, y:120, w:190, label:'Non-primitive', parent:'ds', info:['Non-primitive data structures','Derived from primitive types. They store a collection of values and the relationships between them.','Two families: linear and non-linear.']},
    {id:'int', x:70, y:210, w:80, label:'int', parent:'prim', info:['Integer','Whole numbers such as \u22123, 0, 42. Typically 4 bytes in C; arbitrary size in Python.']},
    {id:'float', x:160, y:210, w:80, label:'float', parent:'prim', info:['Floating point','Real numbers with a fractional part such as 3.14. Typically 4 bytes (float) or 8 bytes (double) in C.']},
    {id:'char', x:250, y:210, w:80, label:'char', parent:'prim', info:['Character','A single character such as \'A\'. 1 byte in C (ASCII).']},
    {id:'ptr', x:340, y:210, w:90, label:'pointer', parent:'prim', info:['Pointer','A variable holding a memory address. The building block of linked lists, trees and graphs. Also bool (true/false) is a primitive type.']},
    {id:'lin', x:520, y:210, w:150, label:'Linear', parent:'nonp', info:['Linear data structures','Elements are arranged in a sequence: each element (except the ends) has exactly one predecessor and one successor. They can be traversed in a single run.','Examples: array, linked list, stack, queue.']},
    {id:'nonlin', x:780, y:210, w:160, label:'Non-linear', parent:'nonp', info:['Non-linear data structures','Elements are arranged in a hierarchy or a network, so one element can be connected to many others.','Examples: tree, graph (and heap, which is a special tree).']},
    {id:'arr', x:410, y:300, w:90, label:'Array', parent:'lin', info:['Array','Fixed-size collection of same-type elements in contiguous memory. O(1) access by index. Static.','Post: Arrays']},
    {id:'ll', x:510, y:300, w:100, label:'Linked list', parent:'lin', info:['Linked list','Nodes connected by pointers; dynamic size, O(1) insertion at the head, O(n) access.','Post: Linked Lists']},
    {id:'stk', x:610, y:300, w:84, label:'Stack', parent:'lin', info:['Stack','LIFO: insertion and deletion at one end (top). Used for function calls, undo, expression evaluation.','Post: Stack']},
    {id:'que', x:700, y:300, w:84, label:'Queue', parent:'lin', info:['Queue','FIFO: insert at rear, delete at front. Used for scheduling, buffers, BFS.','Post: Queue']},
    {id:'tree', x:790, y:300, w:84, label:'Tree', parent:'nonlin', info:['Tree','Hierarchical structure: one root, and every other node has exactly one parent. Used for file systems, search trees, heaps, expression trees.']},
    {id:'graph', x:880, y:300, w:84, label:'Graph', parent:'nonlin', info:['Graph','A set of vertices connected by edges, with no root or hierarchy required. Used for maps, networks, social connections.']}
  ];
  var byId={}; NODES.forEach(function(n){ byId[n.id]=n; });
  var clSvg=$('cl-svg');
  clSvg.setAttribute('viewBox','0 0 940 330');
  NODES.forEach(function(n){ if(n.parent){ var p=byId[n.parent]; S('path',{d:'M'+p.x+','+(p.y+16)+' C'+p.x+','+(p.y+50)+' '+n.x+','+(n.y-50)+' '+n.x+','+(n.y-16),fill:'none',stroke:'var(--theme-line)','stroke-width':1.6},clSvg); } });
  var gNodes={};
  NODES.forEach(function(n){
    var level = n.id==='ds'?0 : (n.id==='prim'||n.id==='nonp')?1 : (n.id==='lin'||n.id==='nonlin')?2 : 3;
    var g=S('g',{'class':'tnode'+(level===0?' root':''),tabindex:0,role:'button','aria-label':n.label},clSvg);
    var fills=['var(--theme-dark)','var(--theme-surface)','var(--theme-surface)','var(--theme-surface)'];
    S('rect',{x:n.x-n.w/2,y:n.y-16,width:n.w,height:32,rx:9,fill:fills[level],stroke:'var(--theme-dark)','stroke-width':level===3?1.2:1.8},g);
    TX(g,n.x,n.y+5,n.label,{'text-anchor':'middle','font-size':level===3?12.5:14,'font-family':level===3?'var(--font-code)':'var(--font-body)','font-weight':level<3?700:500,fill:level===0?'var(--theme-surface)':'var(--theme-dark)'});
    function pick(){ each(clSvg.querySelectorAll('.tnode'), function(x){ x.classList.remove('on'); }); g.classList.add('on'); var inf=$('cl-info'); inf.innerHTML=''; var h=el('h4'); h.textContent=n.info[0]; inf.appendChild(h); n.info.slice(1).forEach(function(t){ var p=el('p'); p.textContent=t; inf.appendChild(p); });
      var path=[], c=n; while(c){ path.unshift(c.label); c=c.parent?byId[c.parent]:null; } var pp=el('p'); pp.style.color='var(--ink2)'; pp.style.fontSize='.85em'; pp.textContent='Path: '+path.join(' \u2192 '); inf.appendChild(pp); }
    g.addEventListener('click', pick);
    g.addEventListener('keydown', function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); pick(); } });
    gNodes[n.id]=pick;
  });
  gNodes.ds();

  /* ---------------- Classify it ---------------- */
  var CQ=[['int','P'],['Stack','L'],['Graph','N'],['char','P'],['Queue','L'],['Tree','N'],['Array','L'],['float','P'],['Linked list','L'],['Binary search tree','N'],['bool','P'],['Family tree','N'],['Road map between cities','N'],['Music playlist (next song)','L'],['Heap','N'],['Deque','L'],['pointer','P'],['Folders on a disk','N'],['Undo history','L']];
  var CQN={P:'Primitive',L:'Linear',N:'Non-linear'};
  var cqOrder=[], cqI=0, cqRight=0, cqDone=0, cqAnswered=false;
  function cqShuffle(){ cqOrder=CQ.slice(); for(var i=cqOrder.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=cqOrder[i]; cqOrder[i]=cqOrder[j]; cqOrder[j]=t; } cqI=0; }
  function cqShow(){ if(cqI>=cqOrder.length) cqShuffle(); $('cq-item').textContent=cqOrder[cqI][0]; $('cq-msg').textContent='Which class does this belong to?'; $('cq-msg').className='msg'; cqAnswered=false; }
  each(root.querySelectorAll('.copts button'), function(b){ b.addEventListener('click', function(){
    if(cqAnswered) return; cqAnswered=true; cqDone++;
    var ans=cqOrder[cqI][1], pick=b.getAttribute('data-c');
    if(pick===ans){ cqRight++; $('cq-msg').textContent='Correct: '+cqOrder[cqI][0]+' is '+CQN[ans].toLowerCase()+'.'; $('cq-msg').className='msg ok'; }
    else { $('cq-msg').textContent='Not quite: '+cqOrder[cqI][0]+' is '+CQN[ans].toLowerCase()+'.'; $('cq-msg').className='msg bad'; }
    $('cq-score').textContent=cqRight+' / '+cqDone;
  }); });
  $('cq-next').addEventListener('click', function(){ cqI++; cqShow(); });
  cqShuffle(); cqShow();

  /* =================================================================
     STEP COUNTER
     Each fragment: lines [code, symbolic count, count(n)], and run(n)
     which actually executes the loops and counts every statement.
     ================================================================= */
  function clog(n){ return n<=1 ? 0 : Math.ceil(Math.log2(n)-1e-12); }
  var FRAG=[
    {name:'Swap two values (constant)', big:'O(1)', tot:'3', lines:[['temp = a','1',function(){return 1;}],['a = b','1',function(){return 1;}],['b = temp','1',function(){return 1;}]], run:function(){ return 3; }},
    {name:'Sum of an array', big:'O(n)', tot:'2n + 3', lines:[['s = 0','1',function(){return 1;}],['for i in range(n):','n + 1',function(n){return n+1;}],['    s = s + a[i]','n',function(n){return n;}],['return s','1',function(){return 1;}]],
      run:function(n){ var c=1, i=0; while(true){ c++; if(i>=n) break; c++; i++; } return c+1; }},
    {name:'Nested loops (all pairs)', big:'O(n\u00b2)', tot:'2n\u00b2 + 2n + 2', lines:[['count = 0','1',function(){return 1;}],['for i in range(n):','n + 1',function(n){return n+1;}],['    for j in range(n):','n(n + 1)',function(n){return n*(n+1);}],['        count = count + 1','n\u00b2',function(n){return n*n;}]],
      run:function(n){ var c=1; for(var i=0;;i++){ c++; if(i===n) break; for(var j=0;;j++){ c++; if(j===n) break; c++; } } return c; }},
    {name:'Triangular loops (j from i+1)', big:'O(n\u00b2)', tot:'n\u00b2 + n + 2', lines:[['count = 0','1',function(){return 1;}],['for i in range(n):','n + 1',function(n){return n+1;}],['    for j in range(i + 1, n):','n(n + 1)/2',function(n){return n*(n+1)/2;}],['        count = count + 1','n(n \u2212 1)/2',function(n){return n*(n-1)/2;}]],
      run:function(n){ var c=1; for(var i=0;;i++){ c++; if(i===n) break; for(var j=i+1;;j++){ c++; if(j>=n) break; c++; } } return c; }},
    {name:'Doubling loop', big:'O(log n)', tot:'2k + 2,  k = \u2308log\u2082 n\u2309', lines:[['i = 1','1',function(){return 1;}],['while i < n:','k + 1',function(n){return clog(n)+1;}],['    i = i * 2','k',function(n){return clog(n);}]],
      run:function(n){ var c=1, i=1; while(true){ c++; if(!(i<n)) break; i*=2; c++; } return c; }},
    {name:'Loop with a doubling loop inside', big:'O(n log n)', tot:'2nk + 3n + 1', lines:[['for i in range(n):','n + 1',function(n){return n+1;}],['    j = 1','n',function(n){return n;}],['    while j < n:','n(k + 1)',function(n){return n*(clog(n)+1);}],['        j = j * 2','nk',function(n){return n*clog(n);}]],
      run:function(n){ var c=0; for(var i=0;;i++){ c++; if(i===n) break; var j=1; c++; while(true){ c++; if(!(j<n)) break; j*=2; c++; } } return c; }},
    {name:'Matrix addition (n \u00d7 n)', big:'O(n\u00b2)', tot:'2n\u00b2 + 2n + 1', lines:[['for i in range(n):','n + 1',function(n){return n+1;}],['    for j in range(n):','n(n + 1)',function(n){return n*(n+1);}],['        C[i][j] = A[i][j] + B[i][j]','n\u00b2',function(n){return n*n;}]],
      run:function(n){ var c=0; for(var i=0;;i++){ c++; if(i===n) break; for(var j=0;;j++){ c++; if(j===n) break; c++; } } return c; }}
  ];
  FRAG.forEach(function(f,i){ var o=el('option'); o.value=i; o.textContent=f.name+'  '+f.big; $('sc-pick').appendChild(o); });
  $('sc-pick').value=1;
  function scUpdate(){
    var f=FRAG[+$('sc-pick').value], n=+$('sc-n').value; $('sc-nv').textContent=n;
    var t=$('sc-table'); t.innerHTML='<tr><th>Statement</th><th>Frequency</th><th>at n = '+n+'</th></tr>';
    var total=0;
    f.lines.forEach(function(L){ var v=L[2](n); total+=v; var tr=el('tr'); var a=el('td','code'); a.textContent=L[0]; var b=el('td','sym'); b.textContent=L[1]; var c=el('td','cnt'); c.textContent=fmtNum(v); tr.appendChild(a); tr.appendChild(b); tr.appendChild(c); t.appendChild(tr); });
    var tr2=el('tr','tot'); var x=el('td'); x.textContent='Total T(n)'; var y=el('td','sym'); y.textContent=f.tot; var z=el('td','cnt'); z.textContent=fmtNum(total); tr2.appendChild(x); tr2.appendChild(y); tr2.appendChild(z); t.appendChild(tr2);
    var ran=f.run(n), t2=0; f.lines.forEach(function(L){ t2+=L[2](2*n); });
    $('sc-out').innerHTML='';
    var lines=['T('+n+') = <b>'+fmtNum(total)+'</b> steps','Doubling n: T('+(2*n)+') = '+fmtNum(t2)+'  (\u00d7'+(total? (t2/total).toFixed(2):'\u2014')+')','Complexity: <b>'+f.big+'</b>'];
    $('sc-out').innerHTML=lines.join('<br>');
    var ok = ran===total;
    $('sc-check').textContent = ok ? '\u2714 Running the loops for real also counts '+fmtNum(ran)+' steps: the formula is right.' : '\u2718 Executed count '+ran+' differs from the formula '+total+'.';
    $('sc-check').className = 'msg '+(ok?'ok':'bad');
  }
  $('sc-pick').addEventListener('change', scUpdate); $('sc-n').addEventListener('input', scUpdate);
  scUpdate();

  /* =================================================================
     SHARED LINE-CHART RENDERER
     cfg = {svg, tip, xs:[...ints], series:[{name,color,f}], log:bool, yMax, shadeTo, vline, xLabel}
     ================================================================= */
  function lineChart(cfg){
    var svg=cfg.svg; while(svg.firstChild) svg.removeChild(svg.firstChild);
    var W=680, H=330, L=62, R=96, T=14, B=40, pw=W-L-R, ph=H-T-B;
    svg.setAttribute('viewBox','0 0 '+W+' '+H);
    var x0=cfg.xs[0], x1=cfg.xs[cfg.xs.length-1];
    var yMin = cfg.log ? 1 : 0, yMax=cfg.yMax;
    function X(x){ return L + (x-x0)/(x1-x0)*pw; }
    function Y(y){ if(cfg.log){ var v=Math.max(y,yMin); return T + ph - (Math.log10(v)-Math.log10(yMin))/(Math.log10(yMax)-Math.log10(yMin))*ph; } return T + ph - (y-yMin)/(yMax-yMin)*ph; }
    var ax=S('g',{'class':'ax'},svg);
    // y ticks
    var ticks=[];
    if(cfg.log){ var top=Math.round(Math.log10(yMax)), every=Math.max(1,Math.ceil(top/7)); for(var p=0; p<=top; p+=every) ticks.push(Math.pow(10,p)); }
    else { var step=niceStep(yMax/5); for(var v=0; v<=yMax*1.0001; v+=step) ticks.push(v); }
    ticks.forEach(function(v){ var y=Y(v); S('line',{x1:L,x2:L+pw,y1:y,y2:y,stroke:'var(--theme-line)','stroke-width':1},ax); TX(ax,L-8,y+4,cfg.log? (v>=1e4? '10^'+Math.round(Math.log10(v)) : fmtNum(v)) : fmtNum(v),{'text-anchor':'end'}); });
    // x ticks
    var xraw=(x1-x0)/8, xstep=[1,2,5,10,20,25,50,100].filter(function(c){ return c>=xraw; })[0]||100;
    for(var xv=Math.ceil(x0/xstep)*xstep; xv<=x1; xv+=xstep){ var xx=X(xv); S('line',{x1:xx,x2:xx,y1:T+ph,y2:T+ph+5,stroke:'var(--theme-muted)'},ax); TX(ax,xx,T+ph+18,String(xv),{'text-anchor':'middle'}); }
    S('line',{x1:L,x2:L+pw,y1:T+ph,y2:T+ph,stroke:'var(--theme-muted)','stroke-width':1.2},ax);
    TX(ax,L+pw/2,H-4,cfg.xLabel||'n',{'text-anchor':'middle'});
    // clip
    var cid='clp'+Math.random().toString(36).slice(2,8), defs=S('defs',{},svg), cp=S('clipPath',{id:cid},defs); S('rect',{x:L,y:T-1,width:pw,height:ph+2},cp);
    if(cfg.shadeTo && cfg.shadeTo>x0){ var sx=X(Math.min(cfg.shadeTo,x1)); S('rect',{x:L,y:T,width:sx-L,height:ph,fill:'var(--theme-soft)'},svg); TX(svg,L+6,T+14,'n < n\u2080: ignored',{'font-size':11,fill:'var(--theme-muted)','font-family':'var(--font-code)'}); }
    if(cfg.vline){ var vx=X(cfg.vline); S('line',{x1:vx,x2:vx,y1:T,y2:T+ph,stroke:'var(--theme-muted)','stroke-width':1.2,'stroke-dasharray':'4 4'},svg); TX(svg,vx+4,T+ph-6,'n\u2080 = '+cfg.vline,{'font-size':11,fill:'var(--theme-muted)','font-family':'var(--font-code)'}); }
    // series
    var g=S('g',{'clip-path':'url(#'+cid+')'},svg);
    var fine=[]; var NS_=Math.min(400,(x1-x0)*12); for(var k=0;k<=NS_;k++) fine.push(x0+(x1-x0)*k/NS_);
    var labels=[];
    cfg.series.forEach(function(s){
      var d='', started=false;
      fine.forEach(function(x){ var y=s.f(x); if(!isFinite(y)) return; var py=Y(y); if(py<T-400) py=T-400; d+=(started?' L':'M')+X(x).toFixed(1)+','+py.toFixed(1); started=true; });
      S('path',{d:d,fill:'none',stroke:s.color,'stroke-width':2,'stroke-linejoin':'round','stroke-linecap':'round'},g);
      // direct label position: end of line, or where it leaves the top
      var endY=s.f(x1), lx, ly;
      if(endY<=yMax*1.0001){ lx=L+pw+8; ly=Y(endY); }
      else { var xc=x1; for(var q=0;q<fine.length;q++){ if(s.f(fine[q])>yMax){ xc=fine[q]; break; } } lx=Math.min(X(xc)+6,L+pw+8); ly=T+10; s._off=true; }
      labels.push({s:s, x:lx, y:ly});
    });
    // de-collide labels on the right edge
    labels.sort(function(a,b){ return a.y-b.y; });
    for(var i=1;i<labels.length;i++){ if(labels[i].y-labels[i-1].y<14 && Math.abs(labels[i].x-labels[i-1].x)<60) labels[i].y=labels[i-1].y+14; }
    labels.forEach(function(lb){ S('line',{x1:lb.x,x2:lb.x+10,y1:lb.y,y2:lb.y,stroke:lb.s.color,'stroke-width':3,'stroke-linecap':'round'},svg); TX(svg,lb.x+14,lb.y+4,(lb.s.short||lb.s.name)+(lb.s._off?' \u2191':''),{'font-size':11.5,fill:'var(--theme-dark)','font-family':'var(--font-code)'}); lb.s._off=false; });
    // hover layer
    var cross=S('line',{x1:0,x2:0,y1:T,y2:T+ph,stroke:'var(--theme-dark)','stroke-width':1,opacity:0},svg);
    var dots=cfg.series.map(function(s){ return S('circle',{r:4.5,fill:s.color,stroke:'var(--theme-surface)','stroke-width':2,opacity:0},svg); });
    var hit=S('rect',{x:L,y:T,width:pw,height:ph,fill:'transparent',style:'cursor:crosshair'},svg);
    var tip=cfg.tip;
    function move(ev){
      var pt=svg.getBoundingClientRect(), sx=(ev.clientX-pt.left)/pt.width*W;
      var xv=Math.round(x0+(sx-L)/pw*(x1-x0)); if(xv<x0) xv=x0; if(xv>x1) xv=x1;
      var px=X(xv); cross.setAttribute('x1',px); cross.setAttribute('x2',px); cross.setAttribute('opacity',0.35);
      tip.innerHTML=''; var hb=el('b'); hb.textContent='n = '+xv; tip.appendChild(hb);
      cfg.series.forEach(function(s,i){ var v=s.f(xv), py=Y(v); var dd=dots[i]; if(v<=yMax*1.0001 && (!cfg.log || v>=yMin)){ dd.setAttribute('cx',px); dd.setAttribute('cy',py); dd.setAttribute('opacity',1); } else dd.setAttribute('opacity',0);
        var row=el('div'); var a=el('span'); var ic=el('i'); ic.style.background=s.color; a.appendChild(ic); a.appendChild(document.createTextNode(s.name)); var b=el('span'); b.textContent=fmtNum(v); row.appendChild(a); row.appendChild(b); tip.appendChild(row); });
      if(cfg.tipExtra){ var ex=cfg.tipExtra(xv); if(ex){ var e2=el('div'); e2.style.marginTop='4px'; e2.style.fontFamily='inherit'; e2.textContent=ex; tip.appendChild(e2); } }
      tip.style.display='block';
      var box=tip.parentNode.getBoundingClientRect(), left=ev.clientX-box.left+14; if(left+tip.offsetWidth>box.width) left=ev.clientX-box.left-tip.offsetWidth-14;
      tip.style.left=Math.max(4,left)+'px'; tip.style.top=Math.max(4,ev.clientY-box.top-tip.offsetHeight/2)+'px';
    }
    function leave(){ cross.setAttribute('opacity',0); dots.forEach(function(d){ d.setAttribute('opacity',0); }); tip.style.display='none'; }
    hit.addEventListener('mousemove', move); hit.addEventListener('mouseleave', leave);
    hit.addEventListener('touchstart', function(e){ move(e.touches[0]); }, {passive:true});
    hit.addEventListener('touchmove', function(e){ move(e.touches[0]); }, {passive:true});
  }
  function niceStep(raw){ if(raw<=0) return 1; var p=Math.pow(10,Math.floor(Math.log10(raw))), m=raw/p; return (m<=1?1:m<=2?2:m<=2.5?2.5:m<=5?5:10)*p; }
  function legend(box, series){ box.innerHTML=''; series.forEach(function(s){ var sp=el('span'); var i=el('i'); i.style.background=s.color; sp.appendChild(i); sp.appendChild(document.createTextNode(s.name)); box.appendChild(sp); }); }
  var COL={s1:'var(--chart-1)',s2:'var(--chart-2)',s3:'var(--chart-3)',s4:'var(--chart-4)',s5:'var(--chart-5)',s6:'var(--chart-6)'};

  /* =================================================================
     BOUNDS EXPLORER
     ================================================================= */
  function beRead(){ function v(id,d){ var x=parseFloat($(id).value); return isNaN(x)?d:x; } return {a:Math.max(0,v('be-a',0)), b:Math.max(0,v('be-b',0)), c:Math.max(0,v('be-c',0)), gd:+$('be-g').value, c1:Math.max(0,v('be-c1',0)), c2:Math.max(0,v('be-c2',0)), n0:Math.max(1,Math.round(v('be-n0',1))), N:+$('be-N').value}; }
  var GN=['1','n','n\u00b2','n\u00b3'];
  function beUpdate(){
    var p=beRead();
    var f=function(n){ return p.a*n*n+p.b*n+p.c; }, g=function(n){ return Math.pow(n,p.gd); };
    var fname='f(n) = '+[p.a?p.a+'n\u00b2':'',p.b?p.b+'n':'',p.c?String(p.c):''].filter(Boolean).join(' + ');
    if(fname==='f(n) = '){ $('be-msg').textContent='Choose at least one non-zero coefficient.'; $('be-msg').className='msg bad'; return; }
    var series=[{name:fname, short:'f(n)', color:COL.s1, f:f},{name:p.c2+'\u00b7'+GN[p.gd]+' (upper, c\u2082\u00b7g)', short:'c\u2082\u00b7g', color:COL.s2, f:function(n){ return p.c2*g(n); }},{name:p.c1+'\u00b7'+GN[p.gd]+' (lower, c\u2081\u00b7g)', short:'c\u2081\u00b7g', color:COL.s3, f:function(n){ return p.c1*g(n); }}];
    legend($('be-legend'), series);
    var xs=[]; for(var n=1;n<=p.N;n++) xs.push(n);
    var ym=0; xs.forEach(function(n){ ym=Math.max(ym, f(n), Math.min(p.c2*g(n), f(n)*3+1)); });
    lineChart({svg:$('be-svg'), tip:$('be-tip'), xs:xs, series:series, log:false, yMax:ym*1.08, shadeTo:p.n0, vline:p.n0>1?p.n0:null,
      tipExtra:function(n){ if(n<p.n0) return 'n < n\u2080: not checked'; var up=f(n)<=p.c2*g(n)+1e-9, lo=f(n)>=p.c1*g(n)-1e-9; return (up?'\u2714':'\u2718')+' f \u2264 c\u2082\u00b7g   '+(lo?'\u2714':'\u2718')+' f \u2265 c\u2081\u00b7g'; }});
    // verdict: check n0..LIMIT numerically
    var LIM=2000, upFail=null, loFail=null;
    for(var k=p.n0;k<=LIM;k++){ var fv=f(k), gv=g(k); if(upFail===null && fv>p.c2*gv+1e-9) upFail=k; if(loFail===null && fv<p.c1*gv-1e-9) loFail=k; if(upFail!==null&&loFail!==null) break; }
    var vd=$('be-verdict'); vd.innerHTML='';
    function chip(cls,t){ var s=el('span',cls); s.textContent=t; vd.appendChild(s); }
    var upOk = upFail===null && p.c2>0, loOk = loFail===null && p.c1>0;
    chip(upOk?'yes':'no', (upOk?'\u2714 ':'\u2718 ')+'f(n) = O('+GN[p.gd]+') with c\u2082 = '+p.c2+', n\u2080 = '+p.n0);
    chip(loOk?'yes':'no', (loOk?'\u2714 ':'\u2718 ')+'f(n) = \u03a9('+GN[p.gd]+') with c\u2081 = '+p.c1+', n\u2080 = '+p.n0);
    chip(upOk&&loOk?'yes':'na', upOk&&loOk ? '\u21d2 f(n) = \u0398('+GN[p.gd]+')' : '\u0398 needs both');
    var deg = p.a?2:(p.b?1:0), notes=[];
    if(!upOk) notes.push(p.c2<=0?'c\u2082 must be positive.' : (deg>p.gd ? 'f grows faster than '+GN[p.gd]+': no c\u2082 can ever work.' : 'Upper bound fails first at n = '+upFail+' (f = '+fmtNum(f(upFail))+' > '+fmtNum(p.c2*g(upFail))+'). Increase c\u2082 or n\u2080.'));
    if(!loOk) notes.push(p.c1<=0?'c\u2081 must be positive.' : (deg<p.gd ? 'f grows slower than '+GN[p.gd]+': no c\u2081 can ever work.' : 'Lower bound fails first at n = '+loFail+' (f = '+fmtNum(f(loFail))+' < '+fmtNum(p.c1*g(loFail))+'). Decrease c\u2081 or increase n\u2080.'));
    $('be-msg').textContent = notes.length ? notes.join(' ') : 'Both inequalities hold for every n from n\u2080 = '+p.n0+' up to '+LIM+' (checked numerically), consistent with the proof.';
    $('be-msg').className = 'msg '+(notes.length?'bad':'ok');
    // table
    var h='<table class="vt"><tr><th>n</th><th>c\u2081\u00b7g(n)</th><th>f(n)</th><th>c\u2082\u00b7g(n)</th><th>f \u2264 c\u2082\u00b7g</th><th>f \u2265 c\u2081\u00b7g</th></tr>';
    for(var m=1;m<=Math.min(p.N,15);m++){ var fv2=f(m), up2=fv2<=p.c2*g(m)+1e-9, lo2=fv2>=p.c1*g(m)-1e-9, chk=m>=p.n0;
      h+='<tr'+(chk?'':' style="opacity:.55"')+'><td>'+m+'</td><td>'+fmtNum(p.c1*g(m))+'</td><td>'+fmtNum(fv2)+'</td><td>'+fmtNum(p.c2*g(m))+'</td><td class="'+(up2?'ok':'bad')+'">'+(up2?'\u2714':'\u2718')+'</td><td class="'+(lo2?'ok':'bad')+'">'+(lo2?'\u2714':'\u2718')+'</td></tr>'; }
    h+='</table><p style="font-size:.85em;color:var(--ink2)">Faded rows have n &lt; n\u2080, so they don\'t count.</p>';
    $('be-table').innerHTML=h;
  }
  $('be-suggest').addEventListener('click', function(){
    var p=beRead(), deg=p.a?2:(p.b?1:0), coef=[p.c,p.b,p.a], sum=p.a+p.b+p.c;
    if(sum===0) return;
    var c1, c2;
    if(deg===p.gd){ c1=coef[deg]; c2=sum; }
    else if(deg<p.gd){ c1=0; c2=sum; }
    else { c1=1; c2=0; }
    var f=function(n){ return p.a*n*n+p.b*n+p.c; }, g=function(n){ return Math.pow(n,p.gd); };
    var n0=1;
    for(var cand=1; cand<=500; cand++){ var ok=true; for(var k=cand;k<=2000;k++){ var fv=f(k), gv=g(k); if((c2>0 && fv>c2*gv+1e-9) || (c1>0 && fv<c1*gv-1e-9)){ ok=false; break; } } if(ok){ n0=cand; break; } }
    $('be-c1').value=c1; $('be-c2').value=c2; $('be-n0').value=n0;
    if(n0>+$('be-N').value){ var opts=[10,20,50,100]; for(var i=0;i<opts.length;i++){ if(opts[i]>=n0*1.5||i===opts.length-1){ $('be-N').value=opts[i]; break; } } }
    beUpdate();
    var m=$('be-msg');
    if(deg<p.gd) m.textContent='f grows slower than '+GN[p.gd]+', so only the upper bound is possible: c\u2082 = a + b + c = '+sum+', n\u2080 = '+n0+'. ' ;
    else if(deg>p.gd) m.textContent='f grows faster than '+GN[p.gd]+', so only the lower bound is possible: c\u2081 = 1 works from n\u2080 = '+n0+'.';
    else m.textContent='Same growth: c\u2081 = leading coefficient ('+c1+'), c\u2082 = a + b + c ('+c2+'), and both hold from n\u2080 = '+n0+'. So f(n) = \u0398('+GN[p.gd]+').';
    m.className='msg ok';
  });
  ['be-a','be-b','be-c','be-g','be-c1','be-c2','be-n0','be-N'].forEach(function(id){ $(id).addEventListener('input', beUpdate); $(id).addEventListener('change', beUpdate); });
  beUpdate();

  /* =================================================================
     GROWTH CHART
     ================================================================= */
  var GR={log:false};
  var GSER=[
    {name:'1', color:COL.s1, f:function(){ return 1; }},
    {name:'log n', color:COL.s2, f:function(n){ return Math.log2(n); }},
    {name:'n', color:COL.s3, f:function(n){ return n; }},
    {name:'n log n', color:COL.s4, f:function(n){ return n*Math.log2(n); }},
    {name:'n\u00b2', color:COL.s5, f:function(n){ return n*n; }},
    {name:'2\u207f', color:COL.s6, f:function(n){ return Math.pow(2,n); }}
  ];
  function grUpdate(){
    var N=+$('gr-N').value, xs=[]; for(var n=1;n<=N;n++) xs.push(n);
    legend($('gr-legend'), GSER);
    var yMax = GR.log ? Math.pow(10, Math.ceil(Math.log10(Math.pow(2,N)))) : N*N*1.15;
    if(!GR.log && Math.pow(2,N) < N*N*1.15) yMax=Math.pow(2,N)*1.1;
    lineChart({svg:$('gr-svg'), tip:$('gr-tip'), xs:xs, series:GSER, log:GR.log, yMax:yMax});
    $('gr-cap').textContent = GR.log
      ? 'Log scale: every gridline is 10\u00d7 the one below. Now all curves fit, and 2\u207f is the only one that keeps getting steeper.'
      : 'Linear scale, sized to fit n\u00b2. Curves marked \u2191 have left the chart. Hover (or touch) the chart to read exact values.';
    var pts=[1,2,4,8,16,32,64,128].filter(function(v){ return v<=N; });
    var h='<table><tr><th>g(n)</th>'+pts.map(function(v){ return '<th>n = '+v+'</th>'; }).join('')+'</tr>';
    GSER.forEach(function(s){ h+='<tr><td>'+s.name+'</td>'+pts.map(function(v){ return '<td>'+fmtNum(s.f(v))+'</td>'; }).join('')+'</tr>'; });
    $('gr-table').innerHTML=h+'</table>';
  }
  each($('gr-scale').children, function(b){ b.addEventListener('click', function(){ each($('gr-scale').children, function(x){ x.classList.toggle('on', x===b); }); GR.log = b.getAttribute('data-s')==='log'; grUpdate(); }); });
  $('gr-N').addEventListener('change', grUpdate);
  grUpdate();

  /* =================================================================
     CASE ANALYSER: enumerate every input of size n
     ================================================================= */
  function caLinear(a, key){ var c=0; for(var i=0;i<a.length;i++){ c++; if(a[i]===key) return c; } return c; }
  function caBinary(a, key){ var lo=0, hi=a.length-1, c=0; while(lo<=hi){ var mid=(lo+hi)>>1; c++; if(a[mid]===key) return c; if(a[mid]<key) lo=mid+1; else hi=mid-1; } return c; }
  function caInsertion(arr){ var a=arr.slice(), c=0; for(var i=1;i<a.length;i++){ var key=a[i], j=i-1; while(j>=0){ c++; if(a[j]>key){ a[j+1]=a[j]; j--; } else break; } a[j+1]=key; } return c; }
  function caBubble(arr){ var a=arr.slice(), n=a.length, c=0; for(var i=0;i<n-1;i++){ var sw=false; for(var j=0;j<n-1-i;j++){ c++; if(a[j]>a[j+1]){ var t=a[j]; a[j]=a[j+1]; a[j+1]=t; sw=true; } } if(!sw) break; } return c; }
  function perms(n, cb){ var a=[]; for(var i=1;i<=n;i++) a.push(i); var c=[]; for(var k=0;k<n;k++) c.push(0); cb(a.slice()); var i2=1; while(i2<n){ if(c[i2]<i2){ var s = i2%2===0 ? 0 : c[i2]; var t=a[s]; a[s]=a[i2]; a[i2]=t; cb(a.slice()); c[i2]++; i2=1; } else { c[i2]=0; i2++; } } }
  function harmonic(n){ var h=0; for(var i=1;i<=n;i++) h+=1/i; return h; }
  function caRun(){
    var alg=$('ca-alg').value, isSearch = alg==='lin'||alg==='bin';
    var nInput=$('ca-n');
    nInput.max = isSearch ? 30 : 7;
    if(+nInput.value>+nInput.max) nInput.value=nInput.max;
    var n=+nInput.value; $('ca-nv').textContent=n;
    $('ca-unsw').style.display = isSearch ? 'inline-flex' : 'none';
    var uns = isSearch && $('ca-uns').checked;
    var results=[];   // {c, label}
    if(isSearch){
      var a=[]; for(var i=1;i<=n;i++) a.push(i*10);
      a.forEach(function(v,i){ results.push({c: alg==='lin'?caLinear(a,v):caBinary(a,v), label:'key '+v+' (position '+(i+1)+')'}); });
      if(uns){
        if(alg==='lin') results.push({c:caLinear(a,-1), label:'key absent'});
        else { for(var g=0; g<=n; g++){ var k=g*10+5; results.push({c:caBinary(a,k), label:'absent key '+k+(g===0?' (below all)':g===n?' (above all)':' (between '+(g*10)+' and '+(g*10+10)+')')}); } }
      }
      $('ca-what').textContent = 'Array ['+a.slice(0,Math.min(n,8)).join(', ')+(n>8?', \u2026':'')+'] (n = '+n+'). Every '+(uns?'search key (present and absent)':'key in the array')+' is tried once; each is equally likely. Basic operation: one comparison of the key with an element.';
    } else {
      var fn = alg==='ins' ? caInsertion : caBubble;
      perms(n, function(p){ results.push({c:fn(p), label:'['+p.join(', ')+']'}); });
      $('ca-what').textContent = 'All '+results.length.toLocaleString('en-US')+' orderings of the values 1 \u2026 '+n+' are sorted, each equally likely. Basic operation: one comparison of two array elements.';
    }
    var best=Infinity, worst=-Infinity, sum=0, bestEx='', worstEx='', freq={};
    results.forEach(function(r){ sum+=r.c; if(r.c<best){ best=r.c; bestEx=r.label; } if(r.c>worst){ worst=r.c; worstEx=r.label; } freq[r.c]=(freq[r.c]||0)+1; });
    var avg=sum/results.length;
    var nBest=freq[best], nWorst=freq[worst];
    if(!isSearch){
      var fn2 = alg==='ins' ? caInsertion : caBubble, sorted=[], rev=[];
      for(var q=1;q<=n;q++){ sorted.push(q); rev.unshift(q); }
      if(fn2(sorted)===best) bestEx='['+sorted.join(', ')+'] (already sorted)';
      if(fn2(rev)===worst) worstEx='['+rev.join(', ')+'] (reverse sorted)';
    }
    if(nBest>1) bestEx+=' \u00b7 one of '+nBest.toLocaleString('en-US')+' such inputs';
    if(nWorst>1 && worst!==best) worstEx+=' \u00b7 one of '+nWorst.toLocaleString('en-US')+' such inputs';
    // formulas
    var F={best:'', worst:'', avg:'', avgVal:null};
    var lg=Math.floor(Math.log2(n))+1;
    if(alg==='lin'){ F.best='1'; F.worst='n = '+n; if(!uns){ F.avg='(n + 1)/2 = '+fmtNum((n+1)/2); F.avgVal=(n+1)/2; } else { F.avg='(n(n+1)/2 + n)/(n+1) = '+fmtNum((n*(n+1)/2+n)/(n+1)); F.avgVal=(n*(n+1)/2+n)/(n+1); } }
    if(alg==='bin'){ F.best= uns? '1 (or \u230alog\u2082 n\u230b for misses)':'1'; F.worst='\u230alog\u2082 n\u230b + 1 = '+lg;
      var k=Math.log2(n+1); if(!uns && Math.abs(k-Math.round(k))<1e-9 && n>0){ k=Math.round(k); F.avgVal=((k-1)*Math.pow(2,k)+1)/n; F.avg='((k\u22121)\u00b72\u1d4f + 1)/n = '+fmtNum(F.avgVal)+'  (k = '+k+')'; }
      else F.avg='\u2248 log\u2082 n \u2212 1 = '+fmtNum(Math.log2(n)-1)+' (exact formula when n = 2\u1d4f \u2212 1)'; }
    if(alg==='ins'){ F.best='n \u2212 1 = '+(n-1); F.worst='n(n\u22121)/2 = '+(n*(n-1)/2); F.avgVal=n*(n-1)/4+n-harmonic(n); F.avg='n(n\u22121)/4 + n \u2212 H\u2099 = '+fmtNum(F.avgVal); }
    if(alg==='bub'){ F.best='n \u2212 1 = '+(n-1); F.worst='n(n\u22121)/2 = '+(n*(n-1)/2); F.avg='no simple closed form; \u0398(n\u00b2)'; }
    var bestOK = (alg==='lin'||alg==='bin'&&!uns) ? best===1 : (alg==='ins'||alg==='bub') ? best===n-1 : true;
    var worstOK = alg==='lin' ? worst===n : alg==='bin' ? worst===lg : worst===n*(n-1)/2;
    var avgOK = F.avgVal===null ? null : Math.abs(F.avgVal-avg)<1e-9;
    var box=$('ca-cards'); box.innerHTML='';
    [['Best case',best,F.best,bestEx,bestOK],['Average case',avg,F.avg,results.length.toLocaleString('en-US')+' inputs averaged',avgOK],['Worst case',worst,F.worst,worstEx,worstOK]].forEach(function(c){
      var d=el('div','case'); var h=el('h5'); h.textContent=c[0]; d.appendChild(h);
      var b=el('div','big'); b.textContent=fmtNum(c[1]); d.appendChild(b);
      var fx=el('div','fx'); fx.textContent='formula: '+c[2]; d.appendChild(fx);
      var ex=el('div','ex'); ex.textContent=(c[0]==='Average case'?'':'e.g. ')+c[3]; d.appendChild(ex);
      if(c[4]!==null){ var ok=el('div','ok'); ok.textContent = c[4] ? '\u2714 matches the formula' : '\u2718 differs from the formula'; if(!c[4]) ok.style.color='var(--red)'; d.appendChild(ok); }
      box.appendChild(d);
    });
    caChart(freq, best, worst, avg, results.length);
    var keys=Object.keys(freq).map(Number).sort(function(x,y){return x-y;});
    var h='<table><tr><th>Comparisons</th><th>Number of inputs</th><th>Share</th></tr>'+keys.map(function(k){ return '<tr><td>'+k+'</td><td>'+freq[k].toLocaleString('en-US')+'</td><td>'+(100*freq[k]/results.length).toFixed(1)+'%</td></tr>'; }).join('')+'</table>';
    $('ca-table').innerHTML=h;
  }
  function caChart(freq, best, worst, avg, total){
    var svg=$('ca-svg'); while(svg.firstChild) svg.removeChild(svg.firstChild);
    var W=680, H=270, L=56, R=16, T=26, B=46, pw=W-L-R, ph=H-T-B;
    svg.setAttribute('viewBox','0 0 '+W+' '+H);
    var lo=best, hi=worst, span=hi-lo+1, maxF=0; for(var k in freq) maxF=Math.max(maxF,freq[k]);
    var slot=pw/span, bw=Math.max(2, Math.min(42, slot-2));
    function X(c){ return L+(c-lo)*slot+slot/2; }
    function Y(v){ return T+ph-v/maxF*ph; }
    var ax=S('g',{'class':'ax'},svg);
    var step=niceStep(maxF/4); if(step<1) step=1;
    for(var v=0; v<=maxF*1.0001; v+=step){ var y=Y(v); S('line',{x1:L,x2:L+pw,y1:y,y2:y,stroke:'var(--theme-line)'},ax); TX(ax,L-8,y+4,fmtNum(v),{'text-anchor':'end'}); }
    S('line',{x1:L,x2:L+pw,y1:T+ph,y2:T+ph,stroke:'var(--theme-muted)','stroke-width':1.2},ax);
    var every=Math.ceil(span/14);
    for(var c=lo;c<=hi;c++){ if((c-lo)%every===0 || c===hi) TX(ax,X(c),T+ph+16,String(c),{'text-anchor':'middle'}); }
    TX(ax,L+pw/2,H-6,'number of comparisons',{'text-anchor':'middle'});
    var tip=$('ca-tip');
    for(var c2=lo;c2<=hi;c2++){
      var f=freq[c2]||0; if(!f) continue;
      var x=X(c2)-bw/2, y0=Y(f), hgt=T+ph-y0;
      var r=Math.min(4,bw/2,hgt);
      var d='M'+x+','+(T+ph)+' V'+(y0+r)+' Q'+x+','+y0+' '+(x+r)+','+y0+' H'+(x+bw-r)+' Q'+(x+bw)+','+y0+' '+(x+bw)+','+(y0+r)+' V'+(T+ph)+' Z';
      S('path',{d:d,fill:'var(--chart-1)'},svg);
      (function(cc,ff){
        var hit=S('rect',{x:X(cc)-slot/2,y:T,width:slot,height:ph,fill:'transparent'},svg);
        function show(ev){ tip.innerHTML=''; var b=el('b'); b.textContent=cc+' comparison'+(cc===1?'':'s'); tip.appendChild(b); var row=el('div'); var a1=el('span'); a1.textContent='inputs'; var a2=el('span'); a2.textContent=ff.toLocaleString('en-US')+' ('+(100*ff/total).toFixed(1)+'%)'; row.appendChild(a1); row.appendChild(a2); tip.appendChild(row);
          if(cc===best||cc===worst){ var r2=el('div'); r2.textContent = cc===best&&cc===worst ? 'best = worst' : cc===best ? 'best case' : 'worst case'; tip.appendChild(r2); }
          tip.style.display='block'; var bx=tip.parentNode.getBoundingClientRect(), left=ev.clientX-bx.left+12; if(left+tip.offsetWidth>bx.width) left=ev.clientX-bx.left-tip.offsetWidth-12; tip.style.left=Math.max(4,left)+'px'; tip.style.top=Math.max(4,ev.clientY-bx.top-tip.offsetHeight-8)+'px'; }
        hit.addEventListener('mousemove', show); hit.addEventListener('mouseleave', function(){ tip.style.display='none'; });
        hit.addEventListener('touchstart', function(e){ show(e.touches[0]); }, {passive:true});
      })(c2,f);
    }
    // markers
    var ax2=X(avg);
    S('line',{x1:ax2,x2:ax2,y1:T-6,y2:T+ph,stroke:'var(--theme-dark)','stroke-width':1.4,'stroke-dasharray':'5 4','pointer-events':'none'},svg);
    TX(svg,ax2,T-10,'average = '+fmtNum(Math.round(avg*100)/100),{'text-anchor':ax2>L+pw-80?'end':ax2<L+80?'start':'middle','font-size':11.5,'font-family':'var(--font-code)',fill:'var(--theme-dark)','font-weight':600,'pointer-events':'none'});
    TX(svg,X(best),T+ph+32,'best',{'text-anchor':'middle','font-size':11,'font-family':'var(--font-code)',fill:'var(--theme-ok)','font-weight':600});
    if(worst!==best) TX(svg,X(worst),T+ph+32,'worst',{'text-anchor':'middle','font-size':11,'font-family':'var(--font-code)',fill:'var(--theme-bad)','font-weight':600});
  }
  ['ca-alg','ca-uns'].forEach(function(id){ $(id).addEventListener('change', caRun); });
  $('ca-n').addEventListener('input', caRun);
  caRun();
})();
