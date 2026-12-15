/* MINIMUM SPANNING TREES: labs, visualisers and figures for this lesson (runs before the teacher engine). */
(function(){
  "use strict";
  var root = document.getElementById("dsa-ms");
  if (!root) return;
  var INF = Infinity, SVGNS = "http://www.w3.org/2000/svg", LET = "ABCDEFG";
  function $(id){ return document.getElementById(id); }
  function fmt(x){ return x === INF ? "\u221E" : (x < 0 ? "\u2212" + (-x) : String(x)); }
  function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/[<]/g,"&lt;").replace(/>/g,"&gt;"); }
  function mk(tag, attrs, parent){
    var el = document.createElementNS(SVGNS, tag);
    for (var a in attrs) { var v = attrs[a]; if ((a === 'fill' || a === 'stroke') && String(v).indexOf('var(') === 0) el.style.setProperty(a, v); else el.setAttribute(a, v); }
    if (parent) parent.appendChild(el);
    return el;
  }

  /* ---------------- graphs ---------------- */
  function G(names, edges, pos){
    var n = names.length, W = [];
    for (var i=0;i<n;i++){ W.push([]); for (var j=0;j<n;j++) W[i].push(INF); }
    edges.forEach(function(e){ var w = Math.min(W[e[0]][e[1]], e[2]); W[e[0]][e[1]] = w; W[e[1]][e[0]] = w; });
    return {n:n, names:names, W:W, pos:pos || null};
  }
  function edgeList(g){
    var out = [];
    for (var i=0;i<g.n;i++) for (var j=i+1;j<g.n;j++) if (g.W[i][j] !== INF) out.push([i,j,g.W[i][j]]);
    return out;
  }
  function cloneG(g){ return {n:g.n, names:g.names.slice(), W:g.W.map(function(r){return r.slice();}), pos:g.pos}; }
  var EXPOS = [[.11,.5],[.36,.16],[.36,.84],[.64,.16],[.64,.84],[.89,.5]];
  var SQPOS = [[.2,.2],[.8,.2],[.8,.8],[.2,.8]];
  var PRESETS = {
    ex:    function(){ return G("ABCDEF".split(""), [[0,1,6],[0,2,3],[1,2,4],[1,3,2],[2,3,5],[2,4,9],[3,4,7],[3,5,8],[4,5,1]], EXPOS); },
    intro: function(){ return G("PQRS".split(""), [[0,1,2],[1,2,3],[2,3,1],[3,0,4],[0,2,5]], SQPOS); },
    ties:  function(){ return G("ABCD".split(""), [[0,1,1],[1,2,1],[2,3,1],[3,0,1],[0,2,2]], SQPOS); },
    dense: function(){ return G("ABCDE".split(""), [[0,1,5],[0,2,2],[0,3,8],[0,4,6],[1,2,3],[1,3,4],[1,4,9],[2,3,7],[2,4,1],[3,4,10]]); },
    disc:  function(){ return G("PQRST".split(""), [[0,1,4],[1,2,1],[0,2,3],[3,4,2]], [[.15,.25],[.45,.15],[.3,.8],[.72,.3],[.88,.78]]); }
  };

  /* ---------------- MST helpers ---------------- */
  function DSU(n){ this.p = []; this.r = []; for (var i=0;i<n;i++){ this.p.push(i); this.r.push(0); } }
  DSU.prototype.find = function(x){ if (this.p[x] !== x) this.p[x] = this.find(this.p[x]); return this.p[x]; };
  DSU.prototype.union = function(a, b){
    var ra = this.find(a), rb = this.find(b); if (ra === rb) return false;
    if (this.r[ra] < this.r[rb]){ var t = ra; ra = rb; rb = t; }
    this.p[rb] = ra; if (this.r[ra] === this.r[rb]) this.r[ra]++; return true;
  };
  function sortedEdges(g){
    return edgeList(g).sort(function(a,b){ return a[2]-b[2] || a[0]-b[0] || a[1]-b[1]; });
  }
  function kruskalSet(g){
    var d = new DSU(g.n), set = {}, total = 0, cnt = 0;
    sortedEdges(g).forEach(function(e){ if (d.union(e[0], e[1])){ set[e[0]+"-"+e[1]] = 1; total += e[2]; cnt++; } });
    var comps = {}; for (var v=0;v<g.n;v++) comps[d.find(v)] = 1;
    return {set:set, total:total, edges:cnt, comps:Object.keys(comps).length};
  }

  /* ---------------- drawing ---------------- */
  var COMPCOL = ["color-mix(in srgb, var(--chart-1) 20%, var(--theme-surface))","var(--theme-accent-2)","var(--theme-ok-bg)","color-mix(in srgb, var(--chart-5) 22%, var(--theme-surface))","var(--theme-accent-soft)","var(--theme-bad-bg)","color-mix(in srgb, var(--chart-3) 22%, var(--theme-surface))"];
  var COMPSTROKE = ["var(--chart-1)","var(--theme-pen)","var(--theme-ok)","var(--chart-5)","var(--chart-4)","var(--theme-bad)","var(--theme-dark)"];
  function drawGraph(svg, g, opt){
    opt = opt || {};
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var vb = svg.viewBox.baseVal, Wd = vb.width, Ht = vb.height, r = 20, pos = [], n = g.n;
    var padX = 36, padY = 34;
    for (var i=0;i<n;i++){
      if (g.pos && g.pos[i]) pos.push([padX + g.pos[i][0]*(Wd-2*padX), padY + g.pos[i][1]*(Ht-2*padY)]);
      else {
        var R = Math.min(Wd, Ht)/2 - 40, ang = -Math.PI/2 + 2*Math.PI*i/n;
        pos.push([Wd/2 + R*Math.cos(ang), Ht/2 + R*Math.sin(ang)]);
      }
    }
    var eG = mk("g", {}, svg), lG = mk("g", {}, svg), vG = mk("g", {}, svg), ret = {edges:{}};
    edgeList(g).forEach(function(e){
      var u = e[0], v = e[1], key = u+"-"+v;
      var cls = opt.ecls ? (opt.ecls(u, v) || "") : "";
      if (e[2] < 0) cls += " neg";
      var gg = mk("g", {"class":"e " + cls}, eG);
      mk("line", {x1:pos[u][0].toFixed(1), y1:pos[u][1].toFixed(1), x2:pos[v][0].toFixed(1), y2:pos[v][1].toFixed(1)}, gg);
      ret.edges[key] = gg;
      var lx = (pos[u][0]+pos[v][0])/2, ly = (pos[u][1]+pos[v][1])/2, txt = fmt(e[2]), w = 12 + txt.length*8.5;
      var lab = mk("g", {"class":"elab " + cls}, lG);
      mk("rect", {x:(lx-w/2).toFixed(1), y:(ly-11).toFixed(1), width:w, height:22, rx:6}, lab);
      var t = mk("text", {x:lx.toFixed(1), y:ly.toFixed(1)}, lab); t.textContent = txt;
    });
    for (var k=0;k<n;k++){
      var vc = "v" + (opt.vcls && opt.vcls[k] ? " " + opt.vcls[k] : "");
      var vg = mk("g", {"class":vc}, vG);
      var c = mk("circle", {cx:pos[k][0].toFixed(1), cy:pos[k][1].toFixed(1), r:r}, vg);
      if (opt.vcomp && opt.vcomp[k] !== undefined && !(opt.vcls && opt.vcls[k])){
        c.setAttribute("style", "fill:" + COMPCOL[opt.vcomp[k] % 7] + ";stroke:" + COMPSTROKE[opt.vcomp[k] % 7]);
      }
      var tt = mk("text", {x:pos[k][0].toFixed(1), y:pos[k][1].toFixed(1)}, vg); tt.textContent = g.names[k];
      if (opt.badge && opt.badge[k] !== undefined && opt.badge[k] !== null){
        var by = pos[k][1] + (pos[k][1] > Ht/2 ? 34 : -34), bt = String(opt.badge[k]), bw = 14 + bt.length*7.5;
        mk("rect", {"class":"badgebg", x:(pos[k][0]-bw/2).toFixed(1), y:(by-10).toFixed(1), width:bw, height:20, rx:6}, vg);
        var b = mk("text", {"class":"badge", x:pos[k][0].toFixed(1), y:by.toFixed(1)}, vg); b.textContent = bt;
      }
    }
    return ret;
  }
  function inSet(set){ return function(u, v){ return set[u+"-"+v] || set[v+"-"+u] ? "tree" : "faint"; }; }

  /* ---------------- static figures ---------------- */
  var intro = PRESETS.intro();
  drawGraph($("ms-intro-graph"), intro);
  function setOf(pairs){ var s = {}; pairs.forEach(function(p){ s[p[0]+"-"+p[1]] = 1; }); return s; }
  drawGraph($("ms-mini1"), intro, {ecls: inSet(setOf([[0,1],[1,2],[2,3]]))});
  drawGraph($("ms-mini2"), intro, {ecls: inSet(setOf([[0,1],[1,2],[0,3]]))});
  drawGraph($("ms-mini3"), intro, {ecls: inSet(setOf([[1,2],[0,3],[0,2]]))});
  var ex = PRESETS.ex();
  drawGraph($("ms-ex-graph"), ex, {ecls: function(u,v){ return kruskalSet(ex).set[u+"-"+v] ? "tree" : ""; }});
  var tri = G(["A","B","C"], [[0,1,2],[1,2,2],[0,2,3]], [[.12,.8],[.5,.15],[.88,.8]]);
  drawGraph($("ms-tri1"), tri, {ecls: inSet(setOf([[0,1],[1,2]]))});
  drawGraph($("ms-tri2"), tri, {ecls: inSet(setOf([[0,1],[0,2]])), vcls:{0:"cur"}});
  drawGraph($("ms-trace-graph"), G("PQRST".split(""), [[0,1,3],[0,2,1],[1,2,7],[1,3,5],[2,3,2],[3,4,4],[1,4,6]], [[.1,.5],[.45,.12],[.45,.88],[.75,.6],[.95,.2]]));
  var idg = G(["W","X","Y","Z"], [[0,1,1],[1,2,4],[2,3,2],[3,0,3],[0,2,5]], SQPOS);
  drawGraph($("ms-id-g"), idg);
  drawGraph($("ms-id-a"), idg, {ecls: inSet(setOf([[0,1],[1,2],[2,3]]))});
  drawGraph($("ms-id-b"), idg, {ecls: inSet(setOf([[0,1],[2,3],[0,3]]))});
  drawGraph($("ms-id-c"), idg, {ecls: inSet(setOf([[0,1],[1,2],[0,2]]))});
  drawGraph($("ms-id-d"), idg, {ecls: inSet(setOf([[0,1],[2,3]]))});

  /* ---------------- LAB ---------------- */
  var lab = {g: PRESETS.ex(), ret: null};
  function parseW(s){
    s = String(s).trim().toLowerCase().replace("\u2212","-");
    if (s === "" || s === "\u221E" || s === "inf" || s === "-") return INF;
    if (!/^-?\d+(\.\d+)?$/.test(s)) return NaN;
    return parseFloat(s);
  }
  function labTable(){
    var g = lab.g, h = "<tr><th>\u2014<\/th>";
    for (var j=0;j<g.n;j++) h += "<th>"+g.names[j]+"<\/th>";
    h += "<\/tr>";
    for (var i=0;i<g.n;i++){
      h += "<tr><th>"+g.names[i]+"<\/th>";
      for (var j2=0;j2<g.n;j2++){
        var v = i===j2 ? "\u2014" : (g.W[i][j2] === INF ? "" : String(g.W[i][j2]));
        h += "<td><input type='text' data-i='"+i+"' data-j='"+j2+"' value='"+v+"'"+(i===j2?" disabled":"")+" placeholder='\u00B7' aria-label='weight "+g.names[i]+" "+g.names[j2]+"'><\/td>";
      }
      h += "<\/tr>";
    }
    $("ms-lab-mat").innerHTML = h;
    labDraw();
  }
  function labDraw(){
    var g = lab.g, k = kruskalSet(g), show = $("ms-lab-showmst").checked;
    lab.ret = drawGraph($("ms-lab-graph"), g, show ? {ecls: function(u,v){ return k.set[u+"-"+v] ? "tree" : "faint"; }} : {});
    var E = edgeList(g).length, neg = edgeList(g).filter(function(e){ return e[2] < 0; }).length;
    var ws = edgeList(g).map(function(e){ return e[2]; }), distinct = ws.length === new Set(ws).size;
    var conn = k.comps === 1;
    $("ms-lab-stat").innerHTML = "V = "+g.n+",  E = "+E+"  (max "+(g.n*(g.n-1)/2)+")<br>negative edges: "+neg+
      "<br>connected: <b style='color:"+(conn?"var(--theme-ok)":"var(--theme-bad)")+"'>"+(conn?"yes":"no \u2014 "+k.comps+" components")+"<\/b>"+
      "<br>"+(conn ? "MST: "+k.edges+" edges (= V \u2212 1), weight <b>"+fmt(k.total)+"<\/b>" : "spanning forest: "+k.edges+" edges, weight "+fmt(k.total))+
      "<br>"+(E ? (distinct ? "all weights distinct \u2192 MST is unique" : "repeated weights \u2192 MST may not be unique") : "");
  }
  $("ms-lab-mat").addEventListener("input", function(ev){
    var inp = ev.target; if (!inp.dataset || inp.dataset.i === undefined) return;
    var i = +inp.dataset.i, j = +inp.dataset.j, v = parseW(inp.value);
    if (isNaN(v)){ inp.className = "bad"; return; }
    inp.className = ""; lab.g.W[i][j] = v; lab.g.W[j][i] = v;
    var m = $("ms-lab-mat").querySelector("input[data-i='"+j+"'][data-j='"+i+"']");
    if (m){ m.value = inp.value; m.className = ""; }
    labDraw();
  });
  function hov(t, on){
    if (t.tagName !== "INPUT" || !lab.ret) return;
    var a = +t.dataset.i, b = +t.dataset.j, key = Math.min(a,b)+"-"+Math.max(a,b), e = lab.ret.edges[key];
    if (!e) return;
    var c = e.getAttribute("class").replace(/ hov/g, "");
    e.setAttribute("class", on ? c + " hov" : c);
  }
  $("ms-lab-mat").addEventListener("mouseover", function(ev){ hov(ev.target, true); });
  $("ms-lab-mat").addEventListener("mouseout", function(ev){ hov(ev.target, false); });
  function emptyG(n){ return G(LET.slice(0,n).split(""), []); }
  $("ms-lab-n").addEventListener("change", function(){
    var n = +this.value, old = lab.g, g = emptyG(n);
    for (var i=0;i<Math.min(n,old.n);i++) for (var j=0;j<Math.min(n,old.n);j++) g.W[i][j] = old.W[i][j];
    lab.g = g; labTable();
  });
  $("ms-lab-load").addEventListener("click", function(){ lab.g = PRESETS[$("ms-lab-preset").value](); $("ms-lab-n").value = String(lab.g.n); labTable(); });
  $("ms-lab-clear").addEventListener("click", function(){ lab.g = emptyG(lab.g.n); labTable(); });
  $("ms-lab-rand").addEventListener("click", function(){
    var n = lab.g.n, g;
    do {
      g = emptyG(n);
      for (var i=0;i<n;i++) for (var j=i+1;j<n;j++) if (Math.random() < 0.5){ var w = 1 + Math.floor(Math.random()*12); g.W[i][j] = g.W[j][i] = w; }
    } while (kruskalSet(g).comps !== 1);
    lab.g = g; labTable();
  });
  $("ms-lab-showmst").addEventListener("change", labDraw);
  $("ms-lab-send").addEventListener("click", function(){
    if (window.msGoTo) window.msGoTo(3, true);
    $("ms-viz-preset").value = "lab"; vizLoad();
    $("ms-viz").scrollIntoView({behavior:"smooth", block:"start"});
  });
  labTable();

  /* ---------------- VISUALISER ---------------- */
  var viz = {g:null, snaps:[], pos:0, timer:null};
  var CODE = {
    prim: ["key[all] = \u221E;  key[s] = 0", "repeat V times:", "  u = non-tree vertex with min key", "  add u (edge parent[u]\u2013u) to MST",
           "  for each neighbour v not in MST:", "    if w(u,v) < key[v]:", "      key[v] = w(u,v); parent[v] = u"],
    kruskal: ["make-set(v) for every vertex", "sort edges by weight", "for each edge (u, v) in order:", "  if find(u) != find(v):",
              "    add (u, v) to MST; union(u, v)", "  else: reject (would form a cycle)"]
  };
  function buildPrim(g, s){
    var n = g.n, nm = g.names, key = [], par = [], inT = [], snaps = [], tree = {}, total = 0, order = [];
    for (var i=0;i<n;i++){ key.push(INF); par.push(null); inT.push(false); }
    key[s] = 0;
    function snap(o){ o.key = key.slice(); o.par = par.slice(); o.inT = inT.slice(); o.tree = Object.assign({}, tree); o.total = total; o.order = order.slice(); snaps.push(o); }
    snap({msg:"Start at <b>"+nm[s]+"<\/b>: key["+nm[s]+"] = 0, every other key = \u221E. No vertex is in the tree yet.", code:[0], upd:{}, cur:null});
    for (var step=0; step<n; step++){
      var u = -1;
      for (var v=0;v<n;v++) if (!inT[v] && (u === -1 || key[v] < key[u])) u = v;
      var choices = []; for (var c=0;c<n;c++) if (!inT[c] && key[c] === key[u] && key[u] !== INF) choices.push(c);
      if (key[u] === INF){
        var rest = []; for (var x=0;x<n;x++) if (!inT[x]) rest.push(nm[x]);
        snap({msg:"All remaining keys are \u221E: vertices <b>"+rest.join(", ")+"<\/b> cannot be reached. The graph is <b>disconnected<\/b>, so Prim's only spans the component of "+nm[s]+". (Restart from "+rest[0]+" to build a spanning forest.)", cls:"bad", code:[2], upd:{}, cur:null, done:true});
        return snaps;
      }
      inT[u] = true;
      var edgeTxt = "";
      if (par[u] !== null){ tree[Math.min(par[u],u)+"-"+Math.max(par[u],u)] = 1; total += g.W[par[u]][u]; order.push(nm[par[u]]+"\u2013"+nm[u]+" ("+fmt(g.W[par[u]][u])+")"); edgeTxt = " \u2192 add edge <b>"+nm[par[u]]+"\u2013"+nm[u]+"<\/b> ("+fmt(g.W[par[u]][u])+")"; }
      var upd = {}, ch = [];
      for (var w=0;w<n;w++) if (!inT[w] && g.W[u][w] !== INF && g.W[u][w] < key[w]){ ch.push(nm[w]+": "+fmt(key[w])+" \u2192 "+fmt(g.W[u][w])); key[w] = g.W[u][w]; par[w] = u; upd[w] = 1; }
      var last = step === n-1;
      snap({msg:"Smallest key among non-tree vertices: <b>"+nm[u]+"<\/b> (key "+fmt(snaps[snaps.length-1].key[u])+")"+edgeTxt+"."+
        (choices.length > 1 ? " <i>(Tie with "+choices.filter(function(q){return q!==u;}).map(function(q){return nm[q];}).join(", ")+" \u2014 first one chosen.)<\/i>" : "")+
        "<span class='calc'>"+(ch.length ? "Update neighbours: "+ch.join(",  ") : "No neighbour keys improve.")+"<\/span>"+
        (last ? "<b>All vertices are in the tree \u2014 MST complete.<\/b>" : ""),
        cls: last ? "" : "upd", code: ch.length ? [2,3,4,5,6] : [2,3,4], upd:upd, cur:u, chosen:u, chosenOpts:(function(){ var o=[]; for (var q=0;q<n;q++) if (!snaps[snaps.length-1].inT[q] && snaps[snaps.length-1].key[q] !== INF) o.push(q); return o; })(), done:last});
    }
    return snaps;
  }
  function buildKruskal(g){
    var n = g.n, nm = g.names, d = new DSU(n), es = sortedEdges(g), snaps = [], tree = {}, rej = {}, total = 0, acc = 0, status = es.map(function(){ return ""; });
    function comps(){ var m = {}, out = []; for (var v=0;v<n;v++){ var r = d.find(v); if (!(r in m)){ m[r] = out.length; out.push([]); } out[m[r]].push(v); } return out; }
    function snap(o){ o.par = d.p.slice(); o.tree = Object.assign({}, tree); o.rej = Object.assign({}, rej); o.total = total; o.status = status.slice(); o.comps = comps(); o.es = es; snaps.push(o); }
    snap({msg:"Every vertex starts in its <b>own set<\/b>. Edges are sorted by weight: "+es.map(function(e){ return nm[e[0]]+nm[e[1]]+"("+fmt(e[2])+")"; }).join(", ")+".", code:[0,1], cur:-1});
    for (var i=0;i<es.length;i++){
      var e = es[i], ru = d.find(e[0]), rv = d.find(e[1]), key = e[0]+"-"+e[1];
      var calc = "find("+nm[e[0]]+") = "+nm[ru]+",  find("+nm[e[1]]+") = "+nm[rv];
      var willAcc = ru !== rv;
      if (willAcc){ d.union(e[0], e[1]); tree[key] = 1; total += e[2]; acc++; status[i] = "acc"; }
      else { rej[key] = 1; status[i] = "rej"; }
      var done = acc === n-1;
      snap({msg:"Edge <b>"+nm[e[0]]+"\u2013"+nm[e[1]]+"<\/b> (weight "+fmt(e[2])+"): "+(willAcc ? "ends are in <b>different sets<\/b> \u2192 <b>accept<\/b> and union the sets." : "both ends are already in the <b>same set<\/b> \u2192 it would form a cycle \u2192 <b>reject<\/b>.")+
        "<span class='calc'>"+calc+(willAcc ? "  \u2714 different" : "  \u2718 same")+"<\/span>"+(done ? "<b>"+(n-1)+" edges chosen (V \u2212 1) \u2014 MST complete.<\/b>" + (i < es.length-1 ? " Remaining edges are not needed." : "") : ""),
        cls: willAcc ? "upd" : "bad", code: willAcc ? [2,3,4] : [2,3,5], cur:i, curAcc:willAcc, done:done});
      if (done) break;
    }
    if (acc < n-1){
      var cc = snaps[snaps.length-1].comps.length;
      snap({msg:"No edges left, but only "+acc+" edges were chosen. The graph is <b>disconnected<\/b> ("+cc+" components): the result is a <b>minimum spanning forest<\/b> with V \u2212 "+cc+" = "+acc+" edges.", cls:"bad", code:[], cur:-1, done:true});
    }
    return snaps;
  }
  function vizLoad(){
    vizStop();
    var p = $("ms-viz-preset").value;
    viz.g = p === "lab" ? cloneG(lab.g) : PRESETS[p]();
    var st = $("ms-viz-start"), o = "", prev = st.value;
    for (var v=0;v<viz.g.n;v++) o += "<option value='"+v+"'>"+viz.g.names[v]+"<\/option>";
    st.innerHTML = o; if (prev && +prev < viz.g.n) st.value = prev;
    vizBuild();
  }
  function vizBuild(){
    vizStop();
    var algo = $("ms-viz-algo").value;
    $("ms-viz-start").style.display = $("ms-viz-start-lbl").style.display = algo === "prim" ? "" : "none";
    viz.algo = algo;
    viz.snaps = algo === "prim" ? buildPrim(viz.g, +$("ms-viz-start").value || 0) : buildKruskal(viz.g);
    $("ms-viz-legend").innerHTML = algo === "prim"
      ? "<span><i style='background:var(--a-dst)'><\/i>in tree / MST edge<\/span><span><i style='background:var(--a-pivot)'><\/i>just added<\/span><span><i style='background:var(--chart-4)'><\/i>candidate (crossing) edge<\/span><span>label = key<\/span>"
      : "<span><i style='background:var(--a-dst)'><\/i>MST edge<\/span><span><i style='background:var(--a-pivot)'><\/i>current edge<\/span><span><i style='background:color-mix(in srgb, var(--theme-bad) 40%, var(--theme-surface))'><\/i>rejected (cycle)<\/span><span>colour = set (component)<\/span>";
    vizGo(0);
  }
  function vizGo(p){
    var total = viz.snaps.length - 1;
    viz.pos = Math.max(0, Math.min(total, p));
    var s = viz.snaps[viz.pos], g = viz.g, nm = g.names, n = g.n;
    $("ms-viz-count").textContent = "step " + viz.pos + " / " + total;
    $("ms-viz-bar").style.width = (total ? viz.pos/total*100 : 100) + "%";
    var msg = $("ms-viz-msg"); msg.className = "ms-msg" + (s.cls ? " " + s.cls : ""); msg.innerHTML = s.msg;
    var side = "", opt = {};
    if (viz.algo === "prim"){
      $("ms-viz-phase").innerHTML = viz.pos === 0 ? "Prim's \u2014 initialise" : "Prim's \u2014 step <em>"+viz.pos+"<\/em> of "+n;
      var vcls = {}, badge = {};
      for (var v=0;v<n;v++){ if (s.inT[v]) vcls[v] = "intree"; badge[v] = s.inT[v] ? null : "key " + fmt(s.key[v]); }
      if (s.cur !== null && s.cur !== undefined) vcls[s.cur] = "cur";
      opt = {vcls:vcls, badge:badge, ecls:function(u, w){
        var k = u+"-"+w;
        if (s.tree[k]) return (s.cur !== null && s.par[s.cur] !== null && ((s.par[s.cur]===u && s.cur===w) || (s.par[s.cur]===w && s.cur===u))) ? "cur" : "tree";
        if (s.inT[u] !== s.inT[w]) return "cand";
        return s.inT[u] && s.inT[w] ? "faint" : "";
      }};
      side = "<h4>key[] and parent[]<\/h4><div class='sub'>yellow = key decreased in this step<\/div><table class='ms-tbl ms-trace'><tr><th>Vertex<\/th>";
      for (var a=0;a<n;a++) side += "<th>"+nm[a]+"<\/th>";
      side += "<\/tr><tr><td><b>key<\/b><\/td>";
      for (var b=0;b<n;b++) side += "<td class='"+(s.inT[b] ? "done" : (s.upd[b] ? "upd" : ""))+"'>"+(s.inT[b] && viz.pos ? "\u2714" : fmt(s.key[b]))+"<\/td>";
      side += "<\/tr><tr><td><b>parent<\/b><\/td>";
      for (var c=0;c<n;c++) side += "<td class='"+(s.upd[c] ? "upd" : "")+"'>"+(s.par[c] === null ? "\u2014" : nm[s.par[c]])+"<\/td>";
      side += "<\/tr><\/table><div class='ms-comps' style='margin-top:10px'>"+(s.order.length ? s.order.map(function(t,i){ return "<span style='border-color:var(--theme-ok);background:var(--theme-ok-bg)'>"+(i+1)+". "+t+"<\/span>"; }).join("") : "<span style='border-color:var(--theme-line)'>no edges yet<\/span>")+"<\/div>";
    } else {
      $("ms-viz-phase").innerHTML = viz.pos === 0 ? "Kruskal's \u2014 sort the edges" : (s.cur >= 0 ? "Kruskal's \u2014 edge <em>"+(s.cur+1)+"<\/em> of "+s.es.length : "Kruskal's \u2014 finished");
      var compOf = {}; s.comps.forEach(function(cm, ci){ cm.forEach(function(v){ compOf[v] = ci; }); });
      var curE = s.cur >= 0 ? s.es[s.cur] : null;
      opt = {vcomp:compOf, ecls:function(u, w){
        var k = u+"-"+w;
        if (curE && curE[0]===u && curE[1]===w) return s.curAcc ? "cur" : "curbad";
        if (s.tree[k]) return "tree";
        if (s.rej[k]) return "rej";
        return "";
      }};
      side = "<h4>Sorted edge list<\/h4><table class='ms-tbl ms-trace'><tr><th>#<\/th><th>Edge<\/th><th>w<\/th><th>Result<\/th><\/tr>";
      s.es.forEach(function(e, i){
        var st = s.status[i], rc = i === s.cur ? "curr" : (st === "acc" ? "acc" : (st === "rej" ? "rej" : ""));
        side += "<tr class='"+rc+"'><td>"+(i+1)+"<\/td><td>"+nm[e[0]]+"\u2013"+nm[e[1]]+"<\/td><td>"+fmt(e[2])+"<\/td><td class='"+st+"'>"+(st === "acc" ? "\u2714 accept" : (st === "rej" ? "\u2718 cycle" : "\u00B7"))+"<\/td><\/tr>";
      });
      side += "<\/table><h4 style='margin-top:12px'>Disjoint sets<\/h4><div class='ms-comps'>";
      s.comps.forEach(function(cm, ci){ side += "<span style='background:"+COMPCOL[ci%7]+";border-color:"+COMPSTROKE[ci%7]+"'>{"+cm.map(function(v){ return nm[v]; }).join(", ")+"}<\/span>"; });
      side += "<\/div><div class='mono' style='font-size:12.5px;color:var(--a-ink2)'>parent[] = ["+s.par.map(function(q){ return nm[q]; }).join(", ")+"]<\/div>";
    }
    $("ms-viz-total").innerHTML = "MST weight so far: <b>"+fmt(s.total)+"<\/b>";
    $("ms-viz-side").innerHTML = side;
    drawGraph($("ms-viz-graph"), g, opt);
    var ch = "", lines = CODE[viz.algo];
    lines.forEach(function(l, i){ ch += "<div"+(s.code && s.code.indexOf(i) >= 0 ? " class='on'" : "")+"><span class='ln'>"+(i+1)+"<\/span>"+esc(l)+"<\/div>"; });
    $("ms-viz-code").innerHTML = ch;
    var end = viz.pos === total;
    $("ms-viz-back").disabled = viz.pos === 0;
    ["ms-viz-step","ms-viz-end"].forEach(function(id){ $(id).disabled = end; });
    if (end) vizStop();
    vizPredict();
  }
  function vizPredict(){
    var box = $("ms-viz-pq"), btns = $("ms-viz-pq-btns");
    $("ms-viz-pq-fb").textContent = "";
    if (!$("ms-viz-predict").checked || viz.pos >= viz.snaps.length - 1){ box.className = "ms-predict"; return; }
    var nxt = viz.snaps[viz.pos + 1], nm = viz.g.names, h = "";
    if (viz.algo === "prim"){
      if (nxt.chosen === undefined){ box.className = "ms-predict"; return; }
      $("ms-viz-pq-txt").textContent = "Which vertex will Prim's add next?";
      nxt.chosenOpts.forEach(function(v){ h += "<button class='ms-btn ghost' data-ans='"+v+"'>"+nm[v]+"<\/button>"; });
    } else {
      if (nxt.cur < 0){ box.className = "ms-predict"; return; }
      var e = nxt.es[nxt.cur];
      $("ms-viz-pq-txt").textContent = "Will edge " + nm[e[0]] + "\u2013" + nm[e[1]] + " (" + fmt(e[2]) + ") be accepted?";
      h = "<button class='ms-btn' data-ans='y'>Yes, accept<\/button><button class='ms-btn ghost' data-ans='n'>No, cycle<\/button>";
    }
    btns.innerHTML = h; box.className = "ms-predict on";
  }
  $("ms-viz-pq-btns").addEventListener("click", function(ev){
    var b = ev.target.closest("button"); if (!b) return;
    var nxt = viz.snaps[viz.pos + 1], a = b.getAttribute("data-ans"), ok;
    if (viz.algo === "prim"){
      var key = viz.snaps[viz.pos].key[nxt.chosen];
      ok = viz.snaps[viz.pos].key[+a] === key;   /* any vertex tied for the minimum key is a correct answer */
    } else ok = (a === "y") === nxt.curAcc;
    vizGo(viz.pos + 1);
    var fb = $("ms-viz-pq-fb"); fb.textContent = ok ? "\u2714 Correct!" : "\u2718 Not quite \u2014 read the explanation.";
    fb.style.color = ok ? "var(--theme-ok)" : "var(--theme-bad)";
    $("ms-viz-pq").className = "ms-predict on";
  });
  function vizStop(){ if (viz.timer){ clearInterval(viz.timer); viz.timer = null; } $("ms-viz-play").textContent = "\u25B6 Play"; }
  function vizPlay(){
    if (viz.timer){ vizStop(); return; }
    if (viz.pos >= viz.snaps.length - 1) vizGo(0);
    var ms = 2200 - (+$("ms-viz-speed").value)*190;
    $("ms-viz-play").textContent = "\u23F8 Pause";
    viz.timer = setInterval(function(){ if (viz.pos >= viz.snaps.length - 1){ vizStop(); return; } vizGo(viz.pos + 1); }, ms);
  }
  $("ms-viz-preset").addEventListener("change", vizLoad);
  $("ms-viz-algo").addEventListener("change", vizBuild);
  $("ms-viz-start").addEventListener("change", vizBuild);
  $("ms-viz-reset").addEventListener("click", function(){ vizStop(); vizGo(0); });
  $("ms-viz-back").addEventListener("click", function(){ vizStop(); vizGo(viz.pos - 1); });
  $("ms-viz-step").addEventListener("click", function(){ vizStop(); vizGo(viz.pos + 1); });
  $("ms-viz-end").addEventListener("click", function(){ vizStop(); vizGo(viz.snaps.length - 1); });
  $("ms-viz-play").addEventListener("click", vizPlay);
  $("ms-viz-speed").addEventListener("input", function(){ if (viz.timer){ vizStop(); vizPlay(); } });
  $("ms-viz-predict").addEventListener("change", vizPredict);
  vizLoad();

  /* ---------------- WHICH ALGORITHM? ---------------- */
  function chooser(){
    var V = +$("ms-ch-v").value, dens = +$("ms-ch-d").value / 100;
    var maxE = V*(V-1)/2, E = Math.max(V-1, Math.round(dens*maxE));
    $("ms-ch-vv").textContent = V.toLocaleString();
    $("ms-ch-dv").textContent = Math.round(dens*100) + "%  \u2192  E = " + E.toLocaleString();
    var lg = function(x){ return Math.log(Math.max(2,x))/Math.LN2; };
    var rows = [["Prim's (array) V\u00B2", V*V, "var(--chart-1)"], ["Prim's (heap) E\u00B7log V", (E+V)*lg(V), "var(--theme-dark)"], ["Kruskal's E\u00B7log E", E*lg(E), "var(--theme-pen)"]];
    var mx = Math.max.apply(null, rows.map(function(r){ return r[1]; })), h = "";
    rows.forEach(function(r){
      h += "<div class='ms-bar'><span>"+r[0]+"<\/span><div class='track'><div class='fill' style='width:"+(r[1]/mx*100).toFixed(1)+"%;background:"+r[2]+"'><\/div><\/div><span class='num'>"+(r[1] >= 1e6 ? (r[1]/1e6).toFixed(1)+" M" : Math.round(r[1]).toLocaleString())+"<\/span><\/div>";
    });
    $("ms-ch-bars").innerHTML = h;
    var best = rows.slice().sort(function(a,b){ return a[1]-b[1]; })[0][0];
    var kind = E > V*lg(V) * 4 ? "dense" : "sparse";
    $("ms-ch-rec").innerHTML = "This graph is <b>"+kind+"<\/b> (E/V \u2248 "+(E/V).toFixed(1)+"). Fewest operations: <b>"+best+"<\/b>. " +
      (kind === "dense" ? "For dense graphs, Prim's array version avoids sorting a huge edge list." : "For sparse graphs, Kruskal's or heap-based Prim's are much faster than O(V\u00B2).");
  }
  $("ms-ch-v").addEventListener("input", chooser); $("ms-ch-d").addEventListener("input", chooser);
  chooser();

  /* ---------------- code tabs, highlighting, copy ---------------- */
  root.querySelectorAll(".ms-tabs").forEach(function(bar){
    bar.addEventListener("click", function(ev){
      var b = ev.target.closest(".ms-tab"); if (!b) return;
      bar.querySelectorAll(".ms-tab").forEach(function(x){ x.classList.toggle("on", x === b); var p = $(x.dataset.pane); if (p) p.classList.toggle("on", x === b); });
    });
  });
  var KW = /^(def|for|in|if|else|elif|return|while|not|and|or|is|None|True|False|import|from|as|with|lambda|pass|break|continue|class|try|except|self)$/;
  var BI = /^(print|range|len|min|max|float|int|str|any|all|list|enumerate|sorted|sum|set|dict|abs)$/;
  function highlight(code){
    var re = /(#[^\n]*)|("""[\s\S]*?"""|'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*")|([A-Za-z_][A-Za-z_0-9]*)|(\d+(?:\.\d+)?)/g;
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
  root.querySelectorAll(".ms-copy").forEach(function(btn){
    btn.addEventListener("click", function(){
      var code = btn.closest(".ms-code").querySelector("code"), text = code._raw || code.textContent;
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
