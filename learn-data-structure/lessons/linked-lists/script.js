/* LINKED LISTS: labs, visualisers and figures for this lesson (runs before the teacher engine). */
(function(){
  var root = document.getElementById('dsa-ll');
  if(!root) return;
  function $(id){ return document.getElementById(id); }
  function el(tag, cls, html){ var e=document.createElement(tag); if(cls) e.className=cls; if(html!==undefined) e.innerHTML=html; return e; }
  function sleep(ms){ return new Promise(function(r){ setTimeout(r, ms); }); }
  function each(list, fn){ Array.prototype.forEach.call(list, fn); }
  var ALG = {"sll": {"trav": ["ALGORITHM TRAVERSE_SLL(head)", "1. temp \u2190 head", "2. while temp \u2260 NULL:", "3.     PROCESS(temp.data)", "4.     temp \u2190 temp.next", "5. exit"], "search": ["ALGORITHM SEARCH_SLL(head, key)", "1. temp \u2190 head;  pos \u2190 1", "2. while temp \u2260 NULL:", "3.     if temp.data = key: return pos    // found", "4.     temp \u2190 temp.next", "5.     pos \u2190 pos + 1", "6. return \u22121    // not found"], "insBeg": ["ALGORITHM INSERT_BEGIN_SLL(head, item)", "1. newNode \u2190 GETNODE();  newNode.data \u2190 item", "2. newNode.next \u2190 head", "3. head \u2190 newNode", "4. exit"], "insEnd": ["ALGORITHM INSERT_END_SLL(head, item)", "1. newNode \u2190 GETNODE();  newNode.data \u2190 item;  newNode.next \u2190 NULL", "2. if head = NULL: head \u2190 newNode; exit", "3. temp \u2190 head", "4. while temp.next \u2260 NULL:    // find the last node", "5.     temp \u2190 temp.next", "6. temp.next \u2190 newNode", "7. exit"], "insPos": ["ALGORITHM INSERT_POS_SLL(head, item, pos)", "1. if pos < 1 or pos > n + 1: print \"INVALID POSITION\"; exit", "2. if pos = 1: INSERT_BEGIN_SLL(head, item); exit", "3. newNode \u2190 GETNODE();  newNode.data \u2190 item", "4. temp \u2190 head", "5. repeat (pos \u2212 2) times: temp \u2190 temp.next  // node at pos \u2212 1", "6. newNode.next \u2190 temp.next    // link to the rest FIRST", "7. temp.next \u2190 newNode", "8. exit"], "delBeg": ["ALGORITHM DELETE_BEGIN_SLL(head)", "1. if head = NULL: print \"UNDERFLOW\"; exit", "2. temp \u2190 head", "3. head \u2190 head.next", "4. FREE(temp)", "5. exit"], "delEnd": ["ALGORITHM DELETE_END_SLL(head)", "1. if head = NULL: print \"UNDERFLOW\"; exit", "2. if head.next = NULL: FREE(head); head \u2190 NULL; exit", "3. temp \u2190 head", "4. while temp.next.next \u2260 NULL:    // stop at second-last node", "5.     temp \u2190 temp.next", "6. last \u2190 temp.next", "7. temp.next \u2190 NULL", "8. FREE(last)"], "delPos": ["ALGORITHM DELETE_POS_SLL(head, pos)", "1. if head = NULL: print \"UNDERFLOW\"; exit", "2. if pos < 1 or pos > n: print \"INVALID POSITION\"; exit", "3. if pos = 1: DELETE_BEGIN_SLL(head); exit", "4. temp \u2190 head", "5. repeat (pos \u2212 2) times: temp \u2190 temp.next  // node at pos \u2212 1", "6. target \u2190 temp.next", "7. temp.next \u2190 target.next    // bypass target", "8. FREE(target)"]}, "dll": {"trav": ["ALGORITHM TRAVERSE_DLL(head)", "1. if head = NULL: print \"EMPTY\"; exit", "2. temp \u2190 head", "3. while temp \u2260 NULL:    // forward using next", "4.     PROCESS(temp.data);  last \u2190 temp", "5.     temp \u2190 temp.next", "6. temp \u2190 last", "7. while temp \u2260 NULL:    // backward using prev", "8.     PROCESS(temp.data)", "9.     temp \u2190 temp.prev"], "search": ["ALGORITHM SEARCH_DLL(head, key)", "1. temp \u2190 head;  pos \u2190 1", "2. while temp \u2260 NULL:", "3.     if temp.data = key: return pos    // found", "4.     temp \u2190 temp.next", "5.     pos \u2190 pos + 1", "6. return \u22121    // not found"], "insBeg": ["ALGORITHM INSERT_BEGIN_DLL(head, item)", "1. newNode \u2190 GETNODE();  newNode.data \u2190 item;  newNode.prev \u2190 NULL", "2. newNode.next \u2190 head", "3. if head \u2260 NULL: head.prev \u2190 newNode", "4. head \u2190 newNode"], "insEnd": ["ALGORITHM INSERT_END_DLL(head, item)", "1. newNode \u2190 GETNODE();  newNode.data \u2190 item;  newNode.next \u2190 NULL", "2. if head = NULL: newNode.prev \u2190 NULL; head \u2190 newNode; exit", "3. temp \u2190 head", "4. while temp.next \u2260 NULL:    // find the last node", "5.     temp \u2190 temp.next", "6. temp.next \u2190 newNode", "7. newNode.prev \u2190 temp"], "insPos": ["ALGORITHM INSERT_POS_DLL(head, item, pos)", "1. if pos < 1 or pos > n + 1: print \"INVALID POSITION\"; exit", "2. if pos = 1: INSERT_BEGIN_DLL(head, item); exit", "3. newNode \u2190 GETNODE();  newNode.data \u2190 item", "4. temp \u2190 head", "5. repeat (pos \u2212 2) times: temp \u2190 temp.next  // node at pos \u2212 1", "6. newNode.next \u2190 temp.next", "7. newNode.prev \u2190 temp", "8. if temp.next \u2260 NULL: temp.next.prev \u2190 newNode", "9. temp.next \u2190 newNode"], "delBeg": ["ALGORITHM DELETE_BEGIN_DLL(head)", "1. if head = NULL: print \"UNDERFLOW\"; exit", "2. temp \u2190 head", "3. head \u2190 head.next", "4. if head \u2260 NULL: head.prev \u2190 NULL", "5. FREE(temp)"], "delEnd": ["ALGORITHM DELETE_END_DLL(head)", "1. if head = NULL: print \"UNDERFLOW\"; exit", "2. temp \u2190 head", "3. while temp.next \u2260 NULL:    // find the last node", "4.     temp \u2190 temp.next", "5. if temp.prev = NULL: head \u2190 NULL    // it was the only node", "6. else: temp.prev.next \u2190 NULL", "7. FREE(temp)"], "delPos": ["ALGORITHM DELETE_POS_DLL(head, pos)", "1. if head = NULL: print \"UNDERFLOW\"; exit", "2. if pos < 1 or pos > n: print \"INVALID POSITION\"; exit", "3. if pos = 1: DELETE_BEGIN_DLL(head); exit", "4. temp \u2190 head", "5. repeat (pos \u2212 1) times: temp \u2190 temp.next  // node AT pos", "6. temp.prev.next \u2190 temp.next", "7. if temp.next \u2260 NULL: temp.next.prev \u2190 temp.prev", "8. FREE(temp)"]}, "cll": {"trav": ["ALGORITHM TRAVERSE_CLL(head)", "1. if head = NULL: print \"EMPTY\"; exit", "2. temp \u2190 head", "3. do:", "4.     PROCESS(temp.data)", "5.     temp \u2190 temp.next", "6. while temp \u2260 head    // back at the start: stop"], "search": ["ALGORITHM SEARCH_CLL(head, key)", "1. if head = NULL: return \u22121", "2. temp \u2190 head;  pos \u2190 1", "3. do:", "4.     if temp.data = key: return pos    // found", "5.     temp \u2190 temp.next;  pos \u2190 pos + 1", "6. while temp \u2260 head", "7. return \u22121    // full circle: not found"], "insBeg": ["ALGORITHM INSERT_BEGIN_CLL(head, item)", "1. newNode \u2190 GETNODE();  newNode.data \u2190 item", "2. if head = NULL: newNode.next \u2190 newNode; head \u2190 newNode; exit", "3. last \u2190 head", "4. while last.next \u2260 head:    // find the last node", "5.     last \u2190 last.next", "6. newNode.next \u2190 head", "7. last.next \u2190 newNode", "8. head \u2190 newNode"], "insEnd": ["ALGORITHM INSERT_END_CLL(head, item)", "1. newNode \u2190 GETNODE();  newNode.data \u2190 item", "2. if head = NULL: newNode.next \u2190 newNode; head \u2190 newNode; exit", "3. last \u2190 head", "4. while last.next \u2260 head:    // find the last node", "5.     last \u2190 last.next", "6. last.next \u2190 newNode", "7. newNode.next \u2190 head    // close the circle"], "insPos": ["ALGORITHM INSERT_POS_CLL(head, item, pos)", "1. if pos < 1 or pos > n + 1: print \"INVALID POSITION\"; exit", "2. if pos = 1: INSERT_BEGIN_CLL(head, item); exit", "3. newNode \u2190 GETNODE();  newNode.data \u2190 item", "4. temp \u2190 head", "5. repeat (pos \u2212 2) times: temp \u2190 temp.next  // node at pos \u2212 1", "6. newNode.next \u2190 temp.next", "7. temp.next \u2190 newNode"], "delBeg": ["ALGORITHM DELETE_BEGIN_CLL(head)", "1. if head = NULL: print \"UNDERFLOW\"; exit", "2. if head.next = head: FREE(head); head \u2190 NULL; exit", "3. last \u2190 head", "4. while last.next \u2260 head:    // find the last node", "5.     last \u2190 last.next", "6. temp \u2190 head", "7. head \u2190 head.next", "8. last.next \u2190 head    // keep the circle closed", "9. FREE(temp)"], "delEnd": ["ALGORITHM DELETE_END_CLL(head)", "1. if head = NULL: print \"UNDERFLOW\"; exit", "2. if head.next = head: FREE(head); head \u2190 NULL; exit", "3. temp \u2190 head", "4. while temp.next.next \u2260 head:    // stop at second-last node", "5.     temp \u2190 temp.next", "6. last \u2190 temp.next", "7. temp.next \u2190 head", "8. FREE(last)"], "delPos": ["ALGORITHM DELETE_POS_CLL(head, pos)", "1. if head = NULL: print \"UNDERFLOW\"; exit", "2. if pos < 1 or pos > n: print \"INVALID POSITION\"; exit", "3. if pos = 1: DELETE_BEGIN_CLL(head); exit", "4. temp \u2190 head", "5. repeat (pos \u2212 2) times: temp \u2190 temp.next  // node at pos \u2212 1", "6. target \u2190 temp.next", "7. temp.next \u2190 target.next", "8. FREE(target)"]}};

  /* ---------------- tabs ---------------- */
  each(root.querySelectorAll('.tabs'), function(group){
    var btns = group.querySelectorAll('.tab-btn');
    each(btns, function(b){
      b.addEventListener('click', function(){
        each(btns, function(x){ x.classList.remove('on'); var p=$(x.getAttribute('data-pane')); if(p) p.classList.remove('on'); });
        b.classList.add('on'); var pane=$(b.getAttribute('data-pane')); if(pane) pane.classList.add('on');
      });
    });
  });

  /* ---------------- copy buttons ---------------- */
  each(root.querySelectorAll('.copy-btn'), function(btn){
    btn.addEventListener('click', function(){
      var text = btn.parentNode.querySelector('pre').textContent;
      function done(){ btn.textContent='Copied!'; setTimeout(function(){ btn.textContent='Copy'; },1500); }
      function fallback(){
        var ta=document.createElement('textarea'); ta.value=text; ta.style.position='fixed'; ta.style.opacity='0';
        document.body.appendChild(ta); ta.select();
        try{ document.execCommand('copy'); done(); }catch(e){ btn.textContent='Press Ctrl+C'; }
        document.body.removeChild(ta);
      }
      if(navigator.clipboard && window.isSecureContext){ navigator.clipboard.writeText(text).then(done, fallback); } else { fallback(); }
    });
  });

  /* =================================================================
     SVG LINKED-LIST RENDERER
     state = {nodes:{id:{v,a,next,prev}}, head, ord:[ids in row], fl:{id,at}|null,
              hl:{id:cls}, ptrs:{name:id}, he:[changed edge keys], addr:bool}
     ================================================================= */
  var NS='http://www.w3.org/2000/svg', UID=0;
  var C={ink:'var(--theme-dark)', ink2:'var(--theme-muted)', blue:'var(--chart-1)', acc:'var(--theme-pen)', line:'var(--theme-line)'};
  var FILL={cur:'var(--theme-accent-2)', 'new':'var(--theme-ok-bg)', del:'var(--theme-bad-bg)', found:'var(--theme-ok-edge)', seen:'var(--theme-ok-bg)'};
  function S(tag, at, par){ var e=document.createElementNS(NS, tag); for(var k in at){ var v=at[k]; if(v===null || v===undefined) continue; if((k==='fill'||k==='stroke'||k==='font-family') && String(v).indexOf('var(')===0) e.style.setProperty(k, v); else e.setAttribute(k, v); } if(par) par.appendChild(e); return e; }
  function TX(par, x, y, s, at){ at=at||{}; at.x=x; at.y=y; var e=S('text', at, par); e.textContent=s; return e; }
  var ROWY=118, GAP=56, X0=76, FLY=24;
  function geo(t){ return t==='dll' ? {w:132,h:46,pf:34,nf:34} : {w:100,h:46,pf:0,nf:38}; }

  function drawList(svg, t, st){
    var g=geo(t), w=g.w, h=g.h;
    while(svg.firstChild) svg.removeChild(svg.firstChild);
    var uid='llm'+(++UID);
    var defs=S('defs',{},svg);
    function marker(id,color){ var m=S('marker',{id:uid+id,viewBox:'0 0 10 10',refX:9,refY:5,markerWidth:7,markerHeight:7,orient:'auto-start-reverse'},defs); S('path',{d:'M0,0 L10,5 L0,10 z',fill:color},m); }
    marker('k',C.ink); marker('b',C.blue); marker('o',C.acc);
    var he={}; (st.he||[]).forEach(function(k){ he[k]=1; });
    var pos={}, len=st.ord.length;
    st.ord.forEach(function(id,i){ pos[id]={x:X0+i*(w+GAP), y:ROWY, row:true, i:i}; });
    var flAtEnd=false;
    if(st.fl && st.nodes[st.fl.id] && !pos[st.fl.id]){
      var k=st.fl.at, fx;
      if(len===0 || k<=0) fx=X0; else if(k>=len){ fx=X0+len*(w+GAP); flAtEnd=true; } else fx=X0+(k-0.5)*(w+GAP);
      pos[st.fl.id]={x:fx, y:FLY, row:false};
    }
    var cols=Math.max(len+(flAtEnd?1:0),1);
    var hasPtr=Object.keys(st.ptrs||{}).length>0;
    var W=Math.max(640, X0+cols*(w+GAP)+20);
    var topY=st.isStatic ? ROWY-30 : 0;
    var H=st.isStatic ? (ROWY+h+(hasPtr?58:(t==='cll'?36:(st.addr?24:16)))) : (ROWY+h+100);
    svg.setAttribute('viewBox','0 '+topY+' '+W+' '+(H-topY));
    if(st.isStatic){ svg.style.maxWidth=Math.round(W*0.82)+'px'; }
    var edges=S('g',{},svg), nodesG=S('g',{},svg), tags=S('g',{},svg);

    function path(d, kind, key){
      var hot=!!he[key];
      S('path',{d:d,fill:'none',stroke:hot?C.acc:(kind==='p'?C.blue:C.ink),'stroke-width':hot?2.8:1.7,'marker-end':'url(#'+uid+(hot?'o':(kind==='p'?'b':'k'))+')'},edges);
    }
    // head pointer
    var hx=6, hy=ROWY+8;
    S('rect',{x:hx,y:hy,width:48,height:30,rx:7,fill:'var(--theme-dark)'},nodesG);
    TX(nodesG,hx+24,hy+20,'head',{'text-anchor':'middle','font-size':12,fill:'var(--theme-surface)','font-family':'var(--font-code)','font-weight':600});
    if(st.head===null || st.head===undefined){
      TX(nodesG,hx+24,hy+48,'NULL',{'text-anchor':'middle','font-size':11,fill:C.ink2,'font-family':'var(--font-code)'});
    } else if(pos[st.head]){
      var B=pos[st.head];
      if(B.row && B.i===0) path('M'+(hx+48)+','+(hy+15)+' L'+B.x+','+(hy+15),'k','head');
      else if(B.row) path('M'+(hx+24)+','+hy+' C'+(hx+24)+','+(ROWY-40)+' '+(B.x+20)+','+(ROWY-40)+' '+(B.x+20)+','+ROWY,'k','head');
      else path('M'+(hx+30)+','+hy+' L'+(B.x+14)+','+(B.y+h),'k','head');
    }
    // edges
    Object.keys(st.nodes).forEach(function(id){
      var A=pos[id], n=st.nodes[id]; if(!A) return;
      var ny = t==='dll' ? h*0.34 : h/2, py=h*0.68;
      if(n.next!==null && pos[n.next]){
        var B=pos[n.next], sx=A.x+w-g.nf/2, d;
        if(A.row && B.row){
          var di=B.i-A.i;
          if(di===1) d='M'+sx+','+(A.y+ny)+' L'+B.x+','+(B.y+ny);
          else if(di>1){ var top=ROWY-26-7*di; d='M'+sx+','+A.y+' C'+sx+','+top+' '+(B.x+16)+','+top+' '+(B.x+16)+','+B.y; }
          else { var yb=ROWY+h+22; d='M'+sx+','+(A.y+h)+' L'+sx+','+yb+' L'+(B.x+16)+','+yb+' L'+(B.x+16)+','+(B.y+h); }
        } else if(!B.row){ d='M'+sx+','+(A.y+ny)+' L'+(B.x+16)+','+(B.y+h); }
        else { d='M'+sx+','+(A.y+h)+' L'+(B.x+g.pf+18)+','+B.y; }
        path(d,'k',id+':next');
      }
      if(t==='dll' && n.prev!==null && pos[n.prev]){
        var P=pos[n.prev], px=A.x+g.pf/2, d2;
        if(A.row && P.row){
          var dj=P.i-A.i;
          if(dj===-1) d2='M'+px+','+(A.y+py)+' L'+(P.x+w)+','+(P.y+py);
          else if(dj<-1){ var yb2=ROWY+h+26+6*(-dj); d2='M'+px+','+(A.y+h)+' C'+px+','+yb2+' '+(P.x+w-16)+','+yb2+' '+(P.x+w-16)+','+(P.y+h); }
          else d2='M'+px+','+(A.y+py)+' L'+(P.x)+','+(P.y+py);
        } else if(!P.row){ d2='M'+px+','+A.y+' L'+(P.x+w-16)+','+(P.y+h); }
        else { d2='M'+px+','+(A.y+h)+' L'+(P.x+w-18)+','+P.y; }
        path(d2,'p',id+':prev');
      }
    });
    // nodes
    Object.keys(pos).forEach(function(id){
      var A=pos[id], n=st.nodes[id]; if(!n) return;
      var fill=FILL[(st.hl||{})[id]]||'var(--theme-surface)';
      var gg=S('g',{},nodesG);
      S('rect',{x:A.x,y:A.y,width:w,height:h,rx:6,fill:fill,stroke:C.ink,'stroke-width':2},gg);
      var dx0=A.x+g.pf, dx1=A.x+w-g.nf;
      if(g.pf) S('line',{x1:dx0,y1:A.y,x2:dx0,y2:A.y+h,stroke:C.ink,'stroke-width':1.5},gg);
      S('line',{x1:dx1,y1:A.y,x2:dx1,y2:A.y+h,stroke:C.ink,'stroke-width':1.5},gg);
      TX(gg,(dx0+dx1)/2,A.y+h/2+6,String(n.v),{'text-anchor':'middle','font-size':17,'font-family':'var(--font-code)','font-weight':500,fill:C.ink});
      function field(x0,x1,val,cy){ if(val===null){ S('line',{x1:x0+5,y1:A.y+h-6,x2:x1-5,y2:A.y+6,stroke:C.ink2,'stroke-width':1.3},gg); } else { S('circle',{cx:(x0+x1)/2,cy:A.y+cy,r:3.2,fill:C.ink},gg); } }
      field(dx1,A.x+w,n.next,t==='dll'?h*0.34:h/2);
      if(g.pf) field(A.x,dx0,n.prev,h*0.68);
      if(st.addr!==false) TX(gg,A.x+w/2,A.y+h+14,'@'+n.a,{'text-anchor':'middle','font-size':10.5,fill:C.ink2,'font-family':'var(--font-code)'});
      if(n.next===null && A.row && A.i===len-1 && !flAtEnd) TX(gg,A.x+w+8,A.y+(t==='dll'?h*0.34:h/2)+4,'NULL',{'font-size':11,fill:C.ink2,'font-family':'var(--font-code)'});
    });
    // pointer tags
    var byNode={};
    Object.keys(st.ptrs||{}).forEach(function(name){ var id=st.ptrs[name]; if(id===null||!pos[id]) return; (byNode[id]=byNode[id]||[]).push(name); });
    Object.keys(byNode).forEach(function(id){
      var A=pos[id], names=byNode[id];
      names.forEach(function(nm, j){
        var tw=10+nm.length*7.4, cx=A.x+w/2, y;
        if(A.row){ y=ROWY+h+34+j*20; if(j===0) S('path',{d:'M'+(cx-5)+','+(y-1)+' L'+cx+','+(y-7)+' L'+(cx+5)+','+(y-1)+' z',fill:C.acc},tags); }
        else { y=A.y-2; cx=A.x+w+8+tw/2+j*(tw+6); }
        S('rect',{x:cx-tw/2,y:y,width:tw,height:17,rx:8,fill:C.acc},tags);
        TX(tags,cx,y+12.5,nm,{'text-anchor':'middle','font-size':11,fill:'var(--theme-surface)','font-family':'var(--font-code)','font-weight':600});
      });
    });
  }

  /* ---------------- model helpers ---------------- */
  var ADDRS={};
  function randAddr(){ var a; do{ a=1000+16*Math.floor(Math.random()*560); }while(ADDRS[a]); ADDRS[a]=1; return a; }
  function buildModel(t, vals, fixedAddr){
    var M={nodes:{}, head:null, ord:[], seq:0};
    var ids=vals.map(function(v,i){ var id='n'+(M.seq++); M.nodes[id]={v:v, a: fixedAddr? fixedAddr[i] : randAddr(), next:null, prev:null}; return id; });
    ids.forEach(function(id,i){ M.nodes[id].next = i<ids.length-1 ? ids[i+1] : (t==='cll'? ids[0] : null); if(t==='dll') M.nodes[id].prev = i>0? ids[i-1] : null; });
    M.head = ids.length? ids[0] : null; M.ord = ids.slice();
    return M;
  }
  var FIXED=[2048,1296,3520,1760,2832,1104,3184,2496];

  /* ---------------- static figures ---------------- */
  each(root.querySelectorAll('.lfig'), function(div){
    var t=div.getAttribute('data-t'), vals=(div.getAttribute('data-v')||'').split(',').filter(function(s){return s.trim()!=='';}).map(function(s){return s.trim();});
    var M=buildModel(t, vals, FIXED);
    var hl={}, ptrs={};
    (div.getAttribute('data-hl')||'').split(',').forEach(function(p){ if(!p) return; var q=p.split(':'); hl[M.ord[+q[0]]]=q[1]; });
    (div.getAttribute('data-p')||'').split(',').forEach(function(p){ if(!p) return; var q=p.split(':'); ptrs[q[1]]=M.ord[+q[0]]; });
    var svg=S('svg',{xmlns:NS,role:'img','aria-label':t+' linked list: '+vals.join(', ')},div);
    drawList(svg, t, {nodes:M.nodes, head:M.head, ord:M.ord, hl:hl, ptrs:ptrs, isStatic:true, addr:div.getAttribute('data-addr')==='1'});
  });

  /* =================================================================
     OPERATIONS VISUALIZER
     ================================================================= */
  var TYPE='sll', MAXN=7, M=null, frames=[], busy=false, stepResolve=null;
  var START=[10,20,30,40];
  function N(id){ return M.nodes[id]; }
  function cl(o){ return JSON.parse(JSON.stringify(o)); }
  function F(alg, line, log, o){ o=o||{}; frames.push({m:cl(M), alg:alg, line:line, log:log, fl:o.fl||null, hl:o.hl||{}, ptrs:o.ptrs||{}, he:o.he||[], cls:o.cls||'', mv:o.mv||0, lk:o.lk||0}); }
  function hlo(){ var r={}; for(var i=0;i<arguments.length;i+=2){ if(arguments[i]!==null) r[arguments[i]]=arguments[i+1]; } return r; }
  function v(id){ return id===null||id===undefined ? 'NULL' : String(N(id).v); }
  function mkNode(val){ var id='n'+(M.seq++); M.nodes[id]={v:val, a:randAddr(), next:null, prev:null}; return id; }
  function freeNode(id){ delete ADDRS[N(id).a]; delete M.nodes[id]; var k=M.ord.indexOf(id); if(k>=0) M.ord.splice(k,1); }
  function lastId(){ return M.ord[M.ord.length-1]; }
  var RESULT=null;
  function done(text, cls){ RESULT={text:text, cls:cls||'ok'}; }

  /* ---- insertion at beginning ---- */
  function insBeg(item, A){
    A=A||'insBeg'; var t=TYPE;
    var nn=mkNode(item), fl={id:nn, at:0};
    F(A,1,'GETNODE: new node @'+N(nn).a+' with data '+item,{fl:fl,hl:hlo(nn,'new'),ptrs:{newNode:nn}});
    if(t==='cll'){
      if(M.head===null){ N(nn).next=nn; M.head=nn; M.ord=[nn]; F(A,2,'List empty: newNode.next \u2190 newNode; head \u2190 newNode',{hl:hlo(nn,'new'),he:[nn+':next','head'],lk:2}); done('Inserted '+item+' into an empty circular list: it points to itself.'); return; }
      F(A,2,'head \u2260 NULL, continue',{fl:fl,hl:hlo(nn,'new'),ptrs:{newNode:nn}});
      var last=M.head; F(A,3,'last \u2190 head ('+v(last)+')',{fl:fl,hl:hlo(nn,'new',last,'cur'),ptrs:{newNode:nn,last:last}});
      while(N(last).next!==M.head){ F(A,4,'last.next ('+v(N(last).next)+') \u2260 head \u2192 move',{fl:fl,hl:hlo(nn,'new',last,'cur'),ptrs:{newNode:nn,last:last}}); last=N(last).next; F(A,5,'last \u2190 last.next ('+v(last)+')',{fl:fl,hl:hlo(nn,'new',last,'cur'),ptrs:{newNode:nn,last:last},mv:1}); }
      F(A,4,'last.next = head \u2192 last node found',{fl:fl,hl:hlo(nn,'new',last,'cur'),ptrs:{newNode:nn,last:last}});
      N(nn).next=M.head; F(A,6,'newNode.next \u2190 head ('+v(M.head)+')',{fl:fl,hl:hlo(nn,'new',last,'cur'),ptrs:{newNode:nn,last:last},he:[nn+':next'],lk:1});
      N(last).next=nn; F(A,7,'last.next \u2190 newNode',{fl:fl,hl:hlo(nn,'new',last,'cur'),ptrs:{newNode:nn,last:last},he:[last+':next'],lk:1});
      M.head=nn; M.ord.unshift(nn); F(A,8,'head \u2190 newNode',{hl:hlo(nn,'new'),ptrs:{newNode:nn,last:last},he:['head'],lk:1});
      done('Inserted '+item+' at the beginning. The last node now points to the new head.'); return;
    }
    N(nn).next=M.head;
    F(A,2,'newNode.next \u2190 head ('+v(M.head)+')',{fl:fl,hl:hlo(nn,'new'),ptrs:{newNode:nn},he:[nn+':next'],lk:1});
    if(t==='dll'){
      if(M.head!==null){ N(M.head).prev=nn; F(A,3,'head \u2260 NULL: head.prev \u2190 newNode',{fl:fl,hl:hlo(nn,'new'),ptrs:{newNode:nn},he:[M.head+':prev'],lk:1}); }
      else F(A,3,'head = NULL: nothing to link back',{fl:fl,hl:hlo(nn,'new'),ptrs:{newNode:nn}});
      M.head=nn; M.ord.unshift(nn); F(A,4,'head \u2190 newNode',{hl:hlo(nn,'new'),ptrs:{newNode:nn},he:['head'],lk:1});
    } else {
      M.head=nn; M.ord.unshift(nn); F(A,3,'head \u2190 newNode',{hl:hlo(nn,'new'),ptrs:{newNode:nn},he:['head'],lk:1});
      F(A,4,'exit',{hl:hlo(nn,'new')});
    }
    done('Inserted '+item+' at the beginning in O(1): no traversal needed.');
  }

  /* ---- insertion at end ---- */
  function insEnd(item){
    var A='insEnd', t=TYPE, nn=mkNode(item), fl={id:nn, at:M.ord.length};
    F(A,1,'GETNODE: new node @'+N(nn).a+' with data '+item,{fl:fl,hl:hlo(nn,'new'),ptrs:{newNode:nn}});
    if(M.head===null){
      if(t==='cll') N(nn).next=nn;
      M.head=nn; M.ord=[nn];
      F(A,2,'List empty: head \u2190 newNode'+(t==='cll'?' (points to itself)':''),{hl:hlo(nn,'new'),he:['head'].concat(t==='cll'?[nn+':next']:[]),lk:t==='cll'?2:1});
      done('List was empty, so '+item+' became the first node.'); return;
    }
    F(A,2,'head \u2260 NULL, continue',{fl:fl,hl:hlo(nn,'new'),ptrs:{newNode:nn}});
    var name = t==='cll' ? 'last' : 'temp', stop = t==='cll' ? M.head : null, p=M.head;
    function P(){ var r={newNode:nn}; r[name]=p; return r; }
    F(A,3,name+' \u2190 head ('+v(p)+')',{fl:fl,hl:hlo(nn,'new',p,'cur'),ptrs:P()});
    var moves=0;
    while(N(p).next!==stop){ F(A,4,name+'.next ('+v(N(p).next)+') \u2260 '+(t==='cll'?'head':'NULL')+' \u2192 move',{fl:fl,hl:hlo(nn,'new',p,'cur'),ptrs:P()}); p=N(p).next; moves++; F(A,5,name+' \u2190 '+name+'.next ('+v(p)+')',{fl:fl,hl:hlo(nn,'new',p,'cur'),ptrs:P(),mv:1}); }
    F(A,4,name+'.next = '+(t==='cll'?'head':'NULL')+' \u2192 '+v(p)+' is the last node',{fl:fl,hl:hlo(nn,'new',p,'cur'),ptrs:P()});
    if(t==='sll'){
      N(p).next=nn; M.ord.push(nn); F(A,6,'temp.next \u2190 newNode',{hl:hlo(nn,'new',p,'cur'),ptrs:P(),he:[p+':next'],lk:1}); F(A,7,'exit',{hl:hlo(nn,'new')});
    } else if(t==='dll'){
      N(p).next=nn; F(A,6,'temp.next \u2190 newNode',{fl:fl,hl:hlo(nn,'new',p,'cur'),ptrs:P(),he:[p+':next'],lk:1});
      N(nn).prev=p; M.ord.push(nn); F(A,7,'newNode.prev \u2190 temp',{hl:hlo(nn,'new',p,'cur'),ptrs:P(),he:[nn+':prev'],lk:1});
    } else {
      N(p).next=nn; F(A,6,'last.next \u2190 newNode',{fl:fl,hl:hlo(nn,'new',p,'cur'),ptrs:P(),he:[p+':next'],lk:1});
      N(nn).next=M.head; M.ord.push(nn); F(A,7,'newNode.next \u2190 head (circle closed)',{hl:hlo(nn,'new',p,'cur'),ptrs:P(),he:[nn+':next'],lk:1});
    }
    done('Inserted '+item+' at the end after '+moves+' pointer move(s): O(n) because we had to find the last node.');
  }

  /* ---- insertion at position ---- */
  function insPos(item, pos){
    var A='insPos', t=TYPE, n=M.ord.length;
    if(pos<1 || pos>n+1){ F(A,1,'pos = '+pos+' is outside 1 \u2026 '+(n+1)+' \u2192 INVALID POSITION',{cls:'bad'}); done('Invalid position. For insertion, pos must be between 1 and n + 1 = '+(n+1)+'.','bad'); return; }
    F(A,1,'1 \u2264 '+pos+' \u2264 n + 1 = '+(n+1)+': valid',{});
    if(pos===1){ F(A,2,'pos = 1 \u2192 use INSERT_BEGIN',{}); insBeg(item); RESULT.text='Position 1: '+RESULT.text; return; }
    F(A,2,'pos \u2260 1, continue',{});
    var nn=mkNode(item), fl={id:nn, at:pos-1};
    F(A,3,'GETNODE: new node @'+N(nn).a+' with data '+item,{fl:fl,hl:hlo(nn,'new'),ptrs:{newNode:nn}});
    var p=M.head; F(A,4,'temp \u2190 head ('+v(p)+')',{fl:fl,hl:hlo(nn,'new',p,'cur'),ptrs:{newNode:nn,temp:p}});
    for(var i=0;i<pos-2;i++){ p=N(p).next; F(A,5,'move '+(i+1)+' of '+(pos-2)+': temp \u2190 temp.next ('+v(p)+')',{fl:fl,hl:hlo(nn,'new',p,'cur'),ptrs:{newNode:nn,temp:p},mv:1}); }
    if(pos-2===0) F(A,5,'pos \u2212 2 = 0 moves: temp stays at '+v(p),{fl:fl,hl:hlo(nn,'new',p,'cur'),ptrs:{newNode:nn,temp:p}});
    var succ=N(p).next;
    N(nn).next=succ; F(A,6,'newNode.next \u2190 temp.next ('+v(succ)+')',{fl:fl,hl:hlo(nn,'new',p,'cur'),ptrs:{newNode:nn,temp:p},he:[nn+':next'],lk:succ===null?0:1});
    if(t==='dll'){
      N(nn).prev=p; F(A,7,'newNode.prev \u2190 temp ('+v(p)+')',{fl:fl,hl:hlo(nn,'new',p,'cur'),ptrs:{newNode:nn,temp:p},he:[nn+':prev'],lk:1});
      if(succ!==null){ N(succ).prev=nn; F(A,8,'temp.next \u2260 NULL: temp.next.prev \u2190 newNode',{fl:fl,hl:hlo(nn,'new',p,'cur'),ptrs:{newNode:nn,temp:p},he:[succ+':prev'],lk:1}); }
      else F(A,8,'temp.next = NULL: inserting at the end, skip',{fl:fl,hl:hlo(nn,'new',p,'cur'),ptrs:{newNode:nn,temp:p}});
      N(p).next=nn; M.ord.splice(pos-1,0,nn); F(A,9,'temp.next \u2190 newNode',{hl:hlo(nn,'new',p,'cur'),ptrs:{newNode:nn,temp:p},he:[p+':next'],lk:1});
    } else {
      N(p).next=nn; M.ord.splice(pos-1,0,nn); F(A,7,'temp.next \u2190 newNode',{hl:hlo(nn,'new',p,'cur'),ptrs:{newNode:nn,temp:p},he:[p+':next'],lk:1});
      if(t==='sll') F(A,8,'exit',{hl:hlo(nn,'new')});
    }
    done('Inserted '+item+' at position '+pos+' after '+(pos-2)+' pointer move(s).');
  }

  /* ---- deletion at beginning ---- */
  function delBeg(A){
    A=A||'delBeg'; var t=TYPE;
    if(M.head===null){ F(A,1,'head = NULL \u2192 UNDERFLOW',{cls:'bad'}); done('Underflow! The list is empty.','bad'); return; }
    F(A,1,'head \u2260 NULL, continue',{});
    var h0=M.head, item=N(h0).v;
    if(t==='cll'){
      if(N(h0).next===h0){ freeNode(h0); M.head=null; F(A,2,'Only one node: FREE(head); head \u2190 NULL',{he:['head'],lk:1}); done('Deleted '+item+'. The list is now empty.'); return; }
      F(A,2,'More than one node, continue',{hl:hlo(h0,'del')});
      var last=M.head; F(A,3,'last \u2190 head',{hl:hlo(h0,'del'),ptrs:{last:last}});
      while(N(last).next!==M.head){ F(A,4,'last.next \u2260 head \u2192 move',{hl:hlo(h0,'del',last,'cur'),ptrs:{last:last}}); last=N(last).next; F(A,5,'last \u2190 last.next ('+v(last)+')',{hl:hlo(h0,'del',last,'cur'),ptrs:{last:last},mv:1}); }
      F(A,4,'last.next = head \u2192 last node is '+v(last),{hl:hlo(h0,'del',last,'cur'),ptrs:{last:last}});
      F(A,6,'temp \u2190 head ('+item+')',{hl:hlo(h0,'del',last,'cur'),ptrs:{last:last,temp:h0}});
      M.head=N(h0).next; F(A,7,'head \u2190 head.next ('+v(M.head)+')',{hl:hlo(h0,'del',last,'cur'),ptrs:{last:last,temp:h0},he:['head'],lk:1});
      N(last).next=M.head; F(A,8,'last.next \u2190 head',{hl:hlo(h0,'del',last,'cur'),ptrs:{last:last,temp:h0},he:[last+':next'],lk:1});
      freeNode(h0); F(A,9,'FREE(temp)',{hl:hlo(last,'cur'),ptrs:{last:last}});
      done('Deleted '+item+' from the beginning and kept the circle closed.'); return;
    }
    F(A,2,'temp \u2190 head ('+item+')',{hl:hlo(h0,'del'),ptrs:{temp:h0}});
    M.head=N(h0).next; F(A,3,'head \u2190 head.next ('+v(M.head)+')',{hl:hlo(h0,'del'),ptrs:{temp:h0},he:['head'],lk:1});
    if(t==='dll'){
      if(M.head!==null){ N(M.head).prev=null; F(A,4,'head \u2260 NULL: head.prev \u2190 NULL',{hl:hlo(h0,'del'),ptrs:{temp:h0},he:[],lk:1}); }
      else F(A,4,'head = NULL: list became empty',{hl:hlo(h0,'del'),ptrs:{temp:h0}});
      freeNode(h0); F(A,5,'FREE(temp)',{});
    } else { freeNode(h0); F(A,4,'FREE(temp)',{}); F(A,5,'exit',{}); }
    done('Deleted '+item+' from the beginning in O(1).');
  }

  /* ---- deletion at end ---- */
  function delEnd(){
    var A='delEnd', t=TYPE;
    if(M.head===null){ F(A,1,'head = NULL \u2192 UNDERFLOW',{cls:'bad'}); done('Underflow! The list is empty.','bad'); return; }
    F(A,1,'head \u2260 NULL, continue',{});
    if(t==='dll'){
      var p=M.head; F(A,2,'temp \u2190 head ('+v(p)+')',{hl:hlo(p,'cur'),ptrs:{temp:p}});
      var mv=0;
      while(N(p).next!==null){ F(A,3,'temp.next \u2260 NULL \u2192 move',{hl:hlo(p,'cur'),ptrs:{temp:p}}); p=N(p).next; mv++; F(A,4,'temp \u2190 temp.next ('+v(p)+')',{hl:hlo(p,'cur'),ptrs:{temp:p},mv:1}); }
      F(A,3,'temp.next = NULL \u2192 last node is '+v(p),{hl:hlo(p,'del'),ptrs:{temp:p}});
      var item=N(p).v;
      if(N(p).prev===null){ M.head=null; F(A,5,'temp.prev = NULL: it was the only node, head \u2190 NULL',{hl:hlo(p,'del'),ptrs:{temp:p},he:['head'],lk:1}); }
      else { var pr=N(p).prev; N(pr).next=null; F(A,6,'temp.prev.next \u2190 NULL ('+v(pr)+' becomes last)',{hl:hlo(p,'del',pr,'cur'),ptrs:{temp:p},he:[],lk:1}); }
      freeNode(p); F(A,7,'FREE(temp)',{});
      done('Deleted '+item+' from the end. The prev link let us stop at the last node itself.'); return;
    }
    var stop = t==='cll' ? M.head : null;
    if(N(M.head).next===(t==='cll'?M.head:null)){ var only=N(M.head).v; freeNode(M.head); M.head=null; F(A,2,'Only one node: FREE(head); head \u2190 NULL',{he:['head'],lk:1}); done('Deleted '+only+'. The list is now empty.'); return; }
    F(A,2,'More than one node, continue',{});
    var q=M.head; F(A,3,'temp \u2190 head ('+v(q)+')',{hl:hlo(q,'cur'),ptrs:{temp:q}});
    while(N(N(q).next).next!==stop){ F(A,4,'temp.next.next ('+v(N(N(q).next).next)+') \u2260 '+(t==='cll'?'head':'NULL')+' \u2192 move',{hl:hlo(q,'cur'),ptrs:{temp:q}}); q=N(q).next; F(A,5,'temp \u2190 temp.next ('+v(q)+')',{hl:hlo(q,'cur'),ptrs:{temp:q},mv:1}); }
    F(A,4,'temp.next.next = '+(t==='cll'?'head':'NULL')+' \u2192 temp is the second-last node',{hl:hlo(q,'cur'),ptrs:{temp:q}});
    var last=N(q).next, it=N(last).v;
    F(A,6,'last \u2190 temp.next ('+it+')',{hl:hlo(q,'cur',last,'del'),ptrs:{temp:q,last:last}});
    N(q).next = t==='cll' ? M.head : null;
    F(A,7,'temp.next \u2190 '+(t==='cll'?'head':'NULL'),{hl:hlo(q,'cur',last,'del'),ptrs:{temp:q,last:last},he:t==='cll'?[q+':next']:[],lk:1});
    freeNode(last); F(A,8,'FREE(last)',{hl:hlo(q,'cur'),ptrs:{temp:q}});
    done('Deleted '+it+' from the end. We had to stop at the second-last node.');
  }

  /* ---- deletion at position ---- */
  function delPos(pos){
    var A='delPos', t=TYPE, n=M.ord.length;
    if(M.head===null){ F(A,1,'head = NULL \u2192 UNDERFLOW',{cls:'bad'}); done('Underflow! The list is empty.','bad'); return; }
    F(A,1,'head \u2260 NULL, continue',{});
    if(pos<1 || pos>n){ F(A,2,'pos = '+pos+' is outside 1 \u2026 '+n+' \u2192 INVALID POSITION',{cls:'bad'}); done('Invalid position. For deletion, pos must be between 1 and n = '+n+'.','bad'); return; }
    F(A,2,'1 \u2264 '+pos+' \u2264 n = '+n+': valid',{});
    if(pos===1){ F(A,3,'pos = 1 \u2192 use DELETE_BEGIN',{}); delBeg(); RESULT.text='Position 1: '+RESULT.text; return; }
    F(A,3,'pos \u2260 1, continue',{});
    var p=M.head; F(A,4,'temp \u2190 head ('+v(p)+')',{hl:hlo(p,'cur'),ptrs:{temp:p}});
    var times = t==='dll' ? pos-1 : pos-2;
    for(var i=0;i<times;i++){ p=N(p).next; F(A,5,'move '+(i+1)+' of '+times+': temp \u2190 temp.next ('+v(p)+')',{hl:hlo(p,'cur'),ptrs:{temp:p},mv:1}); }
    if(times===0) F(A,5,'0 moves needed: temp stays at '+v(p),{hl:hlo(p,'cur'),ptrs:{temp:p}});
    if(t==='dll'){
      var item=N(p).v, pr=N(p).prev, nx=N(p).next;
      N(pr).next=nx; F(A,6,'temp.prev.next \u2190 temp.next ('+v(pr)+' \u2192 '+v(nx)+')',{hl:hlo(p,'del'),ptrs:{temp:p},he:[pr+':next'],lk:1});
      if(nx!==null){ N(nx).prev=pr; F(A,7,'temp.next.prev \u2190 temp.prev ('+v(nx)+' \u2190 '+v(pr)+')',{hl:hlo(p,'del'),ptrs:{temp:p},he:[nx+':prev'],lk:1}); }
      else F(A,7,'temp.next = NULL: deleting the last node, skip',{hl:hlo(p,'del'),ptrs:{temp:p}});
      freeNode(p); F(A,8,'FREE(temp)',{});
      done('Deleted '+item+' at position '+pos+' by joining its two neighbours (2 links).'); return;
    }
    var tg=N(p).next, it=N(tg).v;
    F(A,6,'target \u2190 temp.next ('+it+')',{hl:hlo(p,'cur',tg,'del'),ptrs:{temp:p,target:tg}});
    N(p).next=N(tg).next; F(A,7,'temp.next \u2190 target.next ('+v(N(tg).next)+'): target bypassed',{hl:hlo(p,'cur',tg,'del'),ptrs:{temp:p,target:tg},he:[p+':next'],lk:1});
    freeNode(tg); F(A,8,'FREE(target)',{hl:hlo(p,'cur'),ptrs:{temp:p}});
    done('Deleted '+it+' at position '+pos+'.');
  }

  /* ---- search ---- */
  function search(key){
    var A='search', t=TYPE, seen={};
    function H(cur, cls){ var r=cl(seen); if(cur!==null) r[cur]=cls||'cur'; return r; }
    if(t==='cll'){
      if(M.head===null){ F(A,1,'head = NULL \u2192 return \u22121',{cls:'bad'}); done('The list is empty: '+key+' not found.','bad'); return; }
      F(A,1,'head \u2260 NULL, continue',{});
      var p=M.head, pos=1; F(A,2,'temp \u2190 head; pos \u2190 1',{hl:H(p),ptrs:{temp:p}});
      do{
        F(A,3,'do: visit node at position '+pos,{hl:H(p),ptrs:{temp:p}});
        if(N(p).v===key){ F(A,4,'temp.data = '+key+' \u2192 FOUND at position '+pos,{hl:H(p,'found'),ptrs:{temp:p},cls:'ok'}); done('Found '+key+' at position '+pos+' after '+pos+' comparison(s).'); return; }
        F(A,4,N(p).v+' \u2260 '+key,{hl:H(p),ptrs:{temp:p}});
        seen[p]='seen'; p=N(p).next; pos++;
        F(A,5,'temp \u2190 temp.next ('+v(p)+'); pos \u2190 '+pos,{hl:H(p),ptrs:{temp:p},mv:1});
        F(A,6,p===M.head?'temp = head \u2192 full circle, stop':'temp \u2260 head \u2192 repeat',{hl:H(p),ptrs:{temp:p}});
      } while(p!==M.head);
      F(A,7,'return \u22121 (not found)',{hl:H(null),cls:'bad'}); done(key+' is not in the list ('+(pos-1)+' comparisons).','bad'); return;
    }
    var q=M.head, ps=1; F(A,1,'temp \u2190 head; pos \u2190 1',{hl:H(q),ptrs:{temp:q}});
    while(q!==null){
      F(A,2,'temp \u2260 NULL',{hl:H(q),ptrs:{temp:q}});
      if(N(q).v===key){ F(A,3,'temp.data = '+key+' \u2192 FOUND at position '+ps,{hl:H(q,'found'),ptrs:{temp:q},cls:'ok'}); done('Found '+key+' at position '+ps+' after '+ps+' comparison(s).'); return; }
      F(A,3,N(q).v+' \u2260 '+key,{hl:H(q),ptrs:{temp:q}});
      seen[q]='seen'; q=N(q).next; F(A,4,'temp \u2190 temp.next ('+v(q)+')',{hl:H(q),ptrs:{temp:q},mv:1});
      ps++; F(A,5,'pos \u2190 '+ps,{hl:H(q),ptrs:{temp:q}});
    }
    F(A,2,'temp = NULL \u2192 end of list',{hl:H(null)});
    F(A,6,'return \u22121 (not found)',{hl:H(null),cls:'bad'}); done(key+' is not in the list ('+(ps-1)+' comparisons).','bad');
  }

  /* ---- traversal ---- */
  function trav(){
    var A='trav', t=TYPE, seen={}, out=[];
    function H(cur){ var r=cl(seen); if(cur!==null && cur!==undefined) r[cur]='cur'; return r; }
    if(t==='sll'){
      var p=M.head; F(A,1,'temp \u2190 head ('+v(p)+')',{hl:H(p),ptrs:{temp:p}});
      while(p!==null){ F(A,2,'temp \u2260 NULL',{hl:H(p),ptrs:{temp:p}}); out.push(N(p).v); F(A,3,'PROCESS: '+N(p).v,{hl:H(p),ptrs:{temp:p}}); seen[p]='found'; p=N(p).next; F(A,4,'temp \u2190 temp.next ('+v(p)+')',{hl:H(p),ptrs:{temp:p},mv:1}); }
      F(A,2,'temp = NULL \u2192 stop',{hl:H(null)}); F(A,5,'exit',{hl:H(null)});
      done(out.length? 'Visited: '+out.join(' \u2192 ')+' \u2192 NULL' : 'The list is empty: nothing to visit.', out.length?'ok':'bad'); return;
    }
    if(M.head===null){ F(A,1,'head = NULL \u2192 EMPTY',{cls:'bad'}); done('The list is empty: nothing to visit.','bad'); return; }
    F(A,1,'head \u2260 NULL, continue',{});
    if(t==='cll'){
      var c=M.head; F(A,2,'temp \u2190 head ('+v(c)+')',{hl:H(c),ptrs:{temp:c}});
      do{ F(A,3,'do:',{hl:H(c),ptrs:{temp:c}}); out.push(N(c).v); F(A,4,'PROCESS: '+N(c).v,{hl:H(c),ptrs:{temp:c}}); seen[c]='found'; c=N(c).next; F(A,5,'temp \u2190 temp.next ('+v(c)+')',{hl:H(c),ptrs:{temp:c},mv:1}); F(A,6,c===M.head?'temp = head \u2192 stop':'temp \u2260 head \u2192 repeat',{hl:H(c),ptrs:{temp:c}}); } while(c!==M.head);
      done('Visited: '+out.join(' \u2192 ')+' \u2192 (back to '+N(M.head).v+')'); return;
    }
    var d=M.head, last=null; F(A,2,'temp \u2190 head ('+v(d)+')',{hl:H(d),ptrs:{temp:d}});
    while(d!==null){ F(A,3,'temp \u2260 NULL (forward)',{hl:H(d),ptrs:{temp:d}}); out.push(N(d).v); last=d; F(A,4,'PROCESS: '+N(d).v+'; last \u2190 temp',{hl:H(d),ptrs:{temp:d,last:last}}); seen[d]='found'; d=N(d).next; F(A,5,'temp \u2190 temp.next ('+v(d)+')',{hl:H(d),ptrs:{temp:d,last:last},mv:1}); }
    F(A,3,'temp = NULL \u2192 forward pass done',{hl:H(null),ptrs:{last:last}});
    seen={}; var back=[]; d=last; F(A,6,'temp \u2190 last ('+v(d)+')',{hl:H(d),ptrs:{temp:d}});
    while(d!==null){ F(A,7,'temp \u2260 NULL (backward)',{hl:H(d),ptrs:{temp:d}}); back.push(N(d).v); F(A,8,'PROCESS: '+N(d).v,{hl:H(d),ptrs:{temp:d}}); seen[d]='found'; d=N(d).prev; F(A,9,'temp \u2190 temp.prev ('+v(d)+')',{hl:H(d),ptrs:{temp:d},mv:1}); }
    F(A,7,'temp = NULL \u2192 stop',{hl:H(null)});
    done('Forward: '+out.join(' \u21c4 ')+'   |   Backward: '+back.join(' \u21c4 '));
  }

  /* ---------------- player ---------------- */
  var svgV=$('lv-svg');
  function pseudo(alg, line){
    var pc=$('lv-pc'); pc.innerHTML='';
    var lines=ALG[TYPE][alg]||[];
    lines.forEach(function(s,i){ var d=el('div', i===line && line>0 ? 'on' : ''); d.textContent=s; pc.appendChild(d); });
  }
  function log(s, cls){ var lg=$('lv-log'); var d=el('div',cls||''); d.textContent=s; lg.appendChild(d); lg.scrollTop=lg.scrollHeight; }
  function msg(s, cls){ var m=$('lv-msg'); m.textContent=s; m.className='msg '+(cls||''); }
  function renderModel(extra){ extra=extra||{}; drawList(svgV, TYPE, {nodes:M.nodes, head:M.head, ord:M.ord, fl:extra.fl||null, hl:extra.hl||{}, ptrs:extra.ptrs||{}, he:extra.he||[]}); $('lv-n').textContent=M.ord.length; }
  function wait(){
    if($('lv-stepmode').checked){ return new Promise(function(r){ stepResolve=r; }); }
    return sleep(parseInt($('lv-speed').value,10));
  }
  $('lv-step').addEventListener('click', function(){ if(stepResolve){ var r=stepResolve; stepResolve=null; r(); } });
  $('lv-stepmode').addEventListener('change', function(){ $('lv-step').style.display=this.checked?'':'none'; if(!this.checked && stepResolve){ var r=stepResolve; stepResolve=null; r(); } });
  function setBusy(b){ busy=b; each(root.querySelectorAll('#ll-s3 [data-op], #lv-rand, #lv-reset'), function(x){ x.disabled=b; }); each($('lv-type').children, function(x){ x.disabled=b; }); }

  async function run(op){
    if(busy) return;
    var val=parseInt($('lv-val').value,10), pos=parseInt($('lv-pos').value,10);
    if((op.indexOf('ins')===0 || op==='search') && isNaN(val)){ msg('Enter a whole-number value.','bad'); return; }
    if(op.indexOf('ins')===0 && (val>999 || val<-99)){ msg('Please use values between \u221299 and 999 so they fit in the node.','bad'); return; }
    if((op==='insPos'||op==='delPos') && isNaN(pos)){ msg('Enter a whole-number position.','bad'); return; }
    if(op.indexOf('ins')===0 && M.ord.length>=MAXN){ msg('The visualizer shows at most '+MAXN+' nodes. (A real linked list has no fixed limit: it grows until memory runs out.)','bad'); return; }
    var saved=cl(M);
    frames=[]; RESULT=null;
    F(op,0,'',{});
    if(op==='insBeg') insBeg(val); else if(op==='insEnd') insEnd(val); else if(op==='insPos') insPos(val,pos);
    else if(op==='delBeg') delBeg(); else if(op==='delEnd') delEnd(); else if(op==='delPos') delPos(pos);
    else if(op==='search') search(val); else trav();
    var finalM=M;
    setBusy(true); $('lv-log').innerHTML=''; msg('Running\u2026','');
    var title={insBeg:'INSERT AT BEGINNING '+val, insEnd:'INSERT AT END '+val, insPos:'INSERT '+val+' AT POSITION '+pos, delBeg:'DELETE AT BEGINNING', delEnd:'DELETE AT END', delPos:'DELETE AT POSITION '+pos, search:'SEARCH '+val, trav:'TRAVERSE'}[op];
    log(title+'   ['+TYPE.toUpperCase()+', n = '+saved.ord.length+']','hd');
    var moves=0, links=0;
    $('lv-moves').textContent='0'; $('lv-links').textContent='0';
    for(var i=1;i<frames.length;i++){
      var f=frames[i];
      M=f.m; moves+=f.mv; links+=f.lk;
      pseudo(f.alg, f.line);
      renderModel({fl:f.fl, hl:f.hl, ptrs:f.ptrs, he:f.he});
      log(f.log, f.cls);
      $('lv-moves').textContent=moves; $('lv-links').textContent=links;
      await wait();
    }
    M=finalM; renderModel();
    if(RESULT) msg(RESULT.text, RESULT.cls);
    setBusy(false);
  }
  each(root.querySelectorAll('#ll-s3 [data-op]'), function(b){ b.addEventListener('click', function(){ run(b.getAttribute('data-op')); }); });

  function valuesNow(){ return M ? M.ord.map(function(id){ return M.nodes[id].v; }) : START.slice(); }
  function rebuild(vals){ ADDRS={}; M=buildModel(TYPE, vals); renderModel(); pseudo('insPos',-1); }
  each($('lv-type').children, function(b){
    b.addEventListener('click', function(){
      if(busy) return;
      each($('lv-type').children, function(x){ x.classList.toggle('on', x===b); });
      var vals=valuesNow(); TYPE=b.getAttribute('data-t'); rebuild(vals);
      $('lv-log').innerHTML=''; msg('Switched to a '+{sll:'singly',dll:'doubly',cll:'circular'}[TYPE]+' linked list with the same values.','');
    });
  });
  $('lv-reset').addEventListener('click', function(){ rebuild(START.slice()); $('lv-log').innerHTML=''; $('lv-moves').textContent='0'; $('lv-links').textContent='0'; msg('List reset to 10 \u2192 20 \u2192 30 \u2192 40.',''); });
  $('lv-rand').addEventListener('click', function(){
    var n=3+Math.floor(Math.random()*3), vals=[];
    while(vals.length<n){ var x=5+Math.floor(Math.random()*95); if(vals.indexOf(x)<0) vals.push(x); }
    rebuild(vals); $('lv-log').innerHTML=''; msg('New random list with '+n+' nodes.','');
  });
  rebuild(START.slice());

  /* =================================================================
     MEMORY & POINTER EXPLORER
     ================================================================= */
  var ML={t:'sll', cells:[], vals:[], busy:false};
  var MC=6, MR=3, CW=148, CH=74, CG=14, MX=12, MY=58;
  function mlAddr(i){ return 2000+i*48; }
  function mlParse(){
    var vals=$('ml-vals').value.split(/[,\s]+/).filter(function(s){return s!=='';}).map(function(s){ return parseInt(s,10); }).filter(function(x){ return !isNaN(x); });
    if(vals.length===0) vals=[10,20,30];
    return vals.slice(0,6).map(function(x){ return Math.max(-99, Math.min(999, x)); });
  }
  function mlAlloc(){
    ML.vals=mlParse();
    var free=[]; for(var i=0;i<MC*MR;i++) free.push(i);
    for(var k=free.length-1;k>0;k--){ var j=Math.floor(Math.random()*(k+1)); var tmp=free[k]; free[k]=free[j]; free[j]=tmp; }
    ML.cells=free.slice(0, ML.vals.length);
  }
  function mlDraw(active){
    var svg=$('ml-svg'); while(svg.firstChild) svg.removeChild(svg.firstChild);
    var W=MX*2+MC*CW+(MC-1)*CG, H=MY+MR*CH+(MR-1)*CG+16;
    svg.setAttribute('viewBox','0 0 '+W+' '+H);
    var uid='mlm'+(++UID), defs=S('defs',{},svg);
    [['k',C.ink],['b',C.blue],['o',C.acc]].forEach(function(p){ var m=S('marker',{id:uid+p[0],viewBox:'0 0 10 10',refX:9,refY:5,markerWidth:7,markerHeight:7,orient:'auto-start-reverse'},defs); S('path',{d:'M0,0 L10,5 L0,10 z',fill:p[1]},m); });
    function cxy(cell){ return {x:MX+(cell%MC)*(CW+CG), y:MY+Math.floor(cell/MC)*(CH+CG)}; }
    var n=ML.vals.length, t=ML.t;
    var occ={}; ML.cells.forEach(function(c,i){ occ[c]=i; });
    // memory cells
    for(var c=0;c<MC*MR;c++){
      var p=cxy(c); var used=occ[c]!==undefined;
      S('rect',{x:p.x,y:p.y,width:CW,height:CH,rx:8,fill:used?'var(--theme-surface)':'var(--theme-soft)',stroke:used?C.ink:C.line,'stroke-width':used?1.8:1,'stroke-dasharray':used?null:'4 3'},svg);
      TX(svg,p.x+6,p.y+13,String(mlAddr(c)),{'font-size':10.5,fill:used?C.acc:'var(--theme-muted)','font-family':'var(--font-code)','font-weight':600});
      if(!used) TX(svg,p.x+CW/2,p.y+CH/2+6,'free',{'text-anchor':'middle','font-size':12,fill:'var(--theme-muted)','font-family':'var(--font-code)'});
    }
    var lay=S('g',{},svg), top=S('g',{},svg);
    function nextOf(i){ return i<n-1 ? i+1 : (t==='cll'?0:-1); }
    function prevOf(i){ return t==='dll' && i>0 ? i-1 : -1; }
    var fw = t==='dll' ? [40,68,40] : [0,80,68];
    ML.cells.forEach(function(cell,i){
      var p=cxy(cell), bx=p.x+(CW-(fw[0]+fw[1]+fw[2]))/2, by=p.y+22, bh=40;
      var isA = active===i;
      var g2=S('g',{},top);
      S('rect',{x:bx,y:by,width:fw[0]+fw[1]+fw[2],height:bh,rx:5,fill:isA?'var(--theme-accent-2)':'var(--theme-surface)',stroke:C.ink,'stroke-width':1.8},g2);
      var x1=bx+fw[0], x2=x1+fw[1];
      if(fw[0]) S('line',{x1:x1,y1:by,x2:x1,y2:by+bh,stroke:C.ink,'stroke-width':1.2},g2);
      S('line',{x1:x2,y1:by,x2:x2,y2:by+bh,stroke:C.ink,'stroke-width':1.2},g2);
      TX(g2,(x1+x2)/2,by+bh/2+6,String(ML.vals[i]),{'text-anchor':'middle','font-size':16,'font-family':'var(--font-code)','font-weight':600,fill:C.ink});
      var nx=nextOf(i), pv=prevOf(i);
      TX(g2,(x2+bx+fw[0]+fw[1]+fw[2])/2,by+bh/2+4,nx<0?'NULL':String(mlAddr(ML.cells[nx])),{'text-anchor':'middle','font-size':10,'font-family':'var(--font-code)',fill:nx<0?C.ink2:C.ink});
      if(fw[0]) TX(g2,bx+fw[0]/2,by+bh/2+4,pv<0?'NULL':String(mlAddr(ML.cells[pv])),{'text-anchor':'middle','font-size':10,'font-family':'var(--font-code)',fill:pv<0?C.ink2:C.blue});
      // arrows
      function arrow(fromX, fromY, toCell, kind, bend){
        var q=cxy(toCell), tx=q.x+CW/2, ty=q.y+22;
        if(Math.abs(q.y-p.y)<1){ ty=q.y+22+20; tx = q.x > p.x ? q.x+ (CW-(fw[0]+fw[1]+fw[2]))/2 : q.x+CW-(CW-(fw[0]+fw[1]+fw[2]))/2; }
        else if(q.y<p.y){ ty=q.y+22+40; }
        var mx=(fromX+tx)/2, my=(fromY+ty)/2, dx=tx-fromX, dy=ty-fromY, L=Math.sqrt(dx*dx+dy*dy)||1;
        var cx=mx - dy/L*bend, cy=my + dx/L*bend;
        var hot = active===i && kind==='k';
        S('path',{d:'M'+fromX+','+fromY+' Q'+cx+','+cy+' '+tx+','+ty,fill:'none',stroke:hot?C.acc:(kind==='b'?C.blue:C.ink),'stroke-width':hot?2.6:1.5,'stroke-dasharray':kind==='b'?'5 4':null,'marker-end':'url(#'+uid+(hot?'o':kind)+')',opacity:0.9},lay);
      }
      if(nx>=0) arrow(x2+fw[2]/2, by+bh/2, ML.cells[nx], 'k', 30);
      if(pv>=0) arrow(bx+fw[0]/2, by+bh, ML.cells[pv], 'b', -30);
    });
    // head
    S('rect',{x:MX,y:10,width:120,height:30,rx:7,fill:C.ink},top);
    TX(top,MX+60,30,'head = '+(n?mlAddr(ML.cells[0]):'NULL'),{'text-anchor':'middle','font-size':12,fill:'var(--theme-surface)','font-family':'var(--font-code)','font-weight':600});
    if(n){ var h0=cxy(ML.cells[0]); S('path',{d:'M'+(MX+120)+',25 Q'+(h0.x+CW/2)+',20 '+(h0.x+CW/2)+','+(h0.y+22),fill:'none',stroke:active===-1?C.acc:C.ink,'stroke-width':active===-1?2.6:1.5,'marker-end':'url(#'+uid+(active===-1?'o':'k')+')'},lay); }
    $('ml-cap').textContent={sll:'Singly: each node = [ data | address of next node ].',dll:'Doubly: each node = [ address of previous | data | address of next ]. Dashed blue arrows are prev links.',cll:'Circular: like singly, but the last node stores the address of the first node instead of NULL.'}[t];
    mlTable(active);
  }
  function mlTable(active){
    var tb=$('ml-table'), n=ML.vals.length, t=ML.t;
    var h='<tr><th>Order</th><th>Address</th>'+(t==='dll'?'<th>prev</th>':'')+'<th>data</th><th>next</th></tr>';
    for(var i=0;i<n;i++){
      var nx = i<n-1 ? mlAddr(ML.cells[i+1]) : (t==='cll' ? mlAddr(ML.cells[0])+' (head)' : 'NULL');
      var pv = t==='dll' ? (i>0 ? mlAddr(ML.cells[i-1]) : 'NULL') : null;
      h+='<tr'+(active===i?' class="on"':'')+'><td>'+(i+1)+(i===0?' (head)':'')+'</td><td>'+mlAddr(ML.cells[i])+'</td>'+(t==='dll'?'<td>'+pv+'</td>':'')+'<td>'+ML.vals[i]+'</td><td>'+nx+'</td></tr>';
    }
    tb.innerHTML=h;
  }
  each($('ml-type').children, function(b){
    b.addEventListener('click', function(){ if(ML.busy) return; each($('ml-type').children, function(x){ x.classList.toggle('on', x===b); }); ML.t=b.getAttribute('data-t'); ML.vals=mlParse(); if(ML.cells.length!==ML.vals.length) mlAlloc(); mlDraw(); });
  });
  $('ml-shuffle').addEventListener('click', function(){ if(ML.busy) return; mlAlloc(); mlDraw(); $('ml-msg').textContent='Memory re-allocated: same list, same order, completely different addresses. The order comes from the links, not from where the nodes sit.'; $('ml-msg').className='msg'; });
  $('ml-vals').addEventListener('change', function(){ if(ML.busy) return; mlAlloc(); mlDraw(); });
  $('ml-follow').addEventListener('click', async function(){
    if(ML.busy) return; ML.busy=true; this.disabled=true;
    var n=ML.vals.length, m=$('ml-msg'), path=['head = '+mlAddr(ML.cells[0])];
    m.className='msg'; mlDraw(-1); m.textContent=path.join('  \u2192  '); await sleep(900);
    var rounds = ML.t==='cll' ? n+1 : n;
    for(var k=0;k<rounds;k++){
      var i=k%n; mlDraw(i);
      var nx = i<n-1 ? mlAddr(ML.cells[i+1]) : (ML.t==='cll' ? mlAddr(ML.cells[0]) : 'NULL');
      path.push('['+mlAddr(ML.cells[i])+'] data '+ML.vals[i]+', next = '+nx);
      if(k===n && ML.t==='cll') path[path.length-1]='['+mlAddr(ML.cells[0])+'] back at head: stop';
      m.textContent=path.join('  \u2192  '); await sleep(1000);
    }
    if(ML.t==='dll'){ path.push('\u2026and prev links lead back the other way'); m.textContent=path.join('  \u2192  '); }
    if(ML.t!=='cll') { path.push('NULL: end of list'); m.textContent=path.join('  \u2192  '); }
    mlDraw(); m.className='msg ok'; ML.busy=false; this.disabled=false;
  });
  mlAlloc(); mlDraw();
})();
