/* QUEUE: labs, visualisers and figures for this lesson (runs before the teacher engine). */
(function(){
  var root = document.getElementById('dsa-qu');
  if(!root) return;
  function $(id){ return document.getElementById(id); }
  function el(tag, cls, html){ var e=document.createElement(tag); if(cls) e.className=cls; if(html!==undefined) e.innerHTML=html; return e; }
  function sleep(ms){ return new Promise(function(r){ setTimeout(r, ms); }); }
  function each(list, fn){ Array.prototype.forEach.call(list, fn); }
  function cl(o){ return JSON.parse(JSON.stringify(o)); }
  var ALG = {"sq": {"enq": ["ALGORITHM ENQUEUE(Q, front, rear, MAX, item)       // simple queue", "1. if rear = MAX \u2212 1: print \"OVERFLOW\"; exit", "2. if front = \u22121: front \u2190 0    // inserting the first element", "3. rear \u2190 rear + 1", "4. Q[rear] \u2190 item"], "deq": ["ALGORITHM DEQUEUE(Q, front, rear)                  // simple queue", "1. if front = \u22121: print \"UNDERFLOW\"; exit", "2. item \u2190 Q[front]", "3. if front = rear: front \u2190 \u22121; rear \u2190 \u22121    // queue became empty", "4. else: front \u2190 front + 1", "5. return item"], "peek": ["ALGORITHM PEEK(Q, front)                           // simple queue", "1. if front = \u22121: print \"QUEUE EMPTY\"; exit", "2. return Q[front]"], "isEmpty": ["ALGORITHM IS_EMPTY(front)                          // simple queue", "1. if front = \u22121: return TRUE", "2. else: return FALSE"], "isFull": ["ALGORITHM IS_FULL(rear, MAX)                        // simple queue", "1. if rear = MAX \u2212 1: return TRUE", "2. else: return FALSE"], "display": ["ALGORITHM DISPLAY(Q, front, rear)                  // simple queue", "1. if front = \u22121: print \"QUEUE EMPTY\"; exit", "2. i \u2190 front", "3. while i \u2264 rear:", "4.     print Q[i]", "5.     i \u2190 i + 1"]}, "cq": {"enq": ["ALGORITHM ENQUEUE_CQ(Q, front, rear, MAX, item)    // circular queue", "1. if (rear + 1) mod MAX = front: print \"OVERFLOW\"; exit", "2. if front = \u22121: front \u2190 0    // inserting the first element", "3. rear \u2190 (rear + 1) mod MAX    // wrap around", "4. Q[rear] \u2190 item"], "deq": ["ALGORITHM DEQUEUE_CQ(Q, front, rear, MAX)          // circular queue", "1. if front = \u22121: print \"UNDERFLOW\"; exit", "2. item \u2190 Q[front]", "3. if front = rear: front \u2190 \u22121; rear \u2190 \u22121    // queue became empty", "4. else: front \u2190 (front + 1) mod MAX    // wrap around", "5. return item"], "peek": ["ALGORITHM PEEK_CQ(Q, front)                        // circular queue", "1. if front = \u22121: print \"QUEUE EMPTY\"; exit", "2. return Q[front]"], "isEmpty": ["ALGORITHM IS_EMPTY_CQ(front)                       // circular queue", "1. if front = \u22121: return TRUE", "2. else: return FALSE"], "isFull": ["ALGORITHM IS_FULL_CQ(front, rear, MAX)             // circular queue", "1. if (rear + 1) mod MAX = front: return TRUE", "2. else: return FALSE"], "display": ["ALGORITHM DISPLAY_CQ(Q, front, rear, MAX)          // circular queue", "1. if front = \u22121: print \"QUEUE EMPTY\"; exit", "2. i \u2190 front", "3. repeat:", "4.     print Q[i]", "5.     if i = rear: exit", "6.     i \u2190 (i + 1) mod MAX"]}, "dq": {"insFront": ["ALGORITHM INSERT_FRONT(Q, front, rear, MAX, item)  // deque", "1. if (rear + 1) mod MAX = front: print \"OVERFLOW\"; exit", "2. if front = \u22121: front \u2190 0; rear \u2190 0    // first element", "3. else: front \u2190 (front \u2212 1 + MAX) mod MAX    // step back", "4. Q[front] \u2190 item"], "insRear": ["ALGORITHM INSERT_REAR(Q, front, rear, MAX, item)   // deque", "1. if (rear + 1) mod MAX = front: print \"OVERFLOW\"; exit", "2. if front = \u22121: front \u2190 0; rear \u2190 0    // first element", "3. else: rear \u2190 (rear + 1) mod MAX", "4. Q[rear] \u2190 item"], "delFront": ["ALGORITHM DELETE_FRONT(Q, front, rear, MAX)        // deque", "1. if front = \u22121: print \"UNDERFLOW\"; exit", "2. item \u2190 Q[front]", "3. if front = rear: front \u2190 \u22121; rear \u2190 \u22121", "4. else: front \u2190 (front + 1) mod MAX", "5. return item"], "delRear": ["ALGORITHM DELETE_REAR(Q, front, rear, MAX)         // deque", "1. if front = \u22121: print \"UNDERFLOW\"; exit", "2. item \u2190 Q[rear]", "3. if front = rear: front \u2190 \u22121; rear \u2190 \u22121", "4. else: rear \u2190 (rear \u2212 1 + MAX) mod MAX    // step back", "5. return item"], "isEmpty": ["ALGORITHM IS_EMPTY_DQ(front)                       // deque", "1. if front = \u22121: return TRUE", "2. else: return FALSE"], "isFull": ["ALGORITHM IS_FULL_DQ(front, rear, MAX)             // deque", "1. if (rear + 1) mod MAX = front: return TRUE", "2. else: return FALSE"], "display": ["ALGORITHM DISPLAY_DQ(Q, front, rear, MAX)          // deque", "1. if front = \u22121: print \"DEQUE EMPTY\"; exit", "2. i \u2190 front", "3. repeat:", "4.     print Q[i]", "5.     if i = rear: exit", "6.     i \u2190 (i + 1) mod MAX"]}};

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
     SVG QUEUE RENDERER
     st = {k:'sq'|'cq'|'dq', A:[MAX], front, rear, hl:{i:cls}, fly:{v,i,out,label},
           hotF, hotR, arrows, isStatic}
     ================================================================= */
  var NS='http://www.w3.org/2000/svg', UID=0;
  var C={ink:'var(--theme-dark)', ink2:'var(--theme-muted)', acc:'var(--theme-pen)', teal:'var(--theme-ok)', line:'var(--theme-line)'};
  var FILL={cur:'var(--theme-accent-2)', 'new':'var(--theme-ok-bg)', del:'var(--theme-bad-bg)', seen:'var(--theme-ok-edge)'};
  var MONO='var(--font-code)';
  function S(tag, at, par){ var e=document.createElementNS(NS, tag); for(var k in at){ var v=at[k]; if(v===null || v===undefined) continue; if((k==='fill'||k==='stroke'||k==='font-family') && String(v).indexOf('var(')===0) e.style.setProperty(k, v); else e.setAttribute(k, v); } if(par) par.appendChild(e); return e; }
  function TX(par, x, y, s, at){ at=at||{}; at.x=x; at.y=y; var e=S('text', at, par); e.textContent=s; return e; }
  function occupied(st){
    var MAX=st.A.length, occ={};
    if(st.front===-1) return occ;
    if(st.k==='sq'){ for(var i=st.front;i<=st.rear;i++) occ[i]=1; return occ; }
    var j=st.front; for(var c=0;c<MAX;c++){ occ[j]=1; if(j===st.rear) break; j=(j+1)%MAX; }
    return occ;
  }
  function tag(par, x, y, label, color, hot, dir){
    var tw=12+label.length*7.2;
    S('rect',{x:x-tw/2,y:y,width:tw,height:18,rx:9,fill:color,stroke:hot?'var(--theme-accent)':null,'stroke-width':hot?3:null},par);
    TX(par,x,y+13,label,{'text-anchor':'middle','font-size':11,fill:'var(--theme-surface)','font-family':MONO,'font-weight':600});
    if(dir==='down') S('path',{d:'M'+(x-5)+','+(y+18)+' L'+x+','+(y+25)+' L'+(x+5)+','+(y+18)+' z',fill:color},par);
    if(dir==='up') S('path',{d:'M'+(x-5)+','+y+' L'+x+','+(y-7)+' L'+(x+5)+','+y+' z',fill:color},par);
  }
  function drawQ(svg, st){
    while(svg.firstChild) svg.removeChild(svg.firstChild);
    var uid='qm'+(++UID), defs=S('defs',{},svg);
    [['k',C.ink],['o',C.acc],['t',C.teal]].forEach(function(p){ var m=S('marker',{id:uid+p[0],viewBox:'0 0 10 10',refX:9,refY:5,markerWidth:7,markerHeight:7,orient:'auto-start-reverse'},defs); S('path',{d:'M0,0 L10,5 L0,10 z',fill:p[1]},m); });
    var MAX=st.A.length, occ=occupied(st), hl=st.hl||{}, W=st.arrows?520:420;
    var ring = st.k!=='sq';
    var y=8;
    function cellFill(i){ return FILL[hl[i]] || (occ[i] ? 'var(--theme-surface)' : 'none'); }
    function cellStroke(i){ return (occ[i]||hl[i]) ? C.ink : C.line; }
    function cellVal(i){ return (occ[i]||hl[i]) && st.A[i]!==null && st.A[i]!==undefined ? String(st.A[i]) : ''; }
    /* ---- ring ---- */
    if(ring){
      var R=100, cx=W/2, cy=y+150, bw=58, bh=36;
      S('circle',{cx:cx,cy:cy,r:R,fill:'none',stroke:C.line,'stroke-width':1.5,'stroke-dasharray':'3 5'},svg);
      // direction arc
      var r2=44;
      S('path',{d:'M'+(cx)+','+(cy-r2)+' A'+r2+','+r2+' 0 1 1 '+(cx-r2*Math.sin(0.9))+','+(cy-r2*Math.cos(0.9)),fill:'none',stroke:C.ink2,'stroke-width':1.6,'marker-end':'url(#'+uid+'k)'},svg);
      TX(svg,cx,cy-2,'(i + 1)',{'text-anchor':'middle','font-size':10.5,fill:C.ink2,'font-family':MONO});
      TX(svg,cx,cy+12,'mod '+MAX,{'text-anchor':'middle','font-size':10.5,fill:C.ink2,'font-family':MONO});
      var tagsAt={};
      for(var i=0;i<MAX;i++){
        var a=-Math.PI/2 + i*2*Math.PI/MAX, bx=cx+R*Math.cos(a), by=cy+R*Math.sin(a);
        S('rect',{x:bx-bw/2,y:by-bh/2,width:bw,height:bh,rx:7,fill:cellFill(i)==='none'?'var(--theme-soft)':cellFill(i),stroke:cellStroke(i),'stroke-width':occ[i]?1.8:1,'stroke-dasharray':occ[i]||hl[i]?null:'4 3'},svg);
        TX(svg,bx,by+6,cellVal(i),{'text-anchor':'middle','font-size':15,'font-family':MONO,'font-weight':500,fill:C.ink});
        var ix=cx+(R-36)*Math.cos(a), iy=cy+(R-36)*Math.sin(a);
        TX(svg,ix,iy+4,'['+i+']',{'text-anchor':'middle','font-size':10,'font-family':MONO,fill:C.acc});
        var lbl=[];
        if(st.front===i) lbl.push(['front',C.teal,st.hotF]);
        if(st.rear===i) lbl.push(['rear',C.acc,st.hotR]);
        lbl.forEach(function(L,j){
          var tr=R+40+j*0, tx=cx+tr*Math.cos(a), ty=cy+tr*Math.sin(a)-9 + (lbl.length>1 ? (j===0?-10:10) : 0);
          tag(svg,tx,ty,L[0],L[1],L[2],null);
        });
      }
      y = cy+R+52;
    }
    /* ---- strip ---- */
    var cw = ring ? 52 : 60, ch = ring ? 38 : 46, x0=(W-MAX*cw)/2;
    var tagY=y, cellY=y+28;
    for(var k=0;k<MAX;k++){
      var x=x0+k*cw;
      S('rect',{x:x+2,y:cellY,width:cw-4,height:ch,rx:6,fill:cellFill(k)==='none'?'var(--theme-soft)':cellFill(k),stroke:cellStroke(k),'stroke-width':occ[k]?1.8:1,'stroke-dasharray':occ[k]||hl[k]?null:'4 3'},svg);
      TX(svg,x+cw/2,cellY+ch/2+6,cellVal(k),{'text-anchor':'middle','font-size':ring?14:16,'font-family':MONO,'font-weight':500,fill:C.ink});
      TX(svg,x+cw/2,cellY+ch+13,'['+k+']',{'text-anchor':'middle','font-size':10.5,'font-family':MONO,fill:C.acc});
    }
    if(st.front>=0) tag(svg,x0+st.front*cw+cw/2,tagY,'front',C.teal,st.hotF,'down');
    if(st.rear>=0) tag(svg,x0+st.rear*cw+cw/2,cellY+ch+24,'rear',C.acc,st.hotR,'up');
    if(st.front===-1){ TX(svg,W/2,tagY+14,'front = rear = \u22121  (empty)',{'text-anchor':'middle','font-size':11.5,fill:C.ink2,'font-family':MONO}); }
    var bottom=cellY+ch+46;
    if(st.arrows){
      S('path',{d:'M'+(x0-6)+','+(cellY+ch/2)+' L'+(x0-50)+','+(cellY+ch/2),stroke:C.teal,'stroke-width':2.2,'marker-end':'url(#'+uid+'t)'},svg);
      TX(svg,x0-28,cellY-6,'out',{'text-anchor':'middle','font-size':10.5,fill:C.teal,'font-family':MONO,'font-weight':600});
      S('path',{d:'M'+(x0+MAX*cw+50)+','+(cellY+ch/2)+' L'+(x0+MAX*cw+6)+','+(cellY+ch/2),stroke:C.acc,'stroke-width':2.2,'marker-end':'url(#'+uid+'o)'},svg);
      TX(svg,x0+MAX*cw+28,cellY-6,'in',{'text-anchor':'middle','font-size':10.5,fill:C.acc,'font-family':MONO,'font-weight':600});
    }
    if(st.fly){
      var fi=Math.max(0,Math.min(MAX-1,st.fly.i)), fx=x0+fi*cw+cw/2, fy=bottom+4;
      S('rect',{x:fx-34,y:fy,width:68,height:32,rx:7,fill:st.fly.out?FILL.del:FILL['new'],stroke:C.ink,'stroke-width':1.8},svg);
      TX(svg,fx,fy+21,String(st.fly.v),{'text-anchor':'middle','font-size':15,'font-family':MONO,'font-weight':500,fill:C.ink});
      TX(svg,fx+40,fy+20,st.fly.label||(st.fly.out?'returned':'item'),{'font-size':10.5,fill:C.ink2,'font-family':MONO});
      bottom=fy+40;
    } else if(!st.isStatic) bottom+=44;
    svg.setAttribute('viewBox','0 0 '+W+' '+(bottom+4));
    if(st.isStatic) svg.style.maxWidth = ring ? '380px' : (st.arrows ? '520px' : '420px');
  }

  /* static figures */
  each(root.querySelectorAll('svg.qfig'), function(svg){
    var vals=svg.getAttribute('data-v').split(',').map(function(s){ s=s.trim(); return s===''?null:s; });
    while(vals.length<6) vals.push(null);
    var hl={}; (svg.getAttribute('data-hl')||'').split(',').forEach(function(p){ if(!p) return; var q=p.split(':'); hl[+q[0]]=q[1]; });
    drawQ(svg,{k:svg.getAttribute('data-k'), A:vals, front:+svg.getAttribute('data-f'), rear:+svg.getAttribute('data-r'), hl:hl, arrows:svg.getAttribute('data-arrows')==='1', isStatic:true});
  });

  /* =================================================================
     OPERATIONS VISUALIZER
     ================================================================= */
  var MAX=6, TYPE='sq', Q=null, frames=[], RESULT=null, busy=false, stepResolve=null;
  var OPS={
    sq:[['enq','Enqueue','tl'],['deq','Dequeue','rd'],['peek','Peek',''],['isEmpty','isEmpty',''],['isFull','isFull',''],['display','Display','']],
    cq:[['enq','Enqueue','tl'],['deq','Dequeue','rd'],['peek','Peek',''],['isEmpty','isEmpty',''],['isFull','isFull',''],['display','Display','']],
    dq:[['insFront','Insert front','tl'],['insRear','Insert rear','tl'],['delFront','Delete front','rd'],['delRear','Delete rear','rd'],['isEmpty','isEmpty',''],['isFull','isFull',''],['display','Display','']]
  };
  function newQ(vals){ var q={A:[], front:-1, rear:-1}; for(var i=0;i<MAX;i++) q.A.push(null); vals.forEach(function(v,i){ q.A[i]=v; }); if(vals.length){ q.front=0; q.rear=vals.length-1; } return q; }
  function V(o){ var v={k:TYPE, A:Q.A.slice(), front:Q.front, rear:Q.rear}; for(var k in o) v[k]=o[k]; return v; }
  function F(alg,line,log,view,cls){ frames.push({alg:alg,line:line,log:log,view:view,cls:cls||''}); }
  function done(t,c){ RESULT={text:t, cls:c||'ok'}; }
  function size(){ if(Q.front===-1) return 0; if(TYPE==='sq' || Q.rear>=Q.front) return Q.rear-Q.front+1; return MAX-Q.front+Q.rear+1; }
  function H(i,c){ var o={}; o[i]=c; return o; }
  function isFullNow(){ return TYPE==='sq' ? Q.rear===MAX-1 : (Q.rear+1)%MAX===Q.front; }

  function insertRear(val){
    var A = TYPE==='dq' ? 'insRear' : 'enq';
    if(isFullNow()){
      var note='';
      if(TYPE==='sq' && Q.front>0) note='  (false overflow: '+Q.front+' free cell(s) at the front cannot be reused)';
      F(A,1,(TYPE==='sq'?'rear = MAX \u2212 1':'(rear + 1) mod MAX = '+((Q.rear+1)%MAX)+' = front')+' \u2192 OVERFLOW',V({fly:{v:val,i:Q.rear,out:false,label:'rejected'}}),'bad');
      done('Overflow!'+note,'bad'); return;
    }
    F(A,1,TYPE==='sq' ? 'rear = '+Q.rear+' \u2260 MAX \u2212 1: space available' : '(rear + 1) mod MAX = '+((Q.rear+1+MAX)%MAX)+' \u2260 front ('+Q.front+'): space available',V({fly:{v:val,i:(Q.rear+1+MAX)%MAX,out:false}}));
    if(TYPE==='dq'){
      if(Q.front===-1){ Q.front=0; Q.rear=0; F(A,2,'empty: front \u2190 0; rear \u2190 0',V({hotF:true,hotR:true,fly:{v:val,i:0,out:false}})); }
      else { F(A,2,'front \u2260 \u22121',V({fly:{v:val,i:(Q.rear+1)%MAX,out:false}})); Q.rear=(Q.rear+1)%MAX; F(A,3,'rear \u2190 (rear + 1) mod '+MAX+' = '+Q.rear,V({hotR:true,fly:{v:val,i:Q.rear,out:false}})); }
      Q.A[Q.rear]=val; F(A,4,'Q['+Q.rear+'] \u2190 '+val,V({hl:H(Q.rear,'new')}));
    } else {
      if(Q.front===-1){ Q.front=0; F(A,2,'front = \u22121 \u2192 front \u2190 0 (first element)',V({hotF:true,fly:{v:val,i:0,out:false}})); }
      else F(A,2,'front \u2260 \u22121: unchanged',V({fly:{v:val,i:(Q.rear+1)%MAX,out:false}}));
      var old=Q.rear; Q.rear = TYPE==='sq' ? Q.rear+1 : (Q.rear+1)%MAX;
      F(A,3, TYPE==='sq' ? 'rear \u2190 rear + 1 = '+Q.rear : 'rear \u2190 ('+old+' + 1) mod '+MAX+' = '+Q.rear+(Q.rear<old?'  (wrapped!)':''),V({hotR:true,fly:{v:val,i:Q.rear,out:false}}));
      Q.A[Q.rear]=val; F(A,4,'Q['+Q.rear+'] \u2190 '+val,V({hl:H(Q.rear,'new')}));
    }
    done('Inserted '+val+' at the rear (index '+Q.rear+'). Size = '+size()+'.');
  }
  function insertFront(val){
    var A='insFront';
    if(isFullNow()){ F(A,1,'(rear + 1) mod MAX = front \u2192 OVERFLOW',V({}),'bad'); done('Overflow! The deque is full.','bad'); return; }
    F(A,1,'not full',V({}));
    if(Q.front===-1){ Q.front=0; Q.rear=0; F(A,2,'empty: front \u2190 0; rear \u2190 0',V({hotF:true,hotR:true})); }
    else { F(A,2,'front \u2260 \u22121',V({})); var old=Q.front; Q.front=(Q.front-1+MAX)%MAX; F(A,3,'front \u2190 ('+old+' \u2212 1 + '+MAX+') mod '+MAX+' = '+Q.front+(Q.front>old?'  (wrapped!)':''),V({hotF:true,fly:{v:val,i:Q.front,out:false}})); }
    Q.A[Q.front]=val; F(A,4,'Q['+Q.front+'] \u2190 '+val,V({hl:H(Q.front,'new')}));
    done('Inserted '+val+' at the front (index '+Q.front+'). Size = '+size()+'.');
  }
  function deleteFront(){
    var A = TYPE==='dq' ? 'delFront' : 'deq';
    if(Q.front===-1){ F(A,1,'front = \u22121 \u2192 UNDERFLOW',V({}),'bad'); done('Underflow! The queue is empty.','bad'); return; }
    F(A,1,'front = '+Q.front+' \u2260 \u22121',V({}));
    var f=Q.front, item=Q.A[f];
    F(A,2,'item \u2190 Q['+f+'] = '+item,V({hl:H(f,'del'),fly:{v:item,i:f,out:true}}));
    if(Q.front===Q.rear){ Q.A[f]=null; Q.front=-1; Q.rear=-1; F(A,3,'front = rear \u2192 only element: front \u2190 rear \u2190 \u22121',V({hotF:true,hotR:true,fly:{v:item,i:f,out:true}})); }
    else { F(A,3,'front \u2260 rear',V({hl:H(f,'del'),fly:{v:item,i:f,out:true}})); Q.A[f]=null; Q.front = TYPE==='sq' ? Q.front+1 : (Q.front+1)%MAX; F(A,4, TYPE==='sq'?'front \u2190 front + 1 = '+Q.front : 'front \u2190 ('+f+' + 1) mod '+MAX+' = '+Q.front,V({hotF:true,fly:{v:item,i:f,out:true}})); }
    F(A,5,'return '+item,V({fly:{v:item,i:f,out:true}}),'ok');
    done('Removed '+item+' from the front. Size = '+size()+'.');
  }
  function deleteRear(){
    var A='delRear';
    if(Q.front===-1){ F(A,1,'front = \u22121 \u2192 UNDERFLOW',V({}),'bad'); done('Underflow! The deque is empty.','bad'); return; }
    F(A,1,'front \u2260 \u22121',V({}));
    var r=Q.rear, item=Q.A[r];
    F(A,2,'item \u2190 Q['+r+'] = '+item,V({hl:H(r,'del'),fly:{v:item,i:r,out:true}}));
    if(Q.front===Q.rear){ Q.A[r]=null; Q.front=-1; Q.rear=-1; F(A,3,'front = rear \u2192 front \u2190 rear \u2190 \u22121',V({hotF:true,hotR:true,fly:{v:item,i:r,out:true}})); }
    else { F(A,3,'front \u2260 rear',V({hl:H(r,'del'),fly:{v:item,i:r,out:true}})); Q.A[r]=null; Q.rear=(Q.rear-1+MAX)%MAX; F(A,4,'rear \u2190 ('+r+' \u2212 1 + '+MAX+') mod '+MAX+' = '+Q.rear+(Q.rear>r?'  (wrapped!)':''),V({hotR:true,fly:{v:item,i:r,out:true}})); }
    F(A,5,'return '+item,V({fly:{v:item,i:r,out:true}}),'ok');
    done('Removed '+item+' from the rear. Size = '+size()+'.');
  }
  function peek(){
    if(Q.front===-1){ F('peek',1,'front = \u22121 \u2192 QUEUE EMPTY',V({}),'bad'); done('The queue is empty: nothing to peek.','bad'); return; }
    F('peek',1,'front \u2260 \u22121',V({})); F('peek',2,'return Q['+Q.front+'] = '+Q.A[Q.front],V({hl:H(Q.front,'cur')}),'ok'); done('Front element is '+Q.A[Q.front]+'. The queue is unchanged.');
  }
  function isEmpty(){
    if(Q.front===-1){ F('isEmpty',1,'front = \u22121 \u2192 TRUE',V({}),'ok'); done('isEmpty() = TRUE'); }
    else { F('isEmpty',1,'front = '+Q.front+' \u2260 \u22121',V({})); F('isEmpty',2,'return FALSE',V({})); done('isEmpty() = FALSE (size '+size()+').'); }
  }
  function isFull(){
    var full=isFullNow(), test = TYPE==='sq' ? 'rear = '+Q.rear+(full?' = ':' \u2260 ')+'MAX \u2212 1' : '(rear + 1) mod MAX = '+((Q.rear+1+MAX)%MAX)+(full?' = ':' \u2260 ')+'front ('+Q.front+')';
    if(full){ F('isFull',1,test+' \u2192 TRUE',V({}),'ok'); done('isFull() = TRUE'+(TYPE==='sq' && Q.front>0 ? ', although '+Q.front+' cell(s) at the front are free: false overflow!' : '.')); }
    else { F('isFull',1,test,V({})); F('isFull',2,'return FALSE',V({})); done('isFull() = FALSE.'); }
  }
  function display(){
    if(Q.front===-1){ F('display',1,'front = \u22121 \u2192 EMPTY',V({}),'bad'); done('The queue is empty.','bad'); return; }
    F('display',1,'front \u2260 \u22121',V({})); var i=Q.front, out=[], seen={};
    function hh(c){ var o=cl(seen); o[i]=c; return o; }
    F('display',2,'i \u2190 front = '+i,V({hl:hh('cur')}));
    if(TYPE==='sq'){
      while(i<=Q.rear){ F('display',3,'i = '+i+' \u2264 rear',V({hl:hh('cur')})); out.push(Q.A[i]); F('display',4,'print Q['+i+'] = '+Q.A[i],V({hl:hh('cur')}),'ok'); seen[i]='seen'; i++; F('display',5,'i \u2190 '+i,V({hl:i<=Q.rear?hh('cur'):cl(seen)})); }
      F('display',3,'i > rear \u2192 stop',V({hl:cl(seen)}));
    } else {
      while(true){ F('display',3,'repeat',V({hl:hh('cur')})); out.push(Q.A[i]); F('display',4,'print Q['+i+'] = '+Q.A[i],V({hl:hh('cur')}),'ok');
        if(i===Q.rear){ seen[i]='seen'; F('display',5,'i = rear \u2192 exit',V({hl:cl(seen)})); break; }
        F('display',5,'i \u2260 rear',V({hl:hh('cur')})); seen[i]='seen'; var o=i; i=(i+1)%MAX; F('display',6,'i \u2190 ('+o+' + 1) mod '+MAX+' = '+i,V({hl:hh('cur')})); }
    }
    done('Display (front \u2192 rear): '+out.join(', '));
  }

  var svgV=$('qv-svg');
  function render(view){ drawQ(svgV, view||V({})); $('qv-f').textContent=Q.front; $('qv-r').textContent=Q.rear; $('qv-n').textContent=size(); }
  function pseudo(alg,line){ var pc=$('qv-pc'); pc.innerHTML=''; (ALG[TYPE][alg]||[]).forEach(function(s,i){ var d=el('div', i===line&&line>0?'on':''); d.textContent=s; pc.appendChild(d); }); }
  function log(s,c){ var lg=$('qv-log'); var d=el('div',c||''); d.textContent=s; lg.appendChild(d); lg.scrollTop=lg.scrollHeight; }
  function msg(s,c){ var m=$('qv-msg'); m.textContent=s; m.className='msg '+(c||''); }
  function wait(){ if($('qv-stepmode').checked) return new Promise(function(r){ stepResolve=r; }); return sleep(parseInt($('qv-speed').value,10)); }
  $('qv-step').addEventListener('click', function(){ if(stepResolve){ var r=stepResolve; stepResolve=null; r(); } });
  $('qv-stepmode').addEventListener('change', function(){ $('qv-step').style.display=this.checked?'':'none'; if(!this.checked && stepResolve){ var r=stepResolve; stepResolve=null; r(); } });
  function setBusy(b){ busy=b; each(root.querySelectorAll('#qv-ops button'), function(x){ x.disabled=b; }); each($('qv-type').children, function(x){ x.disabled=b; }); }
  var NAMES={enq:'ENQUEUE',deq:'DEQUEUE',peek:'PEEK',isEmpty:'IS_EMPTY',isFull:'IS_FULL',display:'DISPLAY',insFront:'INSERT_FRONT',insRear:'INSERT_REAR',delFront:'DELETE_FRONT',delRear:'DELETE_REAR'};
  async function run(op){
    if(busy) return;
    var val=parseInt($('qv-val').value,10);
    if((op==='enq'||op.indexOf('ins')===0)){ if(isNaN(val)){ msg('Enter a whole-number value.','bad'); return; } if(val>999||val<-99){ msg('Please use values between \u221299 and 999.','bad'); return; } }
    frames=[]; RESULT=null;
    if(op==='enq'||op==='insRear') insertRear(val); else if(op==='insFront') insertFront(val);
    else if(op==='deq'||op==='delFront') deleteFront(); else if(op==='delRear') deleteRear();
    else if(op==='peek') peek(); else if(op==='isEmpty') isEmpty(); else if(op==='isFull') isFull(); else display();
    setBusy(true); $('qv-log').innerHTML=''; msg('Running\u2026','');
    log(NAMES[op]+((op==='enq'||op.indexOf('ins')===0)?'('+val+')':'()')+'   ['+{sq:'simple queue',cq:'circular queue',dq:'deque'}[TYPE]+']','hd');
    for(var i=0;i<frames.length;i++){ var f=frames[i]; pseudo(f.alg,f.line); drawQ(svgV,f.view); log(f.log,f.cls); await wait(); }
    render(); if(RESULT) msg(RESULT.text,RESULT.cls); setBusy(false);
    if(op==='enq'||op.indexOf('ins')===0){ if(RESULT && RESULT.cls==='ok') $('qv-val').value=val+10; }
  }
  function buildOps(){
    var box=$('qv-ops'); box.innerHTML='';
    OPS[TYPE].forEach(function(o){ var b=el('button','btn sm '+o[2]); b.textContent=o[1]; b.addEventListener('click', function(){ run(o[0]); }); box.appendChild(b); });
    var r=el('button','btn gh sm'); r.textContent='Reset'; r.addEventListener('click', function(){ if(busy) return; Q=newQ([10,20,30]); $('qv-val').value=40; render(); $('qv-log').innerHTML=''; msg('Reset to 10, 20, 30.',''); }); box.appendChild(r);
  }
  each($('qv-type').children, function(b){
    b.addEventListener('click', function(){
      if(busy) return;
      each($('qv-type').children, function(x){ x.classList.toggle('on', x===b); });
      TYPE=b.getAttribute('data-k'); Q=newQ([10,20,30]); $('qv-val').value=40; buildOps(); render(); $('qv-log').innerHTML='';
      pseudo(TYPE==='dq'?'insFront':'enq',-1);
      msg({sq:'Simple queue: rear only moves right. Fill it, dequeue twice and try to enqueue.',cq:'Circular queue: indices wrap around with mod 6, so freed cells are reused.',dq:'Deque: insert and delete at both ends. Try Insert front on this list: front wraps from 0 to 5.'}[TYPE],'');
    });
  });
  Q=newQ([10,20,30]); $('qv-val').value=40; buildOps(); pseudo('enq',-1); render();

  /* =================================================================
     WHY-CIRCULAR LAB (Section 2)
     ================================================================= */
  var WC={s:null, c:null};
  function wcNew(){ WC.s={A:[null,null,null,null,null,null],front:-1,rear:-1}; WC.c={A:[null,null,null,null,null,null],front:-1,rear:-1}; $('wc-val').value=10; }
  function wcSize(q,k){ if(q.front===-1) return 0; if(k==='sq'||q.rear>=q.front) return q.rear-q.front+1; return 6-q.front+q.rear+1; }
  function wcDraw(hs, hc, hot){
    drawQ($('wc-sq'),{k:'sq',A:WC.s.A,front:WC.s.front,rear:WC.s.rear,hl:hs||{},hotF:hot==='f',hotR:hot==='r',isStatic:true});
    drawQ($('wc-cq'),{k:'cq',A:WC.c.A,front:WC.c.front,rear:WC.c.rear,hl:hc||{},hotF:hot==='f',hotR:hot==='r',isStatic:true});
    $('wc-sq').style.maxWidth=''; $('wc-cq').style.maxWidth='';
    var fs = WC.s.front===-1 ? 6 : 6-wcSize(WC.s,'sq');
    $('wc-sq-note').textContent='front = '+WC.s.front+', rear = '+WC.s.rear+' | size '+wcSize(WC.s,'sq')+' | usable free cells: '+(WC.s.front===-1?6:5-WC.s.rear);
    $('wc-cq-note').textContent='front = '+WC.c.front+', rear = '+WC.c.rear+' | size '+wcSize(WC.c,'cq')+' | usable free cells: '+(6-wcSize(WC.c,'cq'));
  }
  function wcMsg(t,c){ var m=$('wc-msg'); m.textContent=t; m.className='msg '+(c||''); }
  function wcEnq(v){
    var out=[], hs={}, hc={};
    var s=WC.s; if(s.rear===5){ out.push('Simple: OVERFLOW'+(s.front>0?' (false overflow: '+s.front+' free cell(s) at the front)':'')); }
    else { if(s.front===-1) s.front=0; s.rear++; s.A[s.rear]=v; hs[s.rear]='new'; out.push('Simple: stored at ['+s.rear+']'); }
    var c=WC.c; if((c.rear+1)%6===c.front){ out.push('Circular: OVERFLOW (truly full)'); }
    else { if(c.front===-1) c.front=0; var o=c.rear; c.rear=(c.rear+1)%6; c.A[c.rear]=v; hc[c.rear]='new'; out.push('Circular: stored at ['+c.rear+']'+(c.rear<o?' (wrapped to the start!)':'')); }
    wcDraw(hs,hc,'r'); return out;
  }
  function wcDeq(){
    var out=[];
    [['sq',WC.s],['cq',WC.c]].forEach(function(p){ var q=p[1], nm=p[0]==='sq'?'Simple':'Circular';
      if(q.front===-1){ out.push(nm+': UNDERFLOW'); return; }
      var it=q.A[q.front]; q.A[q.front]=null;
      if(q.front===q.rear){ q.front=-1; q.rear=-1; } else q.front = p[0]==='sq' ? q.front+1 : (q.front+1)%6;
      out.push(nm+': removed '+it); });
    wcDraw({},{},'f'); return out;
  }
  $('wc-enq').addEventListener('click', function(){ var v=parseInt($('wc-val').value,10); if(isNaN(v)){ wcMsg('Enter a whole number.','bad'); return; } var r=wcEnq(v); $('wc-val').value=v+10; wcMsg(r.join('  |  '), r.join('').indexOf('false')>=0?'bad':''); });
  $('wc-deq').addEventListener('click', function(){ wcMsg(wcDeq().join('  |  '),''); });
  $('wc-reset').addEventListener('click', function(){ wcNew(); wcDraw(); wcMsg('Both queues are empty.',''); });
  $('wc-demo').addEventListener('click', async function(){
    var btns=[this,$('wc-enq'),$('wc-deq'),$('wc-reset')]; btns.forEach(function(b){ b.disabled=true; });
    wcNew(); wcDraw(); wcMsg('Step 1: enqueue 10 \u2026 60 into both queues.',''); await sleep(700);
    for(var v=10; v<=60; v+=10){ wcEnq(v); await sleep(380); }
    wcMsg('Step 2: dequeue twice (10 and 20 leave).',''); await sleep(900);
    wcDeq(); await sleep(600); wcDeq(); await sleep(900);
    wcMsg('Step 3: enqueue 70 \u2026',''); await sleep(700);
    var r=wcEnq(70); $('wc-val').value=80;
    wcMsg(r.join('  |  ')+'. The simple queue wastes the freed cells; the circular queue reuses them.','bad');
    btns.forEach(function(b){ b.disabled=false; });
  });
  wcNew(); wcDraw();

  /* =================================================================
     APPLICATION LAB (Section 5)
     ================================================================= */
  each($('ap-mode').children, function(b){ b.addEventListener('click', function(){ each($('ap-mode').children, function(x){ x.classList.toggle('on', x===b); }); $('ap-rr').classList.toggle('on', b.getAttribute('data-m')==='rr'); $('ap-pal').classList.toggle('on', b.getAttribute('data-m')==='pal'); }); });
  function chips(box, arr, ends){
    box.innerHTML='';
    if(!arr.length){ box.appendChild(el('em','','empty')); return; }
    if(ends) box.appendChild(el('span','end','FRONT \u2192'));
    arr.forEach(function(x,i){ var c=''; if(i===0) c='f'; if(i===arr.length-1) c+=(c?' ':'')+'r'; var sp=el('span',c); sp.textContent=String(x); box.appendChild(sp); });
    if(ends) box.appendChild(el('span','end','\u2190 REAR'));
  }
  // ---- round robin ----
  var RR={steps:[], k:0, running:false, err:''};
  var COLORS=['var(--theme-accent-2)','var(--theme-ok-bg)','color-mix(in srgb, var(--chart-1) 34%, var(--theme-surface))','color-mix(in srgb, var(--chart-5) 34%, var(--theme-surface))','color-mix(in srgb, var(--chart-4) 45%, var(--theme-surface))','color-mix(in srgb, var(--chart-3) 34%, var(--theme-surface))','var(--theme-bad-bg)','color-mix(in srgb, var(--chart-2) 34%, var(--theme-surface))'];
  function rrBuild(){
    var parts=$('rr-in').value.split(','), procs=[], q=parseInt($('rr-q').value,10);
    RR.err='';
    parts.forEach(function(p){ var m=p.trim().match(/^([A-Za-z0-9_]+)\s*=\s*(\d+)$/); if(m && +m[2]>0) procs.push({n:m[1], b:+m[2]}); else if(p.trim()) RR.err='Could not read "'+p.trim()+'". Use the form P1=5.'; });
    if(!procs.length && !RR.err) RR.err='Enter at least one process, e.g. P1=5.';
    if(procs.length>8) RR.err='Please use at most 8 processes.';
    if(isNaN(q)||q<1) RR.err='Time quantum must be a positive whole number.';
    if(procs.reduce(function(s,p){return s+p.b;},0)>60) RR.err='Keep the total burst time at 60 or less for a readable chart.';
    var color={}; procs.forEach(function(p,i){ color[p.n]=COLORS[i%COLORS.length]; });
    var ready=procs.map(function(p){return p.n;}), rem={}, burst={}; procs.forEach(function(p){ rem[p.n]=p.b; burst[p.n]=p.b; });
    var time=0, steps=[], finish={};
    while(ready.length && !RR.err){
      var p=ready.shift(), run=Math.min(q, rem[p]);
      var start=time; time+=run; rem[p]-=run;
      var act;
      if(rem[p]>0){ ready.push(p); act='runs '+run+', '+rem[p]+' left \u2192 enqueue at rear'; }
      else { finish[p]=time; act='runs '+run+', finished at t = '+time; }
      steps.push({p:p, start:start, end:time, act:act, queue:ready.slice(), color:color[p]});
    }
    RR.steps=steps; RR.k=0; RR.procs=procs; RR.finish=finish; RR.burst=burst; RR.total=time; RR.q=q;
    $('rr-trace').innerHTML='<tr><th>#</th><th>Time</th><th>Dequeued</th><th>Action</th><th>Queue after (front \u2192 rear)</th></tr>';
    $('rr-gantt').innerHTML=''; $('rr-sum').innerHTML='';
    chips($('rr-queue'), RR.err?[]:procs.map(function(p){return p.n+' ('+p.b+')';}), true);
    if(RR.err){ $('rr-sum').innerHTML='<p style="color:var(--theme-bad);font-weight:600">'+RR.err+'</p>'; }
  }
  function rrShow(i){
    var s=RR.steps[i], tb=$('rr-trace');
    each(tb.querySelectorAll('tr.now'), function(r){ r.classList.remove('now'); });
    var tr=el('tr','now'); [String(i+1), s.start+'\u2013'+s.end, s.p, s.act, s.queue.length?s.queue.join(', '):'(empty)'].forEach(function(t){ var td=el('td'); td.textContent=t; tr.appendChild(td); }); tb.appendChild(tr); tr.scrollIntoView({block:'nearest'});
    var g=el('div'); g.style.flex=String(s.end-s.start); g.style.background=s.color; g.innerHTML='<b></b><small></small>'; g.firstChild.textContent=s.p; g.lastChild.textContent=String(s.start); $('rr-gantt').appendChild(g);
    chips($('rr-queue'), s.queue, true);
    if(i===RR.steps.length-1){
      var h='<table><tr><th>Process</th><th>Burst</th><th>Finish</th><th>Turnaround (= finish)</th><th>Waiting (= TAT \u2212 burst)</th></tr>', tw=0, tt=0;
      RR.procs.forEach(function(p){ var f=RR.finish[p.n], w=f-p.b; tw+=w; tt+=f; h+='<tr><td>'+p.n+'</td><td>'+p.b+'</td><td>'+f+'</td><td>'+f+'</td><td>'+w+'</td></tr>'; });
      h+='<tr><td colspan="3"><b>Average</b></td><td><b>'+(tt/RR.procs.length).toFixed(2)+'</b></td><td><b>'+(tw/RR.procs.length).toFixed(2)+'</b></td></tr></table>';
      $('rr-sum').innerHTML=h;
      var endT=el('span','gend'); endT.textContent=String(RR.total); $('rr-gantt').appendChild(endT);
      $('rr-gantt').setAttribute('title','Total time '+RR.total);
    }
  }
  $('rr-run').addEventListener('click', async function(){
    if(RR.running) return; RR.running=true; this.disabled=true; $('rr-stepb').disabled=true;
    rrBuild(); await sleep(400);
    for(var i=0;i<RR.steps.length;i++){ rrShow(i); await sleep(650); }
    RR.k=RR.steps.length; RR.running=false; this.disabled=false; $('rr-stepb').disabled=false;
  });
  $('rr-stepb').addEventListener('click', function(){ if(RR.running) return; if(RR.k===0||RR.k>=RR.steps.length){ rrBuild(); if(RR.err) return; } rrShow(RR.k); RR.k++; });
  $('rr-in').addEventListener('input', function(){ RR.k=0; }); $('rr-q').addEventListener('input', function(){ RR.k=0; });
  rrBuild();

  // ---- palindrome with deque ----
  var PAL={steps:[], k:0, running:false};
  function palBuild(){
    var s=$('pal-in').value, d=[], steps=[];
    for(var i=0;i<s.length;i++){ var ch=s[i].toLowerCase(); if(/[a-z0-9]/.test(ch)){ d.push(ch); steps.push({act:'insert_rear("'+ch+'")', dq:d.slice()}); } }
    var ok=true;
    if(!d.length){ steps.push({act:'no letters or digits to check', dq:[], bad:true, verdict:'Nothing to check.'}); }
    while(d.length>1){ var a=d.shift(), b=d.pop(); if(a!==b){ ok=false; steps.push({act:'delete_front \u2192 "'+a+'", delete_rear \u2192 "'+b+'": different', dq:d.slice(), bad:true}); break; } steps.push({act:'delete_front \u2192 "'+a+'", delete_rear \u2192 "'+b+'": match', dq:d.slice()}); }
    if(steps.length && !steps[steps.length-1].verdict){ steps.push({act: ok ? (d.length?'one character left ("'+d[0]+'"): ':'deque empty: ')+'PALINDROME' : 'NOT a palindrome', dq:d.slice(), bad:!ok, verdict: ok?'"'+s+'" is a palindrome.':'"'+s+'" is not a palindrome.'}); }
    PAL.steps=steps; PAL.k=0;
    $('pal-trace').innerHTML='<tr><th>#</th><th>Action</th><th>Deque (front \u2192 rear)</th></tr>'; $('pal-verdict').textContent=''; chips($('pal-dq'),[],true);
  }
  function palShow(i){
    var s=PAL.steps[i], tb=$('pal-trace');
    each(tb.querySelectorAll('tr.now'), function(r){ r.classList.remove('now'); });
    var tr=el('tr','now'); [String(i+1), s.act, s.dq.length?s.dq.join(' '):'(empty)'].forEach(function(t){ var td=el('td'); td.textContent=t; tr.appendChild(td); }); if(s.bad) tr.style.color='var(--theme-bad)'; tb.appendChild(tr); tr.scrollIntoView({block:'nearest'});
    chips($('pal-dq'), s.dq, true);
    if(s.verdict){ var v=$('pal-verdict'); v.textContent=s.verdict; v.style.color=s.bad?'var(--theme-bad)':'var(--theme-ok)'; }
  }
  $('pal-run').addEventListener('click', async function(){
    if(PAL.running) return; PAL.running=true; this.disabled=true; $('pal-stepb').disabled=true;
    palBuild(); for(var i=0;i<PAL.steps.length;i++){ palShow(i); await sleep(450); }
    PAL.k=PAL.steps.length; PAL.running=false; this.disabled=false; $('pal-stepb').disabled=false;
  });
  $('pal-stepb').addEventListener('click', function(){ if(PAL.running) return; if(PAL.k===0||PAL.k>=PAL.steps.length) palBuild(); palShow(PAL.k); PAL.k++; });
  $('pal-in').addEventListener('input', function(){ PAL.k=0; });
  palBuild();
})();
