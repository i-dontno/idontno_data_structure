/* APPLICATIONS OF GRAPHS: labs, visualisers and figures for this lesson (runs before the teacher engine). */
(function(){
  "use strict";
  var root = document.getElementById("dsa-ga");
  if (!root) return;
  var INF = Infinity, SVGNS = "http://www.w3.org/2000/svg";
  function $(id){ return document.getElementById(id); }
  function fmt(x){ return x === INF ? "\u221E" : String(x); }
  function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/[<]/g,"&lt;").replace(/>/g,"&gt;"); }
  function mk(tag, attrs, parent){
    var el = document.createElementNS(SVGNS, tag);
    for (var a in attrs) { var v = attrs[a]; if ((a === 'fill' || a === 'stroke') && String(v).indexOf('var(') === 0) el.style.setProperty(a, v); else el.setAttribute(a, v); }
    if (parent) parent.appendChild(el);
    return el;
  }

  /* ---------------- data ---------------- */
  var PEOPLE = ["Aarav","Diya","Kabir","Meera","Rohan","Neha","Sara","Vikram","Isha","Arjun"];
  var PPOS = [[.25,.1],[.07,.3],[.12,.72],[.33,.55],[.45,.86],[.6,.55],[.74,.14],[.95,.34],[.78,.66],[.95,.9]];
  var FRIENDS = [[0,1],[0,2],[0,3],[1,2],[2,3],[3,4],[4,5],[5,6],[5,8],[6,7],[6,8],[7,8],[8,9],[7,9]];
  var ROUTERS = ["R1","R2","R3","R4","R5","R6"];
  var RPOS = [[.05,.5],[.3,.12],[.3,.88],[.62,.3],[.7,.86],[.96,.6]];
  var LINKS = [[0,1,1],[0,2,4],[1,2,2],[1,3,7],[2,3,3],[2,4,6],[3,4,1],[4,5,2]];

  /* ---------------- drawing ---------------- */
  function drawNet(svg, net, opt){
    opt = opt || {};
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var vb = svg.viewBox.baseVal, Wd = vb.width, Ht = vb.height, padX = 48, padY = 26, pos = [];
    net.names.forEach(function(_, i){ pos.push([padX + net.pos[i][0]*(Wd-2*padX), padY + net.pos[i][1]*(Ht-2*padY)]); });
    var eG = mk("g", {}, svg), lG = mk("g", {}, svg), oG = mk("g", {}, svg), vG = mk("g", {}, svg), ret = {edges:[], pos:pos, overlay:oG};
    net.edges.forEach(function(e, i){
      var cls = opt.ecls ? (opt.ecls(e, i) || "") : "";
      var g = mk("g", {"class":"e " + cls}, eG);
      mk("line", {x1:pos[e[0]][0].toFixed(1), y1:pos[e[0]][1].toFixed(1), x2:pos[e[1]][0].toFixed(1), y2:pos[e[1]][1].toFixed(1)}, g);
      ret.edges.push(g);
      if (e.length > 2 && opt.weights !== false){
        var lx = (pos[e[0]][0]+pos[e[1]][0])/2, ly = (pos[e[0]][1]+pos[e[1]][1])/2, t = (cls.indexOf("down") >= 0 ? "\u2715 " : "") + e[2], w = 12 + t.length*8;
        var lg = mk("g", {"class":"elab " + cls}, lG);
        mk("rect", {x:(lx-w/2).toFixed(1), y:(ly-11).toFixed(1), width:w, height:22, rx:6}, lg);
        var tt = mk("text", {x:lx.toFixed(1), y:ly.toFixed(1)}, lg); tt.textContent = t;
      }
    });
    net.names.forEach(function(nm, i){
      var c = "v" + (opt.vcls && opt.vcls[i] ? " " + opt.vcls[i] : "");
      var g = mk("g", {"class":c, "data-v":i}, vG);
      var w = 16 + nm.length*8.4, h = 30;
      var r = mk("rect", {x:(pos[i][0]-w/2).toFixed(1), y:(pos[i][1]-h/2).toFixed(1), width:w.toFixed(1), height:h, rx:15}, g);
      if (opt.vfill && opt.vfill[i]) r.setAttribute("style", "fill:" + opt.vfill[i]);
      var t = mk("text", {x:pos[i][0].toFixed(1), y:pos[i][1].toFixed(1)}, g); t.textContent = nm;
      if (opt.badge && opt.badge[i] !== undefined && opt.badge[i] !== null){
        var bt = String(opt.badge[i]), bw = 12 + bt.length*7.2, bx = pos[i][0] + w/2 - 4, by = pos[i][1] - h/2 - 2;
        mk("rect", {"class":"badgebg" + (opt.badgeCls ? " " + opt.badgeCls : ""), x:(bx-bw/2).toFixed(1), y:(by-9).toFixed(1), width:bw.toFixed(1), height:18, rx:9}, g);
        var b = mk("text", {"class":"badge", x:bx.toFixed(1), y:by.toFixed(1)}, g); b.textContent = bt;
      }
      if (opt.onClick) g.addEventListener("click", function(){ opt.onClick(i); });
    });
    return ret;
  }

  /* ---------------- graph helpers ---------------- */
  function adjSets(n, edges){ var a = []; for (var i=0;i<n;i++) a.push({}); edges.forEach(function(e){ a[e[0]][e[1]] = 1; a[e[1]][e[0]] = 1; }); return a; }
  function nbrs(adj, v){ return Object.keys(adj[v]).map(Number).sort(function(a,b){ return a-b; }); }
  function bfs(adj, s){
    var n = adj.length, dist = [], par = [], q = [s], order = [];
    for (var i=0;i<n;i++){ dist.push(INF); par.push(-1); }
    dist[s] = 0;
    while (q.length){ var u = q.shift(); order.push(u); nbrs(adj, u).forEach(function(v){ if (dist[v] === INF){ dist[v] = dist[u] + 1; par[v] = u; q.push(v); } }); }
    return {dist:dist, par:par, order:order};
  }
  function centrality(adj){
    var n = adj.length, deg = [], clo = [], bet = [], clu = [];
    for (var v=0; v<n; v++){
      var nb = nbrs(adj, v), k = nb.length; deg.push(k / (n-1));
      var d = bfs(adj, v).dist, reach = 0, sum = 0;
      d.forEach(function(x, i){ if (i !== v && x !== INF){ reach++; sum += x; } });
      clo.push(sum ? (reach / sum) * (reach / (n-1)) : 0);
      var links = 0; for (var a=0;a<k;a++) for (var b=a+1;b<k;b++) if (adj[nb[a]][nb[b]]) links++;
      clu.push(k < 2 ? 0 : links / (k*(k-1)/2));
      bet.push(0);
    }
    for (var s=0; s<n; s++){   /* Brandes */
      var stack = [], pred = [], sigma = [], dist = [], q = [s];
      for (var i=0;i<n;i++){ pred.push([]); sigma.push(0); dist.push(-1); }
      sigma[s] = 1; dist[s] = 0;
      while (q.length){
        var u = q.shift(); stack.push(u);
        nbrs(adj, u).forEach(function(w){
          if (dist[w] < 0){ dist[w] = dist[u] + 1; q.push(w); }
          if (dist[w] === dist[u] + 1){ sigma[w] += sigma[u]; pred[w].push(u); }
        });
      }
      var delta = []; for (var j=0;j<n;j++) delta.push(0);
      while (stack.length){
        var w = stack.pop();
        pred[w].forEach(function(u){ delta[u] += sigma[u] / sigma[w] * (1 + delta[w]); });
        if (w !== s) bet[w] += delta[w];
      }
    }
    bet = bet.map(function(x){ return x / 2; });
    return {deg:deg, clo:clo, bet:bet, clu:clu};
  }

  /* ---------------- static figures ---------------- */
  var SOC0 = {names:PEOPLE, pos:PPOS, edges:FRIENDS.map(function(e){ return e.slice(); })};
  var RT0 = {names:ROUTERS, pos:RPOS, edges:LINKS};
  drawNet($("ga-soc-static"), SOC0);
  drawNet($("ga-rt-static"), RT0);
  drawNet($("ga-trace-graph"), {names:"ABCDEFG".split(""), pos:[[.05,.5],[.3,.12],[.3,.88],[.58,.3],[.82,.15],[.62,.88],[.95,.6]],
    edges:[[0,1],[0,2],[1,3],[2,3],[3,4],[2,5],[4,6],[5,6]]});
  drawNet($("ga-id-graph"), {names:["P","Q","R","X","S","T","U","V"], pos:[[.03,.15],[.03,.85],[.25,.5],[.45,.5],[.65,.15],[.65,.85],[.95,.15],[.95,.85]],
    edges:[[0,1],[1,2],[0,2],[2,3],[3,4],[3,5],[4,5],[4,6],[4,7],[5,6],[5,7],[6,7]]});

  /* ---------------- LAB A: modelling ---------------- */
  var SCEN = [
    ["Facebook friendships", "U", "N", "Friendship is mutual; no weight needed."],
    ["Instagram / X followers", "D", "N", "A can follow B without B following A."],
    ["Number of messages each person sends to another", "D", "W", "Direction (sender \u2192 receiver) and a count both matter."],
    ["Internet routers and link costs", "U", "W", "Links work both ways and have a cost."],
    ["City map with one-way streets and travel times", "D", "W", "One-way streets need direction; times are weights."],
    ["LinkedIn connections", "U", "N", "A connection is accepted by both people."]
  ];
  function scenBuild(){
    var h = "";
    SCEN.forEach(function(s, i){
      h += "<div class='ga-card'><h4 style='margin:0'>"+(i+1)+". "+s[0]+"<\/h4><div style='display:flex;gap:6px;flex-wrap:wrap'>"+
        "<select data-q='"+i+"' data-k='d'><option value=''>Direction\u2026<\/option><option value='U'>Undirected<\/option><option value='D'>Directed<\/option><\/select>"+
        "<select data-q='"+i+"' data-k='w'><option value=''>Weights\u2026<\/option><option value='N'>Unweighted<\/option><option value='W'>Weighted<\/option><\/select><\/div><div class='fb' id='ga-scen-fb"+i+"'><\/div><\/div>";
    });
    $("ga-scen").innerHTML = h; $("ga-scen-score").textContent = "";
  }
  $("ga-scen-check").addEventListener("click", function(){
    var ok = 0;
    SCEN.forEach(function(s, i){
      var d = root.querySelector("#ga-scen select[data-q='"+i+"'][data-k='d']").value, w = root.querySelector("#ga-scen select[data-q='"+i+"'][data-k='w']").value;
      var good = d === s[1] && w === s[2]; if (good) ok++;
      $("ga-scen-fb"+i).innerHTML = (good ? "<b style='color:var(--theme-ok)'>\u2714 Correct.<\/b> " : "<b style='color:var(--theme-bad)'>\u2718 "+(s[1]==="U"?"Undirected":"Directed")+", "+(s[2]==="W"?"weighted":"unweighted")+".<\/b> ") + s[3];
    });
    $("ga-scen-score").textContent = ok + " / " + SCEN.length + " correct";
  });
  $("ga-scen-reset").addEventListener("click", scenBuild);
  scenBuild();

  /* ---------------- LAB B: memory ---------------- */
  function human(bytes){
    var u = ["bytes","KB","MB","GB","TB","PB","EB"], i = 0;
    while (bytes >= 1000 && i < u.length-1){ bytes /= 1000; i++; }
    return (bytes >= 100 ? bytes.toFixed(0) : bytes.toFixed(1)) + " " + u[i];
  }
  function memo(){
    var V = +$("ga-mem-v").value, k = +$("ga-mem-k").value, E = V*k/2;
    $("ga-mem-kv").textContent = k;
    var mat = V*V/8, list = (V + 2*E) * 8;
    $("ga-mem-mat").textContent = human(mat); $("ga-mem-list").textContent = human(list);
    $("ga-mem-note").innerHTML = "The matrix would be about <b>" + Math.round(mat/list).toLocaleString() + "\u00D7<\/b> larger. With V = " + V.toLocaleString() + " and " + k +
      " friends each, only " + (k/(V-1)*100 < 0.01 ? (k/(V-1)*100).toExponential(1) : (k/(V-1)*100).toFixed(2)) + "% of matrix cells would be 1. Sparse graphs \u2192 adjacency lists.";
  }
  $("ga-mem-v").addEventListener("change", memo); $("ga-mem-k").addEventListener("input", memo); memo();

  /* ---------------- SOCIAL VISUALISER ---------------- */
  var sv = {net: null, focus: 0, mode: "profile", bfsSnaps: [], bfsPos: 0, timer: null};
  function svResetNet(){ sv.net = {names:PEOPLE, pos:PPOS, edges:FRIENDS.map(function(e){ return e.slice(); })}; }
  svResetNet();
  (function(){
    var o = ""; PEOPLE.forEach(function(p, i){ o += "<option value='"+i+"'>"+p+"<\/option>"; });
    $("ga-sv-person").innerHTML = o; $("ga-sv-target").innerHTML = o; $("ga-sv-target").value = "9";
  })();
  function svAdj(){ return adjSets(PEOPLE.length, sv.net.edges); }
  function suggestions(adj, p){
    var sc = {};
    nbrs(adj, p).forEach(function(f){ nbrs(adj, f).forEach(function(q){ if (q !== p && !adj[p][q]){ (sc[q] = sc[q] || []).push(f); } }); });
    return Object.keys(sc).map(Number).map(function(q){ return {q:q, via:sc[q]}; }).sort(function(a,b){ return b.via.length - a.via.length || (PEOPLE[a.q] < PEOPLE[b.q] ? -1 : 1); });
  }
  function svStopPlay(){ if (sv.timer){ clearInterval(sv.timer); sv.timer = null; } $("ga-sv-b-play").textContent = "\u25B6 Play"; }
  function svSetFocus(i){ sv.focus = i; $("ga-sv-person").value = String(i); if (sv.mode === "bfs") svBuildBfs(); svRender(); }
  function svBuildBfs(){
    svStopPlay();
    var adj = svAdj(), s = sv.focus, n = PEOPLE.length, dist = [], q = [s], snaps = [];
    for (var i=0;i<n;i++) dist.push(INF);
    dist[s] = 0;
    snaps.push({dist:dist.slice(), q:q.slice(), cur:-1, found:[], msg:"Start: distance["+PEOPLE[s]+"] = 0 and "+PEOPLE[s]+" is put in the queue."});
    while (q.length){
      var u = q.shift(), found = [];
      nbrs(adj, u).forEach(function(v){ if (dist[v] === INF){ dist[v] = dist[u] + 1; q.push(v); found.push(v); } });
      snaps.push({dist:dist.slice(), q:q.slice(), cur:u, found:found,
        msg:"Dequeue <b>"+PEOPLE[u]+"<\/b> (distance "+dist[u]+"). "+(found.length ? "New people found at distance <b>"+(dist[u]+1)+"<\/b>: "+found.map(function(v){ return PEOPLE[v]; }).join(", ")+"." : "All of "+PEOPLE[u]+"'s friends are already visited.")});
    }
    var mx = Math.max.apply(null, dist.filter(function(x){ return x !== INF; }));
    snaps[snaps.length-1].msg += " <b>Queue empty \u2014 BFS finished.<\/b> The farthest people are " + mx + " links away.";
    sv.bfsSnaps = snaps; sv.bfsPos = 0;
  }
  function svRender(){
    var adj = svAdj(), p = sv.focus, nm = PEOPLE, side = "", msg = "", opt = {onClick: svSetFocus}, legend = "";
    ["ga-sv-bfsctl","ga-sv-pathctl","ga-sv-centctl"].forEach(function(id){ $(id).style.display = "none"; });
    if (sv.mode === "profile"){
      var fr = nbrs(adj, p), sug = suggestions(adj, p), c = centrality(adj), vcls = {}, badge = {};
      vcls[p] = "focus"; fr.forEach(function(f){ vcls[f] = "friend"; }); sug.forEach(function(s){ vcls[s.q] = "sugg"; badge[s.q] = s.via.length; });
      PEOPLE.forEach(function(_, i){ if (!vcls[i]) vcls[i] = "faint"; });
      opt.vcls = vcls; opt.badge = badge; opt.badgeCls = "o";
      opt.ecls = function(e){ return (e[0] === p || e[1] === p) ? "hl" : ((vcls[e[0]] === "faint" || vcls[e[1]] === "faint") ? "faint" : ""); };
      var k = fr.length, links = Math.round(c.clu[p] * k*(k-1)/2);
      msg = "<b>"+nm[p]+"<\/b> has <b>"+k+"<\/b> friends (degree "+k+"). Orange people are friends-of-friends; the badge shows the number of mutual friends.";
      side = "<h4>"+nm[p]+"'s friends<\/h4><div>"+(fr.length ? fr.map(function(f){ return "<span class='ga-chip g'>"+nm[f]+"<\/span>"; }).join("") : "<i>none<\/i>")+"<\/div>"+
        "<h4 style='margin-top:12px'>Clustering coefficient<\/h4><div>"+(k < 2 ? "Needs at least 2 friends \u2192 0." : links+" of "+(k*(k-1)/2)+" pairs of friends know each other \u2192 <b>"+c.clu[p].toFixed(2)+"<\/b>")+"<\/div>"+
        "<h4 style='margin-top:12px'>People you may know<\/h4>";
      if (!sug.length) side += "<i>No friends-of-friends left to suggest.<\/i>";
      sug.forEach(function(s){
        var uni = {}; nbrs(adj, p).concat(nbrs(adj, s.q)).forEach(function(x){ uni[x] = 1; });
        side += "<div class='ga-sugg'><div><b>"+nm[s.q]+"<\/b><div class='ms'>"+s.via.length+" mutual: "+s.via.map(function(v){ return nm[v]; }).join(", ")+" \u00B7 Jaccard "+(s.via.length/Object.keys(uni).length).toFixed(2)+"<\/div><\/div><button class='ga-btn ghost' data-add='"+s.q+"'>+ Add friend<\/button><\/div>";
      });
      legend = "<span><i style='background:var(--a-pivot)'><\/i>focus<\/span><span><i style='background:var(--a-dst-soft);border:2px solid var(--a-dst)'><\/i>friend<\/span><span><i style='background:var(--a-upd-soft);border:2px solid var(--a-upd)'><\/i>suggestion (badge = mutual friends)<\/span>";
    } else if (sv.mode === "bfs"){
      $("ga-sv-bfsctl").style.display = "";
      var s = sv.bfsSnaps[sv.bfsPos], vc = {}, bd = {};
      PEOPLE.forEach(function(_, i){
        if (s.dist[i] !== INF) bd[i] = s.dist[i];
        if (i === s.cur) vc[i] = "cur"; else if (s.q.indexOf(i) >= 0) vc[i] = "inq"; else if (s.dist[i] !== INF) vc[i] = "done"; else vc[i] = "faint";
      });
      vc[p] = s.cur === p ? "cur" : (vc[p] === "inq" ? "inq" : "focus");
      opt.vcls = vc; opt.badge = bd;
      opt.ecls = function(e){ return (s.cur >= 0 && ((e[0] === s.cur && s.found.indexOf(e[1]) >= 0) || (e[1] === s.cur && s.found.indexOf(e[0]) >= 0))) ? "relax" : ""; };
      msg = s.msg;
      var levels = {}; s.dist.forEach(function(d, i){ if (d !== INF) (levels[d] = levels[d] || []).push(nm[i]); });
      side = "<h4>Queue (front \u2192 back)<\/h4><div>"+(s.q.length ? s.q.map(function(v){ return "<span class='ga-chip b'>"+nm[v]+"<\/span>"; }).join("") : "<i>empty<\/i>")+"<\/div><h4 style='margin-top:12px'>Distance levels so far<\/h4><table class='ga-tbl ga-t'><tr><th>Distance<\/th><th class='l'>People<\/th><\/tr>";
      Object.keys(levels).forEach(function(d){ side += "<tr><td>"+d+"<\/td><td class='l'>"+levels[d].join(", ")+"<\/td><\/tr>"; });
      var unreached = PEOPLE.filter(function(_, i){ return s.dist[i] === INF; });
      side += "<\/table>"+(unreached.length ? "<div style='margin-top:6px;font-size:13.5px;color:var(--a-muted)'>Not reached yet: "+unreached.join(", ")+"<\/div>" : "");
      $("ga-sv-b-back").disabled = sv.bfsPos === 0;
      $("ga-sv-b-step").disabled = $("ga-sv-b-end").disabled = sv.bfsPos === sv.bfsSnaps.length - 1;
      legend = "<span><i style='background:var(--a-upd)'><\/i>being processed<\/span><span><i style='background:var(--a-src-soft);border:2px dashed var(--a-src)'><\/i>in queue<\/span><span><i style='background:var(--a-dst-soft);border:2px solid var(--a-dst)'><\/i>finished<\/span><span>badge = distance<\/span>";
    } else if (sv.mode === "path"){
      $("ga-sv-pathctl").style.display = "";
      var t = +$("ga-sv-target").value, r = bfs(adj, p), path = [];
      if (r.dist[t] !== INF){ for (var x = t; x !== -1; x = r.par[x]) path.unshift(x); }
      var vc2 = {}; PEOPLE.forEach(function(_, i){ vc2[i] = path.indexOf(i) >= 0 ? "onpath" : "faint"; });
      vc2[p] = "focus"; vc2[t] = t === p ? "focus" : "target";
      opt.vcls = vc2;
      opt.ecls = function(e){ var a = path.indexOf(e[0]), b = path.indexOf(e[1]); return (a >= 0 && b >= 0 && Math.abs(a-b) === 1) ? "path" : "faint"; };
      if (t === p) msg = "Choose a different person to connect to.";
      else if (!path.length) msg = "<b>"+nm[t]+"<\/b> cannot be reached from <b>"+nm[p]+"<\/b>: they are in different components (distance \u221E).";
      else msg = "Shortest chain: <b>"+path.map(function(v){ return nm[v]; }).join(" \u2192 ")+"<\/b><span class='calc'>Distance = "+(path.length-1)+" links = "+(path.length-2)+" people in between (Facebook-style \u201Cdegrees\u201D).<\/span>";
      side = "<h4>BFS distances from "+nm[p]+"<\/h4><table class='ga-tbl ga-t'><tr><th class='l'>Person<\/th><th>Links<\/th><th class='l'>Reached via<\/th><\/tr>";
      PEOPLE.map(function(_, i){ return i; }).filter(function(i){ return i !== p; }).sort(function(a,b){ return r.dist[a]-r.dist[b] || (nm[a] < nm[b] ? -1 : 1); }).forEach(function(i){
        side += "<tr"+(i === t ? " class='me'" : "")+"><td class='l'>"+nm[i]+"<\/td><td>"+fmt(r.dist[i])+"<\/td><td class='l'>"+(r.par[i] >= 0 ? nm[r.par[i]] : "\u2014")+"<\/td><\/tr>";
      });
      side += "<\/table>";
      legend = "<span><i style='background:var(--a-pivot)'><\/i>from<\/span><span><i style='background:var(--a-src)'><\/i>to<\/span><span><i style='background:var(--a-pivot-soft);border:2px solid var(--a-pivot)'><\/i>on the chain<\/span>";
    } else {
      $("ga-sv-centctl").style.display = "";
      var c2 = centrality(adj), mt = $("ga-sv-metric").value, vals = c2[mt], mx2 = Math.max.apply(null, vals) || 1, vf = {}, vc3 = {}, bd2 = {};
      PEOPLE.forEach(function(_, i){
        var a = vals[i] / mx2;
        vf[i] = "rgba(15,118,110," + (0.08 + 0.85*a).toFixed(2) + ")";
        if (a > 0.55) vc3[i] = "dark";
        bd2[i] = mt === "bet" ? vals[i].toFixed(1) : vals[i].toFixed(2);
      });
      vc3[p] = (vc3[p] ? vc3[p] + " " : "") ;
      opt.vfill = vf; opt.vcls = vc3; opt.badge = bd2;
      var names = {deg:"Degree centrality = friends / (n \u2212 1)", clo:"Closeness centrality = (n \u2212 1) / sum of distances", bet:"Betweenness = shortest paths passing through the person", clu:"Clustering coefficient = links among friends / possible links"};
      var order = PEOPLE.map(function(_, i){ return i; }).sort(function(a,b){ return vals[b]-vals[a] || (nm[a] < nm[b] ? -1 : 1); });
      msg = "<b>"+names[mt]+"<\/b>. Darker = higher. Top: <b>"+order.filter(function(i){ return Math.abs(vals[i]-vals[order[0]]) < 1e-9; }).map(function(i){ return nm[i]; }).join(" &amp; ")+"<\/b>." +
        (mt === "bet" ? "<span class='calc'>Bridges between groups score highest, even with few friends.<\/span>" : (mt === "deg" ? "<span class='calc'>Most friends = most popular, but not necessarily most important.<\/span>" : ""));
      side = "<h4>Leaderboard<\/h4><table class='ga-tbl ga-t'><tr><th>#<\/th><th class='l'>Person<\/th><th>Friends<\/th><th>Score<\/th><th style='width:35%'><\/th><\/tr>";
      order.forEach(function(i, r2){ side += "<tr"+(i === p ? " class='me'" : "")+"><td>"+(r2+1)+"<\/td><td class='l'>"+nm[i]+"<\/td><td>"+nbrs(adj, i).length+"<\/td><td>"+bd2[i]+"<\/td><td><div class='ga-meter'><div style='width:"+(vals[i]/mx2*100).toFixed(0)+"%'><\/div><\/div><\/td><\/tr>"; });
      side += "<\/table>";
      legend = "<span>badge = score<\/span><span>darker fill = more central<\/span>";
    }
    $("ga-sv-msg").className = "ga-msg"; $("ga-sv-msg").innerHTML = msg;
    $("ga-sv-side").innerHTML = side; $("ga-sv-legend").innerHTML = legend;
    drawNet($("ga-sv-graph"), sv.net, opt);
  }
  $("ga-sv-modes").addEventListener("click", function(ev){
    var b = ev.target.closest(".ga-mode"); if (!b) return;
    svStopPlay();
    sv.mode = b.getAttribute("data-m");
    root.querySelectorAll("#ga-sv-modes .ga-mode").forEach(function(x){ x.classList.toggle("on", x === b); });
    if (sv.mode === "bfs") svBuildBfs();
    svRender();
  });
  $("ga-sv-person").addEventListener("change", function(){ svSetFocus(+this.value); });
  $("ga-sv-target").addEventListener("change", svRender);
  $("ga-sv-metric").addEventListener("change", svRender);
  $("ga-sv-side").addEventListener("click", function(ev){
    var b = ev.target.closest("button[data-add]"); if (!b) return;
    var q = +b.getAttribute("data-add"); sv.net.edges.push([sv.focus, q]); svRender();
    $("ga-sv-msg").innerHTML = "Friendship <b>"+PEOPLE[sv.focus]+" \u2013 "+PEOPLE[q]+"<\/b> added. Notice how suggestions, clustering and centralities change. (Use <b>Reset network<\/b> to undo.)";
  });
  $("ga-sv-resetnet").addEventListener("click", function(){ svResetNet(); if (sv.mode === "bfs") svBuildBfs(); svRender(); });
  $("ga-sv-b-reset").addEventListener("click", function(){ svStopPlay(); sv.bfsPos = 0; svRender(); });
  $("ga-sv-b-back").addEventListener("click", function(){ svStopPlay(); sv.bfsPos = Math.max(0, sv.bfsPos-1); svRender(); });
  $("ga-sv-b-step").addEventListener("click", function(){ svStopPlay(); sv.bfsPos = Math.min(sv.bfsSnaps.length-1, sv.bfsPos+1); svRender(); });
  $("ga-sv-b-end").addEventListener("click", function(){ svStopPlay(); sv.bfsPos = sv.bfsSnaps.length-1; svRender(); });
  $("ga-sv-b-play").addEventListener("click", function(){
    if (sv.timer){ svStopPlay(); return; }
    if (sv.bfsPos >= sv.bfsSnaps.length-1) sv.bfsPos = 0;
    $("ga-sv-b-play").textContent = "\u23F8 Pause"; svRender(); $("ga-sv-b-play").textContent = "\u23F8 Pause";
    sv.timer = setInterval(function(){
      if (sv.bfsPos >= sv.bfsSnaps.length-1){ svStopPlay(); return; }
      sv.bfsPos++; svRender(); $("ga-sv-b-play").textContent = sv.timer ? "\u23F8 Pause" : "\u25B6 Play";
    }, 1100);
  });
  svRender();

  /* ---------------- ROUTING VISUALISER ---------------- */
  var DVINF = 16;
  var rv = {snaps:[], pos:0, timer:null};
  (function(){
    var o = ""; ROUTERS.forEach(function(r, i){ o += "<option value='"+i+"'>"+r+"<\/option>"; });
    $("ga-rv-src").innerHTML = o; $("ga-rv-pf").innerHTML = o; $("ga-rv-pt").innerHTML = o; $("ga-rv-pt").value = "5";
    var f = "<option value='-1'>None<\/option>"; LINKS.forEach(function(l, i){ f += "<option value='"+i+"'>"+ROUTERS[l[0]]+"\u2013"+ROUTERS[l[1]]+" fails<\/option>"; });
    $("ga-rv-fail").innerHTML = f;
  })();
  function linkAdj(failed){
    var a = ROUTERS.map(function(){ return []; });
    LINKS.forEach(function(l, i){ if (i === failed) return; a[l[0]].push([l[1], l[2]]); a[l[1]].push([l[0], l[2]]); });
    return a;
  }
  function buildLS(src, failed){
    var n = ROUTERS.length, adj = linkAdj(failed), dist = [], prev = [], done = [], snaps = [], nm = ROUTERS;
    for (var i=0;i<n;i++){ dist.push(INF); prev.push(-1); done.push(false); }
    dist[src] = 0;
    function snap(o){ o.dist = dist.slice(); o.prev = prev.slice(); o.done = done.slice(); snaps.push(o); }
    snap({msg:(failed >= 0 ? "Link <b>"+nm[LINKS[failed][0]]+"\u2013"+nm[LINKS[failed][1]]+"<\/b> is down, so it is not in the link-state database. " : "")+
      "<b>"+nm[src]+"<\/b> has the full map (from flooded LSAs) and runs Dijkstra with itself as the source: dist["+nm[src]+"] = 0, all others \u221E.", cur:-1, relax:[]});
    for (var step=0; step<n; step++){
      var u = -1; for (var v=0; v<n; v++) if (!done[v] && dist[v] !== INF && (u === -1 || dist[v] < dist[u])) u = v;
      if (u === -1) break;
      done[u] = true;
      var rel = [], txt = [];
      adj[u].forEach(function(e){ var v2 = e[0], w = e[1]; if (!done[v2] && dist[u] + w < dist[v2]){ txt.push(nm[v2]+": "+fmt(dist[v2])+" \u2192 "+(dist[u]+w)); dist[v2] = dist[u] + w; prev[v2] = u; rel.push(v2); } });
      snap({msg:"Closest unfinished router: <b>"+nm[u]+"<\/b> (cost "+dist[u]+"). Mark it final and relax its links."+"<span class='calc'>"+(txt.length ? "Updates: "+txt.join(",  ") : "No improvements.")+"<\/span>", cur:u, relax:rel});
    }
    var last = snaps[snaps.length-1];
    var unreach = ROUTERS.filter(function(_, i){ return dist[i] === INF; });
    last.msg += " <b>Dijkstra finished \u2014 routing table of "+nm[src]+" is ready.<\/b>" + (unreach.length ? " Unreachable: " + unreach.join(", ") + "." : "");
    last.final = true;
    return snaps;
  }
  function nextHop(prev, src, d){
    if (d === src || prev[d] === -1) return -1;
    var h = d; while (prev[h] !== src) h = prev[h]; return h;
  }
  function dvInit(adj){
    return ROUTERS.map(function(_, x){ return ROUTERS.map(function(_, y){
      if (x === y) return [0, x];
      for (var k=0; k<adj[x].length; k++) if (adj[x][k][0] === y) return [adj[x][k][1], y];
      return [DVINF, -1];
    }); });
  }
  function dvRound(T, adj, poison){
    return ROUTERS.map(function(_, x){ return ROUTERS.map(function(_, y){
      if (x === y) return [0, x];
      var best = [DVINF, -1];
      adj[x].forEach(function(e){
        var v = e[0], c = e[1], dv = T[v][y][0];
        if (poison && T[v][y][1] === x) dv = DVINF;
        var tot = Math.min(DVINF, c + dv);
        if (tot < best[0]) best = [tot, v];
      });
      return best;
    }); });
  }
  function same(A, B){ for (var i=0;i<A.length;i++) for (var j=0;j<A.length;j++) if (A[i][j][0] !== B[i][j][0] || A[i][j][1] !== B[i][j][1]) return false; return true; }
  function buildDV(failed, poison){
    var snaps = [], adj = linkAdj(-1), T = dvInit(adj), r = 0, nm = ROUTERS;
    snaps.push({T:T, prevT:null, failed:-1, round:0, msg:"Round 0: each router knows only its <b>direct neighbours<\/b> (other destinations = \u221E, shown as 16 in RIP)."});
    while (r < 40){
      var N = dvRound(T, adj, poison); if (same(N, T)) break;
      r++; snaps.push({T:N, prevT:T, failed:-1, round:r, msg:"Round "+r+": every router receives its neighbours' vectors and applies D<sub>x<\/sub>(y) = min(cost(x,v) + D<sub>v<\/sub>(y))."}); T = N;
    }
    snaps[snaps.length-1].msg += " <b>No table changes in the next round \u2014 converged after "+r+" rounds.<\/b>";
    snaps[snaps.length-1].conv = true;
    if (failed < 0) return snaps;
    var L = LINKS[failed], adj2 = linkAdj(failed);
    snaps.push({T:T, prevT:null, failed:failed, round:r, msg:"\uD83D\uDCA5 Link <b>"+nm[L[0]]+"\u2013"+nm[L[1]]+"<\/b> fails! "+nm[L[0]]+" and "+nm[L[1]]+" notice it, but their tables still contain the old routes. Watch how the bad news spreads."});
    var r0 = r, start = r;
    while (r < r0 + 40){
      var N2 = dvRound(T, adj2, poison); if (same(N2, T)) break;
      r++;
      var bad = []; N2.forEach(function(row, x){ row.forEach(function(c, y){ if (c[0] !== T[x][y][0]) bad.push(nm[x]+"\u2192"+nm[y]+" "+fmt(T[x][y][0] === DVINF ? INF : T[x][y][0])+"\u2192"+(c[0] === DVINF ? "\u221E" : c[0])); }); });
      snaps.push({T:N2, prevT:T, failed:failed, round:r, msg:"Round "+r+" after the failure. Changes: <span class='calc'>"+bad.join(",  ")+"<\/span>"}); T = N2;
    }
    var unreachable = []; T.forEach(function(row, x){ row.forEach(function(c, y){ if (c[0] >= DVINF && x !== y) unreachable.push(1); }); });
    snaps[snaps.length-1].msg += " <b>Converged again after "+(r-start)+" rounds"+(unreachable.length ? " \u2014 some destinations are now unreachable (16 = \u221E)" : "")+".<\/b>";
    snaps[snaps.length-1].conv = true;
    return snaps;
  }
  function rvBuild(){
    rvStop();
    var algo = $("ga-rv-algo").value, failed = +$("ga-rv-fail").value;
    $("ga-rv-src").style.display = $("ga-rv-src-lbl").style.display = algo === "ls" ? "" : "none";
    $("ga-rv-poison-lbl").style.display = algo === "dv" ? "" : "none";
    rv.algo = algo;
    rv.snaps = algo === "ls" ? buildLS(+$("ga-rv-src").value, failed) : buildDV(failed, $("ga-rv-poison").checked);
    $("ga-rv-pktres").style.display = "none"; rv.pkt = null;
    $("ga-rv-legend").innerHTML = algo === "ls"
      ? "<span><i style='background:var(--a-pivot)'><\/i>source<\/span><span><i style='background:var(--a-upd)'><\/i>just finalised<\/span><span><i style='background:var(--a-dst)'><\/i>shortest-path tree<\/span><span><i style='background:var(--a-bad)'><\/i>failed link<\/span><span>badge = distance<\/span>"
      : "<span><i style='background:var(--a-upd)'><\/i>router whose table changed<\/span><span><i style='background:var(--a-bad)'><\/i>failed link<\/span><span>badge = cost to the selected destination (packet \u201CTo\u201D)<\/span>";
    rvGo(0);
  }
  function rvTables(s){
    /* routing tables (cost, next hop) of all routers for the current snapshot */
    if (rv.algo === "dv") return s.T.map(function(row){ return row.map(function(c){ return [c[0] >= DVINF ? INF : c[0], c[0] >= DVINF ? -1 : c[1]]; }); });
    return null;
  }
  function rvGo(p){
    var total = rv.snaps.length - 1; rv.pos = Math.max(0, Math.min(total, p));
    var s = rv.snaps[rv.pos], nm = ROUTERS, n = nm.length, failed = +$("ga-rv-fail").value, opt = {}, side = "";
    $("ga-rv-count").textContent = "step " + rv.pos + " / " + total;
    $("ga-rv-bar").style.width = (total ? rv.pos/total*100 : 100) + "%";
    $("ga-rv-msg").className = "ga-msg" + (s.failed >= 0 && !s.conv ? " bad" : (s.cur >= 0 || (s.round && !s.conv) ? " upd" : ""));
    $("ga-rv-msg").innerHTML = s.msg;
    var pktEdges = {};
    if (rv.pkt) for (var i=0;i<rv.pkt.length-1;i++){ pktEdges[Math.min(rv.pkt[i],rv.pkt[i+1])+"-"+Math.max(rv.pkt[i],rv.pkt[i+1])] = 1; }
    if (rv.algo === "ls"){
      var src = +$("ga-rv-src").value, vc = {}, bd = {};
      $("ga-rv-phase").innerHTML = "Link-state at <em>"+nm[src]+"<\/em>" + (rv.pos ? " \u2014 Dijkstra step "+rv.pos : "");
      nm.forEach(function(_, i){ if (s.dist[i] !== INF) bd[i] = s.dist[i]; if (s.done[i]) vc[i] = "done"; });
      vc[src] = "focus"; if (s.cur >= 0 && s.cur !== src) vc[s.cur] = "cur";
      opt.vcls = vc; opt.badge = bd;
      opt.ecls = function(e, i){
        if (i === failed) return "down";
        var k = Math.min(e[0],e[1])+"-"+Math.max(e[0],e[1]);
        if (pktEdges[k]) return "path";
        if ((s.prev[e[1]] === e[0] && s.relax.indexOf(e[1]) >= 0 && s.cur === e[0]) || (s.prev[e[0]] === e[1] && s.relax.indexOf(e[0]) >= 0 && s.cur === e[1])) return "relax";
        if (s.prev[e[1]] === e[0] || s.prev[e[0]] === e[1]) return "tree";
        return "";
      };
      side = "<h4>Dijkstra table at "+nm[src]+"<\/h4><table class='ga-tbl ga-t'><tr><th class='l'>Router<\/th><th>dist<\/th><th>prev<\/th><th>final?<\/th><\/tr>";
      nm.forEach(function(r, i){ side += "<tr"+(i === s.cur ? " class='me'" : "")+"><td class='l'>"+r+"<\/td><td class='"+(s.relax.indexOf(i) >= 0 ? "upd" : "")+"'>"+fmt(s.dist[i])+"<\/td><td>"+(s.prev[i] >= 0 ? nm[s.prev[i]] : "\u2014")+"<\/td><td class='done'>"+(s.done[i] ? "\u2714" : "")+"<\/td><\/tr>"; });
      side += "<\/table>";
      if (s.final){
        side += "<h4 style='margin-top:12px'>Routing table of "+nm[src]+"<\/h4><table class='ga-tbl ga-t'><tr><th class='l'>Destination<\/th><th>Cost<\/th><th>Next hop<\/th><\/tr>";
        nm.forEach(function(r, d){ if (d === src) return; var h = nextHop(s.prev, src, d); side += "<tr><td class='l'>"+r+"<\/td><td class='"+(s.dist[d] === INF ? "inf" : "")+"'>"+fmt(s.dist[d])+"<\/td><td>"+(h >= 0 ? nm[h] : "\u2014")+"<\/td><\/tr>"; });
        side += "<\/table>";
      }
    } else {
      var dst = +$("ga-rv-pt").value, vc2 = {}, bd2 = {};
      $("ga-rv-phase").innerHTML = "Distance-vector \u2014 round <em>"+s.round+"<\/em>" + (s.failed >= 0 ? " <span style='color:var(--a-bad);font-size:14px'>(after failure)<\/span>" : "") + ($("ga-rv-poison").checked ? " <span style='font-size:13px;color:var(--a-muted)'>\u00B7 poisoned reverse<\/span>" : "");
      nm.forEach(function(_, x){
        var c = s.T[x][dst][0]; bd2[x] = c >= DVINF ? "\u221E" : c;
        if (s.prevT && s.T[x].some(function(cell, y){ return cell[0] !== s.prevT[x][y][0] || cell[1] !== s.prevT[x][y][1]; })) vc2[x] = "cur";
      });
      vc2[dst] = "target";
      opt.vcls = vc2; opt.badge = bd2;
      opt.ecls = function(e, i){
        if (i === s.failed || (i === failed && s.failed >= 0)) return "down";
        var k = Math.min(e[0],e[1])+"-"+Math.max(e[0],e[1]);
        return pktEdges[k] ? "path" : "";
      };
      side = "<h4>All distance vectors<\/h4><div class='sub' style='font-size:12.5px;color:var(--a-muted);margin-bottom:6px'>Row = router, column = destination. Cell = cost / next hop. Yellow = changed this round.<\/div><div class='ga-tbl-wrap' style='margin:0'><table class='ga-tbl ga-t'><tr><th><\/th>";
      nm.forEach(function(r){ side += "<th>"+r+"<\/th>"; }); side += "<\/tr>";
      nm.forEach(function(r, x){
        side += "<tr><th>"+r+"<\/th>";
        nm.forEach(function(_, y){
          var c = s.T[x][y], ch = s.prevT && (c[0] !== s.prevT[x][y][0] || c[1] !== s.prevT[x][y][1]);
          side += "<td class='"+(ch ? "upd" : (c[0] >= DVINF ? "inf" : ""))+"'>"+(x === y ? "0" : (c[0] >= DVINF ? "\u221E" : c[0]+"<small>"+nm[c[1]]+"<\/small>"))+"<\/td>";
        });
        side += "<\/tr>";
      });
      side += "<\/table><\/div>";
    }
    $("ga-rv-side").innerHTML = side;
    drawNet($("ga-rv-graph"), RT0, opt);
    $("ga-rv-back").disabled = rv.pos === 0;
    $("ga-rv-step").disabled = $("ga-rv-end").disabled = rv.pos === total;
    if (rv.pos === total) rvStop();
  }
  function rvStop(){ if (rv.timer){ clearInterval(rv.timer); rv.timer = null; } $("ga-rv-play").textContent = "\u25B6 Play"; }
  function rvPlay(){
    if (rv.timer){ rvStop(); return; }
    if (rv.pos >= rv.snaps.length-1) rvGo(0);
    var ms = 2200 - (+$("ga-rv-speed").value)*190;
    $("ga-rv-play").textContent = "\u23F8 Pause";
    rv.timer = setInterval(function(){ if (rv.pos >= rv.snaps.length-1){ rvStop(); return; } rvGo(rv.pos+1); }, ms);
  }
  $("ga-rv-algo").addEventListener("change", rvBuild);
  $("ga-rv-src").addEventListener("change", rvBuild);
  $("ga-rv-fail").addEventListener("change", rvBuild);
  $("ga-rv-poison").addEventListener("change", rvBuild);
  $("ga-rv-pt").addEventListener("change", function(){ rv.pkt = null; $("ga-rv-pktres").style.display = "none"; rvGo(rv.pos); });
  $("ga-rv-reset").addEventListener("click", function(){ rvStop(); rvGo(0); });
  $("ga-rv-back").addEventListener("click", function(){ rvStop(); rvGo(rv.pos-1); });
  $("ga-rv-step").addEventListener("click", function(){ rvStop(); rvGo(rv.pos+1); });
  $("ga-rv-end").addEventListener("click", function(){ rvStop(); rvGo(rv.snaps.length-1); });
  $("ga-rv-play").addEventListener("click", rvPlay);
  $("ga-rv-speed").addEventListener("input", function(){ if (rv.timer){ rvStop(); rvPlay(); } });
  $("ga-rv-send").addEventListener("click", function(){
    var a = +$("ga-rv-pf").value, b = +$("ga-rv-pt").value, nm = ROUTERS, res = $("ga-rv-pktres"), s = rv.snaps[rv.pos], failed = +$("ga-rv-fail").value;
    res.style.display = "block"; res.className = "ga-pktres";
    if (a === b){ res.textContent = "Choose two different routers."; return; }
    var hopOf;
    if (rv.algo === "ls"){
      /* every router runs its own Dijkstra on the same (current) map */
      var tabs = nm.map(function(_, r){ var sn = buildLS(r, failed); return sn[sn.length-1]; });
      hopOf = function(x){ var h = nextHop(tabs[x].prev, x, b); return h; };
    } else {
      hopOf = function(x){ var c = s.T[x][b]; return c[0] >= DVINF ? -1 : c[1]; };
    }
    var path = [a], seen = {}, cur = a, loop = false;
    seen[a] = 1;
    while (cur !== b){
      var h = hopOf(cur);
      if (h < 0){ break; }
      path.push(h);
      if (seen[h]){ loop = true; break; }
      seen[h] = 1; cur = h;
      if (path.length > 20){ loop = true; break; }
    }
    rv.pkt = path;
    if (loop){ res.className = "ga-pktres bad"; res.innerHTML = "\uD83D\uDD01 <b>Routing loop!<\/b> "+path.map(function(x){ return nm[x]; }).join(" \u2192 ")+" \u2026 The packet bounces until its TTL expires."; }
    else if (cur !== b){ res.className = "ga-pktres bad"; res.innerHTML = "\u274C Dropped at <b>"+nm[cur]+"<\/b>: no route to "+nm[b]+" (path so far: "+path.map(function(x){ return nm[x]; }).join(" \u2192 ")+")."; }
    else {
      var cost = 0; for (var i=0;i<path.length-1;i++){ LINKS.forEach(function(l){ if ((l[0]===path[i]&&l[1]===path[i+1])||(l[1]===path[i]&&l[0]===path[i+1])) cost += l[2]; }); }
      res.innerHTML = "\uD83D\uDCE6 Delivered: <b>"+path.map(function(x){ return nm[x]; }).join(" \u2192 ")+"<\/b>  (total cost "+cost+")" + (rv.algo === "ls" ? " \u2014 each router used its own Dijkstra table." : "");
    }
    rvGo(rv.pos);
  });
  rvBuild();

  /* ---------------- code tabs, highlighting, copy ---------------- */
  root.querySelectorAll(".ga-tabs").forEach(function(bar){
    bar.addEventListener("click", function(ev){
      var b = ev.target.closest(".ga-tab"); if (!b) return;
      bar.querySelectorAll(".ga-tab").forEach(function(x){ x.classList.toggle("on", x === b); var p = $(x.dataset.pane); if (p) p.classList.toggle("on", x === b); });
    });
  });
  var KW = /^(def|for|in|if|else|elif|return|while|not|and|or|is|None|True|False|import|from|as|with|lambda|pass|break|continue|class|try|except|self)$/;
  var BI = /^(print|range|len|min|max|float|int|str|any|all|list|enumerate|sorted|sum|set|dict|abs|deque)$/;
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
  root.querySelectorAll(".ga-copy").forEach(function(btn){
    btn.addEventListener("click", function(){
      var code = btn.closest(".ga-code").querySelector("code"), text = code._raw || code.textContent;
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
