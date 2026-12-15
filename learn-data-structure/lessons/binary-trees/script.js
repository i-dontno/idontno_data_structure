/* BINARY TREES: labs, visualisers and figures for this lesson (runs before the teacher engine). */
(function(){
var $=function(i){return document.getElementById(i)},P=Math.pow;
function B(v,l,r){return {v:v,l:l,r:r}}
function kids(n){return [n.l,n.r].filter(Boolean)}
function walk(n,f){f(n);kids(n).forEach(function(k){walk(k,f)})}
function lg(n){var k=0;while(P(2,k+1)<=n)k++;return k}
function dep(i){var d=0;while(i>1){i=Math.floor(i/2);d++}return d}
function draw(svg,rt){
  var cnt=0,md=0,s='';
  (function lay(n,d){if(!n)return;lay(n.l,d+1);n.x=cnt++;n.d=d;md=Math.max(md,d);lay(n.r,d+1)})(rt,0);
  var W=Math.max(cnt*54+20,260),Hh=(md+1)*62+10,off=(W-(cnt-1)*54)/2;
  function X(n){return off+n.x*54}function Y(n){return 30+n.d*62}
  walk(rt,function(n){kids(n).forEach(function(k){s+='<line class="edge" x1="'+X(n)+'" y1="'+Y(n)+'" x2="'+X(k)+'" y2="'+Y(k)+'"/>'})});
  walk(rt,function(n){s+='<g class="nd"><circle cx="'+X(n)+'" cy="'+Y(n)+'" r="18"/><text x="'+X(n)+'" y="'+Y(n)+'">'+n.v+'</text></g>'});
  svg.setAttribute('viewBox','0 0 '+W+' '+Hh);svg.innerHTML=s;
}


/* ---- Classifier lab: nodes stored by level-order position ---- */
var BN={1:1},MX=31,PR=[['Full, not complete',[1,2,3,6,7]],['Complete, not full',[1,2,3,4,5,6]],['Full + complete, not perfect',[1,2,3,4,5]],['Perfect',[1,2,3,4,5,6,7]],['Skewed chain',[1,3,7,15]]];
function px(i){var d=dep(i),k=i-P(2,d);return [(k+0.5)*800/P(2,d),28+d*62]}
function setT(a){BN={};a.forEach(function(i){BN[i]=1});bdraw()}
function rem(i){if(!BN[i])return;delete BN[i];rem(2*i);rem(2*i+1)}
function bdraw(){
  var s='',ids=Object.keys(BN).map(Number),g=[];
  ids.forEach(function(i){var a=px(i);[2*i,2*i+1].forEach(function(c){if(c>MX)return;var b=px(c);
    if(BN[c])s+='<line class="edge" x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'"/>';else g.push(c)})});
  if(!ids.length)g.push(1);
  g.forEach(function(c){var b=px(c);s+='<g class="nd gh" data-g="'+c+'"><circle cx="'+b[0]+'" cy="'+b[1]+'" r="15"/><text x="'+b[0]+'" y="'+b[1]+'">+</text></g>'});
  ids.forEach(function(i){var b=px(i);s+='<g class="nd" data-n="'+i+'"><circle cx="'+b[0]+'" cy="'+b[1]+'" r="18"/><text x="'+b[0]+'" y="'+b[1]+'">'+i+'</text></g>'});
  $('bsv').innerHTML=s;classify(ids);
}
function badge(ok,name,why){return '<div><span class="badge '+(ok?'y':'n')+'">'+(ok?'YES':'NO')+'</span><b>'+name+'</b>'+(why?'<br><small>'+why+'</small>':'')+'</div>'}
function classify(ids){
  if(!ids.length){$('cls').innerHTML='<div>Empty tree. Tap + to add a root.</div>';$('lvl').innerHTML='';return}
  var N=ids.length,h=0,bad=0,gap=0,k;
  ids.forEach(function(i){h=Math.max(h,dep(i));if(!!BN[2*i]!==!!BN[2*i+1]&&!bad)bad=i});
  ids.sort(function(a,b){return a-b});
  for(k=1;k<=ids[N-1];k++){if(!BN[k]){gap=k;break}}
  var full=!bad,comp=!gap,perf=N===P(2,h+1)-1;
  $('cls').innerHTML='<div><b>N = '+N+'</b> nodes &middot; <b>h = '+h+'</b> &middot; edges = '+(N-1)+'</div>'+
   badge(full,'Full',full?'':'Position '+bad+' has exactly one child.')+
   badge(comp,'Complete',comp?'':'Position '+gap+' is empty but a later position is filled.')+
   badge(perf,'Perfect',perf?'':'N is '+N+', a perfect tree of height '+h+' needs '+(P(2,h+1)-1)+'.');
  var c=[],d,t;for(d=0;d<=h;d++){t=0;ids.forEach(function(i){if(dep(i)===d)t++});c.push('<span class="chip">level '+d+': '+t+' / '+P(2,d)+'</span>')}
  $('lvl').innerHTML=c.join('');
}
$('bsv').addEventListener('click',function(e){var g=e.target.closest('.nd');if(!g)return;
  if(g.getAttribute('data-g'))BN[+g.getAttribute('data-g')]=1;else rem(+g.getAttribute('data-n'));bdraw()});
PR.forEach(function(p){var b=document.createElement('button');b.className='b';b.textContent=p[0];b.onclick=function(){setT(p[1])};$('pre').appendChild(b)});
var cb=document.createElement('button');cb.className='b pri';cb.textContent='Clear';cb.onclick=function(){setT([])};$('pre').appendChild(cb);
setT(PR[0][1]);

/* ---- Formula lab ---- */
var ty='General',md='h',lv=false,TY=['General','Full','Complete','Perfect'];
function perf(h){return h<0?null:B(0,perf(h-1),perf(h-1))}
function chain(h){return h===0?B(0):B(0,0,chain(h-1))}
function fmin(h){return h===0?B(0):B(0,fmin(h-1),B(0))}
function cmin(h){if(h===0)return B(0);var t=perf(h-1),c=t,i;for(i=0;i<h-1;i++)c=c.l;c.l=B(0);return t}
function num(t){var q=[t],k=1,n;while(q.length){n=q.shift();n.v=k++;if(n.l)q.push(n.l);if(n.r)q.push(n.r)}return t}
function mk(b,t,h){return t==='General'?chain(h):t==='Full'?fmin(h):t==='Complete'?cmin(h):perf(h)}
function show(a){return a+(lv?1:0)}
function calc(){
  var v=parseInt($('cv').value,10),r=$('cres'),o='',hh,max,mn,w,i,f;
  Array.prototype.forEach.call($('ctype').children,function(b){b.className='b'+(b.textContent===ty?' on':'')});
  Array.prototype.forEach.call($('cmode').children,function(b){b.className='b'+(b.getAttribute('data-m')===md?' on':'')});
  $('clab').textContent=md==='h'?(lv?'Number of levels':'Height h'):'Nodes N';
  $('cconv').textContent='Height counted in: '+(lv?'levels':'edges');
  if(isNaN(v)||v<(md==='h'&&!lv?0:1)){r.innerHTML='<div class="bad">Enter a valid number.</div>';return}
  if(md==='h'){
    hh=v-(lv?1:0);if(hh>40){r.innerHTML='<div class="bad">Use a height up to 40.</div>';return}
    max=P(2,hh+1)-1;
    mn=ty==='General'?hh+1:ty==='Full'?2*hh+1:ty==='Complete'?P(2,hh):max;
    w=[];for(i=0;i<=Math.min(hh,6);i++)w.push(P(2,i));
    o='<div>'+ty+' tree, h = '+hh+' ('+(hh+1)+' levels)</div><div>Most nodes: '+w.join(' + ')+(hh>6?' + &hellip;':'')+' = 2<sup>'+(hh+1)+'</sup> &minus; 1 = <b>'+max+'</b></div>'+
      '<div>Fewest nodes: '+(ty==='General'?'one node per level, h + 1 = ':ty==='Full'?'spine (h+1) + one leaf per internal node (h) = 2h + 1 = ':ty==='Complete'?'full levels 0 to h&minus;1 (2<sup>h</sup> &minus; 1) + 1 node = 2<sup>h</sup> = ':'every level full, 2<sup>h+1</sup> &minus; 1 = ')+'<b>'+mn+'</b></div>';
    $('cdraw').style.display=hh<=4?'grid':'none';
    if(hh<=4){draw($('cmin'),num(mk(0,ty,hh)));draw($('cmax'),num(perf(hh)))}
  }else{
    $('cdraw').style.display='none';f=lg(v);
    o='<div>'+ty+' tree with N = '+v+' nodes</div>';
    if(ty==='General')o+='<div>Smallest height: N &le; 2<sup>h+1</sup> &minus; 1, so h = &lceil;log<sub>2</sub>('+(v+1)+')&rceil; &minus; 1 = <b>'+show(f)+'</b></div><div>Tallest: a chain, N &minus; 1 = <b>'+show(v-1)+'</b></div>';
    if(ty==='Full'){if(v%2===0)o+='<div class="bad">Invalid: a full tree always has an odd number of nodes.</div>';else o+='<div>Smallest height: &lceil;log<sub>2</sub>('+(v+1)+')&rceil; &minus; 1 = <b>'+show(f)+'</b></div><div>Tallest: N &ge; 2h + 1, so h = &lfloor;('+v+' &minus; 1)/2&rfloor; = <b>'+show((v-1)/2)+'</b></div>'}
    if(ty==='Complete')o+='<div>Height is fixed: h = &lfloor;log<sub>2</sub>'+v+'&rfloor; = <b>'+show(f)+'</b> (smallest and tallest are the same)</div>';
    if(ty==='Perfect'){var g=lg(v+1);if(P(2,g)===v+1)o+='<div>N + 1 = '+(v+1)+' = 2<sup>'+g+'</sup>, so h = log<sub>2</sub>(N+1) &minus; 1 = <b>'+show(g-1)+'</b></div>';
      else o+='<div class="bad">No perfect tree has exactly '+v+' nodes because N + 1 = '+(v+1)+' is not a power of 2.</div><div>Tallest perfect tree that fits: h = &lfloor;log<sub>2</sub>(N+1)&rfloor; &minus; 1 = <b>'+show(g-1)+'</b> ('+(P(2,g)-1)+' nodes)</div>'}
  }
  r.innerHTML=o;
}
TY.forEach(function(t){var b=document.createElement('button');b.className='b';b.textContent=t;b.onclick=function(){ty=t;calc()};$('ctype').appendChild(b)});
[['h','Given height'],['n','Given N nodes']].forEach(function(m){var b=document.createElement('button');b.className='b';b.textContent=m[1];b.setAttribute('data-m',m[0]);b.onclick=function(){md=m[0];$('cv').value=md==='h'?3:15;calc()};$('cmode').appendChild(b)});
$('cv').oninput=calc;$('cconv').onclick=function(){lv=!lv;calc()};calc();

/* ---- Derivations ---- */
function m(t){return '<span class="m">'+t+'</span>'}
var DV=[
 ['Edges = n &minus; 1',[
  'Every node except the root has exactly one parent, so exactly one edge joins it to that parent.',
  'There are n &minus; 1 non-root nodes, and each owns one edge.'+m('edges = n &minus; 1')]],
 ['Max nodes at level i',[
  'Level 0 holds only the root.'+m('1 = 2<sup>0</sup>'),
  'Each node has at most 2 children, so level i+1 holds at most twice as many nodes as level i.'+m('1, 2, 4, 8, 16, ...'),
  'Induction: if level i has at most 2<sup>i</sup> nodes, level i+1 has at most 2 &times; 2<sup>i</sup> = 2<sup>i+1</sup>.'+m('N<sub>i</sub><sup>max</sup> = 2<sup>i</sup>')]],
 ['Max nodes for height h',[
  'The most nodes occur when every level from 0 to h is completely full.'+m('S = 1 + 2 + 4 + ... + 2<sup>h</sup>'),
  'Multiply both sides by 2.'+m('2S = 2 + 4 + 8 + ... + 2<sup>h+1</sup>'),
  'Subtract the first line from the second. Almost every term cancels.'+m('2S &minus; S = 2<sup>h+1</sup> &minus; 1'),
  'So S = 2<sup>h+1</sup> &minus; 1. (This is the geometric series with ratio 2 and h+1 terms.)'+m('N<sub>max</sub> = 2<sup>h+1</sup> &minus; 1'),
  '<small>Check, h = 3: 1 + 2 + 4 + 8 = 15 = 2<sup>4</sup> &minus; 1.</small>']],
 ['Min nodes for height h',[
  '<b>General:</b> a path of height h has h + 1 nodes (h edges). A chain uses nothing else.'+m('N<sub>min</sub> = h + 1'),
  '<b>Full:</b> the path has h + 1 nodes and h of them are internal. A full tree gives each internal node 2 children: one continues the path, the other must be an extra leaf.'+m('N<sub>min</sub> = (h + 1) + h = 2h + 1'),
  '<b>Complete:</b> levels 0 to h &minus; 1 must be full, and level h needs at least one node. Same geometric series, now with h terms.'+m('(1 + 2 + ... + 2<sup>h-1</sup>) + 1 = (2<sup>h</sup> &minus; 1) + 1 = 2<sup>h</sup>'),
  '<b>Perfect:</b> every level is full, so min equals max.'+m('N = 2<sup>h+1</sup> &minus; 1'),
  '<small>Check, h = 3: 4, 7, 8 and 15. These match the minimum-trees drawn in the Formula lab.</small>']],
 ['Height from N: smallest and tallest',[
  'Smallest height: N nodes must fit in a tree whose capacity is 2<sup>h+1</sup> &minus; 1.'+m('N &le; 2<sup>h+1</sup> &minus; 1'),
  'Add 1 to both sides.'+m('N + 1 &le; 2<sup>h+1</sup>'),
  'Take log<sub>2</sub> of both sides. It keeps the inequality because log<sub>2</sub> is increasing.'+m('h &ge; log<sub>2</sub>(N+1) &minus; 1'),
  'Height must be a whole number, so take the smallest integer allowed.'+m('h<sub>min</sub> = &lceil;log<sub>2</sub>(N+1)&rceil; &minus; 1 = &lfloor;log<sub>2</sub>N&rfloor;'),
  'Tallest: use the minimum-node formulas. General needs N &ge; h + 1. Full needs N &ge; 2h + 1.'+m('h<sub>max</sub> = N &minus; 1 (general) &nbsp; h<sub>max</sub> = &lfloor;(N &minus; 1)/2&rfloor; (full)'),
  '<small>Check, N = 10: &lceil;log<sub>2</sub>11&rceil; &minus; 1 = 3 and 10 &minus; 1 = 9. Full, N = 15: &lfloor;14/2&rfloor; = 7.</small>']],
 ['Complete tree: height is fixed',[
  'From the earlier results, a complete tree of height h has between 2<sup>h</sup> and 2<sup>h+1</sup> &minus; 1 nodes.'+m('2<sup>h</sup> &le; N &lt; 2<sup>h+1</sup>'),
  'Take log<sub>2</sub> of all three parts.'+m('h &le; log<sub>2</sub>N &lt; h + 1'),
  'Exactly one whole number h satisfies this, so the smallest and tallest heights coincide.'+m('h = &lfloor;log<sub>2</sub>N&rfloor;'),
  '<small>Check, N = 10: 8 &le; 10 &lt; 16, so h = 3.</small>']],
 ['Perfect tree: height from N',[
  'Start from the node count of a perfect tree.'+m('N = 2<sup>h+1</sup> &minus; 1'),
  'Add 1, then take log<sub>2</sub>.'+m('N + 1 = 2<sup>h+1</sup> &nbsp;&rArr;&nbsp; h = log<sub>2</sub>(N+1) &minus; 1'),
  'This only works when N + 1 is a power of 2, so N is one of 1, 3, 7, 15, 31, ...',
  'If N is only a budget, find the largest h with 2<sup>h+1</sup> &minus; 1 &le; N.'+m('h<sub>max</sub> = &lfloor;log<sub>2</sub>(N+1)&rfloor; &minus; 1'),
  '<small>Check, N = 10: no perfect tree has 10 nodes. The tallest that fits has h = &lfloor;log<sub>2</sub>11&rfloor; &minus; 1 = 2 (7 nodes).</small>']]
],dk=0,ds=1;
function drv(){
  Array.prototype.forEach.call($('dtop').children,function(b,i){b.className='b'+(i===dk?' on':'')});
  var st=DV[dk][1],h='<b>'+DV[dk][0]+'</b>',i;
  for(i=0;i<ds;i++)h+='<div class="stp'+(i===st.length-1?' last':'')+'">'+(i+1)+'. '+st[i]+'</div>';
  $('dbox').innerHTML=h;$('dnext').disabled=ds>=st.length;
}
DV.forEach(function(d,i){var b=document.createElement('button');b.className='b';b.innerHTML=d[0];b.onclick=function(){dk=i;ds=1;drv()};$('dtop').appendChild(b)});
$('dnext').onclick=function(){if(ds<DV[dk][1].length){ds++;drv()}};
$('dall').onclick=function(){ds=DV[dk][1].length;drv()};
$('dreset').onclick=function(){ds=1;drv()};
drv();


})();
