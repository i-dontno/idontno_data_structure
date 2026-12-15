/* HEAPS: labs, visualisers and figures for this lesson (runs before the teacher engine). */
(function(){
var $=function(i){return document.getElementById(i)};
var A=[
 ['Priority queue','Some jobs must be handled before others, such as the most urgent patient or the next task for the CPU.','A max heap (or min heap) keeps the highest-priority item at the top. A new job is inserted in O(log n). The top job is removed in O(log n).','Operating system schedulers, hospital waiting lists, print queues.','insert O(log n) | remove top O(log n)'],
 ['Heap sort','We want to sort an array without using extra memory.','Build a max heap. Then swap the top with the last value, make the heap one smaller, and fix the top. Repeat. The biggest values move to the end.','Sorting when the worst-case time must be guaranteed.','O(n log n) | extra space O(1)'],
 ['Dijkstra and Prim','Find the shortest path, or the cheapest network, in a graph.','A min heap holds the candidate nodes or edges. At every step the smallest one is removed in O(log n), and its neighbours are inserted.','GPS routes, computer networks, cable planning.','O(E log V)'],
 ['Top k values','Find the k biggest values in a very long list, for example the top 10 scores out of a million.','Keep a min heap of size k. For each new value, if it is bigger than the top (the smallest of the k), replace the top. At the end the heap holds the k biggest values.','Leaderboards, trending items, most frequent words.','O(n log k) | space O(k)'],
 ['Median of a stream','Numbers keep arriving and we need the middle value at any time.','Use two heaps. A max heap holds the smaller half and a min heap holds the bigger half. Keep their sizes equal (or different by one). The median is at the top of one heap, or the average of both tops.','Live statistics, sensor data.','O(log n) per new value | median in O(1)'],
 ['Merge k sorted lists','Combine many sorted lists or files into one sorted list.','Put the first value of each list in a min heap. Remove the smallest, write it to the output, and insert the next value from the same list.','Sorting very large files, merging search results.','O(N log k) for N total values'],
 ['Huffman coding','Compress text by giving short codes to common letters.','Put all letter frequencies in a min heap. Remove the two smallest, join them into one node, and insert it back. Repeat until one tree is left.','File compression such as ZIP.','O(n log n)']
];
function show(i){var a=A[i];Array.prototype.forEach.call($('aptabs').children,function(b,k){b.className='b'+(k===i?' on':'')});
  $('apdet').innerHTML='<b style="font-size:18px">'+a[0]+'</b><p style="margin:6px 0"><b>Problem:</b> '+a[1]+'</p><p style="margin:6px 0"><b>How a heap helps:</b> '+a[2]+'</p><p style="margin:6px 0"><b>Real uses:</b> '+a[3]+'</p><span class="chip">'+a[4]+'</span>'}
A.forEach(function(a,i){var b=document.createElement('button');b.className='b';b.textContent=a[0];b.onclick=function(){show(i)};$('aptabs').appendChild(b)});
show(0);

var Q=[
 ['Always process the most urgent task first.',0,'Yes. A heap gives the top-priority task in O(1) and removes it in O(log n).'],
 ['Check if the value 42 is stored in the data.',1,'Use something else. A heap searches in O(n). A hash table, a BST or binary search on a sorted array is better.'],
 ['Find the 10 biggest numbers out of one million numbers.',0,'Yes. Keep a min heap of size 10. The cost is about n log 10.'],
 ['Find the next bigger value after 50 (the successor).',1,'Use something else. A heap has no order between neighbours. A balanced BST finds the successor in O(log n).'],
 ['Get both the smallest and the largest value quickly at the same time.',1,'Not with one simple heap. A balanced BST works, or you can keep a min heap and a max heap together.'],
 ['Keep removing the smallest value while new values keep arriving.',0,'Yes. This is exactly what a min heap does: remove the top and insert, each in O(log n).']
],O=['Use a heap','Use something else'],sc=0,an=0;
Q.forEach(function(q,qi){var d=document.createElement('div');d.className='q';d.innerHTML='<p>'+(qi+1)+'. '+q[0]+'</p>';
  O.forEach(function(o,oi){var b=document.createElement('button');b.className='b';b.textContent=o;
    b.onclick=function(){if(d.done)return;d.done=1;an++;var bs=d.querySelectorAll('button');
      if(oi===q[1]){b.className='b ok';sc++}else{b.className='b no';bs[q[1]].className='b ok'}
      d.insertAdjacentHTML('beforeend','<small>'+q[2]+'</small>');
      $('apscore').textContent='Score: '+sc+' / '+an+(an===Q.length?(sc===Q.length?'. Perfect!':'. Read the advantages and disadvantages again.'):'')};
    d.appendChild(b)});$('apquiz').appendChild(d)});
})();
(function(){
var $=function(i){return document.getElementById(i)};

function dp(i){var d=0,x=i+1;while(x>1){x=x>>1;d++}return d}
function lg(n){var k=0;while(Math.pow(2,k+1)<=n)k++;return k}

/* ---- drawing ---- */
function drawHeap(svg,a,n,o){
  o=o||{};var hi=o.hi||[],bad=o.bad||[],ofs=o.base||0,s='',i,D,W,Hh,p,x,y,pp;
  if(!n){svg.setAttribute('viewBox','0 0 300 70');svg.innerHTML='<text x="150" y="38" text-anchor="middle" style="fill:var(--theme-muted)" font-size="14">Empty heap</text>';return}
  D=dp(n-1);W=Math.max((1<<D)*58+20,260);Hh=(D+1)*62+26;
  function P(i){var d=dp(i),k=i+1-(1<<d);return [(k+0.5)*W/(1<<d),28+d*62]}
  for(i=1;i<n;i++){p=P((i-1)>>1);x=P(i);s+='<line class="edge" x1="'+p[0]+'" y1="'+p[1]+'" x2="'+x[0]+'" y2="'+x[1]+'"/>'}
  for(i=0;i<n;i++){x=P(i);s+='<g class="nd'+(hi.indexOf(i)>-1?' hi':'')+(o.sel===i?' sel':'')+(bad.indexOf(i)>-1?' bad':'')+'" data-i="'+i+'"><circle cx="'+x[0]+'" cy="'+x[1]+'" r="18"/><text x="'+x[0]+'" y="'+x[1]+'">'+a[i]+'</text><text class="ix" x="'+(x[0]+19)+'" y="'+(x[1]+20)+'">'+(i+ofs)+'</text></g>'}
  svg.setAttribute('viewBox','0 0 '+W+' '+Hh);svg.innerHTML=s;
}
function drawArr(el,a,n,o){o=o||{};var hi=o.hi||[],bad=o.bad||[],ofs=o.base||0,h='',i;
  for(i=0;i<a.length;i++)h+='<div class="ac'+(i>=n?' srt':'')+(hi.indexOf(i)>-1?' hi':'')+(o.sel===i?' sel':'')+(bad.indexOf(i)>-1?' bad':'')+'" data-i="'+i+'"><div class="cv">'+a[i]+'</div><div class="ci">'+(i+ofs)+'</div></div>';
  el.innerHTML=h}

/* ---- frame generators (the real algorithms) ---- */
function bt(a,b,M){return M==='max'?a>b:a<b}
function sdF(a,n,i,F,M){var l,r,lg2,kids,rel=M==='max'?'bigger':'smaller';
  for(;;){l=2*i+1;r=2*i+2;lg2=i;
    if(l<n&&bt(a[l],a[lg2],M))lg2=l;if(r<n&&bt(a[r],a[lg2],M))lg2=r;
    kids=l>=n?'no children':'children '+a[l]+(r<n?' and '+a[r]:'');
    if(lg2===i){F.push({a:a.slice(),n:n,hi:[i],note:'Node <b>'+a[i]+'</b> (index '+i+') has '+kids+'. It is already in the right place, so we stop.'});break}
    var v=a[i],c=a[lg2];a[i]=c;a[lg2]=v;
    F.push({a:a.slice(),n:n,hi:[i,lg2],note:'Node <b>'+v+'</b> (index '+i+') has '+kids+'. The '+rel+' child is <b>'+c+'</b>, so swap them.'});i=lg2}}
function insF(a0,v,M,first){var a=a0.slice(),F=[],n,i=a.length,p,old;
  if(first)F.push({a:a.slice(),n:a.length,hi:[],note:'Starting heap.'});
  a.push(v);n=a.length;
  F.push({a:a.slice(),n:n,hi:[i],note:'Insert <b>'+v+'</b> at the end (index '+i+')'+(i>0?'. Its parent index is &lfloor;('+i+' &minus; 1)/2&rfloor; = '+((i-1)>>1)+', holding '+a[(i-1)>>1]+'.':'. It is the only node.')});
  while(i>0){p=(i-1)>>1;
    if(bt(a[i],a[p],M)){old=a[p];a[p]=a[i];a[i]=old;F.push({a:a.slice(),n:n,hi:[p,i],note:'Compare <b>'+v+'</b> with parent <b>'+old+'</b>: '+v+' is '+(M==='max'?'greater':'smaller')+', so swap.'});i=p}
    else{F.push({a:a.slice(),n:n,hi:[i],note:'Parent <b>'+a[p]+'</b> is '+(M==='max'?'bigger than or equal to':'smaller than or equal to')+' <b>'+v+'</b>, so the order is correct. Stop.'});break}}
  if(i===0&&n>1)F.push({a:a.slice(),n:n,hi:[0],note:'<b>'+v+'</b> reached the top (root).'});
  F.push({a:a.slice(),n:n,hi:[],note:'Insertion complete. The heap is correct again.'});return F}
function delF(a0,M){var a=a0.slice(),F=[],root=a[0],last;
  F.push({a:a.slice(),n:a.length,hi:[0],note:'The top value <b>'+root+'</b> is the '+(M==='max'?'maximum':'minimum')+', and we will remove it.'});
  last=a.pop();
  if(a.length){a[0]=last;F.push({a:a.slice(),n:a.length,hi:[0],note:'Move the last value <b>'+last+'</b> to the top and make the array one smaller. Now move it down.'});sdF(a,a.length,0,F,M)}
  F.push({a:a.slice(),n:a.length,hi:[],note:'Deletion complete. Removed <b>'+root+'</b>.'});return {F:F,root:root}}
function bldF(a0,M,first,x){var a=a0.slice(),F=[],n=a.length,i;
  F.push({a:a.slice(),n:n,hi:[],note:x||'This array will be turned into a '+M+' heap. We start from index &lfloor;'+n+'/2&rfloor; &minus; 1 = '+((n>>1)-1)+', the last node that has children.'});
  for(i=(n>>1)-1;i>=0;i--){F.push({a:a.slice(),n:n,hi:[i],note:'Heapify index <b>'+i+'</b> (value '+a[i]+').'});sdF(a,n,i,F,M)}
  F.push({a:a.slice(),n:n,hi:[],note:'Done: the array is now a valid '+M+' heap.'});return F}
function srtF(a0){var a=a0.slice(),F=bldF(a,'max'),n=a.length,i,t;
  a=F[F.length-1].a.slice();
  for(i=n-1;i>0;i--){t=a[0];a[0]=a[i];a[i]=t;
    F.push({a:a.slice(),n:i,hi:[0],note:'Swap the top value <b>'+a[i]+'</b> with the last value of the heap. <b>'+a[i]+'</b> is now in its final place (green).'});
    sdF(a,i,0,F,'max')}
  F.push({a:a.slice(),n:1,hi:[],note:'Sorted array: <b>'+a.join(', ')+'</b>'});return F}
function hfyF(){var a=[40,70,60,10,20],F=[];
  F.push({a:a.slice(),n:5,hi:[0],note:'The top value <b>40</b> breaks the max-heap rule because its child 70 is bigger. Both subtrees below are already heaps, so heapify can fix it.'});
  sdF(a,5,0,F,'max');F.push({a:a.slice(),n:5,hi:[],note:'Final max heap: '+a.join(', ')});return F}

/* ---- stepper component ---- */
function stepper(el,F){
  el.innerHTML='<div class="a-card"><svg class="t"></svg><div class="arr"></div><div class="res"></div><div class="row"><button class="b">Back</button><button class="b pri">Next</button><button class="b">Auto-play</button><button class="b">Restart</button><span class="chip"></span></div></div>';
  var sv=el.querySelector('svg'),ar=el.querySelector('.arr'),rs=el.querySelector('.res'),bs=el.querySelectorAll('button'),ch=el.querySelector('.chip'),i=0,tm=null;
  function go(){var f=F[i];drawHeap(sv,f.a,f.n,{hi:f.hi});drawArr(ar,f.a,f.n,{hi:f.hi});rs.innerHTML='<b>Step '+(i+1)+' of '+F.length+':</b> '+f.note;ch.textContent=(i+1)+' / '+F.length;bs[0].disabled=i===0;bs[1].disabled=i===F.length-1}
  function stop(){clearInterval(tm);bs[2].textContent='Auto-play'}
  bs[0].onclick=function(){stop();if(i>0){i--;go()}};bs[1].onclick=function(){stop();if(i<F.length-1){i++;go()}};
  bs[3].onclick=function(){stop();i=0;go()};
  bs[2].onclick=function(){if(bs[2].textContent==='Pause'){stop();return}if(i>=F.length-1)i=0;bs[2].textContent='Pause';go();tm=setInterval(function(){if(i<F.length-1){i++;go()}else stop()},1300)};
  go()}
var EX={ins:function(){return insF([50,30,40,10,20],60,'max',true)},del:function(){return delF([90,70,80,40,50,60],'max').F},hfy:hfyF,bld:function(){return bldF([4,10,3,5,1],'max')},srt:function(){return srtF([4,10,3,5,1])}};
Array.prototype.forEach.call(document.querySelectorAll('#dsa-hp .sx'),function(el){stepper(el,EX[el.getAttribute('data-k')]())});

/* ---- height calculator ---- */
function hcalc(){var n=parseInt($('hn').value,10);if(!(n>=1)){$('hout').textContent='Enter n of at least 1.';return}
  var h=lg(n);$('hout').innerHTML='h = &lfloor;log&#8322; '+n+'&rfloor; = <b>'+h+'</b> &middot; levels = '+(h+1)+'<br>Last level (level '+h+') holds '+(n-(Math.pow(2,h)-1))+' of its possible '+Math.pow(2,h)+' nodes.<br>A tree of height '+h+' has between <b>'+Math.pow(2,h)+'</b> (complete) and <b>'+(Math.pow(2,h+1)-1)+'</b> (perfect) nodes.'}
$('hn').oninput=hcalc;hcalc();

/* ---- array explorer ---- */
var ex=[],exSel=0,base=0;
function parse(s,max){return s.split(/[\s,]+/).filter(function(x){return x!==''}).map(Number).filter(function(x){return !isNaN(x)}).slice(0,max)}
function viol(a,M){var b=[],i,p;for(i=1;i<a.length;i++){p=(i-1)>>1;if(M==='max'?a[p]<a[i]:a[p]>a[i]){b.push(p);b.push(i)}}return b}
function exr(){
  ex=parse($('exin').value,15);var mx=viol(ex,'max'),mn=viol(ex,'min'),bad=mx.length&&mn.length?mx:[];
  if(exSel>=ex.length)exSel=0;
  var o={sel:exSel,bad:bad,base:base};drawHeap($('exsv'),ex,ex.length,o);drawArr($('exar'),ex,ex.length,o);
  var i=exSel,k=i+base,v=ex[i],h='',p,l,r;
  if(ex.length){
    p=base?(k>>1):((i-1)>>1);l=base?2*k:2*i+1;r=base?2*k+1:2*i+2;
    function nm(idx){var j=idx-base;return j>=0&&j<ex.length?'index '+idx+' (value <b>'+ex[j]+'</b>)':'none (outside the array)'}
    h='<b>Selected: index '+k+', value '+v+'</b><br>Parent = '+(base?'&lfloor;'+k+'/2&rfloor;':'&lfloor;('+k+' &minus; 1)/2&rfloor;')+' = '+(i===0?'none (root)':nm(p))+'<br>Left = '+(base?'2&times;'+k:'2&times;'+k+' + 1')+' = '+nm(l)+'<br>Right = '+(base?'2&times;'+k+' + 1':'2&times;'+k+' + 2')+' = '+nm(r)}
  else h='Enter some numbers.';
  $('exinfo').innerHTML=h;
  $('exchk').innerHTML=ex.length?'<span class="chip '+(mx.length?'r':'g')+'">max heap: '+(mx.length?'NO':'YES')+'</span><span class="chip '+(mn.length?'r':'g')+'">min heap: '+(mn.length?'NO':'YES')+'</span>'+(bad.length?'<div style="margin-top:6px;font-size:14px">Pink nodes show parent-child pairs that break the max-heap rule.</div>':''):'';
}
function exClick(e){var g=e.target.closest('.nd,.ac');if(g){exSel=+g.getAttribute('data-i');exr()}}
$('exsv').addEventListener('click',exClick);$('exar').addEventListener('click',exClick);$('exin').oninput=function(){exSel=0;exr()};
$('b0').onclick=function(){base=0;$('b0').className='b on';$('b1').className='b';exr()};$('b1').onclick=function(){base=1;$('b1').className='b on';$('b0').className='b';exr()};exr();

/* ---- playground (step by step) ---- */
var H=[],M='max',sel=-1,PF=[],PI=0,ptm=null;
function pshow(a,n,hi,note){drawHeap($('psv'),a,n,{hi:hi,sel:sel});drawArr($('par'),a,n,{hi:hi,sel:sel});if(note!==undefined)$('pnote').innerHTML=note}
function pinfo(){var f=PF[PI];if(!f||sel<0||sel>=f.a.length)return;var i=sel,a=f.a;function nm(j){return j>=0&&j<f.n?j+' ('+a[j]+')':'none'}
  $('pinfo').innerHTML='<b>Index '+i+' = '+a[i]+'</b> &middot; parent '+(i?nm((i-1)>>1):'none (root)')+' &middot; left '+nm(2*i+1)+' &middot; right '+nm(2*i+2)}
function pctl(){var n=PF.length;$('pbk').disabled=!n||PI===0;$('pnx').disabled=!n||PI===n-1;$('pend').disabled=!n||PI===n-1;$('pap').disabled=!n;$('pst').textContent=n?(PI+1)+' / '+n:''}
function pgo(){var f=PF[PI];pshow(f.a,f.n,f.hi,'<b>Step '+(PI+1)+' of '+PF.length+':</b> '+f.note);pctl();pinfo()}
function pstop(){clearInterval(ptm);$('pap').textContent='Auto-play'}
function run(F){pstop();PF=F;PI=0;H=F[F.length-1].a.slice();pgo()}
$('pnx').onclick=function(){pstop();if(PI<PF.length-1){PI++;pgo()}};
$('pbk').onclick=function(){pstop();if(PI>0){PI--;pgo()}};
$('pend').onclick=function(){pstop();PI=PF.length-1;pgo()};
$('pap').onclick=function(){if($('pap').textContent==='Pause'){pstop();return}if(PI>=PF.length-1){PI=0;pgo()}$('pap').textContent='Pause';ptm=setInterval(function(){if(PI<PF.length-1){PI++;pgo()}else pstop()},1300)};
function pclick(e){var g=e.target.closest('.nd,.ac');if(!g||!PF.length)return;sel=+g.getAttribute('data-i');var f=PF[PI];pshow(f.a,f.n,f.hi);pinfo()}
$('psv').addEventListener('click',pclick);$('par').addEventListener('click',pclick);
$('pi').onclick=function(){var v=parseInt($('pv').value,10);if(isNaN(v)){$('pnote').textContent='Type a number first.';return}if(H.length>=31){$('pnote').textContent='Limit of 31 values reached.';return}sel=-1;run(insF(H,v,M,true));$('pv').value=''};
$('pd').onclick=function(){if(!H.length){$('pnote').textContent='The heap is empty.';return}sel=-1;run(delF(H,M).F)};
function bload(a,t){if(!a.length)return;sel=-1;run(bldF(a,M,true,t))}
$('pbb').onclick=function(){var a=parse($('pb').value,31);if(!a.length){$('pnote').textContent='Enter numbers separated by commas.';return}bload(a)};
$('pr').onclick=function(){var a=[],i;for(i=0;i<8;i++)a.push(1+Math.floor(Math.random()*99));bload(a,'A random array. Step through to see build-heap turn it into a '+M+' heap.')};
$('pc').onclick=function(){pstop();H=[];PF=[];PI=0;sel=-1;pshow([],0,[],'Cleared. Insert a value to start.');pctl();$('pinfo').textContent='Click a node or cell to see its parent and children (up to 31 values).'};
function setM(m){M=m;$('mx').className='b'+(m==='max'?' on':'');$('mn').className='b'+(m==='min'?' on':'');if(H.length>1)bload(H.slice(),'Switched to a '+m+' heap: the numbers are rearranged to match.')}
$('mx').onclick=function(){setM('max')};$('mn').onclick=function(){setM('min')};
pshow([],0,[]);pctl();

/* ---- tabs for code ---- */
var curT=0;Array.prototype.forEach.call(document.querySelectorAll('#dsa-hp [data-t]'),function(b){b.onclick=function(){curT=+b.getAttribute('data-t');[0,1,2].forEach(function(k){$('c'+k).style.display=k===curT?'block':'none'});Array.prototype.forEach.call(document.querySelectorAll('#dsa-hp [data-t]'),function(x){x.className='b'+(x===b?' on':'')})}});
$('cp').onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText($('c'+curT).textContent);$('cp').textContent='Copied'};

/* ---- why O(n) ---- */
function bh(){var h=+$('bh').value,l,t='<tr><th>Level l</th><th>Nodes 2^l</th><th>Most moves down (h &minus; l)</th><th>Work</th></tr>',dn=0,up=0,n=Math.pow(2,h+1)-1;
  for(l=0;l<=h;l++){t+='<tr><td>'+l+'</td><td>'+Math.pow(2,l)+'</td><td>'+(h-l)+'</td><td>'+Math.pow(2,l)*(h-l)+'</td></tr>';dn+=Math.pow(2,l)*(h-l);up+=Math.pow(2,l)*l}
  $('bhv').textContent='h = '+h+', n = '+n;$('bht').innerHTML=t;
  $('bho').innerHTML='Building the heap bottom-up: at most <b>'+dn+'</b> swaps (close to n = '+n+').<br>Inserting the same '+n+' values one by one: up to <b>'+up+'</b> swaps (close to n log n).'}
$('bh').oninput=bh;bh();

/* ---- two ways to build ---- */
var TM='max';
function oneByOne(arr,M){var F=[{a:[],n:0,hi:[],note:'Start with an empty heap. Insert the values one by one, from left to right.'}],cur=[];
  arr.forEach(function(v,i){var t=insF(cur,v,M,false);t.forEach(function(f){f.note='<b>Value '+(i+1)+' of '+arr.length+':</b> '+f.note});F=F.concat(t);cur=t[t.length-1].a.slice()});return F}
function sw(F){return F.filter(function(f){return f.hi.length===2}).length}
function twoWays(){var a=parse($('tw').value,15);if(a.length<2){$('twr').textContent='Enter at least two numbers.';return}
  var FA=oneByOne(a,TM),FB=bldF(a,TM,false,'This array will be turned into a '+TM+' heap in place. We start from index &lfloor;'+a.length+'/2&rfloor; &minus; 1 = '+((a.length>>1)-1)+', the last node that has children.');
  stepper($('twa'),FA);stepper($('twb'),FB);
  var ra=FA[FA.length-1].a,rb=FB[FB.length-1].a,same=ra.join()===rb.join();
  $('twr').innerHTML='Method 1 result: <b>['+ra.join(', ')+']</b> with '+sw(FA)+' swap(s).<br>Method 2 result: <b>['+rb.join(', ')+']</b> with '+sw(FB)+' swap(s).<br>'+(same?'Both methods gave the same array this time.':'The arrays are different, but <b>both are valid '+TM+' heaps</b>.')}
function setT(m){TM=m;$('tmx').className='b'+(m==='max'?' on':'');$('tmn').className='b'+(m==='min'?' on':'');twoWays()}
$('tmx').onclick=function(){setT('max')};$('tmn').onclick=function(){setT('min')};$('tgo').onclick=twoWays;twoWays();


})();
