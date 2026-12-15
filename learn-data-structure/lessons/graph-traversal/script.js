/* GRAPH TRAVERSAL: labs, visualisers and figures for this lesson (runs before the teacher engine). */
(function(){
var $=function(i){return document.getElementById(i)};

function chips(a){return a.length?a.map(function(x){return '<span class="chip">'+x+'</span>'}).join(''):'<span class="lg">(empty)</span>'}
function cp(o){return JSON.parse(JSON.stringify(o))}

/* ---------- drawing ---------- */
function drawG(svg,G,o){
  o=o||{};var vb=G.vb||[420,250],s='',R=18,P=G.pos,has={},v;
  G.edges.forEach(function(e){has[e[0]+'>'+e[1]]=1});
  G.edges.forEach(function(e,i){
    var a=P[e[0]],b=P[e[1]],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.sqrt(dx*dx+dy*dy)||1,ux=dx/L,uy=dy/L,cur=G.dir&&has[e[1]+'>'+e[0]],c,p0,p1,d,tx,ty,sx,sy,sl,ex,ey,el,cl=(o.hiE===i?' hot':'')+(o.ec?o.ec(i):'');
    if(cur){c=[(a[0]+b[0])/2-uy*30,(a[1]+b[1])/2+ux*30];sx=c[0]-a[0];sy=c[1]-a[1];sl=Math.sqrt(sx*sx+sy*sy)||1;ex=b[0]-c[0];ey=b[1]-c[1];el=Math.sqrt(ex*ex+ey*ey)||1;
      p0=[a[0]+sx/sl*R,a[1]+sy/sl*R];p1=[b[0]-ex/el*R,b[1]-ey/el*R];tx=ex/el;ty=ey/el;d='M'+p0+' Q'+c+' '+p1}
    else{p0=[a[0]+ux*R,a[1]+uy*R];p1=[b[0]-ux*R,b[1]-uy*R];tx=ux;ty=uy;d='M'+p0+' L'+p1}
    s+='<path class="ge'+cl+'"'+(cl.indexOf('newe')>-1?' pathLength="1"':'')+' d="'+d+'"/>';
    if(G.dir){var bs=[p1[0]-tx*11,p1[1]-ty*11];s+='<polygon class="ah'+cl+'" points="'+p1+' '+[bs[0]-ty*5,bs[1]+tx*5]+' '+[bs[0]+ty*5,bs[1]-tx*5]+'"/>'}});
  for(v=0;v<G.n;v++){var t=o.tag?o.tag(v):'',u=o.sub?o.sub(v):'';
    s+='<g class="gv '+(o.vc?o.vc(v):'')+'" data-v="'+v+'"><circle cx="'+P[v][0]+'" cy="'+P[v][1]+'" r="'+R+'"/><text x="'+P[v][0]+'" y="'+P[v][1]+'">'+v+'</text>'+(t?'<text class="tg" x="'+P[v][0]+'" y="'+(P[v][1]-26)+'">'+t+'</text>':'')+(u?'<text class="tg" x="'+P[v][0]+'" y="'+(P[v][1]+31)+'">'+u+'</text>':'')+'</g>'}
  svg.setAttribute('viewBox','0 0 '+vb[0]+' '+vb[1]);svg.innerHTML=s}

/* ---------- graph bank ---------- */
function mk(name,n,dir,pos,edges){return {name:name,n:n,dir:dir,pos:pos,edges:edges}}
var TG=[
 mk('Tree',7,false,[[210,30],[110,100],[310,100],[60,185],[160,185],[260,185],[360,185]],[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]]),
 mk('Graph with a cycle',6,false,[[50,125],[140,50],[140,200],[230,125],[310,125],[390,125]],[[0,1],[0,2],[1,3],[2,3],[3,4],[4,5]]),
 mk('Network of 8',8,false,[[45,125],[150,45],[150,125],[150,205],[255,55],[255,195],[335,125],[400,125]],[[0,1],[0,2],[0,3],[1,4],[2,4],[3,5],[4,6],[5,6],[6,7]]),
 mk('Directed with a loop',6,true,[[45,125],[140,45],[140,205],[235,125],[320,195],[385,85]],[[0,1],[0,2],[1,3],[2,3],[3,4],[4,5],[5,1]]),
 mk('Two separate parts',7,false,[[50,55],[150,55],[50,195],[150,195],[250,60],[320,125],[385,190]],[[0,1],[0,2],[1,3],[2,3],[4,5],[5,6]]),
 mk('Ring with a shortcut',6,false,[[125,45],[295,45],[380,125],[295,205],[125,205],[40,125]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[1,4]]),
 mk('Directed acyclic',6,true,[[45,125],[150,50],[265,70],[150,200],[375,70],[265,190]],[[0,1],[0,3],[1,2],[3,2],[2,4],[3,5]])
];
function adjOf(G){var a=[],i;for(i=0;i<G.n;i++)a.push([]);G.edges.forEach(function(e,k){a[e[0]].push([e[1],k]);if(!G.dir)a[e[1]].push([e[0],k])});a.forEach(function(l){l.sort(function(x,y){return x[0]-y[0]})});return a}

/* ---------- traversal frames (the real algorithms) ---------- */
function bfsF(G,s0,all){var adj=adjOf(G),n=G.n,disc=[],done=[],dist=[],order=[],q=[],tree={},F=[],i,root=s0;
  for(i=0;i<n;i++){disc.push(false);done.push(false);dist.push(-1)}
  function snap(ln,note,cur,hiE,chk){F.push({ln:ln,note:note,cur:cur===undefined?-1:cur,hiE:hiE===undefined?-1:hiE,chk:chk===undefined?-1:chk,q:q.slice(),done:done.slice(),order:order.slice(),dist:dist.slice(),tree:cp(tree),back:{}})}
  function run(st){root=st;disc[st]=true;dist[st]=0;q.push(st);snap(1,'Mark <b>'+st+'</b> as visited and put it in the queue.');
    while(q.length){var u=q.shift();done[u]=true;order.push(u);snap(3,'Take <b>'+u+'</b> from the front of the queue and <b>visit</b> it.',u);
      if(!adj[u].length)snap(4,'<b>'+u+'</b> has no neighbours to check.',u);
      adj[u].forEach(function(p){var v=p[0],k=p[1];
        if(!disc[v]){disc[v]=true;dist[v]=dist[u]+1;q.push(v);tree[k]=1;snap(6,'Neighbour <b>'+v+'</b> is new: mark it visited and add it to the back of the queue. Its distance from '+root+' is '+dist[v]+'.',u,k,v)}
        else snap(5,'Neighbour <b>'+v+'</b> is already visited, so skip it.',u,k,v)})}}
  snap(0,'Ready. The start vertex is <b>'+s0+'</b>. Press <b>Next</b> to begin.');run(s0);
  if(all)for(i=0;i<n;i++)if(!disc[i]){snap(0,'The queue is empty, but vertex <b>'+i+'</b> was never reached: it is in another part of the graph. Start a new BFS from <b>'+i+'</b>.');run(i)}
  var miss=[];for(i=0;i<n;i++)if(!disc[i])miss.push(i);
  snap(2,'The queue is empty, so BFS is finished. Visit order: <b>'+order.join(' &rarr; ')+'</b>.'+(miss.length?' Vertices '+miss.join(', ')+' were not reached from '+s0+(G.dir?' (there is no path along the arrows).':' (they are not connected to it).'):''));
  return F}
function dfsF(G,s0,all){var adj=adjOf(G),n=G.n,disc=[],done=[],on=[],order=[],st=[],tree={},back={},F=[],i;
  for(i=0;i<n;i++){disc.push(false);done.push(false);on.push(false)}
  function snap(ln,note,cur,hiE,chk){F.push({ln:ln,note:note,cur:cur===undefined?-1:cur,hiE:hiE===undefined?-1:hiE,chk:chk===undefined?-1:chk,q:st.slice(),done:done.slice(),order:order.slice(),dist:[],tree:cp(tree),back:cp(back)})}
  function rec(u,pe,pv){disc[u]=true;on[u]=true;st.push(u);order.push(u);if(pe>=0)tree[pe]=1;
    snap(1,'Visit <b>'+u+'</b>: mark it visited and push it on the stack.'+(pv>=0?' (We arrived from '+pv+'.)':''),u,pe);
    adj[u].forEach(function(p){var v=p[0],k=p[1];
      if(!G.dir&&k===pe){snap(2,'Neighbour <b>'+v+'</b> is the vertex we just came from, so skip it.',u,k,v);return}
      if(!disc[v]){snap(3,'Look at neighbour <b>'+v+'</b>: it is not visited yet, so <b>go deeper</b> to '+v+'.',u,k,v);rec(v,k,u)}
      else if(on[v]){back[k]=1;snap(3,'Neighbour <b>'+v+'</b> is already visited and still on the stack, so this edge points back to an ancestor. It is a <b>back edge</b> and shows a <b>cycle</b>.',u,k,v)}
      else snap(3,'Neighbour <b>'+v+'</b> is already visited and finished'+(G.dir?'':' (this edge was already seen from '+v+')')+', so skip it.',u,k,v)});
    done[u]=true;on[u]=false;st.pop();
    snap(5,'<b>'+u+'</b> has no unvisited neighbours left. <b>Backtrack</b>: pop it from the stack.'+(st.length?' Return to <b>'+st[st.length-1]+'</b>.':''),st.length?st[st.length-1]:-1)}
  snap(0,'Ready. The start vertex is <b>'+s0+'</b>. Press <b>Next</b> to begin.');rec(s0,-1,-1);
  if(all)for(i=0;i<n;i++)if(!disc[i]){snap(0,'The stack is empty, but vertex <b>'+i+'</b> was never reached: it is in another part of the graph. Start a new DFS from <b>'+i+'</b>.');rec(i,-1,-1)}
  var miss=[];for(i=0;i<n;i++)if(!disc[i])miss.push(i);
  snap(5,'The stack is empty, so DFS is finished. Visit order: <b>'+order.join(' &rarr; ')+'</b>.'+(miss.length?' Vertices '+miss.join(', ')+' were not reached from '+s0+(G.dir?' (there is no path along the arrows).':' (they are not connected to it).'):''));
  return F}
function sim(G,s,kind){var adj=adjOf(G),vis=[],order=[],steps=[],dist=[],i;for(i=0;i<G.n;i++){vis.push(false);dist.push(-1)}
  if(kind==='bfs'){var q=[s],par=[];vis[s]=true;par[s]=-1;dist[s]=0;
    while(q.length){var before=q.slice(),u=q.shift();order.push(u);adj[u].forEach(function(p){if(!vis[p[0]]){vis[p[0]]=true;par[p[0]]=u;dist[p[0]]=dist[u]+1;q.push(p[0])}});steps.push({v:u,from:par[u],before:before,after:q.slice()})}}
  else{var path=[];(function rec(u,p){vis[u]=true;order.push(u);path.push(u);steps.push({v:u,from:p,path:path.slice()});adj[u].forEach(function(x){if(!vis[x[0]])rec(x[0],u)});path.pop()})(s,-1)}
  return {order:order,steps:steps,dist:dist}}

/* ---------- step-by-step visualizer ---------- */
var PSEUDO={bfs:['BFS(start):','  mark start visited; enqueue(start)','  while queue is not empty:','    u = dequeue(); visit u','    for each neighbour v of u:','      if v is not visited:','        mark v visited; enqueue(v)'],
 dfs:['DFS(u):','  mark u visited; visit u; push u','  for each neighbour v of u:','    if v is not visited:','      DFS(v)      // go deeper','  // no neighbours left: pop u (backtrack)']};
function dsHtml(kind,f,pf,back){
  var cur=f.q,prev=pf?pf.q:cur,anim=pf&&!back,add=anim?cur.filter(function(x){return prev.indexOf(x)<0}):[],rem=anim?prev.filter(function(x){return cur.indexOf(x)<0}):[],op,i,h,bfs=kind==='bfs';
  op=back?'going back one step':add.length?(bfs?'ENQUEUE ':'PUSH ')+add.join(', '):rem.length?(bfs?'DEQUEUE ':'POP ')+rem.join(', '):'no change to the '+(bfs?'queue':'stack');
  h='<div><span class="op'+(add.length||rem.length?'':' none')+'">'+op+'</span></div>';
  if(bfs){h+='<div class="qlab"><span>&larr; DEQUEUE here (front)</span><span>ENQUEUE here (back) &larr;</span></div><div class="qtube">';
    rem.forEach(function(x){h+='<div class="qi out">'+x+'</div>'});
    cur.forEach(function(x,i){var t=(i===0?'front':'')+(i===0&&i===cur.length-1?' / ':'')+(i===cur.length-1?'back':'');h+='<div class="qi'+(add.indexOf(x)>-1?' in':'')+'">'+x+'<small>'+t+'</small></div>'});
    if(!cur.length&&!rem.length)h+='<span class="lg">queue is empty</span>';
    h+='</div><div class="lg">Queue = first in, first out. New vertices join at the back. We always take from the front.</div>'}
  else{h+='<div class="stkw"><div class="slab">PUSH / POP here &darr;</div><div class="stk">';
    rem.forEach(function(x){h+='<div class="si out">'+x+'</div>'});
    for(i=cur.length-1;i>=0;i--)h+='<div class="si'+(add.indexOf(cur[i])>-1?' in':'')+'">'+cur[i]+(i===cur.length-1?'<small>top</small>':'')+'</div>';
    if(!cur.length&&!rem.length)h+='<span class="lg" style="text-align:center">stack is empty</span>';
    h+='</div><div class="slab">bottom</div></div><div class="lg">Stack = last in, first out. We push and pop at the top only.</div>'}
  h+='<div style="margin-top:8px"><b>Visit order</b></div><div>'+f.order.map(function(x,i){return '<span class="chip'+(anim&&i>=(pf?pf.order.length:0)?' in':'')+'">'+x+'</span>'}).join('')+(f.order.length?'':'<span class="lg">(none yet)</span>')+'</div>';
  return h}
function TR(el,kind,ext){
  var S=ext||{gi:0,s:0,all:false},F=[],k=0,tm=null,G,h,pf=null,pk=0;
  h=ext?'':'<div class="row" data-r="g"></div><div class="row"><label>Start vertex <select data-r="s"></select></label><label><input type="checkbox" data-r="a"> visit all parts (for disconnected graphs)</label></div>';
  h+='<div class="grid'+(ext?' one':'')+'"><div class="a-card"><svg class="t"></svg><div class="lg">Amber = current &middot; blue = waiting in the '+(kind==='bfs'?'queue':'stack')+' &middot; green = finished &middot; thick indigo = tree edges'+(kind==='dfs'?' &middot; dashed red = back edge':'')+'</div></div>';
  h+='<div>'+(ext?'':'<div class="a-card pc"></div>')+'<div class="a-card ds"></div></div></div><div class="res"></div><div class="row"><button class="b">&larr; Back</button><button class="b pri">Next &rarr;</button><button class="b">Auto-play</button><button class="b">Restart</button><span class="chip"></span></div>';
  el.innerHTML=h;
  var sv=el.querySelector('svg'),ds=el.querySelector('.ds'),pc=el.querySelector('.pc'),rs=el.querySelector('.res'),bs=el.querySelectorAll('.row:last-child button'),ch=el.querySelector('.row:last-child .chip');
  function stop(){clearInterval(tm);bs[2].textContent='Auto-play'}
  function render(){var f=F[k],back=pf&&k<pk,pt=pf?pf.tree:{};
    drawG(sv,G,{hiE:f.hiE,ec:function(i){return (f.tree[i]?' tree'+(!back&&pf&&!pt[i]?' newe':''):'')+(f.back[i]?' back':'')},
      vc:function(v){var inq=f.q.indexOf(v)>-1,was=pf&&pf.q.indexOf(v)>-1;return (f.cur===v?'cur':inq?'q':f.done[v]?'dn':'')+(f.chk===v?' ck':'')+(!back&&pf&&inq&&!was?' pop':'')},
      tag:function(v){var x=f.order.indexOf(v);return x>-1?'#'+(x+1):''},sub:function(v){return kind==='bfs'&&f.dist[v]>-1?'d='+f.dist[v]:''}});
    ds.innerHTML=dsHtml(kind,f,pf,back);
    if(pc)pc.innerHTML=PSEUDO[kind].map(function(l,i){return '<div class="pl'+(i===f.ln?' on':'')+'">'+l.replace(/</g,'&lt;')+'</div>'}).join('');
    rs.innerHTML='<b>Step '+(k+1)+' of '+F.length+':</b> '+f.note;ch.textContent=(k+1)+' / '+F.length;bs[0].disabled=k===0;bs[1].disabled=k===F.length-1;pf=f;pk=k}
  function load(){G=TG[S.gi];if(S.s>=G.n)S.s=0;F=(kind==='bfs'?bfsF:dfsF)(G,S.s,S.all);k=0;pf=null;stop();render()}
  bs[0].onclick=function(){stop();if(k>0){k--;render()}};bs[1].onclick=function(){stop();if(k<F.length-1){k++;render()}};bs[3].onclick=function(){stop();k=0;pf=null;render()};
  bs[2].onclick=function(){if(bs[2].textContent==='Pause'){stop();return}if(k>=F.length-1)k=0;bs[2].textContent='Pause';render();tm=setInterval(function(){if(k<F.length-1){k++;render()}else stop()},1100)};
  if(!ext){var gr=el.querySelector('[data-r="g"]'),sl=el.querySelector('[data-r="s"]'),al=el.querySelector('[data-r="a"]');
    function fillS(){var o='',i;for(i=0;i<TG[S.gi].n;i++)o+='<option value="'+i+'"'+(i===S.s?' selected':'')+'>'+i+'</option>';sl.innerHTML=o}
    TG.forEach(function(g,i){var b=document.createElement('button');b.className='b'+(i===0?' on':'');b.textContent=g.name;b.onclick=function(){S.gi=i;S.s=0;Array.prototype.forEach.call(gr.children,function(x,j){x.className='b'+(j===i?' on':'')});fillS();load()};gr.appendChild(b)});
    sl.onchange=function(){S.s=+sl.value;load()};al.onchange=function(){S.all=al.checked;load()};fillS()}
  load();return {load:load}}
Array.prototype.forEach.call(document.querySelectorAll('#dsa-gt .tr'),function(el){if(!el.id)TR(el,el.getAttribute('data-k'))});

/* ---------- analogies, forgetting visited, which-to-use ---------- */
var AN=[['Ripples in a pond','BFS','A stone makes ripples that spread out in rings. BFS visits all vertices 1 step away, then all vertices 2 steps away, and so on.'],
 ['Floors of a building','BFS','You check every room on the ground floor, then every room on the first floor, then the next. You finish a level before going to the next one.'],
 ['Exploring a maze','DFS','You follow one corridor to its end. At a dead end you walk back to the last junction and try another corridor. That walking back is backtracking.'],
 ['Following links','DFS','You open a web page, then the first link on it, then the first link on that page, and keep going. When a page has no new links, you press the Back button.']];
AN.forEach(function(a,i){var b=document.createElement('button');b.className='b';b.textContent=a[0];b.onclick=function(){showAN(i)};$('antabs').appendChild(b)});
function showAN(i){var a=AN[i];Array.prototype.forEach.call($('antabs').children,function(b,k){b.className='b'+(k===i?' on':'')});$('anbox').innerHTML='<b>'+a[0]+'</b> <span class="chip">'+a[1]+'</span><p style="margin:6px 0 0">'+a[2]+'</p>'}
showAN(0);
function nv(){var n=+$('nvs').value,a=[],i;for(i=0;i<n;i++)a.push(i%3);$('nvn').textContent=n+' steps';$('nvo').innerHTML=chips(a)+(n>=15?' <span class="lg">...</span>':'');$('nvm').innerHTML=n>=7?'<span style="color:var(--theme-bad)">The walk goes 0, 1, 2, 0, 1, 2 ... and never stops! With a "visited" mark, we would stop after 3 vertices.</span>':'Looks fine so far. Slide to the right.'}
$('nvs').oninput=nv;nv();
var WH=[['Shortest path, fewest edges','BFS','BFS reaches every vertex by the fewest edges possible.'],['Is there a cycle?','DFS','A back edge found by DFS shows a cycle.'],['Vertices within 2 steps of me','BFS','BFS stops after level 2.'],['Order of tasks with prerequisites','DFS','Topological sorting is built on DFS.'],['Solve a maze','DFS','Go deep, backtrack at dead ends. (BFS also works, and finds the shortest way.)'],['Count connected components','Either','Start a new BFS or DFS from every unvisited vertex.']];
WH.forEach(function(w,i){var b=document.createElement('button');b.className='b';b.textContent=w[0];b.onclick=function(){Array.prototype.forEach.call($('wtabs').children,function(x,j){x.className='b'+(j===i?' on':'')});$('wbox').innerHTML='<b>Use '+w[1]+'.</b> '+w[2]};$('wtabs').appendChild(b)});
$('wtabs').children[0].click();

/* ---------- compare lab ---------- */
var CS={gi:0,s:0,all:false},cB,cD;
TG.forEach(function(g,i){var b=document.createElement('button');b.className='b'+(i===0?' on':'');b.textContent=g.name;b.onclick=function(){CS.gi=i;CS.s=0;Array.prototype.forEach.call($('cgr').children,function(x,j){x.className='b'+(j===i?' on':'')});cfill();cref()};$('cgr').appendChild(b)});
function cfill(){var o='',i;for(i=0;i<TG[CS.gi].n;i++)o+='<option value="'+i+'">'+i+'</option>';$('cst').innerHTML=o;$('cst').value=CS.s}
function cref(){cB.load();cD.load();var G=TG[CS.gi],fb=bfsF(G,CS.s,CS.all),fd=dfsF(G,CS.s,CS.all);
  $('cres').innerHTML='BFS order: <b>'+fb[fb.length-1].order.join(', ')+'</b><br>DFS order: <b>'+fd[fd.length-1].order.join(', ')+'</b><br>'+(fb[fb.length-1].order.join()===fd[fd.length-1].order.join()?'Both traversals gave the same order here.':'The orders are different, because BFS goes level by level and DFS goes deep first.')}
$('cst').onchange=function(){CS.s=+$('cst').value;cref()};$('cal').onchange=function(){CS.all=$('cal').checked;cref()};
cB=TR($('cb'),'bfs',CS);cD=TR($('cd'),'dfs',CS);cfill();cref();

/* ---------- code tabs ---------- */
var curT=0;Array.prototype.forEach.call(document.querySelectorAll('#dsa-gt [data-t]'),function(b){b.onclick=function(){curT=+b.getAttribute('data-t');[0,1,2,3].forEach(function(k){$('c'+k).style.display=k===curT?'block':'none'});Array.prototype.forEach.call(document.querySelectorAll('#dsa-gt [data-t]'),function(x){x.className='b'+(x===b?' on':'')})}});
$('cp').onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText($('c'+curT).textContent);$('cp').textContent='Copied'};

