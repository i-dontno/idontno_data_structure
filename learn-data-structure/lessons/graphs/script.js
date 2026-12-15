/* GRAPHS: labs, visualisers and figures for this lesson (runs before the teacher engine). */
(function(){
var $=function(i){return document.getElementById(i)};


/* ---------- drawing ---------- */
function drawG(svg,G,o){
  o=o||{};var vb=G.vb||[300,230],s='',R=18,P=G.pos,has={},hiV=o.hiV||[],dim=o.dim||{},v;
  G.edges.forEach(function(e){has[e[0]+'>'+e[1]]=1});
  G.edges.forEach(function(e,i){
    var a=P[e[0]],b=P[e[1]],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.sqrt(dx*dx+dy*dy)||1,ux=dx/L,uy=dy/L,cur=G.dir&&has[e[1]+'>'+e[0]],c,p0,p1,d,tx,ty,mx,my,sx,sy,sl,ex,ey,el,hot=o.hiE===i,cl=(hot?' hot':'')+(dim[i]?' dim':'');
    if(cur){c=[(a[0]+b[0])/2-uy*34,(a[1]+b[1])/2+ux*34];sx=c[0]-a[0];sy=c[1]-a[1];sl=Math.sqrt(sx*sx+sy*sy)||1;ex=b[0]-c[0];ey=b[1]-c[1];el=Math.sqrt(ex*ex+ey*ey)||1;
      p0=[a[0]+sx/sl*R,a[1]+sy/sl*R];p1=[b[0]-ex/el*R,b[1]-ey/el*R];tx=ex/el;ty=ey/el;d='M'+p0+' Q'+c+' '+p1;mx=.25*a[0]+.5*c[0]+.25*b[0];my=.25*a[1]+.5*c[1]+.25*b[1]}
    else{p0=[a[0]+ux*R,a[1]+uy*R];p1=[b[0]-ux*R,b[1]-uy*R];tx=ux;ty=uy;d='M'+p0+' L'+p1;mx=(a[0]+b[0])/2;my=(a[1]+b[1])/2}
    s+='<path class="ge'+cl+'" d="'+d+'"/>';
    if(G.dir){var bs=[p1[0]-tx*11,p1[1]-ty*11];s+='<polygon class="ah'+cl+'" points="'+p1+' '+[bs[0]-ty*5,bs[1]+tx*5]+' '+[bs[0]+ty*5,bs[1]-tx*5]+'"/>'}
    if(G.w)s+='<text class="wl" x="'+mx+'" y="'+my+'">'+e[2]+'</text>';
    if(o.edit)s+='<path class="eh" data-e="'+i+'" d="'+d+'"/>'});
  for(v=0;v<G.n;v++)s+='<g class="gv'+(hiV.indexOf(v)>-1?' hl':'')+(o.sel===v?' sel':'')+'" data-v="'+v+'"><circle cx="'+P[v][0]+'" cy="'+P[v][1]+'" r="'+R+'"/><text x="'+P[v][0]+'" y="'+P[v][1]+'">'+v+'</text></g>';
  if(!G.n)s='<text x="'+vb[0]/2+'" y="'+vb[1]/2+'" text-anchor="middle" style="fill:var(--theme-muted)" font-size="15">Empty graph. Use "Add vertex" and click here.</text>';
  svg.setAttribute('viewBox','0 0 '+vb[0]+' '+vb[1]);svg.innerHTML=s}

/* ---------- graph analysis ---------- */
function matOf(G){var m=[],i,j;for(i=0;i<G.n;i++){m.push([]);for(j=0;j<G.n;j++)m[i].push(0)}
  G.edges.forEach(function(e){var v=G.w?e[2]:1;m[e[0]][e[1]]=v;if(!G.dir)m[e[1]][e[0]]=v});return m}
function nbrs(G,v){var o=[];G.edges.forEach(function(e){if(e[0]===v)o.push([e[1],e[2]]);else if(!G.dir&&e[1]===v)o.push([e[0],e[2]])});return o}
function comps(G){var seen=[],out=[],i,q,x;for(i=0;i<G.n;i++)seen.push(0);
  for(i=0;i<G.n;i++)if(!seen[i]){q=[i];seen[i]=1;var c=[];while(q.length){x=q.shift();c.push(x);G.edges.forEach(function(e){var y=e[0]===x?e[1]:e[1]===x?e[0]:-1;if(y>-1&&!seen[y]){seen[y]=1;q.push(y)}})}out.push(c.sort(function(a,b){return a-b}))}
  return out}
function findCycle(G){var adj=[],col=[],par=[],cyc=null,i;
  for(i=0;i<G.n;i++){adj.push([]);col.push(0);par.push(-1)}
  G.edges.forEach(function(e,k){adj[e[0]].push([e[1],k]);if(!G.dir)adj[e[1]].push([e[0],k])});
  function dfs(u,pe){col[u]=1;for(var j=0;j<adj[u].length&&!cyc;j++){var v=adj[u][j][0],id=adj[u][j][1];if(!G.dir&&id===pe)continue;
    if(col[v]===1){var p=[u],x=u;while(x!==v){x=par[x];p.push(x)}cyc=p.reverse().concat([v])}
    else if(col[v]===0){par[v]=u;dfs(v,id)}}col[u]=2}
  for(i=0;i<G.n&&!cyc;i++)if(!col[i])dfs(i,-1);return cyc}
function dg(G){var a=[],b=[],i;for(i=0;i<G.n;i++){a.push(0);b.push(0)}G.edges.forEach(function(e){a[e[0]]++;b[e[1]]++});return [a,b]}

/* ---------- graph bank (used by lab presets, types, steppers and quizzes) ---------- */
function mkG(n,dir,w,pos,edges){return {n:n,dir:dir,w:w,pos:pos,edges:edges}}
var TRI=[[150,185],[60,55],[240,55]];
var BANK=[
 mkG(3,false,false,TRI,[[0,1],[0,2],[1,2]]),
 mkG(3,true,false,TRI,[[1,0],[2,0],[1,2]]),
 mkG(4,false,false,[[40,150],[110,70],[190,160],[260,80]],[[0,1],[1,2],[2,3]]),
 mkG(4,true,false,[[70,60],[230,60],[230,175],[70,175]],[[0,1],[1,2],[2,3],[3,0]]),
 mkG(4,false,true,[[60,60],[240,60],[150,125],[150,205]],[[0,1,4],[0,2,2],[1,2,5],[2,3,8]]),
 mkG(5,false,false,[[40,170],[110,60],[170,170],[215,60],[265,160]],[[0,1],[1,2],[0,2],[3,4]]),
 mkG(4,true,true,[[40,120],[150,45],[150,195],[260,120]],[[0,1,3],[0,2,1],[2,1,1],[1,3,4]]),
 mkG(5,false,false,[[150,115],[150,30],[255,115],[150,200],[45,115]],[[0,1],[0,2],[0,3],[0,4]]),
 mkG(4,true,false,[[60,60],[240,60],[240,175],[60,175]],[[0,1],[1,2],[2,0],[2,3]]),
 mkG(5,false,false,[[40,70],[110,160],[190,60],[260,150],[150,205]],[[0,1],[2,3]]),
 mkG(4,false,false,[[60,50],[240,50],[240,180],[60,180]],[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]])
];
function shuffle(n){var a=[],i,j,t;for(i=0;i<n;i++)a.push(i);for(i=n-1;i>0;i--){j=Math.floor(Math.random()*(i+1));t=a[i];a[i]=a[j];a[j]=t}return a}

/* ---------- real life tabs ---------- */
var RL=[['Maps','Cities','Roads (weight = distance)','Undirected, weighted','Find the shortest route between two cities.'],
 ['Social network','People','Friendships (or follows)','Undirected for friends, directed for followers','Suggest friends: people who share many neighbours.'],
 ['Web','Web pages','Links from one page to another','Directed','Search engines follow links to rank pages.'],
 ['Computer network','Computers, routers','Cables or Wi-Fi links','Undirected, often weighted','Send data along the fastest path.']];
RL.forEach(function(r,i){var b=document.createElement('button');b.className='b';b.textContent=r[0];b.onclick=function(){showRL(i)};$('rltabs').appendChild(b)});
function showRL(i){var r=RL[i];Array.prototype.forEach.call($('rltabs').children,function(b,k){b.className='b'+(k===i?' on':'')});
  $('rlbox').innerHTML='<b>'+r[0]+'</b><br>Vertices: '+r[1]+'<br>Edges: '+r[2]+'<br>Type: '+r[3]+'<br>Use: '+r[4]}
showRL(0);

/* ---------- graph lab ---------- */
var L={n:0,dir:false,w:false,edges:[],pos:[],vb:[720,360]},mode='vertex',sel=-1,hv=[],drag=-1,moved=false;
var LP=[['Triangle (undirected)',function(){return {dir:false,w:false,pos:[[360,270],[220,90],[500,90]],edges:[[0,1],[0,2],[1,2]]}}],
 ['Triangle (directed)',function(){return {dir:true,w:false,pos:[[360,270],[220,90],[500,90]],edges:[[1,0],[2,0],[1,2]]}}],
 ['City map (weighted)',function(){return {dir:false,w:true,pos:[[110,210],[250,70],[470,70],[610,210],[360,300]],edges:[[0,1,5],[1,2,3],[2,3,4],[3,4,2],[4,0,6],[1,4,7]]}}],
 ['Followers (directed)',function(){return {dir:true,w:false,pos:[[120,110],[330,60],[560,110],[330,270]],edges:[[0,1],[1,2],[2,1],[3,0],[1,3]]}}]];
function lmsg(t,w){$('lmsg').style.color=w?'var(--theme-bad)':'';$('lmsg').textContent=t}
function setBtn(ids,on){ids.forEach(function(id){$(id).className='b'+(id===on?' on':'')})}
function lhint(){$('lhint').textContent={vertex:'Click an empty place to add a vertex (up to 8).',edge:sel<0?'Click the first vertex of the edge.':'Now click the second vertex.',move:'Drag a vertex to move it.',delete:'Click a vertex or an edge to delete it.'}[mode]}
function lg(){drawG($('lsv'),L,{edit:true,sel:sel,hiV:hv});}
function lout(){
  var m=matOf(L),i,j,h='',n=L.n,d=dg(L),k;
  if(!n){$('lmat').innerHTML='<span class="lg">No vertices yet.</span>';$('llst').textContent='';$('ldeg').innerHTML='';$('lchip').innerHTML='';$('lhs').textContent='';return}
  h='<table><tr><th></th>';for(j=0;j<n;j++)h+='<th>'+j+'</th>';h+='</tr>';
  for(i=0;i<n;i++){h+='<tr><td class="hd">'+i+'</td>';for(j=0;j<n;j++)h+='<td data-i="'+i+'" data-j="'+j+'"'+(m[i][j]?' class="hit"':'')+'>'+m[i][j]+'</td>';h+='</tr>'}
  $('lmat').innerHTML=h+'</table>';
  h='';for(i=0;i<n;i++)h+=i+' &rarr; ['+nbrs(L,i).map(function(x){return L.w?x[0]+' ('+x[1]+')':x[0]}).join(', ')+']<br>';$('llst').innerHTML=h;
  h='<table><tr><th>Vertex</th>'+(L.dir?'<th>In</th><th>Out</th>':'<th>Degree</th>')+'</tr>';
  for(i=0;i<n;i++)h+='<tr><td>'+i+'</td>'+(L.dir?'<td>'+d[1][i]+'</td><td>'+d[0][i]+'</td>':'<td>'+(d[0][i]+d[1][i])+'</td>')+'</tr>';$('ldeg').innerHTML=h+'</table>';
  $('lhs').textContent=L.dir?'Sum of in-degrees = sum of out-degrees = E = '+L.edges.length:'Sum of degrees = 2 x E = '+(2*L.edges.length)+' (every edge has two ends)';
  var cp=comps(L),cy=findCycle(L);
  $('lchip').innerHTML='<span class="chip">V = '+n+'</span><span class="chip">E = '+L.edges.length+'</span><span class="chip">'+(L.dir?'Directed':'Undirected')+'</span><span class="chip">'+(L.w?'Weighted':'Unweighted')+'</span><span class="chip">'+(cp.length===1?'Connected':'Disconnected ('+cp.length+' parts)')+'</span><span class="chip">'+(cy?'Has a cycle: '+cy.join(L.dir?'&rarr;':'&ndash;'):'No cycle')+'</span>'
}
function lall(){lg();lout();lhint()}
function pt(e){var r=$('lsv').getBoundingClientRect();return [(e.clientX-r.left)*L.vb[0]/(r.width||1),(e.clientY-r.top)*L.vb[1]/(r.height||1)]}
function exists(a,b){return L.edges.some(function(e){return e[0]===a&&e[1]===b||(!L.dir&&e[0]===b&&e[1]===a)})}
function delV(v){L.edges=L.edges.filter(function(e){return e[0]!==v&&e[1]!==v}).map(function(e){return [e[0]>v?e[0]-1:e[0],e[1]>v?e[1]-1:e[1],e[2]]});L.pos.splice(v,1);L.n--}
$('lsv').addEventListener('click',function(e){
  if(moved){moved=false;return}var t=e.target,gv=t.closest('.gv'),eh=t.closest('.eh'),p=pt(e),v;
  if(mode==='vertex'){if(gv||eh)return;if(L.n>=8){lmsg('Maximum 8 vertices.',1);return}L.pos.push([Math.round(p[0]),Math.round(p[1])]);L.n++;lmsg('')}
  else if(mode==='edge'&&gv){v=+gv.getAttribute('data-v');
    if(sel<0)sel=v;else if(sel===v){sel=-1;lmsg('A vertex cannot join itself in a simple graph.',1)}
    else{if(exists(sel,v))lmsg('That edge already exists.',1);else{L.edges.push([sel,v,Math.max(1,parseInt($('lw').value,10)||1)]);lmsg('')}sel=-1}}
  else if(mode==='delete'){if(gv){delV(+gv.getAttribute('data-v'));lmsg('Vertices were renumbered 0 to '+(L.n-1)+'.')}else if(eh)L.edges.splice(+eh.getAttribute('data-e'),1)}
  lall()});
$('lsv').addEventListener('pointerdown',function(e){var gv=e.target.closest('.gv');if(mode==='move'&&gv){drag=+gv.getAttribute('data-v');moved=false}});
window.addEventListener('pointermove',function(e){if(drag<0)return;var p=pt(e);L.pos[drag]=[Math.max(20,Math.min(L.vb[0]-20,p[0])),Math.max(20,Math.min(L.vb[1]-20,p[1]))];moved=true;lg()});
window.addEventListener('pointerup',function(){drag=-1});
$('lmat').addEventListener('mouseover',function(e){var c=e.target.closest('td[data-i]');if(c){hv=[+c.getAttribute('data-i'),+c.getAttribute('data-j')];lg()}});
$('lmat').addEventListener('mouseout',function(){hv=[];lg()});
[['lmv','vertex'],['lme','edge'],['lmm','move'],['lmd','delete']].forEach(function(x){$(x[0]).onclick=function(){mode=x[1];sel=-1;setBtn(['lmv','lme','lmm','lmd'],x[0]);lall()}});
function setDir(d){L.dir=d;if(!d){var seen={};L.edges=L.edges.filter(function(e){var k=Math.min(e[0],e[1])+'-'+Math.max(e[0],e[1]);if(seen[k])return false;seen[k]=1;return true})}setBtn(['ldu','ldd'],d?'ldd':'ldu');lall()}
function setW(w){L.w=w;$('lwl').style.display=w?'':'none';setBtn(['lwu','lww'],w?'lww':'lwu');lall()}
$('ldu').onclick=function(){setDir(false)};$('ldd').onclick=function(){setDir(true)};$('lwu').onclick=function(){setW(false)};$('lww').onclick=function(){setW(true)};
LP.forEach(function(p){var b=document.createElement('button');b.className='b';b.textContent=p[0];b.onclick=function(){var g=p[1]();L.n=g.pos.length;L.pos=g.pos;L.edges=g.edges.map(function(e){return e.slice()});sel=-1;setDir(g.dir);setW(g.w);lmsg('')};$('lpre').appendChild(b)});
LP[0][1]&&(function(){var g=LP[0][1]();L.n=3;L.pos=g.pos;L.edges=g.edges;lall()})();

/* ---------- types explorer ---------- */
var TY=[['Undirected',0,'Edges have no direction. If A is joined to B, then B is joined to A. Example: a friendship, a two-way road.','Plain lines with no arrowheads.'],
 ['Directed',1,'Every edge has a direction, drawn as an arrow. Example: following someone on social media, a one-way street.','Arrowheads on the edges. An edge A &rarr; B does not mean there is an edge B &rarr; A.'],
 ['Weighted',4,'Every edge carries a number called its weight, such as distance, cost or time.','Numbers written on the edges.'],
 ['Unweighted',0,'All edges are equal. Only the connection matters, not its size.','No numbers on the edges.'],
 ['Connected',2,'You can reach every vertex from every other vertex. The graph is in one piece.','Draw a path with your finger: nothing is left out.'],
 ['Disconnected',5,'Some vertices cannot be reached from the others. The graph has two or more separate parts (components).','Look for a vertex or group with no line to the rest.'],
 ['Cyclic',3,'There is a path that starts and ends at the same vertex. Here: 0 &rarr; 1 &rarr; 2 &rarr; 3 &rarr; 0.','Follow the edges. Do you return to where you started?'],
 ['Acyclic (DAG)',6,'No cycles at all. A directed graph with no cycle is a DAG. Example: subject prerequisites.','No way to walk back to the start.'],
 ['Tree',7,'A connected graph with no cycles. With V vertices it has exactly V &minus; 1 edges.','One piece, no loops, V &minus; 1 edges.'],
 ['Complete',10,'Every pair of vertices has an edge. With V vertices an undirected complete graph has V(V &minus; 1)/2 edges.','Every vertex touches every other vertex.']];
TY.forEach(function(t,i){var b=document.createElement('button');b.className='b';b.textContent=t[0];b.onclick=function(){showTY(i)};$('tytabs').appendChild(b)});
function showTY(i){var t=TY[i],G=BANK[t[1]];Array.prototype.forEach.call($('tytabs').children,function(b,k){b.className='b'+(k===i?' on':'')});
  drawG($('tysv'),G);$('tyinfo').innerHTML='<b style="font-size:18px">'+t[0]+'</b><p>'+t[2]+'</p><p><b>How to spot it:</b> '+t[3]+'</p><span class="chip">'+(G.dir?'directed':'undirected')+'</span><span class="chip">'+(G.w?'weighted':'unweighted')+'</span><span class="chip">'+(comps(G).length===1?'connected':'disconnected')+'</span><span class="chip">'+(findCycle(G)?'has a cycle':'acyclic')+'</span>'}
showTY(0);

/* ---------- step-by-step builders ---------- */
var EXS=[['Undirected triangle',0],['Directed triangle',1],['Weighted graph',4]];
function mat2html(m,hit){var h='<table><tr><th></th>',i,j;for(j=0;j<m.length;j++)h+='<th>'+j+'</th>';h+='</tr>';
  for(i=0;i<m.length;i++){h+='<tr><td class="hd">'+i+'</td>';for(j=0;j<m.length;j++)h+='<td'+(hit.indexOf(i+','+j)>-1?' class="hit"':'')+'>'+m[i][j]+'</td>';h+='</tr>'}return h+'</table>'}
function builder(el){
  var mode=el.getAttribute('data-m'),ex=0,k=0,G;
  el.innerHTML='<div class="row"></div><div class="a-grid"><div class="a-card"><svg class="t"></svg></div><div class="a-card out"></div></div><div class="res"></div><div class="row"><button class="b">Back</button><button class="b pri">Next edge</button><button class="b">Restart</button><span class="chip"></span></div>';
  var tabs=el.children[0],sv=el.querySelector('svg'),out=el.querySelector('.out'),rs=el.querySelector('.res'),bs=el.children[3].querySelectorAll('button'),ch=el.querySelector('.chip');
  function go(){var E=G.edges.slice(0,k),m,hit=[],dim={},i,h='',txt;
    for(i=k;i<G.edges.length;i++)dim[i]=1;
    var P={n:G.n,dir:G.dir,w:G.w,pos:G.pos,edges:G.edges};
    if(k>0){var e=G.edges[k-1],v=G.w?e[2]:1;
      if(mode==='matrix'){hit.push(e[0]+','+e[1]);if(!G.dir)hit.push(e[1]+','+e[0]);
        txt=G.dir?'Edge '+e[0]+' &rarr; '+e[1]+': set only <b>mat['+e[0]+']['+e[1]+'] = '+v+'</b>. Row = from, column = to.':'Edge '+e[0]+' &ndash; '+e[1]+(G.w?' (weight '+e[2]+')':'')+': set <b>mat['+e[0]+']['+e[1]+'] = '+v+'</b> and <b>mat['+e[1]+']['+e[0]+'] = '+v+'</b>, because the edge works both ways.'}
      else{var add=G.w?function(x,y){return '('+x+', '+y+')'}:function(x){return x};
        txt=G.dir?'Edge '+e[0]+' &rarr; '+e[1]+': add '+add(e[1],e[2])+' to the list of vertex '+e[0]+' only.':'Edge '+e[0]+' &ndash; '+e[1]+(G.w?' (weight '+e[2]+')':'')+': add '+add(e[1],e[2])+' to the list of vertex '+e[0]+' and add '+add(e[0],e[2])+' to the list of vertex '+e[1]+'.'}}
    else txt=mode==='matrix'?'Start with a '+G.n+' &times; '+G.n+' matrix full of 0. A 0 means "no edge". Press Next edge.':'Start with '+G.n+' empty lists, one for each vertex. Press Next edge.';
    if(k===G.edges.length&&k>0)txt+='<br><b>All edges done.</b> '+(mode==='matrix'?(G.dir?'Row sums are out-degrees and column sums are in-degrees.':'The matrix is symmetric: the table mirrors itself across the diagonal.'):(G.dir?'Vertices with no outgoing edge keep an empty list.':'Each edge appears twice, once in each end vertex\'s list.'));
    drawG(sv,P,{hiE:k-1,dim:dim});
    var Q={n:G.n,dir:G.dir,w:G.w,edges:E};
    if(mode==='matrix')out.innerHTML=mat2html(matOf(Q),hit);
    else{for(i=0;i<G.n;i++)h+='<div style="font:600 14px \'Fira Code\',monospace;padding:3px 0">'+i+' &rarr; ['+nbrs(Q,i).map(function(x){return G.w?'('+x[0]+', '+x[1]+')':x[0]}).join(', ')+']</div>';out.innerHTML=h}
    rs.innerHTML=txt;ch.textContent=k+' / '+G.edges.length+' edges';bs[0].disabled=k===0;bs[1].disabled=k===G.edges.length}
  function pick(i){ex=i;G=BANK[EXS[i][1]];k=0;Array.prototype.forEach.call(tabs.children,function(b,x){b.className='b'+(x===i?' on':'')});go()}
  EXS.forEach(function(x,i){var b=document.createElement('button');b.className='b';b.textContent=x[0];b.onclick=function(){pick(i)};tabs.appendChild(b)});
  bs[0].onclick=function(){if(k>0){k--;go()}};bs[1].onclick=function(){if(k<G.edges.length){k++;go()}};bs[2].onclick=function(){k=0;go()};
  pick(0)}
Array.prototype.forEach.call(document.querySelectorAll('#dsa-gr .sx'),builder);

/* ---------- memory calculator ---------- */
var cdir=false;
function ccalc(){var V=+$('cv').value,E=+$('ce').value,mx=cdir?V*(V-1):V*(V-1)/2;if(!(V>=1&&E>=0)){$('cout').textContent='Enter V of at least 1 and E of at least 0.';return}
  var mc=V*V,lc=V+(cdir?E:2*E),dn=mx?E/mx:0;
  $('cout').innerHTML='Matrix: <b>'+mc.toLocaleString()+'</b> cells<br>List: about <b>'+lc.toLocaleString()+'</b> entries<br>Density: '+(dn*100).toFixed(1)+'% of the possible '+Math.round(mx).toLocaleString()+' edges are present.<br>'+(E>mx?'<b>E is larger than the maximum possible for a simple graph.</b>':lc<mc/2?'This graph is <b>sparse</b>, so the adjacency <b>list</b> saves a lot of memory.':'This graph is <b>dense</b>, so a matrix is a reasonable choice, and edge lookup is O(1).')}
['cv','ce'].forEach(function(i){$(i).oninput=ccalc});
$('cu').onclick=function(){cdir=false;setBtn(['cu','cd'],'cu');ccalc()};$('cd').onclick=function(){cdir=true;setBtn(['cu','cd'],'cd');ccalc()};ccalc();

/* ---------- code tabs ---------- */
var curT=0;Array.prototype.forEach.call(document.querySelectorAll('#dsa-gr [data-t]'),function(b){b.onclick=function(){curT=+b.getAttribute('data-t');[0,1,2].forEach(function(k){$('c'+k).style.display=k===curT?'block':'none'});Array.prototype.forEach.call(document.querySelectorAll('#dsa-gr [data-t]'),function(x){x.className='b'+(x===b?' on':'')})}});
$('cp').onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText($('c'+curT).textContent);$('cp').textContent='Copied'};

