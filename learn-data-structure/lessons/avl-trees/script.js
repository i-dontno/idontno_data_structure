/* AVL TREES: labs, visualisers and figures for this lesson (runs before the teacher engine). */
(function () {
  "use strict";

  var root = document.getElementById("s4");
  if (!root || root.dataset.bstInitialized === "true") return;
  root.dataset.bstInitialized = "true";

  function $(id) {
    return root.querySelector("#" + id);
  }

  var tree = null;
  var marks = {};
  var busy = false;
  var searchTimers = [];
  var nextId = 0;

  function node(value) {
    return {
      v: value,
      l: null,
      r: null,
      id: ++nextId
    };
  }

  function count(n) {
    if (!n) return 0;
    return 1 + count(n.l) + count(n.r);
  }

  function height(n) {
    if (!n) return 0;
    return 1 + Math.max(height(n.l), height(n.r));
  }

  function insert(value) {
    if (!tree) {
      tree = node(value);
      return true;
    }

    var current = tree;

    while (true) {
      if (value === current.v) return false;

      if (value < current.v) {
        if (!current.l) {
          current.l = node(value);
          return true;
        }
        current = current.l;
      } else {
        if (!current.r) {
          current.r = node(value);
          return true;
        }
        current = current.r;
      }
    }
  }

  function inorder(n, values) {
    if (!n) return;
    inorder(n.l, values);
    values.push(n.v);
    inorder(n.r, values);
  }

  function draw() {
    var svg = $("bst");

    if (!tree) {
      svg.setAttribute("viewBox", "0 0 320 70");
      svg.innerHTML =
        '<text x="160" y="38" text-anchor="middle" ' +
        'style="fill:var(--theme-muted)" font-size="14">' +
        'Empty tree. Insert a number to begin.' +
        '</text>';
      updateStats();
      return;
    }

    var nodes = [];
    var edges = [];
    var index = 0;
    var maxDepth = 0;

    function layout(n, depth) {
      if (!n) return;

      maxDepth = Math.max(maxDepth, depth);
      layout(n.l, depth + 1);

      n.x = index++;
      n.y = depth;
      nodes.push(n);

      layout(n.r, depth + 1);
    }

    layout(tree, 0);

    var width = Math.max(320, nodes.length * 58 + 30);
    var heightPx = (maxDepth + 1) * 68 + 30;
    var left = (width - (nodes.length - 1) * 58) / 2;

    function x(n) {
      return left + n.x * 58;
    }

    function y(n) {
      return 28 + n.y * 68;
    }

    function collectEdges(n) {
      if (!n) return;

      if (n.l) {
        edges.push(
          '<line class="edge" x1="' + x(n) + '" y1="' + y(n) +
          '" x2="' + x(n.l) + '" y2="' + y(n.l) + '"/>'
        );
        collectEdges(n.l);
      }

      if (n.r) {
        edges.push(
          '<line class="edge" x1="' + x(n) + '" y1="' + y(n) +
          '" x2="' + x(n.r) + '" y2="' + y(n.r) + '"/>'
        );
        collectEdges(n.r);
      }
    }

    collectEdges(tree);

    var circles = nodes.map(function (n) {
      var cls = marks[n.id] || "";

      return '<g class="nd ' + cls + '" data-id="' + n.id + '">' +
        '<circle cx="' + x(n) + '" cy="' + y(n) + '" r="20"/>' +
        '<text x="' + x(n) + '" y="' + y(n) + '">' +
        String(n.v) + '</text></g>';
    });

    svg.setAttribute("viewBox", "0 0 " + width + " " + heightPx);
    svg.innerHTML = edges.join("") + circles.join("");

    updateStats();
  }

  function updateStats() {
    var n = count(tree);
    var h = height(tree);
    var skewed = n > 1 && h === n;

    var items = [
      "Nodes = " + n,
      "Edges = " + Math.max(0, n - 1),
      "Height = " + h
    ];

    if (skewed) {
      items.push("Skewed tree: O(n) search");
    } else if (n) {
      items.push("Maximum possible comparisons = " + h);
    }

    $("bstat").innerHTML = items.map(function (value) {
      return '<span class="chip">' + value + '</span>';
    }).join("");
  }

  function message(text, warning) {
    var el = $("bmsg");
    el.textContent = text;
    el.className = "a-msg" + (warning ? " a-warn" : "");
  }

  function getValue() {
    var input = $("bv");
    var raw = input.value.trim();

    if (raw === "") {
      message("Please enter a number first.", true);
      input.focus();
      return null;
    }

    var value = Number(raw);

    if (!Number.isSafeInteger(value)) {
      message("Enter a valid whole number within the safe integer range.", true);
      input.focus();
      return null;
    }

    return value;
  }

  function clearTimers() {
    searchTimers.forEach(function (timer) {
      clearTimeout(timer);
    });

    searchTimers = [];
    busy = false;
  }

  function setBusy(value) {
    busy = value;

    ["bins", "bsea", "bino", "bpre", "bskew", "bclr"].forEach(function (id) {
      $(id).disabled = value;
    });
  }

  $("bins").addEventListener("click", function () {
    if (busy) return;

    var value = getValue();
    if (value === null) return;

    marks = {};

    if (insert(value)) {
      message(
        "Inserted " + value +
        ". Smaller values go left; larger values go right."
      );
    } else {
      message(value + " already exists. Duplicate values are not inserted.", true);
    }

    draw();
    $("bv").value = "";
    $("bv").focus();
  });

  $("bv").addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      $("bins").click();
    }
  });

  $("bsea").addEventListener("click", function () {
    if (busy) return;

    var value = getValue();
    if (value === null) return;

    if (!tree) {
      message("The tree is empty. Insert a value first.", true);
      return;
    }

    clearTimers();
    marks = {};

    var current = tree;
    var path = [];
    var found = false;

    while (current) {
      path.push(current);

      if (value === current.v) {
        found = true;
        break;
      }

      current = value < current.v ? current.l : current.r;
    }

    setBusy(true);

    var index = 0;

    function step() {
      if (index < path.length) {
        var currentNode = path[index];

        marks[currentNode.id] = "hit";
        draw();

        if (value === currentNode.v) {
          message("Comparing " + value + " with " + currentNode.v + ": match found.");
        } else if (value < currentNode.v) {
          message(value + " < " + currentNode.v + ": move to the left subtree.");
        } else {
          message(value + " > " + currentNode.v + ": move to the right subtree.");
        }

        index++;

        var timer = setTimeout(step, 650);
        searchTimers.push(timer);
        return;
      }

      if (found) {
        marks[path[path.length - 1].id] = "found";
        message(
          "Found " + value + " after " + path.length +
          " comparison(s)."
        );
      } else {
        if (path.length) {
          marks[path[path.length - 1].id] = "miss";
        }

        message(
          value + " was not found after " + path.length +
          " comparison(s).", true
        );
      }

      draw();
      setBusy(false);
      searchTimers = [];
    }

    step();
  });

  $("bino").addEventListener("click", function () {
    if (busy) return;

    var values = [];
    inorder(tree, values);

    marks = {};

    function markDone(n) {
      if (!n) return;
      markDone(n.l);
      marks[n.id] = "done";
      markDone(n.r);
    }

    markDone(tree);
    draw();

    message(
      "Inorder traversal (ascending order): " +
      (values.length ? values.join(", ") : "tree is empty")
    );
  });

  $("bpre").addEventListener("click", function () {
    if (busy) return;

    tree = null;
    marks = {};

    [20, 11, 23, 9, 13, 21, 30].forEach(insert);

    draw();
    message("Class example loaded. Try searching for 13 or 25.");
  });

  $("bskew").addEventListener("click", function () {
    if (busy) return;

    tree = null;
    marks = {};

    [1, 2, 3, 4, 5, 6].forEach(insert);

    draw();
    message(
      "Inserted 1 through 6 in ascending order. " +
      "The tree is right-skewed, with height 6 and O(n) search.",
      true
    );
  });

  $("bclr").addEventListener("click", function () {
    if (busy) return;

    tree = null;
    marks = {};

    draw();
    message("Tree cleared. Insert a number to start again.");
  });

  $("bst").addEventListener("click", function (event) {
    var target = event.target.closest(".nd");
    if (!target || busy) return;

    var id = Number(target.getAttribute("data-id"));
    var current = tree;
    var selected = null;

    while (current) {
      if (current.id === id) {
        selected = current;
        break;
      }

      var leftFound = findNode(current.l, id);

      if (leftFound) {
        selected = leftFound;
        break;
      }

      current = current.r;
    }

    if (selected) {
      marks = {};
      marks[selected.id] = "found";
      draw();
      message("Selected node: " + selected.v + ".");
    }
  });

  function findNode(n, id) {
    if (!n) return null;
    if (n.id === id) return n;
    return findNode(n.l, id) || findNode(n.r, id);
  }

  $("copy").addEventListener("click", function () {
    var code = $("bcode").textContent;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(function () {
        message("Python code copied to clipboard.");
      }).catch(function () {
        message("Clipboard access failed. Please select and copy the code manually.", true);
      });
    } else {
      message("Clipboard is not supported in this browser. Please copy the code manually.", true);
    }
  });

  $("bpre").click();
})();
(function(){
var R=document.getElementById('htb'),svg=R.querySelector('.svg'),info=R.querySelector('.info');
function N(v,l,r){return {v:v,l:l||null,r:r||null}}
var T=N(20,N(11,N(9,N(5)),N(13)),N(23,null,N(30)));
var mode='h',conv='n',sel=T,cnt=0,maxd=0,all=[];
function hh(n){return n?1+Math.max(hh(n.l),hh(n.r)):-1}                 /* height in edges, empty = -1 */
function kids(n){return [n.l,n.r].filter(Boolean)}
(function lay(n,p,d){if(!n)return;n.p=p;n.d=d;lay(n.l,n,d+1);n.x=cnt++;maxd=Math.max(maxd,d);all.push(n);lay(n.r,n,d+1)})(T,null,0);
function longest(n){var k=kids(n);if(!k.length)return [n];var c=k.length===2?(hh(k[1])>hh(k[0])?k[1]:k[0]):k[0];return [n].concat(longest(c))}
function disp(e){return conv==='e'?e:e+1}                                 /* convert edge-count to chosen rule */
function X(n){return 30+n.x*58}function Y(n){return 40+n.d*66}
function subtree(n,a){a.push(n);kids(n).forEach(function(k){subtree(k,a)});return a}
function draw(){
  var P=[],S=[],A=[],s='',hot={};
  if(mode==='h'){P=longest(sel);S=subtree(sel,[])}
  else{var q=sel;while(q){A.push(q);q=q.p}}
  var onp=mode==='h'?P:A;
  onp.forEach(function(n){hot[n.v]=1});
  all.forEach(function(n){kids(n).forEach(function(k){var h=hot[n.v]&&hot[k.v]&&(mode==='h'?S.indexOf(n)>-1:true);
    s+='<line class="edge'+(h?' hot':'')+'" x1="'+X(n)+'" y1="'+Y(n)+'" x2="'+X(k)+'" y2="'+Y(k)+'"/>'})});
  all.forEach(function(n){var c='nd';
    if(mode==='h'){if(S.indexOf(n)>-1)c+=' sub';if(P.indexOf(n)>-1)c+=' pth'}else if(A.indexOf(n)>-1)c+=' anc';
    if(n===sel)c+=' sel';
    var lab=mode==='h'?'h='+disp(hh(n)):'d='+(conv==='e'?n.d:n.d+1);
    s+='<g class="'+c+'" data-v="'+n.v+'"><circle cx="'+X(n)+'" cy="'+Y(n)+'" r="18"/><text x="'+X(n)+'" y="'+Y(n)+'">'+n.v+'</text><text class="hb" x="'+(X(n)+20)+'" y="'+(Y(n)-16)+'">'+lab+'</text></g>'});
  svg.setAttribute('viewBox','0 0 '+(cnt*58+30)+' '+((maxd+1)*66+20));svg.innerHTML=s;
  /* info panel */
  var e=hh(sel),pa=longest(sel).map(function(n){return n.v}).join(' &rarr; '),hl=hh(sel.l),hr=hh(sel.r),u='',i='';
  var dp=[];var q=sel;while(q){dp.unshift(q.v);q=q.p}
  var unit=conv==='e'?'edge(s)':'node(s)';
  i='<div>Selected node: <b>'+sel.v+'</b>'+(sel===T?' (the root, so its height is the height of the whole tree)':sel.l||sel.r?'':' (a leaf)')+'</div>';
  if(mode==='h'){
    i+='<div>Longest path down: '+pa+'</div><div>That path has '+(longest(sel).length-1)+' edge(s) and '+longest(sel).length+' node(s).</div>'+
       '<div>Height of node '+sel.v+' = <b>'+disp(e)+'</b> counting '+(conv==='e'?'edges':'nodes')+'</div>'+
       '<div>Left subtree height = '+disp(hl)+', right = '+disp(hr)+(sel.l||sel.r?'':' (both empty)')+'</div>'+
       '<div>Balance factor = left &minus; right = <b>'+(hl-hr>0?'+':'')+(hl-hr)+'</b> (the same under either rule)</div>';
  }else{
    i+='<div>Path from the root: '+dp.join(' &rarr; ')+'</div><div>Depth of node '+sel.v+' = <b>'+(conv==='e'?sel.d:sel.d+1)+'</b> counting '+(conv==='e'?'edges':'nodes')+' from the root'+(conv==='e'&&sel===T?' (the root has depth 0)':'')+'</div>'+
       '<div>Height of the whole tree = '+disp(hh(T))+' = depth of the deepest leaf</div>';
  }
  info.innerHTML=i;
}
svg.addEventListener('click',function(e){var g=e.target.closest('.nd');if(!g)return;var v=+g.getAttribute('data-v');all.forEach(function(n){if(n.v===v)sel=n});draw()});
Array.prototype.forEach.call(R.querySelectorAll('.b'),function(b){b.onclick=function(){
  if(b.getAttribute('data-v')){mode=b.getAttribute('data-v');Array.prototype.forEach.call(R.querySelectorAll('[data-v].b'),function(x){x.className='b'+(x===b?' on':'')})}
  if(b.getAttribute('data-c')){conv=b.getAttribute('data-c');Array.prototype.forEach.call(R.querySelectorAll('[data-c]'),function(x){x.className='b'+(x===b?' on':'')})}
  draw()}});
draw();
})();
(function(){
var $=function(i){return document.getElementById(i)},uid=0;

function ht(n){return n?n.h:0}
function upd(n){n.h=1+Math.max(ht(n.l),ht(n.r))}
function bf(n){return n?ht(n.l)-ht(n.r):0}
function mk(v,l,r){var n={v:v,l:l||null,r:r||null};upd(n);return n}
function cl(n){return n?{v:n.v,l:cl(n.l),r:cl(n.r),h:n.h}:null}
function rotR(y){var x=y.l;y.l=x.r;x.r=y;upd(y);upd(x);return x}
function rotL(x){var y=x.r;x.r=y.l;y.l=x;upd(x);upd(y);return y}
function walk(n,f){if(n){walk(n.l,f);f(n);walk(n.r,f)}}
function sgn(b){return b>0?'+'+b:''+b}
function draw(svg,rt,hi){
  var cnt=0,md=0,s='';
  if(!rt){svg.setAttribute('viewBox','0 0 300 60');svg.innerHTML='<text x="150" y="35" text-anchor="middle" style="fill:var(--theme-muted)" font-size="14">Empty tree</text>';return}
  (function lay(n,d){if(!n)return;lay(n.l,d+1);n.x=cnt++;n.d=d;md=Math.max(md,d);lay(n.r,d+1)})(rt,0);
  var W=Math.max(cnt*50+20,240),Hh=(md+1)*64+30,off=(W-(cnt-1)*50)/2;
  function X(n){return off+n.x*50}function Y(n){return 42+n.d*64}
  walk(rt,function(n){[n.l,n.r].forEach(function(k){if(k)s+='<line class="edge" x1="'+X(n)+'" y1="'+Y(n)+'" x2="'+X(k)+'" y2="'+Y(k)+'"/>'})});
  walk(rt,function(n){var b=bf(n);s+='<g class="nd c'+Math.min(Math.abs(b),2)+(n.v===hi?' new':'')+'"><circle cx="'+X(n)+'" cy="'+Y(n)+'" r="17"/><text x="'+X(n)+'" y="'+Y(n)+'">'+n.v+'</text><text class="bf" x="'+(X(n)+17)+'" y="'+(Y(n)-17)+'">'+sgn(b)+'</text></g>'});
  svg.setAttribute('viewBox','0 0 '+W+' '+Hh);svg.innerHTML=s;
}

/* ---- lab ---- */
function PL(n){upd(n);return n}
function reb(n,lg){upd(n);var b=bf(n);
  if(b>1){if(bf(n.l)<0){lg.push('LR at '+n.v+' (BF +2): left rotation on '+n.l.v+', then right rotation on '+n.v);n.l=rotL(n.l)}else lg.push('LL at '+n.v+' (BF +2): right rotation on '+n.v);return rotR(n)}
  if(b<-1){if(bf(n.r)>0){lg.push('RL at '+n.v+' (BF -2): right rotation on '+n.r.v+', then left rotation on '+n.v);n.r=rotR(n.r)}else lg.push('RR at '+n.v+' (BF -2): left rotation on '+n.v);return rotL(n)}
  return n}
function ins(n,v,R,lg){if(!n)return mk(v);if(v<n.v)n.l=ins(n.l,v,R,lg);else if(v>n.v)n.r=ins(n.r,v,R,lg);else return n;return R(n,lg)}
function del(n,v,R,lg){if(!n)return null;
  if(v<n.v)n.l=del(n.l,v,R,lg);else if(v>n.v)n.r=del(n.r,v,R,lg);
  else{if(!n.l)return n.r;if(!n.r)return n.l;var s=n.r;while(s.l)s=s.l;n.v=s.v;n.r=del(n.r,s.v,R,lg)}
  return R(n,lg)}
function steps(n,v){var c=0;while(n){c++;if(v===n.v)return [c,1];n=v<n.v?n.l:n.r}return [c,0]}
var BT=null,AT=null,rot=0,cnt=0;
function stats(el,t,isA){var n=0,mx=0;walk(t,function(x){n++;mx=Math.max(mx,Math.abs(bf(x)))});
  $(el).innerHTML='<span class="chip">nodes '+n+'</span><span class="chip">height '+ht(t)+'</span><span class="chip '+(mx>1?'r':'g')+'">max |BF| '+mx+'</span>'+(isA?'<span class="chip">rotations '+rot+'</span>':'')}
function show(hi){draw($('sb'),BT,hi);draw($('sa'),AT,hi);stats('stb',BT,0);stats('sta',AT,1)}
function say(t,w){$('lmsg').className='a-msg'+(w?' bad':'');$('lmsg').innerHTML=t}
function val(){var s=$('kv').value;if(s===''){say('Type a number first.',1);return null}return parseInt(s,10)}
function addKey(v,lg){BT=ins(BT,v,PL,[]);AT=ins(AT,v,reb,lg);cnt++}
$('ki').onclick=function(){var v=val();if(v===null)return;if(steps(AT,v)[1]){say(v+' is already in both trees.',1);return}
  if(cnt>=20){say('Limit of 20 keys reached. Press Clear.',1);return}
  var lg=[];addKey(v,lg);rot+=lg.length;show(v);$('kv').value='';
  say('Inserted '+v+'. '+(lg.length?'<b>AVL repaired itself:</b> '+lg.join('; ')+'.':'AVL needed no rotation.'),0)};
$('kd').onclick=function(){var v=val();if(v===null)return;if(!steps(AT,v)[1]){say(v+' is not in the tree.',1);return}
  var lg=[];BT=del(BT,v,PL,[]);AT=del(AT,v,reb,lg);cnt--;rot+=lg.length;show();$('kv').value='';
  say('Deleted '+v+'. '+(lg.length?'<b>AVL rotated:</b> '+lg.join('; ')+'.':'AVL needed no rotation.')+(maxbf(BT)>1?' <span class="bad">The BST now has a node with |BF| of 2 or more and nothing repairs it.</span>':''),0)};
function maxbf(t){var m=0;walk(t,function(x){m=Math.max(m,Math.abs(bf(x)))});return m}
$('ks').onclick=function(){var v=val();if(v===null)return;var a=steps(BT,v),b=steps(AT,v);
  say('Search '+v+': plain BST needed <b>'+a[0]+'</b> comparison(s), AVL needed <b>'+b[0]+'</b>. '+(a[1]?'Found.':'Not found.'),0)};
function load(a,m){BT=null;AT=null;rot=0;cnt=0;var lg=[];a.forEach(function(v){addKey(v,lg)});rot=lg.length;show();say(m+' AVL used <b>'+lg.length+'</b> rotation(s) while loading.',0)}
$('kc').onclick=function(){BT=null;AT=null;rot=0;cnt=0;show();say('',0)};
[['Sorted 1 to 7',[1,2,3,4,5,6,7],'Sorted input: the BST is a chain.'],['Best-case order',[4,2,6,1,3,5,7],'Same keys, a lucky order: both trees are perfect.'],['Class example',[20,11,23,9,13,21,30],'A balanced BST.'],['Random 10',[50,17,72,12,23,54,76,9,14,19],'A mixed input.'],['Deletion demo',[30,20,40,10],'Both trees are balanced. Now delete 40.'],['Skewed 8 keys',[10,20,30,40,50,60,70,80],'Increasing keys again.']].forEach(function(p){
  var b=document.createElement('button');b.className='b';b.textContent=p[0];b.onclick=function(){load(p[1],p[2])};$('pre').appendChild(b)});
load([1,2,3,4,5,6,7],'Sorted input: the BST is a chain.');

/* ---- rotation stepper ---- */
var RC={
 LL:{t:function(){return mk(30,mk(20,mk(10)))},s:[['Unbalanced: 30 has BF +2 and its left child 20 is left-heavy (LL case).',0],['Right rotation on 30: 20 becomes the root, 30 its right child.',function(t){return rotR(t)}]]},
 RR:{t:function(){return mk(10,0,mk(20,0,mk(30)))},s:[['Unbalanced: 10 has BF -2 and its right child 20 is right-heavy (RR case).',0],['Left rotation on 10: 20 becomes the root, 10 its left child.',function(t){return rotL(t)}]]},
 LR:{t:function(){return mk(30,mk(10,0,mk(20)))},s:[['Unbalanced: 30 has BF +2 but its left child 10 leans right (LR case). A single right rotation would not fix this.',0],['Step 1: left rotation on the left child 10. This turns it into an LL shape.',function(t){t.l=rotL(t.l);return t}],['Step 2: right rotation on 30. Balanced, with 20 at the top.',function(t){return rotR(t)}]]},
 RL:{t:function(){return mk(10,0,mk(30,mk(20)))},s:[['Unbalanced: 10 has BF -2 but its right child 30 leans left (RL case).',0],['Step 1: right rotation on the right child 30. This turns it into an RR shape.',function(t){t.r=rotR(t.r);return t}],['Step 2: left rotation on 10. Balanced, with 20 at the top.',function(t){return rotL(t)}]]}
},rk='LL',ri=0,RS=[];
function rbuild(){var t=RC[rk].t();RS=[];RC[rk].s.forEach(function(s){if(s[1])t=s[1](t);RS.push([s[0],cl(t)])})}
function rview(){Array.prototype.forEach.call($('rcs').children,function(b){b.className='b'+(b.textContent===rk?' on':'')});
  draw($('rsv'),RS[ri][1],null);$('rinfo').innerHTML='<b>Step '+(ri+1)+' of '+RS.length+':</b> '+RS[ri][0];$('rp').disabled=ri===0;$('rn').disabled=ri===RS.length-1}
Object.keys(RC).forEach(function(k){var b=document.createElement('button');b.className='b';b.textContent=k;b.onclick=function(){rk=k;ri=0;rbuild();rview()};$('rcs').appendChild(b)});
$('rn').onclick=function(){ri++;rview()};$('rp').onclick=function(){ri--;rview()};rbuild();rview();

/* ---- height proof ---- */
function mm(t){return '<span class="m">'+t+'</span>'}
var DV=[
 'Let <b>N(h)</b> be the fewest nodes an AVL tree of height h can have (empty tree height 0, single node height 1).'+mm('N(0) = 0, &nbsp; N(1) = 1'),
 'To be as sparse as possible, the root has one subtree of height h &minus; 1 and, since BF may be 1, a sibling subtree of only height h &minus; 2. Both must themselves be as sparse as possible.',
 'Count the nodes: both subtrees plus the root.'+mm('N(h) = N(h&minus;1) + N(h&minus;2) + 1'),
 'This is the Fibonacci recurrence (shifted by one). The sequence runs 1, 2, 4, 7, 12, 20, 33, 54, ...'+mm('N(h) = F(h+2) &minus; 1'),
 'Fibonacci numbers grow like &phi;<sup>h</sup> with &phi; = 1.618..., so n &ge; N(h) is about &phi;<sup>h</sup>. Take logs.'+mm('h &le; log<sub>&phi;</sub>(n) &asymp; 1.44 &middot; log<sub>2</sub>(n)'),
 'So the height is O(log n) always. A plain BST has no such argument: its height can be n.'
],dk=1;
function drv(){var h='',i;for(i=0;i<dk;i++)h+='<div class="stp'+(i===DV.length-1?' last':'')+'">'+(i+1)+'. '+DV[i]+'</div>';$('dbox').innerHTML=h;$('dn').disabled=dk>=DV.length}
$('dn').onclick=function(){dk++;drv()};$('da').onclick=function(){dk=DV.length;drv()};$('dr').onclick=function(){dk=1;drv()};drv();
function N(h){var a=0,b=1,i,t;if(h===0)return 0;for(i=2;i<=h;i++){t=a+b+1;a=b;b=t}return b}
function hcalc(){var h=+$('hs').value;$('hv').textContent='h = '+h;$('hout').textContent='Fewest nodes N('+h+') = '+N(h)+'. Most nodes (perfect tree) = '+(Math.pow(2,h)-1)+'.';
  var n=+$('nn').value,m=0;if(n>=1){while(N(m+1)<=n)m++;
  $('nout').innerHTML='With <b>n = '+n+'</b> keys: an AVL tree has height at most <b>'+m+'</b> (the best possible is '+Math.ceil(Math.log(n+1)/Math.LN2)+'), while a plain BST can reach height <b>'+n+'</b>.'}}
$('hs').oninput=hcalc;$('nn').oninput=hcalc;hcalc();
$('cp').onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText($('code').textContent);$('cp').textContent='Copied'};


})();
