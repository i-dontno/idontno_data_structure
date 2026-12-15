/* TREES: labs, visualisers and figures for this lesson (runs before the teacher engine). */
(function(){
var R=document.getElementById('dsa-tr'),$=function(i){return document.getElementById(i)},uid=0;
function kids(n){return n.c||[n.l,n.r].filter(Boolean)}
function walk(n,f,p){f(n,p);kids(n).forEach(function(k){walk(k,f,n)})}
function B(v,l,r){return {v:v,l:l,r:r}}
function draw(svg,rt,bin,cls){
  var cnt=0,md=0,s='';
  function lay(n,d){n.d=d;md=Math.max(md,d);var k=kids(n);if(!k.length){n.x=cnt++;return}k.forEach(function(c){lay(c,d+1)});n.x=(k[0].x+k[k.length-1].x)/2}
  function layB(n,d){if(!n)return;layB(n.l,d+1);n.x=cnt++;n.d=d;md=Math.max(md,d);layB(n.r,d+1)}
  if(!rt){svg.innerHTML='';svg.setAttribute('viewBox','0 0 300 60');svg.innerHTML='<text x="150" y="35" text-anchor="middle" style="fill:var(--theme-muted)" font-size="14">Empty tree. Insert a number.</text>';return}
  bin?layB(rt,0):lay(rt,0);
  var W=Math.max(cnt*54+20,260),H=(md+1)*62+10,off=(W-(cnt-1)*54)/2;
  function X(n){return off+n.x*54}function Y(n){return 30+n.d*62}
  svg._m={};
  walk(rt,function(n){if(!n.id)n.id=++uid;svg._m[n.id]=n;kids(n).forEach(function(k){s+='<line class="edge" x1="'+X(n)+'" y1="'+Y(n)+'" x2="'+X(k)+'" y2="'+Y(k)+'"/>'})});
  walk(rt,function(n){s+='<g class="nd '+(cls(n)||'')+'" data-i="'+n.id+'"><circle cx="'+X(n)+'" cy="'+Y(n)+'" r="19"/><text x="'+X(n)+'" y="'+Y(n)+'">'+n.v+'</text></g>'});
  svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.innerHTML=s;
}
function pick(svg,fn){svg.addEventListener('click',function(e){var g=e.target.closest('.nd');if(g)fn(svg._m[g.getAttribute('data-i')])})}
function chips(el,a,o){el.innerHTML=a.map(function(x){return '<span class="chip'+(o?' o':'')+'">'+x+'</span>'}).join('')}
function H(n){return n?1+Math.max(H(n.l),H(n.r)):-1}
function N(n){return n?1+N(n.l)+N(n.r):0}

/* nav */


/* 1. Tree lab */
var lab=B(15);delete lab.l;delete lab.r;
function G(v,c){return {v:v,c:c}}
lab=G(15,[G(35,[G(3,[G(1),G(10)]),G(6)]),G(9),G(40,[G(5,[G(8),G(4),G(41)]),G(7)])]);
walk(lab,function(n,p){n.p=p||null});
var selN=null,cnt=0,mx=0,deg=0,svgL=$('lab');
walk(lab,function(n){cnt++;mx=Math.max(mx,0);deg=Math.max(deg,kids(n).length)});
function dep(n){var d=0;while(n.p){d++;n=n.p}return d}
function ht(n){var k=kids(n);return k.length?1+Math.max.apply(null,k.map(ht)):0}
function anc(n){var a=[];while(n.p){n=n.p;a.push(n)}return a}
function des(n){var a=[];walk(n,function(x){if(x!==n)a.push(x)});return a}
function vs(a){return a.length?a.map(function(x){return x.v}).join(', '):'none'}
function labDraw(){
  var A=selN?anc(selN):[],D=selN?des(selN):[],S=selN&&selN.p?kids(selN.p).filter(function(x){return x!==selN}):[];
  draw(svgL,lab,false,function(n){return n===selN?'sel':A.indexOf(n)>-1?'anc':D.indexOf(n)>-1?'des':S.indexOf(n)>-1?'sib':''});
  var h=selN?('<div><b>Node '+selN.v+'</b> is a '+(!selN.p?'root':kids(selN).length?'internal node':'leaf node')+'</div><div><b>Parent:</b> '+(selN.p?selN.p.v:'none')+'</div><div><b>Children:</b> '+vs(kids(selN))+'</div><div><b>Siblings:</b> '+vs(S)+'</div><div><b>Level (depth):</b> '+dep(selN)+'</div><div><b>Degree:</b> '+kids(selN).length+'</div><div><b>Ancestors:</b> '+vs(A)+'</div><div><b>Descendants:</b> '+vs(D)+'</div><div><b>Height of its subtree:</b> '+ht(selN)+'</div>'):'<div>Tap a node to see its parent, children, siblings, level, degree, ancestors and descendants.</div>';
  $('labinfo').innerHTML=h;
}
chips($('labstats'),['Nodes N = '+cnt,'Edges = N-1 = '+(cnt-1),'Height = '+ht(lab),'Degree of tree = '+deg]);
pick(svgL,function(n){selN=n;labDraw()});labDraw();

/* 2. Types */
var T={
 Full:{t:B(12,B(8,B(5),B(11)),B(18)),d:'Every node has 0 or 2 children. No node has exactly one child.',f:['If there are n internal nodes, there are n + 1 leaves.','Total nodes = 2n + 1.','Leaves may sit on different levels.']},
 Complete:{t:B(1,B(2,B(4),B(5)),B(3,B(6))),d:'Every level is completely filled except possibly the last, and the last level is filled from left to right.',f:['At most one node has exactly one child.','Height = floor(log2 n).','Stored compactly in an array: children of index i are 2i+1 and 2i+2. Heaps use this.']},
 Perfect:{t:B(1,B(2,B(4),B(5)),B(3,B(6),B(7))),d:'Every internal node has 2 children and all leaves are on the same level. No gaps at all.',f:['Height h: 2^h leaves.','Total nodes = 2^(h+1) - 1.','Height = log2(N + 1) - 1.']},
 Skewed:{t:B(1,0,B(2,0,B(3,0,B(4)))),d:'Every node has only one child, so the tree behaves like a linked list.',f:['Height = n - 1.','Search takes O(n).','This is the worst case a BST can degrade to.']}
};
var tk=Object.keys(T);
function showT(k){
  Array.prototype.forEach.call($('tabs').children,function(b){b.className='b'+(b.textContent===k?' on':'')});
  draw($('typesvg'),T[k].t,true,function(){return ''});
  $('typeinfo').innerHTML='<div><b>'+k+' binary tree</b></div><div>'+T[k].d+'</div>'+T[k].f.map(function(x){return '<div>&bull; '+x+'</div>'}).join('');
}
tk.forEach(function(k){var b=document.createElement('button');b.className='b';b.textContent=k;b.onclick=function(){showT(k)};$('tabs').appendChild(b)});
showT('Full');
function hcalc(){var h=+$('hs').value;$('hv').textContent='h = '+h;$('hout').innerHTML='Leaves = 2^'+h+' = '+Math.pow(2,h)+' &middot; Internal = '+(Math.pow(2,h)-1)+' &middot; Total = 2^'+(h+1)+' - 1 = '+(Math.pow(2,h+1)-1)+'. Check: leaves = internal + 1.'}
$('hs').oninput=hcalc;hcalc();

/* 3. Traversals */
var TT=B(1,B(2,B(4),B(5)),B(3,B(6),B(7))),tm='Preorder',seq=[],ti=0,tmr=null;
var MD={
 Preorder:['Root, Left, Right','def preorder(n):\n    if n:\n        print(n.data)\n        preorder(n.left)\n        preorder(n.right)'],
 Inorder:['Left, Root, Right. On a BST this prints keys in sorted order.','def inorder(n):\n    if n:\n        inorder(n.left)\n        print(n.data)\n        inorder(n.right)'],
 Postorder:['Left, Right, Root. Children are always visited before their parent.','def postorder(n):\n    if n:\n        postorder(n.left)\n        postorder(n.right)\n        print(n.data)'],
 'Level order':['BFS: visit nodes level by level using a queue.','from collections import deque\ndef level_order(root):\n    q = deque([root])\n    while q:\n        n = q.popleft()\n        print(n.data)\n        if n.left: q.append(n.left)\n        if n.right: q.append(n.right)']
};
function mkSeq(m){var o=[];function r(n){if(!n)return;if(m==='Preorder')o.push(n);r(n.l);if(m==='Inorder')o.push(n);r(n.r);if(m==='Postorder')o.push(n)}
  if(m==='Level order'){var q=[TT];while(q.length){var n=q.shift();o.push(n);if(n.l)q.push(n.l);if(n.r)q.push(n.r)}}else r(TT);return o}
function tdraw(){
  var done=seq.slice(0,ti);
  draw($('trav'),TT,true,function(n){return ti&&seq[ti-1]===n?'cur':done.indexOf(n)>-1?'done':''});
  chips($('tout'),done.map(function(n){return n.v}),true);
  $('tmsg').textContent=ti?('Visited node '+seq[ti-1].v+' ('+ti+' of '+seq.length+')'):'Press Step or Play. The yellow node is being visited.';
}
function tset(m){tm=m;clearInterval(tmr);$('tplay').textContent='Play';seq=mkSeq(m);ti=0;
  Array.prototype.forEach.call($('tmodes').children,function(b){b.className='b'+(b.textContent===m?' on':'')});
  $('tdesc').innerHTML='<b>'+m+':</b> '+MD[m][0];$('tcode').textContent=MD[m][1];tdraw()}
Object.keys(MD).forEach(function(m){var b=document.createElement('button');b.className='b';b.textContent=m;b.onclick=function(){tset(m)};$('tmodes').appendChild(b)});
function tnext(){if(ti<seq.length){ti++;tdraw()}else{clearInterval(tmr);$('tplay').textContent='Play'}}
$('tstep').onclick=tnext;
$('treset').onclick=function(){tset(tm)};
$('tplay').onclick=function(){if($('tplay').textContent==='Pause'){clearInterval(tmr);$('tplay').textContent='Play';return}
  if(ti>=seq.length){ti=0}$('tplay').textContent='Pause';tmr=setInterval(tnext,800)};
pick($('trav'),function(){});
tset('Preorder');

/* 4. BST lab */
var BT=null,mark={},busy=false;
function bdraw(){draw($('bst'),BT,true,function(n){return mark[n.id]||''});
  var n=N(BT),h=H(BT);
  chips($('bstat'),['Nodes = '+n,'Height = '+h,(n>3&&h===n-1)?'SKEWED: acts like a linked list, O(n)':'Search steps at most '+(h+1)]);}
function say(t,w){$('bmsg').className='a-msg'+(w?' a-warn':'');$('bmsg').innerHTML=t}
function ins(v){if(!BT){BT=B(v);return true}var c=BT;for(;;){if(v===c.v)return false;if(v<c.v){if(!c.l){c.l=B(v);return true}c=c.l}else{if(!c.r){c.r=B(v);return true}c=c.r}}}
function val(){var s=$('bv').value;if(s===''){say('Type a number first.',1);return null}return parseInt(s,10)}
$('bins').onclick=function(){var v=val();if(v===null||busy)return;mark={};say(ins(v)?'Inserted '+v+'. Compare with each node: smaller goes left, larger goes right.':v+' is already in the tree. A BST holds distinct keys here.',0);bdraw();$('bv').value=''};
$('bv').onkeydown=function(e){if(e.key==='Enter')$('bins').onclick()};
$('bsea').onclick=function(){var v=val();if(v===null||busy)return;if(!BT){say('The tree is empty.',1);return}
  mark={};bdraw();var c=BT,path=[],log=[];
  while(c){path.push(c);if(v===c.v){log.push(c.v+' = '+v+' found');break}if(v<c.v){log.push(v+' &lt; '+c.v+', go left');c=c.l}else{log.push(v+' &gt; '+c.v+', go right');c=c.r}}
  var hit=c!==null&&c!==undefined,i=0;busy=true;
  (function step(){if(i<path.length){mark[path[i].id]='hit';bdraw();say(log[i],0);i++;setTimeout(step,650)}
   else{if(hit)mark[path[path.length-1].id]='found';else path.forEach(function(n){mark[n.id]='miss'});bdraw();say(hit?'Found '+v+' after '+path.length+' comparison(s).':v+' not found after '+path.length+' comparison(s).',!hit);busy=false}})();
};
$('bino').onclick=function(){if(busy)return;var o=[];(function r(n){if(n){r(n.l);o.push(n.v);r(n.r)}})(BT);say('Inorder (sorted): '+(o.join(', ')||'empty'),0)};
$('bpre').onclick=function(){if(busy)return;BT=null;mark={};[20,11,23,9,13,21,30].forEach(ins);say('Class example loaded. Try searching 13, then 25.',0);bdraw()};
$('bskew').onclick=function(){if(busy)return;BT=null;mark={};[1,2,3,4,5,6].forEach(ins);say('Sorted input gave a right-skewed tree. Height equals n - 1, so search is O(n).',1);bdraw()};
$('bclr').onclick=function(){if(busy)return;BT=null;mark={};say('',0);bdraw()};
$('bpre').onclick();
$('copy').onclick=function(){var t=$('bcode').textContent;if(navigator.clipboard){navigator.clipboard.writeText(t)}$('copy').textContent='Copied'};


})();