/* ---------- Quiz 1: graph type ---------- */
var tOrd=shuffle(BANK.length),tI=0,tSc=0,tTot=0,tDone=false;
var TF=[['dir','Direction',['Undirected','Directed']],['w','Weights',['Unweighted','Weighted']],['conn','Connected?',['Connected','Disconnected']],['cyc','Cycles?',['Has a cycle','No cycle (acyclic)']]];
function tShow(){var G=BANK[tOrd[tI%BANK.length]],h='';drawG($('tqs'),G);tDone=false;
  TF.forEach(function(f){h+='<div class="row"><label style="min-width:90px">'+f[1]+'</label><select id="tq_'+f[0]+'"><option value="">Choose...</option><option value="0">'+f[2][0]+'</option><option value="1">'+f[2][1]+'</option></select></div>'});
  h+='<div class="lg">For "Connected?", ignore the arrow directions.</div>';$('tqf').innerHTML=h;$('tqx').innerHTML='';$('tqc').disabled=false}
function tTruth(G){var cp=comps(G),cy=findCycle(G);return {dir:G.dir?1:0,w:G.w?1:0,conn:cp.length===1?0:1,cyc:cy?0:1,cp:cp,cy:cy}}
$('tqc').onclick=function(){if(tDone)return;var G=BANK[tOrd[tI%BANK.length]],T=tTruth(G),all=true,ans={},ok=0;
  TF.forEach(function(f){var s=$('tq_'+f[0]);ans[f[0]]=s.value;if(s.value===''){all=false}});
  if(!all){$('tqx').innerHTML='<div class="n">Choose an answer in all four boxes first.</div>';return}
  tDone=true;tTot++;
  TF.forEach(function(f){var s=$('tq_'+f[0]),r=+ans[f[0]]===T[f[0]];s.className=r?'ok':'no';if(r)ok++});
  if(ok===4)tSc++;$('tqsc').textContent='Score: '+tSc+' / '+tTot+' graphs fully correct';$('tqc').disabled=true;
  var ex=[T.dir?'The edges have <b>arrowheads</b>, so the graph is <b>directed</b>.':'The edges are plain lines with no arrowheads, so the graph is <b>undirected</b>.',
   T.w?'Each edge has a number on it, so the graph is <b>weighted</b>.':'The edges have no numbers, so the graph is <b>unweighted</b>.',
   T.conn?'Ignoring directions, the parts '+T.cp.map(function(c){return '{'+c.join(', ')+'}'}).join(' and ')+' are not joined to each other, so it is <b>disconnected</b>.':'Every vertex can be reached from every other (ignoring directions), so it is <b>connected</b>.',
   T.cyc?'Following the edges never brings you back to the starting vertex, so there is <b>no cycle</b>'+(G.dir?' (it is a DAG).':'.'):'A cycle exists: <b>'+T.cy.join(G.dir?' &rarr; ':' &ndash; ')+'</b>, so the graph <b>has a cycle</b>.'];
  $('tqx').innerHTML='<div><b>'+ok+' of 4 correct.</b></div>'+ex.map(function(t,i){return '<div class="'+(+ans[TF[i][0]]===T[TF[i][0]]?'y':'n')+'">'+(+ans[TF[i][0]]===T[TF[i][0]]?'&#10003; ':'&#10007; ')+t+'</div>'}).join('')};
