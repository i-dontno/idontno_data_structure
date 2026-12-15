/* FLOYD–WARSHALL: labs, visualisers and figures for this lesson (runs before the teacher engine). */
(function(){
  "use strict";
  var root = document.getElementById("dsa-fw");
  if (!root) return;
  var INF = Infinity;
  var SVGNS = "http://www.w3.org/2000/svg";
  var LET = "ABCDEF";

  function $(id){ return document.getElementById(id); }
  function fmt(x){ return x === INF ? "\u221E" : (x === -INF ? "\u2212\u221E" : (x < 0 ? "\u2212" + (-x) : String(x))); }
  function mk(tag, attrs, parent){
    var el = document.createElementNS(SVGNS, tag);
    for (var a in attrs) { var v = attrs[a]; if ((a === 'fill' || a === 'stroke') && String(v).indexOf('var(') === 0) el.style.setProperty(a, v); else el.setAttribute(a, v); }
    if (parent) parent.appendChild(el);
    return el;
  }
  function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/[<]/g,"&lt;").replace(/>/g,"&gt;"); }

  /* ---------------- graph presets ---------------- */
  function G(names, edges){
    var n = names.length, W = [];
    for (var i=0;i<n;i++){ W.push([]); for (var j=0;j<n;j++) W[i].push(i===j?0:INF); }
    edges.forEach(function(e){ W[e[0]][e[1]] = Math.min(W[e[0]][e[1]], e[2]); });
    return {n:n, names:names, W:W};
  }
  var PRESETS = {
    ex:   function(){ return G(["A","B","C","D"], [[0,1,7],[0,3,1],[1,0,-1],[2,0,3],[2,1,1],[3,2,1]]); },
    five: function(){ return G(["A","B","C","D","E"], [[0,1,2],[1,2,4],[2,3,1],[3,4,3],[4,0,2],[0,2,7],[1,4,9],[3,1,-2],[2,0,5]]); },
    neg:  function(){ return G(["P","Q","R"], [[0,1,2],[1,2,3],[2,0,-6]]); },
    disc: function(){ return G(["A","B","C","D"], [[0,1,4],[1,0,2],[2,3,1]]); }
  };
  function cloneG(g){ return {n:g.n, names:g.names.slice(), W:g.W.map(function(r){return r.slice();})}; }

  /* ---------------- graph drawing ---------------- */
  var uid = 0;
  function drawGraph(svg, g, opt){
    opt = opt || {};
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var vb = svg.viewBox.baseVal, Wd = vb.width, Ht = vb.height;
    var cx = Wd/2, cy = Ht/2, R = Math.min(Wd, Ht)/2 - 48, r = 21;
    var n = g.n, pos = [], id = "fwm" + (uid++);
    for (var i=0;i<n;i++){
      var ang = -Math.PI/2 - Math.PI/n + 2*Math.PI*i/n;
      if (n === 3) ang = -Math.PI/2 + 2*Math.PI*i/n;
      pos.push([cx + R*Math.cos(ang), cy + R*Math.sin(ang)]);
    }
    var defs = mk("defs", {}, svg);
    [["n","var(--theme-muted)"],["neg","var(--theme-bad)"],["h","var(--theme-accent)"],["p","var(--theme-dark)"],["a","var(--chart-1)"],["b","var(--theme-ok)"],["c","var(--theme-muted)"]].forEach(function(m){
      var mm = mk("marker", {id:id+m[0], viewBox:"0 0 10 10", refX:"9", refY:"5", markerWidth:"6.5", markerHeight:"6.5", orient:"auto-start-reverse"}, defs);
      mk("path", {d:"M0 0L10 5L0 10z", fill:m[1]}, mm);
    });
    function curve(u, v, bend, shrinkEnd){
      var x1=pos[u][0], y1=pos[u][1], x2=pos[v][0], y2=pos[v][1];
      var dx=x2-x1, dy=y2-y1, L=Math.sqrt(dx*dx+dy*dy)||1, nx=-dy/L, ny=dx/L;
      var mx=(x1+x2)/2+nx*bend, my=(y1+y2)/2+ny*bend;
      var a1=Math.atan2(my-y1,mx-x1), a2=Math.atan2(my-y2,mx-x2);
      var sx=x1+r*Math.cos(a1), sy=y1+r*Math.sin(a1);
      var ex=x2+(r+(shrinkEnd||2))*Math.cos(a2), ey=y2+(r+(shrinkEnd||2))*Math.sin(a2);
      return {d:"M"+sx.toFixed(1)+" "+sy.toFixed(1)+" Q"+mx.toFixed(1)+" "+my.toFixed(1)+" "+ex.toFixed(1)+" "+ey.toFixed(1),
              lx:(x1+x2)/2+nx*(bend*0.5+ (bend>=0?14:-14)), ly:(y1+y2)/2+ny*(bend*0.5+(bend>=0?14:-14)), mx:mx, my:my};
    }
    var fade = opt.overlay && opt.overlay.length ? {"class":"faded"} : {};
    var edgesG = mk("g", fade, svg), labG = mk("g", fade, svg), ovG = mk("g", {}, svg), vG = mk("g", {}, svg);
    var edgeEls = {};
    var pathSet = {};
    (opt.path || []).forEach(function(v, idx, arr){ if (idx < arr.length-1) pathSet[v+"-"+arr[idx+1]] = true; });
    for (var u=0;u<n;u++) for (var v=0;v<n;v++){
      if (u===v || g.W[u][v]===INF) continue;
      var both = g.W[v][u] !== INF;
      var c = curve(u, v, both ? 22 : 0);
      var neg = g.W[u][v] < 0;
      var cls = "e" + (neg ? " neg":"") + (pathSet[u+"-"+v] ? " path" : "") + ((opt.path && opt.path.length && !pathSet[u+"-"+v]) ? " dim" : "");
      var eg = mk("g", {"class":cls}, edgesG);
      var mkr = pathSet[u+"-"+v] ? "p" : (neg ? "neg" : "n");
      var p = mk("path", {d:c.d, "marker-end":"url(#"+id+mkr+")"}, eg);
      edgeEls[u+"-"+v] = {g:eg, p:p, id:id, neg:neg};
      var lg = mk("g", {"class":"elab"+(neg?" neg":"")}, labG);
      var txt = fmt(g.W[u][v]);
      var lx = both ? c.lx : (pos[u][0]+pos[v][0])/2, ly = both ? c.ly : (pos[u][1]+pos[v][1])/2;
      var w = 10 + txt.length*8.5;
      mk("rect", {x:(lx-w/2).toFixed(1), y:(ly-11).toFixed(1), width:w, height:22, rx:6}, lg);
      var t = mk("text", {x:lx.toFixed(1), y:ly.toFixed(1)}, lg); t.textContent = txt;
    }
    if (opt.overlay){
      opt.overlay.forEach(function(o){
        if (o.from===o.to) return;
        var c = curve(o.from, o.to, o.bend||0, 3);
        var og = mk("g", {"class":"a-ov "+o.cls}, ovG);
        mk("path", {d:c.d, "marker-end":"url(#"+id+o.cls+")"}, og);
        var t = mk("text", {x:c.mx.toFixed(1), y:(c.my - 4).toFixed(1)}, og); t.textContent = o.label;
        var bb; try { bb = t.getBBox(); } catch(e) { bb = null; }
        if (bb){ var bg = mk("rect", {x:bb.x-4, y:bb.y-2, width:bb.width+8, height:bb.height+4, rx:5, fill:"var(--theme-surface)", opacity:".92"}); og.insertBefore(bg, t); }
      });
    }
    for (var i2=0;i2<n;i2++){
      var cl = "v";
      if (opt.vcls && opt.vcls[i2]) cl += " " + opt.vcls[i2];
      if (opt.path && opt.path.indexOf(i2) >= 0) cl += " onpath";
      var vg = mk("g", {"class":cl}, vG);
      mk("circle", {cx:pos[i2][0].toFixed(1), cy:pos[i2][1].toFixed(1), r:r}, vg);
      var tt = mk("text", {x:pos[i2][0].toFixed(1), y:pos[i2][1].toFixed(1)}, vg); tt.textContent = g.names[i2];
    }
    return {edges:edgeEls};
  }
  function hoverEdge(ret, key, on){
    var e = ret && ret.edges[key]; if (!e) return;
    if (on){ e.g.setAttribute("class", e.g.getAttribute("class") + " hov"); e.p.setAttribute("marker-end","url(#"+e.id+"h)"); }
    else { e.g.setAttribute("class", e.g.getAttribute("class").replace(/ hov/g,"")); e.p.setAttribute("marker-end","url(#"+e.id+(e.neg?"neg":"n")+")"); }
  }

  /* ---------------- Floyd\u2013Warshall core ---------------- */
  function fwFull(g){
    var n=g.n, D=g.W.map(function(r){return r.slice();});
    for (var k=0;k<n;k++) for (var i=0;i<n;i++) for (var j=0;j<n;j++)
      if (D[i][k] + D[k][j] < D[i][j]) D[i][j] = D[i][k] + D[k][j];
    return D;
  }
  function fwPhases(g){
    var n=g.n, D=g.W.map(function(r){return r.slice();}), out=[{D:D.map(function(r){return r.slice();}), chg:[]}];
    for (var k=0;k<n;k++){
      var chg=[];
      for (var i=0;i<n;i++) for (var j=0;j<n;j++)
        if (D[i][k] + D[k][j] < D[i][j]){ chg.push([i,j,D[i][j],D[i][k]+D[k][j]]); D[i][j] = D[i][k] + D[k][j]; }
      out.push({D:D.map(function(r){return r.slice();}), chg:chg, k:k});
    }
    return out;
  }
  function matHTML(g, D, opt){
    opt = opt || {};
    var n=g.n, h = "<table class='fw-mat'><tr><th><\/th>";
    for (var j=0;j<n;j++) h += "<th"+(opt.k===j?" class='kh'":"")+">"+g.names[j]+"<\/th>";
    h += "<\/tr>";
    for (var i=0;i<n;i++){
      h += "<tr><th"+(opt.k===i?" class='kh'":"")+">"+g.names[i]+"<\/th>";
      for (var j2=0;j2<n;j2++){
        var cls = [];
        if (opt.k!==undefined && opt.k!==null){ if (i===opt.k) cls.push("krow"); if (j2===opt.k) cls.push("kcol"); }
        if (opt.chg && opt.chg[i+","+j2]) cls.push("chg");
        if (opt.negd && i===j2 && D[i][j2] < 0) cls.push("negd");
        if (opt.tgt && opt.tgt[0]===i && opt.tgt[1]===j2){ cls.push("tgt"); if (opt.upd) cls.push("upd"); }
        if (opt.s && ((opt.s[0][0]===i && opt.s[0][1]===j2) || (opt.s[1][0]===i && opt.s[1][1]===j2))) cls.push("s1");
        var inner = fmt(D[i][j2]);
        if (opt.tgt && opt.upd && opt.tgt[0]===i && opt.tgt[1]===j2) inner = "<span class='old'>"+fmt(opt.old)+"<\/span>"+inner;
        h += "<td class='"+cls.join(" ")+"'>"+inner+"<\/td>";
      }
      h += "<\/tr>";
    }
    return h + "<\/table>";
  }

  /* ---------------- static figures ---------------- */
  drawGraph($("fw-intro-graph"), PRESETS.ex());
  drawGraph($("fw-dij-graph"), G(["S","A","B"], [[0,1,2],[0,2,5],[2,1,-4]]));
  var traceG = G(["P","Q","R"], [[0,1,5],[0,2,9],[1,2,2],[2,0,-1],[2,1,4]]);
  drawGraph($("fw-trace-graph"), traceG);
  (function(){
    var ph = fwPhases(traceG), box = $("fw-trace-ans"), h = "";
    ph.forEach(function(p, idx){
      var chg = {}; p.chg.forEach(function(c){ chg[c[0]+","+c[1]] = 1; });
      h += "<div class='fw-mat-card'><h4>D<sup>("+idx+")<\/sup><\/h4><div class='sub'>"+(idx===0?"Direct edges":"Through "+traceG.names[idx-1]+" \u2014 "+p.chg.length+" update(s)")+"<\/div>"+matHTML(traceG, p.D, {k: idx===0?null:idx-1, chg:chg})+"<\/div>";
    });
    box.innerHTML = h;
  })();
  drawGraph($("fw-g1"), G(["1","2","3"], [[0,1,4],[1,2,-3],[2,0,1]]));
  drawGraph($("fw-g2"), G(["1","2","3"], [[0,1,4],[1,2,-3],[2,0,-2]]));

  /* ---------------- LAB ---------------- */
  var lab = {g: PRESETS.ex(), ret:null};
  function parseW(s){
    s = String(s).trim().toLowerCase().replace("\u2212","-");
    if (s===""||s==="\u221E"||s==="inf"||s==="infinity"||s==="-") return INF;
    if (!/^-?\d+(\.\d+)?$/.test(s)) return NaN;
    return parseFloat(s);
  }
  function labBuildTable(){
    var g = lab.g, t = $("fw-lab-mat"), h = "<tr><th>\u2192<\/th>";
    for (var j=0;j<g.n;j++) h += "<th>"+g.names[j]+"<\/th>";
    h += "<\/tr>";
    for (var i=0;i<g.n;i++){
      h += "<tr><th>"+g.names[i]+"<\/th>";
      for (var j2=0;j2<g.n;j2++){
        var v = i===j2 ? "0" : (g.W[i][j2]===INF ? "" : String(g.W[i][j2]));
        h += "<td><input type='text' data-i='"+i+"' data-j='"+j2+"' value='"+v+"'"+(i===j2?" disabled":"")+" placeholder='\u221E' aria-label='weight "+g.names[i]+" to "+g.names[j2]+"'><\/td>";
      }
      h += "<\/tr>";
    }
    t.innerHTML = h;
    labRedraw();
  }
  function labRedraw(){
    var g = lab.g;
    lab.ret = drawGraph($("fw-lab-graph"), g);
    var e=0, neg=0;
    for (var i=0;i<g.n;i++) for (var j=0;j<g.n;j++) if (i!==j && g.W[i][j]!==INF){ e++; if (g.W[i][j]<0) neg++; }
    var maxE = g.n*(g.n-1);
    var D = fwFull(g), nc = false;
    for (var v=0;v<g.n;v++) if (D[v][v]<0) nc = true;
    $("fw-lab-stat").innerHTML = "V = "+g.n+",  E = "+e+",  density = "+(e/maxE*100).toFixed(0)+"%<br>negative edges: "+neg+
      "<br>negative cycle: <b style='color:"+(nc?"var(--theme-bad)":"var(--theme-ok)")+"'>"+(nc?"YES \u2014 distances undefined":"no")+"<\/b>";
  }
  $("fw-lab-mat").addEventListener("input", function(ev){
    var inp = ev.target; if (!inp.dataset) return;
    var i = +inp.dataset.i, j = +inp.dataset.j, v = parseW(inp.value);
    if (isNaN(v)){ inp.className = "bad"; return; }
    inp.className = ""; lab.g.W[i][j] = v; labRedraw();
  });
  $("fw-lab-mat").addEventListener("mouseover", function(ev){
    var t = ev.target; if (t.tagName!=="INPUT") return;
    hoverEdge(lab.ret, t.dataset.i+"-"+t.dataset.j, true);
  });
  $("fw-lab-mat").addEventListener("mouseout", function(ev){
    var t = ev.target; if (t.tagName!=="INPUT") return;
    hoverEdge(lab.ret, t.dataset.i+"-"+t.dataset.j, false);
  });
  function emptyG(n){ return G(LET.slice(0,n).split(""), []); }
  $("fw-lab-n").addEventListener("change", function(){
    var n = +this.value, old = lab.g, g = emptyG(n);
    for (var i=0;i<Math.min(n,old.n);i++) for (var j=0;j<Math.min(n,old.n);j++) g.W[i][j] = old.W[i][j];
    lab.g = g; labBuildTable();
  });
  $("fw-lab-load").addEventListener("click", function(){
    lab.g = PRESETS[$("fw-lab-preset").value](); $("fw-lab-n").value = String(lab.g.n); labBuildTable();
  });
  $("fw-lab-clear").addEventListener("click", function(){ lab.g = emptyG(lab.g.n); labBuildTable(); });
  $("fw-lab-rand").addEventListener("click", function(){
    var n = lab.g.n, g, tries = 0;
    do {
      g = emptyG(n);
      for (var i=0;i<n;i++) for (var j=0;j<n;j++) if (i!==j && Math.random() < 0.4) g.W[i][j] = 1 + Math.floor(Math.random()*9);
      var es = []; for (var a=0;a<n;a++) for (var b=0;b<n;b++) if (a!==b && g.W[a][b]!==INF) es.push([a,b]);
      if (es.length){ var pick = es[Math.floor(Math.random()*es.length)]; g.W[pick[0]][pick[1]] = -(1+Math.floor(Math.random()*3)); }
      var D = fwFull(g), bad=false; for (var v=0;v<n;v++) if (D[v][v]<0) bad=true;
      tries++;
    } while (bad && tries < 50);
    lab.g = g; labBuildTable();
  });
  $("fw-lab-send").addEventListener("click", function(){
    if (window.fwGoTo) window.fwGoTo(3, true);
    $("fw-viz-preset").value = "lab"; vizLoad();
    $("fw-viz").scrollIntoView({behavior:"smooth", block:"start"});
  });
  labBuildTable();

  /* ---------------- VISUALIZER ---------------- */
  var viz = {g:null, steps:[], pos:0, timer:null, D:null, nxt:null};
  var CODE = [
    ["for k in range(n):", 0],
    ["    for i in range(n):", 0],
    ["        for j in range(n):", 0],
    ["            if D[i][k] + D[k][j] < D[i][j]:", 0],
    ["                D[i][j] = D[i][k] + D[k][j]", 0],
    ["                nxt[i][j] = nxt[i][k]", 0]
  ];
  function vizLoad(){
    vizStop();
    var p = $("fw-viz-preset").value;
    viz.g = p === "lab" ? cloneG(lab.g) : PRESETS[p]();
    var n = viz.g.n, Dsim = viz.g.W.map(function(r){return r.slice();});
    viz.steps = []; viz.skipped = 0;
    for (var k=0;k<n;k++){
      /* Row k and column k cannot change in phase k when D[k][k] = 0:
         D[i][k] + D[k][k] = D[i][k]. Skip them only in that case.     */
      var kkZero = Dsim[k][k] === 0;
      for (var i=0;i<n;i++) for (var j=0;j<n;j++){
        if (kkZero && (i===k || j===k)){ viz.skipped++; continue; }
        viz.steps.push([k,i,j]);
        if (Dsim[i][k] + Dsim[k][j] < Dsim[i][j]) Dsim[i][j] = Dsim[i][k] + Dsim[k][j];
      }
    }
    var f = $("fw-viz-from"), t = $("fw-viz-to"), o = "";
    for (var v=0;v<n;v++) o += "<option value='"+v+"'>"+viz.g.names[v]+"<\/option>";
    f.innerHTML = o; t.innerHTML = o; t.value = String(n-1);
    $("fw-viz-pathres").style.display = "none";
    viz.path = null;
    vizGo(0);
  }
  /* compute state after executing the first p comparisons */
  function vizCompute(p){
    var g = viz.g, n = g.n, D = g.W.map(function(r){return r.slice();}), nxt = [], log = [];
    for (var i=0;i<n;i++){ nxt.push([]); for (var j=0;j<n;j++) nxt[i].push(i===j ? j : (g.W[i][j]!==INF ? j : null)); }
    var last = null;
    for (var s=0;s<p;s++){
      var st = viz.steps[s], k=st[0], a=st[1], b=st[2];
      var via = D[a][k] + D[k][b], old = D[a][b], upd = via < old;
      last = {k:k, i:a, j:b, dik:D[a][k], dkj:D[k][b], via:via, old:old, upd:upd};
      if (upd){ D[a][b] = via; nxt[a][b] = nxt[a][k]; log.push({s:s, k:k, i:a, j:b, old:old, nw:via}); }
    }
    return {D:D, nxt:nxt, last:last, log:log};
  }
  function willUpdate(p){
    if (p >= viz.steps.length) return false;
    var st = viz.steps[p], r = vizCompute(p);
    return r.D[st[1]][st[0]] + r.D[st[0]][st[2]] < r.D[st[1]][st[2]];
  }
  function vizGo(p){
    var total = viz.steps.length;
    viz.pos = Math.max(0, Math.min(total, p));
    var g = viz.g, n = g.n, nm = g.names, st = vizCompute(viz.pos), L = st.last;
    viz.D = st.D; viz.nxt = st.nxt;
    var done = viz.pos === total;
    var curK = L ? L.k : null;
    if (done) curK = null;
    $("fw-viz-count").textContent = "comparison " + viz.pos + " / " + total;
    $("fw-viz-bar").style.width = (total ? viz.pos/total*100 : 100) + "%";
    var msg = $("fw-viz-msg"), mopt = {}, vcls = {}, ov = [], codeOn = [];
    var negCycle = false; for (var v=0;v<n;v++) if (st.D[v][v] < 0) negCycle = true;
    if (viz.pos === 0){
      $("fw-viz-phase-lbl").innerHTML = "Initial matrix D<sup>(0)<\/sup>";
      msg.className = "fw-msg";
      msg.innerHTML = "This is <b>D<sup>(0)<\/sup><\/b>: direct edge weights only (0 on the diagonal, \u221E where there is no edge). Press <b>Step<\/b> to start phase k = <b>"+nm[0]+"<\/b>.<span class='calc'>Row k and column k cannot change in phase k (because D[k][k] = 0), so the visualizer skips those "+viz.skipped+" cells and shows the remaining "+total+" comparisons for n = "+n+".<\/span>";
      mopt = {};
    } else if (done){
      $("fw-viz-phase-lbl").innerHTML = "Finished \u2014 final matrix D<sup>("+n+")<\/sup>";
      msg.className = "fw-msg" + (negCycle ? " bad" : "");
      msg.innerHTML = negCycle
        ? "<b>Negative cycle detected!<\/b> Some diagonal entries (red) are negative, so shortest distances are <b>not defined<\/b> for this graph."
        : "<b>Done.<\/b> D now holds the shortest distance between every pair. All diagonal entries are 0, so there is no negative cycle. Total updates: <b>"+st.log.length+"<\/b>. Try the path finder below.";
      mopt = {negd:true};
    } else {
      $("fw-viz-phase-lbl").innerHTML = "Phase k = <em>"+nm[L.k]+"<\/em> &nbsp;<span style='font-weight:500;font-size:14px;color:var(--a-muted)'>(paths may now pass through "+nm.slice(0,L.k+1).join(", ")+")<\/span>";
      msg.className = "fw-msg" + (L.upd ? " upd" : "");
      var isDiag = L.i === L.j;
      var calc = "D["+nm[L.i]+"]["+nm[L.k]+"] + D["+nm[L.k]+"]["+nm[L.j]+"] = "+fmt(L.dik)+" + "+fmt(L.dkj)+" = "+fmt(L.via);
      msg.innerHTML = (isDiag ? "Diagonal check: can <b>"+nm[L.i]+"<\/b> go to <b>"+nm[L.k]+"<\/b> and come back with total cost below "+fmt(L.old)+"? (Only possible on a negative cycle.)" : "Is <b>"+nm[L.i]+" \u2192 "+nm[L.k]+" \u2192 "+nm[L.j]+"<\/b> shorter than the current best <b>"+nm[L.i]+" \u2192 "+nm[L.j]+"<\/b> = "+fmt(L.old)+"?")+
        "<span class='calc'>"+calc+(L.upd ? "  &lt;  "+fmt(L.old)+"  \u2714 UPDATE D["+nm[L.i]+"]["+nm[L.j]+"] = "+fmt(L.via) : "  \u2265  "+fmt(L.old)+"  \u2718 keep "+fmt(L.old))+"<\/span>";
      mopt = {k:L.k, tgt:[L.i,L.j], s:[[L.i,L.k],[L.k,L.j]], upd:L.upd, old:L.old};
      vcls[L.i] = "src"; vcls[L.j] = "dst"; vcls[L.k] = "pivot";
      ov = [{from:L.i, to:L.k, label:fmt(L.dik), cls:"a", bend:-30},{from:L.k, to:L.j, label:fmt(L.dkj), cls:"b", bend:-30},{from:L.i, to:L.j, label:fmt(L.old), cls:"c", bend:38}];
      codeOn = L.upd ? [3,4,5] : [3];
    }
    $("fw-viz-mat").innerHTML = matHTML(g, st.D, mopt);
    drawGraph($("fw-viz-graph"), g, {vcls:vcls, overlay:ov, path: viz.path});
    var ch = "";
    CODE.forEach(function(c, idx){ ch += "<div"+(codeOn.indexOf(idx)>=0?" class='on'":"")+"><span class='ln'>"+(idx+1)+"<\/span>"+esc(c[0])+"<\/div>"; });
    $("fw-viz-code").innerHTML = ch;
    var lg = "";
    if (!st.log.length) lg = "<div style='color:var(--a-muted)'>No updates yet.<\/div>";
    st.log.forEach(function(e, idx){
      lg += "<div"+(idx===st.log.length-1 && L && L.upd ? " class='cur'" : "")+">k="+nm[e.k]+": D["+nm[e.i]+"]["+nm[e.j]+"] "+fmt(e.old)+" \u2192 "+fmt(e.nw)+"   (via "+nm[e.k]+")<\/div>";
    });
    var logEl = $("fw-viz-log"); logEl.innerHTML = lg; logEl.scrollTop = logEl.scrollHeight;
    $("fw-viz-back").disabled = viz.pos === 0;
    ["fw-viz-step","fw-viz-nextupd","fw-viz-phase","fw-viz-end"].forEach(function(id){ $(id).disabled = done; });
    if (done) vizStop();
    vizPredictPrompt();
  }
  function vizPredictPrompt(){
    var box = $("fw-viz-pq");
    $("fw-viz-pq-fb").textContent = "";
    if (!$("fw-viz-predict").checked || viz.pos >= viz.steps.length){ box.className = "fw-predict"; return; }
    var st = viz.steps[viz.pos], nm = viz.g.names, D = viz.D;
    $("fw-viz-pq-txt").innerHTML = "Next: will D["+nm[st[1]]+"]["+nm[st[2]]+"] = "+fmt(D[st[1]][st[2]])+" improve via "+nm[st[0]]+"? ("+fmt(D[st[1]][st[0]])+" + "+fmt(D[st[0]][st[2]])+")";
    box.className = "fw-predict on";
  }
  function vizAnswer(yes){
    var will = willUpdate(viz.pos), ok = yes === will, fb = $("fw-viz-pq-fb");
    vizGo(viz.pos + 1);
    $("fw-viz-pq-fb").textContent = ok ? "\u2714 Correct!" : "\u2718 Not quite \u2014 read the explanation.";
    $("fw-viz-pq-fb").style.color = ok ? "var(--theme-ok)" : "var(--theme-bad)";
  }
  function vizStop(){ if (viz.timer){ clearInterval(viz.timer); viz.timer = null; } $("fw-viz-play").textContent = "\u25B6 Play"; }
  function vizPlay(){
    if (viz.timer){ vizStop(); return; }
    if (viz.pos >= viz.steps.length) vizGo(0);
    var sp = +$("fw-viz-speed").value, ms = 1700 - sp*150;
    $("fw-viz-play").textContent = "\u23F8 Pause";
    viz.timer = setInterval(function(){ if (viz.pos >= viz.steps.length){ vizStop(); return; } vizGo(viz.pos+1); }, ms);
  }
  $("fw-viz-preset").addEventListener("change", vizLoad);
  $("fw-viz-reset").addEventListener("click", function(){ vizStop(); viz.path=null; $("fw-viz-pathres").style.display="none"; vizGo(0); });
  $("fw-viz-back").addEventListener("click", function(){ vizStop(); vizGo(viz.pos-1); });
  $("fw-viz-step").addEventListener("click", function(){ vizStop(); vizGo(viz.pos+1); });
  $("fw-viz-play").addEventListener("click", vizPlay);
  $("fw-viz-speed").addEventListener("input", function(){ if (viz.timer){ vizStop(); vizPlay(); } });
  $("fw-viz-nextupd").addEventListener("click", function(){
    vizStop(); var p = viz.pos;
    while (p < viz.steps.length && !willUpdate(p)) p++;
    vizGo(Math.min(p+1, viz.steps.length));
  });
  $("fw-viz-phase").addEventListener("click", function(){
    vizStop(); var p = viz.pos;
    if (p >= viz.steps.length) return;
    var k = viz.steps[p][0];
    while (p < viz.steps.length && viz.steps[p][0] === k) p++;
    vizGo(p);
  });
  $("fw-viz-end").addEventListener("click", function(){ vizStop(); vizGo(viz.steps.length); });
  $("fw-viz-predict").addEventListener("change", vizPredictPrompt);
  $("fw-viz-pq-yes").addEventListener("click", function(){ vizAnswer(true); });
  $("fw-viz-pq-no").addEventListener("click", function(){ vizAnswer(false); });
  $("fw-viz-path").addEventListener("click", function(){
    var u = +$("fw-viz-from").value, v = +$("fw-viz-to").value, g = viz.g, nm = g.names, res = $("fw-viz-pathres");
    res.style.display = "block";
    var negCycle = false; for (var x=0;x<g.n;x++) if (viz.D[x][x] < 0) negCycle = true;
    var note = viz.pos < viz.steps.length ? " <i>(algorithm not finished yet \u2014 this is the best path found so far)<\/i>" : "";
    if (negCycle && viz.pos === viz.steps.length){ res.innerHTML = "The graph has a negative cycle, so shortest paths are not defined."; viz.path=null; vizGo(viz.pos); return; }
    if (viz.nxt[u][v] === null){ res.innerHTML = nm[v]+" is not reachable from "+nm[u]+" (distance \u221E)."+note; viz.path=null; vizGo(viz.pos); return; }
    var path = [u], cur = u, guard = 0;
    while (cur !== v && guard++ <= g.n){ cur = viz.nxt[cur][v]; path.push(cur); }
    viz.path = path;
    res.innerHTML = "Path: <b>"+path.map(function(q){return nm[q];}).join(" \u2192 ")+"<\/b> &nbsp; cost = <b>"+fmt(viz.D[u][v])+"<\/b>"+note;
    vizGo(viz.pos);
  });
  vizLoad();

  /* ---------------- code tabs, highlighting, copy ---------------- */
  root.querySelectorAll(".fw-tabs").forEach(function(bar){
    bar.addEventListener("click", function(ev){
      var b = ev.target.closest(".fw-tab"); if (!b) return;
      bar.querySelectorAll(".fw-tab").forEach(function(x){ x.classList.remove("on"); });
      b.classList.add("on");
      bar.querySelectorAll(".fw-tab").forEach(function(x){ var p = $(x.dataset.pane); if (p) p.classList.toggle("on", x === b); });
    });
  });
  var KW = /^(def|for|in|if|else|elif|return|while|not|and|or|is|None|True|False|import|from|as|with|lambda|pass|break|continue|class|try|except)$/;
  var BI = /^(print|range|len|min|max|float|int|str|any|all|list|enumerate|join|abs|sum)$/;
  function highlight(code){
    var re = /(#[^\n]*)|("""[\s\S]*?"""|'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*")|([A-Za-z_][A-Za-z_0-9]*)|(\d+(?:\.\d+)?)/g;
    var out = "", last = 0, m, prevDef = false;
    while ((m = re.exec(code))){
      out += esc(code.slice(last, m.index));
      if (m[1]) out += "<span class='py-com'>"+esc(m[1])+"<\/span>";
      else if (m[2]) out += "<span class='py-str'>"+esc(m[2])+"<\/span>";
      else if (m[3]){
        var w = m[3];
        if (prevDef) out += "<span class='py-fn'>"+w+"<\/span>";
        else if (KW.test(w)) out += "<span class='py-kw'>"+w+"<\/span>";
        else if (BI.test(w)) out += "<span class='py-bi'>"+w+"<\/span>";
        else out += w;
        prevDef = (w === "def");
        last = re.lastIndex; continue;
      }
      else if (m[4]) out += "<span class='py-num'>"+m[4]+"<\/span>";
      prevDef = false;
      last = re.lastIndex;
    }
    return out + esc(code.slice(last));
  }
  root.querySelectorAll("code.py").forEach(function(c){
    var raw = c.textContent; c.setAttribute("data-raw", "1"); c._raw = raw; c.innerHTML = highlight(raw);
  });
  root.querySelectorAll(".fw-copy").forEach(function(btn){
    btn.addEventListener("click", function(){
      var code = btn.closest(".fw-code").querySelector("code");
      var text = code._raw || code.textContent;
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