/* ---------- practice problems (typed answers) ---------- */
function rnd(n){return Math.floor(Math.random()*n)}
function tbl(head,rows){return '<div class="wrap"><table><tr>'+head.map(function(x){return '<th>'+x+'</th>'}).join('')+'</tr>'+rows.map(function(r){return '<tr>'+r.map(function(x){return '<td>'+x+'</td>'}).join('')+'</tr>'}).join('')+'</table></div>'}
function why(kind,st,i){return kind==='bfs'?'At position '+(i+1)+' the queue was <b>['+st.before.join(', ')+']</b>. BFS always takes the vertex at the <b>front</b>, which is <b>'+st.v+'</b>.':
  'At position '+(i+1)+' the stack was <b>['+st.path.slice(0,-1).join(', ')+(st.from<0?'(empty)':'')+']</b>'+(st.from<0?'. DFS starts at the start vertex <b>'+st.v+'</b>.':'. <b>'+st.from+'</b> is the deepest vertex on the stack that still has an unvisited neighbour, and its smallest unvisited neighbour is <b>'+st.v+'</b>.')}
function OQ(el){
  var kind=el.getAttribute('data-k'),st={},sc=0,tot=0,done=false,id='oq'+Math.random().toString(36).slice(2,6);
  el.innerHTML='<div class="a-grid"><div><svg class="t"></svg></div><div><p class="pq" style="margin-top:0"></p><div class="row">'+(kind==='dist'?'<label>Distance <input type="number" min="0" max="20" data-i></label>':'<input type="text" class="li" style="width:min(100%,300px)" data-i placeholder="e.g. 0 1 2 3">')+'</div><div class="row"><button class="b pri">Check</button><button class="b">Show answer</button><button class="b">New problem</button><span class="sc"></span></div></div></div><div class="fb"></div>';
  var sv=el.querySelector('svg'),pq=el.querySelector('.pq'),inp=el.querySelector('[data-i]'),bs=el.querySelectorAll('button'),fb=el.querySelector('.fb'),sce=el.querySelector('.sc');
  function np(){var G,s,sm,tries=0,reach;do{G=TG[rnd(TG.length)];s=G.dir?0:rnd(G.n);sm=sim(G,s,kind==='dfs'?'dfs':'bfs');reach=sm.order.length;tries++}while(kind==='dist'&&reach<3&&tries<40);
    st={G:G,s:s,sm:sm};done=false;inp.value='';fb.innerHTML='';bs[0].disabled=false;
    if(kind==='dist'){var c=[];sm.order.forEach(function(v){if(v!==s)c.push(v)});st.t=c[rnd(c.length)]}
    drawG(sv,G,{vc:function(v){return v===s?'cur':v===st.t?'ck':''},sub:function(v){return v===s?'start':v===st.t?'target':''}});
    pq.innerHTML=kind==='dist'?'Run BFS from vertex <b>'+s+'</b>. What is the <b>shortest distance</b> (number of edges) from <b>'+s+'</b> to <b>'+st.t+'</b>?':'Start at vertex <b>'+s+'</b> and write the <b>'+(kind==='bfs'?'BFS':'DFS')+'</b> order, with spaces between vertices. Smaller neighbours first.'+((G.dir||st.sm.order.length<G.n)?' Write only the vertices that can be reached; the others are never visited.':'')}
  function expl(){var sm=st.sm,h='';
    if(kind==='bfs')h='<div><b>How BFS goes:</b></div>'+tbl(['Step','Take from queue','Queue after adding new neighbours'],sm.steps.map(function(x,i){return [i+1,x.v,'['+x.after.join(', ')+']']}));
    else if(kind==='dfs')h='<div><b>How DFS goes:</b></div>'+tbl(['Step','Visit','Came from','Stack when visited (bottom &rarr; top)'],sm.steps.map(function(x,i){return [i+1,x.v,x.from<0?'(start)':x.from,'['+x.path.join(', ')+']']}))+'<div class="lg">DFS pops (backtracks) whenever a vertex has no unvisited neighbours left, so the next visit continues from an earlier vertex on the stack.</div>';
    else{var lv=[],d;sm.order.forEach(function(v){var x=sm.dist[v];(lv[x]=lv[x]||[]).push(v)});h='<div><b>BFS levels from '+st.s+':</b></div>'+lv.map(function(l,i){return '<div>Level '+i+': {'+l.join(', ')+'}'+(l.indexOf(st.t)>-1?' &larr; <b>'+st.t+' is here</b>':'')+'</div>'}).join('')+'<div>BFS reaches a vertex through the fewest edges, so the level number is the shortest distance.</div>'}
    return h}
  function check(rev){var sm=st.sm,h,ok;
    if(kind==='dist'){var a=+inp.value;if(rev)inp.value=sm.dist[st.t];ok=inp.value!==''&&+inp.value===sm.dist[st.t];h=rev?'<div><b>Answer: '+sm.dist[st.t]+'</b></div>':(inp.value===''?'<div class="n">Type a number first.</div>':ok?'<div class="y"><b>&#10003; Correct! The distance is '+sm.dist[st.t]+'.</b></div>':'<div class="n"><b>&#10007; Not correct.</b> The distance is '+sm.dist[st.t]+'.</div>')}
    else{var got=(inp.value.match(/\d+/g)||[]).map(Number),exp=sm.order,i=0;if(rev){inp.value=exp.join(' ');got=exp.slice()}
      while(i<got.length&&i<exp.length&&got[i]===exp[i])i++;ok=got.length===exp.length&&i===exp.length;
      if(rev)h='<div><b>Answer: '+exp.join(', ')+'</b></div>';
      else if(!got.length){h='<div class="n">Type the order first.</div>'}
      else if(ok)h='<div class="y"><b>&#10003; Correct!</b> '+exp.join(' &rarr; ')+'</div>';
      else{h='<div class="n"><b>&#10007; Not correct.</b> The correct order is <b>'+exp.join(', ')+'</b>.</div>';
        if(i<exp.length)h+='<div class="n">First difference: you wrote '+(got[i]===undefined?'nothing':'<b>'+got[i]+'</b>')+' at position '+(i+1)+'. '+why(kind,sm.steps[i],i)+'</div>';
        else h+='<div class="n">You wrote extra vertices. Those cannot be visited again or cannot be reached.</div>'}}
    if(!rev&&!done&&inp.value!==''&&(kind==='dist'||(inp.value.match(/\d+/g)||[]).length)){done=true;tot++;if(ok)sc++;sce.textContent='Score: '+sc+' / '+tot}
    fb.innerHTML=h+(rev||(!ok&&inp.value!=='')||ok?expl():'');if(rev)bs[0].disabled=true}
  bs[0].onclick=function(){check(false)};bs[1].onclick=function(){check(true)};bs[2].onclick=np;np()}