$('tqn').onclick=function(){tI++;if(tI%BANK.length===0)tOrd=shuffle(BANK.length);tShow()};tShow();

/* ---------- Quiz 2: write the matrix ---------- */
var mOrd=shuffle(BANK.length),mI=0,mSc=0,mTot=0,mDone=false;
function mG(){return BANK[mOrd[mI%BANK.length]]}
function mShow(){var G=mG(),h='<table><tr><th></th>',i,j;drawG($('mqs'),G);mDone=false;
  for(j=0;j<G.n;j++)h+='<th>'+j+'</th>';h+='</tr>';
  for(i=0;i<G.n;i++){h+='<tr><td class="hd">'+i+'</td>';for(j=0;j<G.n;j++)h+='<td><input class="mi" type="text" maxlength="3" inputmode="numeric" data-i="'+i+'" data-j="'+j+'"></td>';h+='</tr>'}
  $('mqg').innerHTML=h+'</table>';$('mqx').innerHTML='';$('mqc').disabled=false;
  $('mqh').textContent=(G.dir?'Directed: row = where the edge starts, column = where it ends. ':'Undirected: an edge fills two cells. ')+(G.w?'Write the weight, and 0 for no edge.':'Write 1 for an edge and 0 for no edge.')}
function mExplain(G,M,wrong){var h='<div><b>How to get the matrix:</b></div>';
  G.edges.forEach(function(e){var v=G.w?e[2]:1;h+='<div>Edge '+e[0]+(G.dir?' &rarr; ':' &ndash; ')+e[1]+': '+(G.dir?'mat['+e[0]+']['+e[1]+'] = '+v:'mat['+e[0]+']['+e[1]+'] = mat['+e[1]+']['+e[0]+'] = '+v)+'</div>'});
  h+='<div>'+(G.dir?'Edges are one-way, so the matrix is usually <b>not</b> symmetric.':'Edges work both ways, so the matrix is <b>symmetric</b>.')+' Every other cell, including the whole diagonal, is 0.</div>';
  if(wrong.length)h+='<div style="margin-top:6px"><b>Cells to look at again:</b></div>'+wrong.slice(0,5).map(function(w){return '<div class="n">mat['+w[0]+']['+w[1]+'] should be '+w[2]+' ('+(w[2]?'there is an edge '+(G.dir?w[0]+' &rarr; '+w[1]:'between '+w[0]+' and '+w[1]):'there is no edge '+(G.dir?'from '+w[0]+' to '+w[1]:'between '+w[0]+' and '+w[1]))+'), you wrote '+(w[3]===''?'nothing':w[3])+'.</div>'}).join('');
  return h}
