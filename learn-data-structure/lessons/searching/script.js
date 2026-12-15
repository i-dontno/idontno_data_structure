/* LINEAR AND BINARY SEARCH: labs, visualisers and figures for this lesson (runs before the teacher engine). */
(function(){
  "use strict";
  var root = document.getElementById("dsa-sr");
  if (!root) return;
  var SVGNS = "http://www.w3.org/2000/svg";
  function $(id){ return document.getElementById(id); }
  function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/[<]/g,"&lt;").replace(/>/g,"&gt;"); }
  function mk(tag, attrs, parent){ var el = document.createElementNS(SVGNS, tag); for (var a in attrs) { var v = attrs[a]; if ((a === 'fill' || a === 'stroke') && String(v).indexOf('var(') === 0) el.style.setProperty(a, v); else el.setAttribute(a, v); } if (parent) parent.appendChild(el); return el; }
  function log2floor(n){ var k = 0; while ((n >> 1) > 0 && k < 60){ n = Math.floor(n / 2); k++; } return k; }
  function binWorst(n){ return n <= 0 ? 0 : Math.floor(Math.log(n) / Math.LN2 + 1e-9) + 1; }

  var A11 = [5, 12, 18, 23, 31, 39, 47, 56, 64, 72, 88];
  var PRESETS = {
    a:   {arr: A11, key: 56},
    big: {arr: [3,8,11,15,19,24,27,31,36,40,44,49,52,58,61,66,70,73,79,82,85,90,94,97,101,106,110,115,119,124,128], key: 115},
    uns: {arr: [42, 7, 91, 15, 63, 28, 3, 77, 50, 19], key: 91},
    dup: {arr: [2, 4, 4, 4, 7, 9, 9, 12, 15], key: 9}
  };

  /* ---------------- decision tree (11 elements) ---------------- */
  (function(){
    var svg = $("sr-dtree"), nodes = [], path = [];
    function build(lo, hi, depth, x0, x1, parent){
      if (lo > hi) return;
      var mid = Math.floor((lo + hi) / 2), x = (x0 + x1) / 2, y = 34 + depth * 58;
      var id = nodes.length; nodes.push({mid:mid, x:x, y:y, parent:parent, depth:depth});
      build(lo, mid - 1, depth + 1, x0, x, id);
      build(mid + 1, hi, depth + 1, x, x1, id);
    }
    build(0, 10, 0, 40, 640, -1);
    var lo = 0, hi = 10, key = 56;
    while (lo <= hi){ var m = Math.floor((lo + hi) / 2); path.push(m); if (A11[m] === key) break; if (key < A11[m]) hi = m - 1; else lo = m + 1; }
    nodes.forEach(function(nd){ if (nd.parent >= 0){ var p = nodes[nd.parent]; mk("line", {x1:p.x, y1:p.y, x2:nd.x, y2:nd.y, "class": path.indexOf(nd.mid) >= 0 && path.indexOf(p.mid) >= 0 ? "on" : ""}, svg); } });
    for (var d = 0; d < 4; d++){ var t = mk("text", {x:4, y:34 + d*58, "class":"lvl"}, svg); t.textContent = "L" + (d+1); }
    nodes.forEach(function(nd){
      var hit = nd.mid === path[path.length-1], on = path.indexOf(nd.mid) >= 0;
      mk("circle", {cx:nd.x, cy:nd.y, r:19, "class": hit ? "hit" : (on ? "on" : "")}, svg);
      var t = mk("text", {x:nd.x, y:nd.y, "class": hit ? "hit" : ""}, svg); t.textContent = A11[nd.mid];
      var ti = mk("text", {x:nd.x, y:nd.y + 28, "class":"idx"}, svg); ti.textContent = "[" + nd.mid + "]";
    });
  })();

  /* ---------------- LAB: guess the number ---------------- */
  var game = {};
  function gameNew(){ game = {secret: 1 + Math.floor(Math.random()*100), lo: 1, hi: 100, hist: [], done: false}; gameRender("New number chosen. Make your first guess!"); }
  function gameRender(msg, cls){
    $("sr-g-range").style.left = ((game.lo-1)) + "%"; $("sr-g-range").style.width = ((game.hi-game.lo+1)) + "%";
    $("sr-g-rtxt").textContent = game.done ? "Found!" : "Still possible: " + game.lo + " to " + game.hi + "  (" + (game.hi-game.lo+1) + " numbers)";
    $("sr-g-hist").innerHTML = game.hist.map(function(h){ return "<span class='"+h[1]+"'>"+h[0]+(h[1]==="hi"?" \u2193":h[1]==="lo"?" \u2191":" \u2714")+"<\/span>"; }).join("");
    var m = $("sr-g-msg"); m.className = "sr-msg" + (cls ? " " + cls : ""); m.innerHTML = msg;
  }
  function gameGuess(g){
    if (game.done) return;
    if (!(g >= 1 && g <= 100) || Math.floor(g) !== g){ gameRender("Please enter a whole number from 1 to 100."); return; }
    if (g === game.secret){ game.hist.push([g, "ok"]); game.done = true; game.lo = game.hi = g;
      var n = game.hist.length; gameRender("\uD83C\uDF89 Correct! <b>"+g+"<\/b> found in <b>"+n+"<\/b> guess"+(n>1?"es":"")+". "+(n <= 7 ? "Within binary search's limit of 7." : "Binary search never needs more than 7 \u2014 try always guessing the middle."), "upd"); return; }
    if (g > game.secret){ game.hist.push([g, "hi"]); game.hi = Math.min(game.hi, g-1); gameRender("<b>"+g+"<\/b> is too high."); }
    else { game.hist.push([g, "lo"]); game.lo = Math.max(game.lo, g+1); gameRender("<b>"+g+"<\/b> is too low."); }
  }
  $("sr-g-go").addEventListener("click", function(){ gameGuess(+$("sr-g-in").value); $("sr-g-in").select(); });
  $("sr-g-in").addEventListener("keydown", function(e){ if (e.key === "Enter"){ gameGuess(+this.value); this.select(); } });
  $("sr-g-new").addEventListener("click", gameNew);
  $("sr-g-auto").addEventListener("click", function(){
    if (game.done || game.hist.length) gameNew();
    var steps = [];
    (function next(){
      if (game.done){ $("sr-g-msg").innerHTML += "<span class='calc'>Binary strategy: guesses "+steps.join(" \u2192 ")+". Always the middle of the remaining range.<\/span>"; return; }
      var g = Math.floor((game.lo + game.hi) / 2); steps.push(g); gameGuess(g);
      setTimeout(next, 650);
    })();
  });
  gameNew();

  /* ---------------- LAB: comparisons chart ---------------- */
  function sliderN(v){ return Math.max(1, Math.round(Math.pow(10, v / 10))); }
  function compChart(){
    var n = sliderN(+$("sr-c-n").value), lin = n, bin = binWorst(n);
    $("sr-c-nv").textContent = "n = " + n.toLocaleString();
    var mx = Math.max(lin, bin);
    $("sr-c-bars").innerHTML =
      "<div class='sr-bar'><span>Linear (worst)<\/span><div class='track'><div class='fill' style='width:"+(lin/mx*100).toFixed(2)+"%;background:var(--chart-1)'><\/div><\/div><span class='num'>"+lin.toLocaleString()+"<\/span><\/div>"+
      "<div class='sr-bar'><span>Binary (worst)<\/span><div class='track'><div class='fill' style='width:"+Math.max(0.6, bin/mx*100).toFixed(2)+"%;background:var(--theme-pen)'><\/div><\/div><span class='num'>"+bin+"<\/span><\/div>";
    $("sr-c-note").innerHTML = n > 1 ? "Binary search needs <b>"+(lin/bin).toLocaleString(undefined,{maximumFractionDigits:0})+"\u00D7<\/b> fewer comparisons in the worst case. \u230Alog\u2082 "+n.toLocaleString()+"\u230B + 1 = "+bin+"." : "With one element both need 1 comparison.";
  }
  $("sr-c-n").addEventListener("input", compChart); compChart();

  /* ---------------- VISUALISER ---------------- */
  var V = {arr: [], key: 0, lin: [], bin: [], pos: 0, timer: null};
  function isSorted(a){ for (var i=1;i<a.length;i++) if (a[i] < a[i-1]) return false; return true; }
  function buildLin(a, key){
    var s = [{cur:-1, checked:0, found:-1, comps:0, done:false, code:[], msg:"Linear search starts at index 0 and checks each element in order."}];
    for (var i=0;i<a.length;i++){
      var hit = a[i] === key;
      s.push({cur:i, checked:i, found: hit ? i : -1, comps:i+1, done:hit, code: hit ? [2,3] : [1,2],
        msg: "Compare A["+i+"] = "+a[i]+" with "+key+": "+(hit ? "<b>equal \u2192 found at index "+i+"<\/b> after "+(i+1)+" comparison"+(i?"s":"")+"." : "not equal, move on.")});
      if (hit) return s;
    }
    s.push({cur:-1, checked:a.length, found:-1, comps:a.length, done:true, code:[4], msg:"Reached the end of the array: <b>"+key+" not found<\/b> (\u22121) after "+a.length+" comparisons."});
    return s;
  }
  function buildBin(a, key){
    var lo = 0, hi = a.length - 1, comps = 0;
    var s = [{lo:lo, hi:hi, mid:-1, found:-1, comps:0, done:false, code:[0], msg:"Binary search starts with low = 0 and high = "+hi+" (the whole array)."}];
    while (lo <= hi){
      var mid = Math.floor((lo + hi) / 2); comps++;
      if (a[mid] === key){ s.push({lo:lo, hi:hi, mid:mid, found:mid, comps:comps, done:true, dec:"found", code:[1,2,3], msg:"mid = ("+lo+" + "+hi+") // 2 = "+mid+". A["+mid+"] = "+a[mid]+" = key \u2192 <b>found at index "+mid+"<\/b> after "+comps+" comparison"+(comps>1?"s":"")+"."}); return s; }
      if (key < a[mid]){ s.push({lo:lo, hi:hi, mid:mid, found:-1, comps:comps, done:false, dec:"left", nlo:lo, nhi:mid-1, code:[1,2,4], msg:"mid = ("+lo+" + "+hi+") // 2 = "+mid+". "+key+" &lt; A["+mid+"] = "+a[mid]+" \u2192 discard the right half: <b>high = "+(mid-1)+"<\/b>."}); hi = mid - 1; }
      else { s.push({lo:lo, hi:hi, mid:mid, found:-1, comps:comps, done:false, dec:"right", nlo:mid+1, nhi:hi, code:[1,2,5], msg:"mid = ("+lo+" + "+hi+") // 2 = "+mid+". "+key+" &gt; A["+mid+"] = "+a[mid]+" \u2192 discard the left half: <b>low = "+(mid+1)+"<\/b>."}); lo = mid + 1; }
    }
    s.push({lo:lo, hi:hi, mid:-1, found:-1, comps:comps, done:true, code:[6], msg:"low = "+lo+" &gt; high = "+hi+": the interval is empty \u2192 <b>"+key+" not found<\/b> (\u22121) after "+comps+" comparisons. Insertion point = "+lo+"."});
    return s;
  }
  var CODE = {
    lin: ["for i in range(n):", "    if A[i] == key:", "        return i", "return -1"],
    bin: ["low, high = 0, n - 1", "while low <= high:", "    mid = (low + high) // 2", "    if A[mid] == key: return mid", "    elif key < A[mid]: high = mid - 1", "    else: low = mid + 1", "return -1"]
  };
  function parseArr(txt){
    var parts = txt.split(/[\s,]+/).filter(function(x){ return x.length; });
    if (!parts.length) return {err:"Enter at least one number."};
    if (parts.length > 31) return {err:"Please use at most 31 numbers so the array fits on screen."};
    var out = [];
    for (var i=0;i<parts.length;i++){ var v = Number(parts[i].replace("\u2212","-")); if (!isFinite(v)) return {err:"\u201C"+parts[i]+"\u201D is not a number."}; out.push(v); }
    return {arr:out};
  }
  function vLoad(arr, key){
    vStop();
    V.arr = arr; V.key = key; V.lin = buildLin(arr, key); V.bin = buildBin(arr, key); V.pos = 0;
    $("sr-v-arr").value = arr.join(", "); $("sr-v-key").value = key;
    var w = $("sr-v-warn"), algo = $("sr-v-algo").value;
    if (!isSorted(arr) && algo !== "lin"){ w.style.display = "block"; w.innerHTML = "\u26A0\uFE0F This array is <b>not sorted<\/b>. Binary search's answer may be wrong \u2014 watch what happens!"; }
    else w.style.display = "none";
    vGo(0);
  }
  function vTotal(){ var a = $("sr-v-algo").value; return a === "lin" ? V.lin.length - 1 : a === "bin" ? V.bin.length - 1 : Math.max(V.lin.length, V.bin.length) - 1; }
  function rowHTML(kind, s){
    var a = V.arr, h = "<div class='sr-arr" + (a.length > 17 ? " dense" : "") + "'>";
    for (var i=0;i<a.length;i++){
      var cls = "sr-cell", ptr = "";
      if (kind === "lin"){
        if (i === s.found) cls += " found"; else if (i === s.cur) cls += " cur"; else if (i < s.checked) cls += " chk";
        if (i === s.cur) ptr = "<span class='I'>i<\/span>";
      } else {
        var inR = i >= s.lo && i <= s.hi;
        if (i === s.found) cls += " found"; else if (i === s.mid) cls += " cur"; else if (!inR) cls += " out"; else cls += " range";
        if (i === s.lo && s.lo <= s.hi) ptr += "<span class='L'>L<\/span>";
        if (i === s.mid) ptr += "<span class='M'>M<\/span>";
        if (i === s.hi && s.lo <= s.hi) ptr += "<span class='H'>H<\/span>";
      }
      h += "<div class='"+cls+"'>"+(i === s.found ? "<div class='top'>\u2714<\/div>" : "")+"<div class='v'>"+a[i]+"<\/div><div class='i'>"+i+"<\/div><div class='ptr'>"+ptr+"<\/div><\/div>";
    }
    return h + "<\/div>";
  }
  function vGo(p){
    var algo = $("sr-v-algo").value, total = vTotal();
    V.pos = Math.max(0, Math.min(total, p));
    var li = V.lin[Math.min(V.pos, V.lin.length-1)], bi = V.bin[Math.min(V.pos, V.bin.length-1)], rows = "", msg = "", code = "";
    function stat(s, name){ return s.done ? (s.found >= 0 ? "\u2714 found at "+s.found : "\u2718 not found") : (name === "lin" ? "searching\u2026" : "searching\u2026"); }
    if (algo !== "bin"){
      rows += "<div class='sr-rowlbl'><span>\uD83D\uDEB6 Linear search<\/span><span class='cnt'>comparisons: "+li.comps+" \u00B7 "+stat(li,"lin")+"<\/span><\/div>" + rowHTML("lin", li);
    }
    if (algo !== "lin"){
      rows += "<div class='sr-rowlbl'><span>\u2702\uFE0F Binary search<\/span><span class='cnt'>comparisons: "+bi.comps+" \u00B7 "+(bi.lo <= bi.hi ? "interval size "+(bi.hi-bi.lo+1)+" \u00B7 " : "")+stat(bi,"bin")+"<\/span><\/div>" + rowHTML("bin", bi);
    }
    $("sr-v-rows").innerHTML = rows;
    [].forEach.call(root.querySelectorAll("#sr-v-rows .sr-arr"), function(box){
      var c = box.querySelector(".sr-cell.found") || box.querySelector(".sr-cell.cur");
      if (!c) return;
      var l = c.offsetLeft - box.offsetLeft, r = l + c.offsetWidth;
      if (l < box.scrollLeft || r > box.scrollLeft + box.clientWidth) box.scrollLeft = l - box.clientWidth / 2 + c.offsetWidth / 2;
    });
    if (algo === "lin") msg = li.msg;
    else if (algo === "bin") msg = bi.msg;
    else {
      msg = "<b>Linear:<\/b> " + li.msg + "<br><b>Binary:<\/b> " + bi.msg;
      if (V.pos === total) msg += "<span class='calc'>Result: linear used "+li.comps+" comparison"+(li.comps===1?"":"s")+", binary used "+bi.comps+".<\/span>";
    }
    var m = $("sr-v-msg"); m.innerHTML = msg;
    var last = algo === "lin" ? li : bi;
    m.className = "sr-msg" + ((algo === "race" ? (li.done && bi.done) : last.done) ? ((algo === "lin" ? li.found : bi.found) >= 0 ? " upd" : " bad") : "");
    var lines = algo === "lin" ? CODE.lin : CODE.bin, on = algo === "lin" ? li.code : bi.code;
    lines.forEach(function(l, i){ code += "<div"+(on.indexOf(algo === "lin" ? i+1 : i) >= 0 ? " class='on'" : "")+"><span class='ln'>"+(i+1)+"<\/span>"+esc(l)+"<\/div>"; });
    $("sr-v-code").innerHTML = code;
    $("sr-v-code").style.display = algo === "race" ? "none" : "";
    $("sr-v-back").disabled = V.pos === 0;
    $("sr-v-step").disabled = $("sr-v-end").disabled = V.pos === total;
    if (V.pos === total) vStop();
    vPredict();
  }
  function vPredict(){
    var box = $("sr-v-pq"), algo = $("sr-v-algo").value;
    $("sr-v-pq-fb").textContent = "";
    if (!$("sr-v-predict").checked || algo === "lin" || V.pos >= V.bin.length - 1){ box.className = "sr-predict"; return; }
    var nxt = V.bin[V.pos + 1];
    if (nxt.mid < 0){ box.className = "sr-predict"; return; }
    $("sr-v-pq-txt").textContent = "Next mid = " + nxt.mid + " (A[mid] = " + V.arr[nxt.mid] + "), key = " + V.key + ". What happens?";
    $("sr-v-pq-btns").innerHTML = "<button class='sr-btn ghost' data-a='found'>Found<\/button><button class='sr-btn ghost' data-a='left'>Go left<\/button><button class='sr-btn ghost' data-a='right'>Go right<\/button>";
    box.className = "sr-predict on";
  }
  $("sr-v-pq-btns").addEventListener("click", function(ev){
    var b = ev.target.closest("button"); if (!b) return;
    var ok = b.getAttribute("data-a") === V.bin[V.pos + 1].dec;
    vGo(V.pos + 1);
    var fb = $("sr-v-pq-fb"); fb.textContent = ok ? "\u2714 Correct!" : "\u2718 Not quite \u2014 read the explanation."; fb.style.color = ok ? "var(--theme-ok)" : "var(--theme-bad)";
    $("sr-v-pq").className = "sr-predict on";
  });
  function vStop(){ if (V.timer){ clearInterval(V.timer); V.timer = null; } $("sr-v-play").textContent = "\u25B6 Play"; }
  function vPlay(){
    if (V.timer){ vStop(); return; }
    if (V.pos >= vTotal()) vGo(0);
    $("sr-v-play").textContent = "\u23F8 Pause";
    V.timer = setInterval(function(){ if (V.pos >= vTotal()){ vStop(); return; } vGo(V.pos + 1); }, 1700 - (+$("sr-v-speed").value)*140);
  }
  function vApply(){
    var r = parseArr($("sr-v-arr").value), w = $("sr-v-warn");
    if (r.err){ w.style.display = "block"; w.textContent = r.err; return; }
    var k = Number(String($("sr-v-key").value).replace("\u2212","-"));
    if (!isFinite(k) || $("sr-v-key").value.trim() === ""){ w.style.display = "block"; w.textContent = "Enter a numeric key."; return; }
    vLoad(r.arr, k);
  }
  $("sr-v-apply").addEventListener("click", vApply);
  $("sr-v-key").addEventListener("keydown", function(e){ if (e.key === "Enter") vApply(); });
  $("sr-v-preset").addEventListener("change", function(){ var p = PRESETS[this.value]; vLoad(p.arr.slice(), p.key); });
  $("sr-v-algo").addEventListener("change", function(){ vLoad(V.arr, V.key); });
  $("sr-v-rand").addEventListener("click", function(){
    var n = 12 + Math.floor(Math.random()*10), a = [], x = Math.floor(Math.random()*5);
    for (var i=0;i<n;i++){ x += 1 + Math.floor(Math.random()*9); a.push(x); }
    vLoad(a, Math.random() < 0.75 ? a[Math.floor(Math.random()*n)] : a[Math.floor(Math.random()*n)] + 1);
  });
  $("sr-v-reset").addEventListener("click", function(){ vStop(); vGo(0); });
  $("sr-v-back").addEventListener("click", function(){ vStop(); vGo(V.pos - 1); });
  $("sr-v-step").addEventListener("click", function(){ vStop(); vGo(V.pos + 1); });
  $("sr-v-end").addEventListener("click", function(){ vStop(); vGo(vTotal()); });
  $("sr-v-play").addEventListener("click", vPlay);
  $("sr-v-speed").addEventListener("input", function(){ if (V.timer){ vStop(); vPlay(); } });
  $("sr-v-predict").addEventListener("change", vPredict);
  vLoad(A11.slice(), 56);

  /* ---------------- break-even calculator ---------------- */
  function kVal(v){ return v === 0 ? 1 : Math.round(Math.pow(10, v / 8)); }
  function breakEven(){
    var n = +$("sr-be-n").value, k = kVal(+$("sr-be-k").value), lg = Math.log(n)/Math.LN2;
    $("sr-be-kv").textContent = "k = " + k.toLocaleString();
    var lin = k * (n + 1) / 2, bs = n * lg + k * binWorst(n), mx = Math.max(lin, bs);
    function f(x){ return x >= 1e9 ? (x/1e9).toFixed(1)+" B" : x >= 1e6 ? (x/1e6).toFixed(1)+" M" : Math.round(x).toLocaleString(); }
    $("sr-be-bars").innerHTML =
      "<div class='sr-bar'><span>k linear searches<\/span><div class='track'><div class='fill' style='width:"+(lin/mx*100).toFixed(1)+"%;background:var(--chart-1)'><\/div><\/div><span class='num'>"+f(lin)+"<\/span><\/div>"+
      "<div class='sr-bar'><span>sort + k binary<\/span><div class='track'><div class='fill' style='width:"+(bs/mx*100).toFixed(1)+"%;background:var(--theme-pen)'><\/div><\/div><span class='num'>"+f(bs)+"<\/span><\/div>";
    var be = Math.ceil(n * lg / ((n + 1)/2 - binWorst(n)));
    $("sr-be-rec").innerHTML = (lin < bs ? "For only <b>"+k.toLocaleString()+"<\/b> search"+(k>1?"es":"")+", plain <b>linear search<\/b> is cheaper." : "With <b>"+k.toLocaleString()+"<\/b> searches, <b>sorting once + binary search<\/b> wins.") +
      " Break-even \u2248 <b>"+be.toLocaleString()+"<\/b> searches for n = "+n.toLocaleString()+" (\u2248 2\u00B7log\u2082 n). <span style='font-weight:400;color:var(--ink2)'>(Estimates: linear \u2248 (n+1)/2 comparisons per search, sorting \u2248 n\u00B7log\u2082 n.)<\/span>";
  }
  $("sr-be-n").addEventListener("change", breakEven); $("sr-be-k").addEventListener("input", breakEven); breakEven();

  /* ---------------- code tabs, highlighting, copy ---------------- */
  root.querySelectorAll(".sr-tabs").forEach(function(bar){
    bar.addEventListener("click", function(ev){
      var b = ev.target.closest(".sr-tab"); if (!b) return;
      bar.querySelectorAll(".sr-tab").forEach(function(x){ x.classList.toggle("on", x === b); var p = $(x.dataset.pane); if (p) p.classList.toggle("on", x === b); });
    });
  });
  var KW = /^(def|for|in|if|else|elif|return|while|not|and|or|is|None|True|False|import|from|as|with|lambda|pass|break|continue|class|try|except)$/;
  var BI = /^(print|range|len|min|max|float|int|str|any|all|list|enumerate|sorted|sum|set|dict|abs)$/;
  function highlight(code){
    var re = /(#[^\n]*)|("""[\s\S]*?"""|f?'(?:\\.|[^'\\\n])*'|f?"(?:\\.|[^"\\\n])*")|([A-Za-z_][A-Za-z_0-9]*)|(\d+(?:\.\d+)?)/g;
    var out = "", last = 0, m, prevDef = false;
    while ((m = re.exec(code))){
      out += esc(code.slice(last, m.index));
      if (m[1]) { out += "<span class='py-com'>"+esc(m[1])+"<\/span>"; prevDef = false; }
      else if (m[2]) { out += "<span class='py-str'>"+esc(m[2])+"<\/span>"; prevDef = false; }
      else if (m[3]){
        var w = m[3];
        if (prevDef) out += "<span class='py-fn'>"+w+"<\/span>";
        else if (KW.test(w)) out += "<span class='py-kw'>"+w+"<\/span>";
        else if (BI.test(w)) out += "<span class='py-bi'>"+w+"<\/span>";
        else out += w;
        prevDef = (w === "def" || w === "class");
      }
      else if (m[4]) { out += "<span class='py-num'>"+m[4]+"<\/span>"; prevDef = false; }
      last = re.lastIndex;
    }
    return out + esc(code.slice(last));
  }
  root.querySelectorAll("code.py").forEach(function(c){ var raw = c.textContent; c._raw = raw; c.innerHTML = highlight(raw); });
  root.querySelectorAll(".sr-copy").forEach(function(btn){
    btn.addEventListener("click", function(){
      var code = btn.closest(".sr-code").querySelector("code"), text = code._raw || code.textContent;
      function ok(){ btn.textContent = "Copied \u2713"; setTimeout(function(){ btn.textContent = "Copy"; }, 1500); }
      function fallback(){
        var ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); ok(); } catch(e) { btn.textContent = "Press Ctrl+C"; }
        document.body.removeChild(ta);
      }
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(ok, fallback); else fallback();
    });
  });
})();