Array.prototype.forEach.call(document.querySelectorAll('#dsa-gt .oq'),OQ);

/* ---------- traversal trainer (click the vertices) ---------- */
(function(){
  var el=$('trn'),kind='bfs',P,ti,mis,vis=[];
  el.innerHTML='<div class="row"><button class="b on" data-k="bfs">BFS</button><button class="b" data-k="dfs">DFS</button><button class="b pri" data-a="new">New problem</button><button class="b" data-a="hint">Hint</button><button class="b" data-a="show">Show solution</button></div><div class="a-grid"><div><svg class="t"></svg></div><div><div class="a-msg" style="min-height:48px"></div><div class="info"></div></div></div>';
  var sv=el.querySelector('svg'),ms=el.querySelector('.a-msg'),inf=el.querySelector('.info');
  function draw(){var order=P.sm.order.slice(0,ti),last=order[order.length-1];
    drawG(sv,P.G,{vc:function(v){return v===last&&ti<P.sm.order.length?'cur':order.indexOf(v)>-1?'dn':''},tag:function(v){var x=order.indexOf(v);return x>-1?'#'+(x+1):''}});
    inf.innerHTML='<b>Visited so far:</b> '+chips(order)+'<div class="lg">Mistakes: '+mis+'</div>'}
  function np(){var G=TG[rnd(TG.length)],s=G.dir?0:rnd(G.n);P={G:G,s:s,sm:sim(G,s,kind)};ti=0;mis=0;ms.style.color='';ms.innerHTML='Do a <b>'+(kind==='bfs'?'BFS':'DFS')+'</b> from vertex <b>'+s+'</b>. Click the vertices in visiting order. Smaller neighbours first.';draw()}
  sv.addEventListener('click',function(e){var g=e.target.closest('.gv');if(!g||ti>=P.sm.order.length)return;var v=+g.getAttribute('data-v'),st=P.sm.steps[ti];
    if(P.sm.order.slice(0,ti).indexOf(v)>-1){ms.style.color='var(--theme-bad)';ms.innerHTML='<b>'+v+'</b> is already visited.';return}
    if(v===st.v){ti++;ms.style.color='';ms.innerHTML=ti===P.sm.order.length?'<b>&#10003; Finished!</b> Order: '+P.sm.order.join(' &rarr; ')+'. You made '+mis+' mistake'+(mis===1?'':'s')+'.'+(P.sm.order.length<P.G.n?' The other vertices cannot be reached from '+P.s+'.':''):'<b>&#10003; Correct.</b> Next?'}
    else{mis++;ms.style.color='var(--theme-bad)';ms.innerHTML='<b>&#10007; Not <b>'+v+'</b>.</b> '+why(kind,st,ti)}
    draw()});
  el.querySelector('[data-a="hint"]').onclick=function(){if(ti>=P.sm.order.length)return;var st=P.sm.steps[ti];ms.style.color='';ms.innerHTML=kind==='bfs'?'<b>Hint:</b> the queue is <b>['+st.before.join(', ')+']</b>. Take the front.':'<b>Hint:</b> the stack is <b>['+st.path.slice(0,-1).join(', ')+']</b>. Find the deepest vertex on it that still has an unvisited neighbour, then take its smallest one.'};
  el.querySelector('[data-a="show"]').onclick=function(){ti=P.sm.order.length;ms.style.color='';ms.innerHTML='<b>Solution:</b> '+P.sm.order.join(' &rarr; ');draw()};
  el.querySelector('[data-a="new"]').onclick=np;
  Array.prototype.forEach.call(el.querySelectorAll('[data-k]'),function(b){b.onclick=function(){kind=b.getAttribute('data-k');Array.prototype.forEach.call(el.querySelectorAll('[data-k]'),function(x){x.className='b'+(x===b?' on':'')});np()}});
  np()})();


})();