function mCheck(reveal){var G=mG(),M=matOf(G),ins=$('mqg').querySelectorAll('input'),ok=0,wrong=[];
  Array.prototype.forEach.call(ins,function(x){var i=+x.getAttribute('data-i'),j=+x.getAttribute('data-j');
    if(reveal){x.value=M[i][j];x.className='mi ok';return}
    var r=x.value.trim()===String(M[i][j]);x.className='mi '+(r?'ok':'no');if(r)ok++;else wrong.push([i,j,M[i][j],x.value.trim()])});
  if(!mDone){mDone=true;if(!reveal){mTot++;if(!wrong.length)mSc++}$('mqsc').textContent='Score: '+mSc+' / '+mTot+' matrices fully correct'}
  $('mqx').innerHTML=(reveal?'<div><b>Answer shown.</b></div>':'<div><b>'+ok+' of '+(G.n*G.n)+' cells correct.</b>'+(wrong.length?'':' Well done!')+'</div>')+mExplain(G,M,reveal?[]:wrong)}
$('mqc').onclick=function(){mCheck(false)};$('mqa').onclick=function(){mCheck(true);$('mqc').disabled=true};
$('mqn').onclick=function(){mI++;if(mI%BANK.length===0)mOrd=shuffle(BANK.length);mShow()};mShow();

/* ---------- Quiz 3: write the list ---------- */
var UW=[],lOrd,lI=0,lSc=0,lTot=0,lDone=false,u;
for(u=0;u<BANK.length;u++)if(!BANK[u].w)UW.push(u);
lOrd=shuffleOf(UW);
function shuffleOf(a){var s=shuffle(a.length);return s.map(function(i){return a[i]})}
function lG(){return BANK[lOrd[lI%lOrd.length]]}
function lShow(){var G=lG(),h='',i;drawG($('lqs'),G);lDone=false;
  for(i=0;i<G.n;i++)h+='<div class="row"><label style="min-width:100px;font-family:\'Fira Code\',monospace">adjList['+i+'] =</label><input type="text" class="li" data-v="'+i+'" placeholder="e.g. 1, 2"></div>';
  $('lqg').innerHTML=h;$('lqx').innerHTML='';$('lqc').disabled=false}
function lCheck(reveal){var G=lG(),ins=$('lqg').querySelectorAll('input'),ok=0,ex='<div><b>How to get the lists:</b></div>';
  Array.prototype.forEach.call(ins,function(x){var v=+x.getAttribute('data-v'),want=nbrs(G,v).map(function(p){return p[0]}).sort(function(a,b){return a-b}),got=(x.value.match(/\d+/g)||[]).map(Number).sort(function(a,b){return a-b}),r=got.join()===want.join();
    if(reveal){x.value=want.join(', ');x.className='li ok'}else{x.className='li '+(r?'ok':'no');if(r)ok++}
    var ed=G.edges.filter(function(e){return e[0]===v||(!G.dir&&e[1]===v)}).map(function(e){return e[0]+(G.dir?' &rarr; ':' &ndash; ')+e[1]});
    ex+='<div>Vertex '+v+': '+(ed.length?(G.dir?'edges leaving it: ':'edges touching it: ')+ed.join(', ')+' &rarr; adjList['+v+'] = ['+want.join(', ')+']':(G.dir?'no edge leaves it':'no edge touches it')+', so adjList['+v+'] is empty []')+'</div>'});
  ex+='<div>'+(G.dir?'Only the starting vertex of each arrow keeps the edge in its list.':'Each edge appears in the lists of both of its ends.')+'</div>';
  if(!lDone){lDone=true;if(!reveal){lTot++;if(ok===G.n)lSc++}$('lqsc').textContent='Score: '+lSc+' / '+lTot+' graphs fully correct'}
  $('lqx').innerHTML=(reveal?'<div><b>Answer shown.</b></div>':'<div><b>'+ok+' of '+G.n+' lists correct.</b>'+(ok===G.n?' Well done!':'')+'</div>')+ex}
$('lqc').onclick=function(){lCheck(false)};$('lqa').onclick=function(){lCheck(true);$('lqc').disabled=true};
$('lqn').onclick=function(){lI++;if(lI%lOrd.length===0)lOrd=shuffleOf(UW);lShow()};lShow();
})();
