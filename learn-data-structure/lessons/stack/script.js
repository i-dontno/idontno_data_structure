/* STACK: visualisers, labs and figures for this lesson (runs before the teacher engine). */
(function(){
  var root = document.getElementById('dsa-st');
  if(!root) return;
  function $(id){ return document.getElementById(id); }
  function el(tag, cls, html){ var e=document.createElement(tag); if(cls) e.className=cls; if(html!==undefined) e.innerHTML=html; return e; }
  function sleep(ms){ return new Promise(function(r){ setTimeout(r, ms); }); }
  function each(list, fn){ Array.prototype.forEach.call(list, fn); }
  function cl(o){ return JSON.parse(JSON.stringify(o)); }
  var ALG = {"arr": {"push": ["ALGORITHM PUSH(S, top, MAX, item)          // array / list", "1. if top = MAX \u2212 1: print \"OVERFLOW\"; exit", "2. top \u2190 top + 1", "3. S[top] \u2190 item", "4. exit"], "pop": ["ALGORITHM POP(S, top)                      // array / list", "1. if top = \u22121: print \"UNDERFLOW\"; exit", "2. item \u2190 S[top]", "3. top \u2190 top \u2212 1", "4. return item"], "peek": ["ALGORITHM PEEK(S, top)                     // array / list", "1. if top = \u22121: print \"STACK EMPTY\"; exit", "2. return S[top]"], "isEmpty": ["ALGORITHM IS_EMPTY(top)                   // array / list", "1. if top = \u22121: return TRUE", "2. else: return FALSE"], "isFull": ["ALGORITHM IS_FULL(top, MAX)                // array / list", "1. if top = MAX \u2212 1: return TRUE", "2. else: return FALSE"], "display": ["ALGORITHM DISPLAY(S, top)                  // array / list", "1. if top = \u22121: print \"STACK EMPTY\"; exit", "2. i \u2190 top", "3. while i \u2265 0:", "4.     print S[i]", "5.     i \u2190 i \u2212 1"]}, "ll": {"push": ["ALGORITHM PUSH(top, item)                  // linked list", "1. newNode \u2190 GETNODE()", "2. if newNode = NULL: print \"OVERFLOW (no free memory)\"; exit", "3. newNode.data \u2190 item", "4. newNode.next \u2190 top", "5. top \u2190 newNode"], "pop": ["ALGORITHM POP(top)                         // linked list", "1. if top = NULL: print \"UNDERFLOW\"; exit", "2. temp \u2190 top", "3. item \u2190 temp.data", "4. top \u2190 top.next", "5. FREE(temp)", "6. return item"], "peek": ["ALGORITHM PEEK(top)                        // linked list", "1. if top = NULL: print \"STACK EMPTY\"; exit", "2. return top.data"], "isEmpty": ["ALGORITHM IS_EMPTY(top)                    // linked list", "1. if top = NULL: return TRUE", "2. else: return FALSE"], "display": ["ALGORITHM DISPLAY(top)                     // linked list", "1. if top = NULL: print \"STACK EMPTY\"; exit", "2. temp \u2190 top", "3. while temp \u2260 NULL:", "4.     print temp.data", "5.     temp \u2190 temp.next"]}};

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
     SVG STACK RENDERERS
     ================================================================= */
  var NS='http://www.w3.org/2000/svg', UID=0;
  /* colours come from the site theme (assets/theme/theme.css) */
  var C={ink:'var(--theme-dark)', ink2:'var(--theme-muted)', acc:'var(--theme-pen)', line:'var(--theme-line)', paper:'var(--theme-surface)', faint:'var(--theme-muted)',
         hot:'var(--theme-accent)', onHot:'var(--theme-on-accent)', onInk:'var(--theme-on-dark)', ok:'var(--theme-ok)', bad:'var(--theme-bad)'};
  var FILL={cur:'var(--theme-accent-2)', 'new':'var(--theme-ok-bg)', del:'var(--theme-bad-bg)', found:'var(--theme-ok-bg)'};
  /* SVG attributes cannot read CSS variables, so var(...) colours and fonts are set as styles */
  function S(tag, at, par){ var e=document.createElementNS(NS, tag); for(var k in at){ var v=at[k]; if(v===null || v===undefined) continue; if((k==='fill'||k==='stroke'||k==='font-family') && String(v).indexOf('var(')===0) e.style.setProperty(k, v); else e.setAttribute(k, v); } if(par) par.appendChild(e); return e; }
  function TX(par, x, y, s, at){ at=at||{}; at.x=x; at.y=y; var e=S('text', at, par); e.textContent=s; return e; }
  function clear(svg){ while(svg.firstChild) svg.removeChild(svg.firstChild); }
  function markers(svg){ var uid='stm'+(++UID), defs=S('defs',{},svg);
    [['k',C.ink],['o',C.acc]].forEach(function(p){ var m=S('marker',{id:uid+p[0],viewBox:'0 0 10 10',refX:9,refY:5,markerWidth:7,markerHeight:7,orient:'auto-start-reverse'},defs); S('path',{d:'M0,0 L10,5 L0,10 z',fill:p[1]},m); });
    return uid; }
  var MONO='var(--font-code)';

  /* Array stack: st = {S:[...MAX], top, hl:{i:cls}, fly:{v, i, out}, topHot, max} */
  function drawArr(svg, st){
    clear(svg); var uid=markers(svg);
    var MAX=st.S.length, cw=124, ch=42, cx=150, y0=30;
    var W=420, H=y0+MAX*ch+58;
    svg.setAttribute('viewBox','0 0 '+W+' '+H);
    function yOf(i){ return y0+(MAX-1-i)*ch; }
    // container (open at top)
    S('path',{d:'M'+(cx-8)+','+(y0-6)+' L'+(cx-8)+','+(y0+MAX*ch+6)+' L'+(cx+cw+8)+','+(y0+MAX*ch+6)+' L'+(cx+cw+8)+','+(y0-6),fill:'none',stroke:C.ink,'stroke-width':3,'stroke-linejoin':'round'},svg);
    for(var i=0;i<MAX;i++){
      var y=yOf(i), used=i<=st.top || (st.hl && st.hl[i]), v=st.S[i];
      var fill = (st.hl && FILL[st.hl[i]]) || (i<=st.top ? C.paper : 'none');
      S('rect',{x:cx,y:y+3,width:cw,height:ch-6,rx:6,fill:fill,stroke:i<=st.top||(st.hl&&st.hl[i])?C.ink:C.line,'stroke-width':i<=st.top?1.8:1,'stroke-dasharray':i<=st.top||(st.hl&&st.hl[i])?null:'4 3'},svg);
      if(v!==null && v!==undefined && (i<=st.top || (st.hl&&st.hl[i]))) TX(svg,cx+cw/2,y+ch/2+6,String(v),{'text-anchor':'middle','font-size':17,'font-family':MONO,'font-weight':500,fill:C.ink});
      else if(v!==null && v!==undefined) TX(svg,cx+cw/2,y+ch/2+5,String(v),{'text-anchor':'middle','font-size':13,'font-family':MONO,fill:C.faint});
      TX(svg,cx+7,y+ch/2+4,'['+i+']',{'font-size':10.5,'font-family':MONO,fill:C.ink2});
    }
    // top pointer
    var ty = st.top>=0 ? yOf(st.top)+ch/2 : y0+MAX*ch+22;
    var hot=!!st.topHot;
    S('rect',{x:8,y:ty-15,width:96,height:30,rx:7,fill:hot?C.hot:C.ink},svg);
    TX(svg,56,ty+5,'top = '+st.top,{'text-anchor':'middle','font-size':12.5,fill:hot?C.onHot:C.onInk,'font-family':MONO,'font-weight':600});
    S('path',{d:'M104,'+ty+' L'+(cx-10)+','+ty,stroke:hot?C.acc:C.ink,'stroke-width':hot?2.6:1.7,'marker-end':'url(#'+uid+(hot?'o':'k')+')'},svg);
    TX(svg,cx+cw/2,y0+MAX*ch+26,'MAX = '+MAX,{'text-anchor':'middle','font-size':11.5,fill:C.ink2,'font-family':MONO});
    if(st.top===MAX-1) TX(svg,cx+cw/2,y0-12,'FULL',{'text-anchor':'middle','font-size':11,fill:C.bad,'font-family':MONO,'font-weight':600});
    if(st.top===-1) TX(svg,cx+cw/2,y0+MAX*ch-ch/2,'EMPTY',{'text-anchor':'middle','font-size':11,fill:C.ink2,'font-family':MONO});
    // flying item
    if(st.fly){
      var fy = st.fly.i>=0 && st.fly.i<MAX ? yOf(st.fly.i) : y0-4;
      var fx=cx+cw+48;
      S('rect',{x:fx,y:fy+3,width:72,height:ch-6,rx:6,fill:st.fly.out?FILL.del:FILL['new'],stroke:C.ink,'stroke-width':1.8},svg);
      TX(svg,fx+36,fy+ch/2+6,String(st.fly.v),{'text-anchor':'middle','font-size':16,'font-family':MONO,'font-weight':500,fill:C.ink});
      TX(svg,fx+36,fy-2,st.fly.out?'returned':'item',{'text-anchor':'middle','font-size':10.5,fill:C.ink2,'font-family':MONO});
      if(st.fly.arrow) S('path',{d:st.fly.out?('M'+(cx+cw)+','+(fy+ch/2)+' L'+fx+','+(fy+ch/2)):('M'+fx+','+(fy+ch/2)+' L'+(cx+cw+2)+','+(fy+ch/2)),stroke:C.acc,'stroke-width':2.2,'marker-end':'url(#'+uid+'o)'},svg);
    }
  }

  /* Linked stack: st = {nodes:{id:{v,a,next}}, order:[ids top->bottom], top, fl:id|null, hl, ptrs:{name:id}, he:[...]} */
  function drawLL(svg, st){
    clear(svg); var uid=markers(svg);
    var w=132, h=40, nf=44, x=150, gap=64, y0=34, fx=300;
    var n=st.order.length;
    var W=460, H=Math.max(y0+Math.max(n,1)*gap+44, 200);
    svg.setAttribute('viewBox','0 0 '+W+' '+H);
    var he={}; (st.he||[]).forEach(function(k){ he[k]=1; });
    var pos={};
    st.order.forEach(function(id,i){ pos[id]={x:x, y:y0+i*gap, row:true, i:i}; });
    var shiftDown = st.fl && !pos[st.fl];
    if(shiftDown){ st.order.forEach(function(id,i){ pos[id].y += gap; }); pos[st.fl]={x:fx-20, y:y0, row:false}; H+=gap; svg.setAttribute('viewBox','0 0 '+W+' '+H); }
    var E=S('g',{},svg), N=S('g',{},svg);
    function line(d, key){ var hot=!!he[key]; S('path',{d:d,fill:'none',stroke:hot?C.acc:C.ink,'stroke-width':hot?2.6:1.7,'marker-end':'url(#'+uid+(hot?'o':'k')+')'},E); }
    // top pointer box sits beside the first row
    var firstY = n ? pos[st.order[0]].y : y0 + (shiftDown?gap:0);
    var tby = firstY + h/2;
    var hotTop=!!he.top;
    S('rect',{x:8,y:tby-15,width:76,height:30,rx:7,fill:hotTop?C.hot:C.ink},N);
    TX(N,46,tby+5,'top',{'text-anchor':'middle','font-size':13,fill:hotTop?C.onHot:C.onInk,'font-family':MONO,'font-weight':600});
    if(st.top===null || st.top===undefined){ TX(N,46,tby+34,'NULL',{'text-anchor':'middle','font-size':11,fill:C.ink2,'font-family':MONO}); }
    else if(pos[st.top]){
      var T=pos[st.top];
      if(T.row) line('M84,'+tby+' L118,'+tby+' L118,'+(T.y+h/2)+' L'+T.x+','+(T.y+h/2),'top');
      else line('M46,'+(tby-15)+' L46,'+(T.y+h/2)+' L'+T.x+','+(T.y+h/2),'top');
    }
    // next edges
    Object.keys(pos).forEach(function(id){
      var A=pos[id], nd=st.nodes[id]; if(nd.next===null || !pos[nd.next]) return;
      var B=pos[nd.next], sx=A.x+w-nf/2;
      var d = (A.row && B.row) ? ('M'+sx+','+(A.y+h)+' L'+sx+','+B.y) : ('M'+sx+','+(A.y+h)+' C'+sx+','+(B.y-10)+' '+(B.x+w-nf/2)+','+(B.y-26)+' '+(B.x+w-nf/2+2)+','+B.y);
      if(!A.row) d='M'+sx+','+(A.y+h)+' L'+(B.x+w-12)+','+B.y;
      line(d, id+':next');
    });
    // nodes
    Object.keys(pos).forEach(function(id){
      var A=pos[id], nd=st.nodes[id];
      var fill=FILL[(st.hl||{})[id]]||C.paper;
      S('rect',{x:A.x,y:A.y,width:w,height:h,rx:6,fill:fill,stroke:C.ink,'stroke-width':2},N);
      S('line',{x1:A.x+w-nf,y1:A.y,x2:A.x+w-nf,y2:A.y+h,stroke:C.ink,'stroke-width':1.4},N);
      TX(N,A.x+(w-nf)/2,A.y+h/2+6,String(nd.v),{'text-anchor':'middle','font-size':17,'font-family':MONO,'font-weight':500,fill:C.ink});
      if(nd.next===null){ S('line',{x1:A.x+w-nf+6,y1:A.y+h-6,x2:A.x+w-6,y2:A.y+6,stroke:C.ink2,'stroke-width':1.3},N); if(A.row) TX(N,A.x+w+8,A.y+h/2+4,'NULL',{'font-size':11,fill:C.ink2,'font-family':MONO}); }
      else S('circle',{cx:A.x+w-nf/2,cy:A.y+h/2,r:3.2,fill:C.ink},N);
      TX(N,A.x+4,A.y+h+12,'@'+nd.a,{'font-size':10,fill:C.ink2,'font-family':MONO});
    });
    // pointer tags (temp/newNode) to the right
    var tagsBy={}; Object.keys(st.ptrs||{}).forEach(function(nm){ var id=st.ptrs[nm]; if(id && pos[id]) (tagsBy[id]=tagsBy[id]||[]).push(nm); });
    Object.keys(tagsBy).forEach(function(id){
      var A=pos[id];
      tagsBy[id].forEach(function(nm,j){
        var tw=12+nm.length*7.4, tx = A.row ? A.x+w+(st.nodes[id].next===null?48:12) : A.x+w+10, ty=A.y+h/2-9+j*20;
        if(!A.row){ tx=A.x+w-tw; ty=A.y-22; }
        S('rect',{x:tx,y:ty,width:tw,height:17,rx:8,fill:C.hot,stroke:C.ink,'stroke-width':1},N);
        TX(N,tx+tw/2,ty+12.5,nm,{'text-anchor':'middle','font-size':11,fill:C.onHot,'font-family':MONO,'font-weight':600});
      });
    });
  }

  /* ---------------- figure 1 (section 1) ---------------- */
  (function(){
    var svg=$('st-fig1'); if(!svg) return; var uid=markers(svg);
    svg.setAttribute('viewBox','0 0 520 250'); svg.style.maxWidth='520px';
    var cx=190, cw=140, ch=38, vals=[10,20,30,40];
    S('path',{d:'M'+(cx-8)+',50 L'+(cx-8)+','+(60+4*ch+10)+' L'+(cx+cw+8)+','+(60+4*ch+10)+' L'+(cx+cw+8)+',50',fill:'none',stroke:C.ink,'stroke-width':3},svg);
    vals.forEach(function(v,i){ var y=60+(3-i)*ch; S('rect',{x:cx,y:y+3,width:cw,height:ch-6,rx:6,fill:i===3?FILL.cur:C.paper,stroke:C.ink,'stroke-width':1.8},svg); TX(svg,cx+cw/2,y+ch/2+6,String(v),{'text-anchor':'middle','font-size':16,'font-family':MONO,fill:C.ink}); });
    S('path',{d:'M110,20 Q150,20 '+(cx+30)+',56',fill:'none',stroke:C.ok,'stroke-width':2.4,'marker-end':'url(#'+uid+'k)'},svg);
    TX(svg,40,24,'push(50)',{'font-size':13,'font-family':MONO,fill:C.ok,'font-weight':600});
    S('path',{d:'M'+(cx+cw-30)+',56 Q'+(cx+cw+40)+',20 420,20',fill:'none',stroke:C.acc,'stroke-width':2.4,'marker-end':'url(#'+uid+'o)'},svg);
    TX(svg,428,24,'pop() \u2192 40',{'font-size':13,'font-family':MONO,fill:C.bad,'font-weight':600});
    TX(svg,cx+cw+20,60+ch/2+5,'\u2190 top',{'font-size':13,'font-family':MONO,fill:C.ink,'font-weight':600});
    TX(svg,cx+cw+20,60+3*ch+ch/2+5,'\u2190 bottom',{'font-size':12,'font-family':MONO,fill:C.ink2});
  })();

  /* ---------------- static figures in Section 3 / 7 ---------------- */
  var FIXED=[2048,1296,3520,1760,2832,1104,3184];
  each(root.querySelectorAll('svg.stfig'), function(svg){
    var k=svg.getAttribute('data-k'), vals=svg.getAttribute('data-v').split(',').map(function(s){ return s.trim(); });
    var isNew=svg.getAttribute('data-new')==='1', isDel=svg.getAttribute('data-del')==='1';
    if(k==='arr'){
      var MAX=svg.closest && svg.closest('#st-s7') ? 6 : 5, Sx=[]; for(var i=0;i<MAX;i++) Sx.push(i<vals.length?vals[i]:null);
      var top=vals.length-1, hl={};
      if(isNew) hl[top]='new';
      if(isDel){ hl[top]='del'; drawArr(svg,{S:Sx, top:top-1, hl:hl, fly:{v:vals[top], i:top, out:true, arrow:true}, topHot:true}); }
      else drawArr(svg,{S:Sx, top:top, hl:hl, topHot:isNew});
      svg.style.maxWidth='340px';
    } else {
      var nodes={}, order=[];
      for(var j=vals.length-1;j>=0;j--){ var id='f'+j; nodes[id]={v:vals[j], a:FIXED[j], next: j>0 ? 'f'+(j-1) : null}; order.push(id); }
      var st={nodes:nodes, order:order, top:order[0], hl:{}, ptrs:{}, he:[]};
      if(isNew){ st.hl[order[0]]='new'; st.he=['top', order[0]+':next']; st.ptrs={newNode:order[0]}; }
      if(isDel){ st.hl[order[0]]='del'; st.top=order[1]; st.he=['top']; st.ptrs={temp:order[0]}; }
      drawLL(svg, st); svg.style.maxWidth='380px';
    }
  });

  /* =================================================================
     OPERATIONS VISUALIZER
     ================================================================= */
  var IMPL='arr', MAXA=6, MAXL=6, busy=false, stepResolve=null, frames=[], RESULT=null;
  var A=null, L=null;  // models
  var ADDR={};
  function randAddr(){ var a; do{ a=1000+16*Math.floor(Math.random()*560); }while(ADDR[a]); ADDR[a]=1; return a; }
  function initModels(vals){
    A={S:[], top:vals.length-1}; for(var i=0;i<MAXA;i++) A.S.push(i<vals.length?vals[i]:null);
    ADDR={}; L={nodes:{}, order:[], top:null, seq:0};
    for(var j=0;j<vals.length;j++){ var id='n'+(L.seq++); L.nodes[id]={v:vals[j], a:randAddr(), next:L.top}; L.top=id; L.order.unshift(id); }
  }
  function F(alg, line, log, view, cls){ frames.push({alg:alg, line:line, log:log, view:view, cls:cls||''}); }
  function done(t, c){ RESULT={text:t, cls:c||'ok'}; }
  function vA(o){ var v=cl(A); for(var k in o) v[k]=o[k]; return v; }
  function vL(o){ var v={nodes:cl(L.nodes), order:L.order.slice(), top:L.top}; for(var k in o) v[k]=o[k]; return v; }

  function arrOp(op, val){
    var MAX=A.S.length;
    if(op==='push'){
      if(A.top===MAX-1){ F('push',1,'top = '+A.top+' = MAX \u2212 1 \u2192 OVERFLOW',vA({fly:{v:val,i:MAX,out:false}}),'bad'); done('Overflow! The array stack is full (top = MAX \u2212 1 = '+(MAX-1)+').','bad'); return; }
      F('push',1,'top = '+A.top+' \u2260 MAX \u2212 1 = '+(MAX-1)+': space available',vA({fly:{v:val,i:A.top+1,out:false}}));
      A.top++; F('push',2,'top \u2190 top + 1 = '+A.top,vA({topHot:true, fly:{v:val,i:A.top,out:false}}));
      A.S[A.top]=val; var h={}; h[A.top]='new'; F('push',3,'S['+A.top+'] \u2190 '+val,vA({hl:h, fly:{v:val,i:A.top,out:false,arrow:true}}));
      F('push',4,'exit',vA({hl:h})); done('Pushed '+val+'. top is now '+A.top+'.'); return;
    }
    if(op==='pop'){
      if(A.top===-1){ F('pop',1,'top = \u22121 \u2192 UNDERFLOW',vA({}),'bad'); done('Underflow! The stack is empty (top = \u22121).','bad'); return; }
      F('pop',1,'top = '+A.top+' \u2260 \u22121: stack not empty',vA({}));
      var item=A.S[A.top], h2={}; h2[A.top]='cur';
      F('pop',2,'item \u2190 S['+A.top+'] = '+item,vA({hl:h2, fly:{v:item,i:A.top,out:true,arrow:true}}));
      var old=A.top; A.top--; var h3={}; h3[old]='del';
      F('pop',3,'top \u2190 top \u2212 1 = '+A.top,vA({hl:h3, topHot:true, fly:{v:item,i:old,out:true}}));
      F('pop',4,'return '+item,vA({fly:{v:item,i:old,out:true}}));
      done('Popped '+item+'. top is now '+A.top+'. (S['+old+'] still holds '+item+' but is treated as free.)'); return;
    }
    if(op==='peek'){
      if(A.top===-1){ F('peek',1,'top = \u22121 \u2192 STACK EMPTY',vA({}),'bad'); done('The stack is empty: nothing to peek.','bad'); return; }
      F('peek',1,'top = '+A.top+' \u2260 \u22121',vA({})); var h4={}; h4[A.top]='cur';
      F('peek',2,'return S['+A.top+'] = '+A.S[A.top],vA({hl:h4})); done('Top element is '+A.S[A.top]+'. The stack is unchanged.'); return;
    }
    if(op==='isEmpty'){
      if(A.top===-1){ F('isEmpty',1,'top = \u22121 \u2192 TRUE',vA({}),'ok'); done('isEmpty() = TRUE'); }
      else { F('isEmpty',1,'top = '+A.top+' \u2260 \u22121',vA({})); F('isEmpty',2,'return FALSE',vA({})); done('isEmpty() = FALSE (the stack holds '+(A.top+1)+' element(s)).'); } return;
    }
    if(op==='isFull'){
      if(A.top===MAX-1){ F('isFull',1,'top = '+A.top+' = MAX \u2212 1 \u2192 TRUE',vA({}),'ok'); done('isFull() = TRUE: the next push would overflow.'); }
      else { F('isFull',1,'top = '+A.top+' \u2260 MAX \u2212 1 = '+(MAX-1),vA({})); F('isFull',2,'return FALSE',vA({})); done('isFull() = FALSE: '+(MAX-1-A.top)+' free cell(s) left.'); } return;
    }
    if(op==='display'){
      if(A.top===-1){ F('display',1,'top = \u22121 \u2192 STACK EMPTY',vA({}),'bad'); done('The stack is empty.','bad'); return; }
      F('display',1,'top \u2260 \u22121',vA({})); var i=A.top, out=[];
      F('display',2,'i \u2190 top = '+i,vA({hl:(function(){var o={};o[i]='cur';return o;})()}));
      while(i>=0){ var hh={}; hh[i]='cur'; F('display',3,'i = '+i+' \u2265 0',vA({hl:hh})); out.push(A.S[i]); F('display',4,'print S['+i+'] = '+A.S[i],vA({hl:hh}),'ok'); i--; F('display',5,'i \u2190 '+i,vA({hl:(function(){var o={}; if(i>=0)o[i]='cur'; return o;})()})); }
      F('display',3,'i = \u22121 \u2192 stop',vA({})); done('Display (top \u2192 bottom): '+out.join(', ')); return;
    }
  }

  function llOp(op, val){
    if(op==='push'){
      var id='n'+(L.seq++); L.nodes[id]={v:val, a:randAddr(), next:null};
      F('push',1,'GETNODE() \u2192 new node @'+L.nodes[id].a,vL({fl:id, hl:hl1(id,'new'), ptrs:{newNode:id}}));
      F('push',2,'newNode \u2260 NULL: memory available',vL({fl:id, hl:hl1(id,'new'), ptrs:{newNode:id}}));
      F('push',3,'newNode.data \u2190 '+val,vL({fl:id, hl:hl1(id,'new'), ptrs:{newNode:id}}));
      L.nodes[id].next=L.top; F('push',4,'newNode.next \u2190 top ('+(L.top?L.nodes[L.top].v:'NULL')+')',vL({fl:id, hl:hl1(id,'new'), ptrs:{newNode:id}, he:[id+':next']}));
      L.top=id; L.order.unshift(id); F('push',5,'top \u2190 newNode',vL({hl:hl1(id,'new'), ptrs:{newNode:id}, he:['top']}));
      done('Pushed '+val+' as a new node at the top. No size limit (only memory).'); return;
    }
    if(op==='pop'){
      if(L.top===null){ F('pop',1,'top = NULL \u2192 UNDERFLOW',vL({}),'bad'); done('Underflow! The stack is empty (top = NULL).','bad'); return; }
      F('pop',1,'top \u2260 NULL',vL({}));
      var t=L.top, item=L.nodes[t].v;
      F('pop',2,'temp \u2190 top',vL({hl:hl1(t,'cur'), ptrs:{temp:t}}));
      F('pop',3,'item \u2190 temp.data = '+item,vL({hl:hl1(t,'cur'), ptrs:{temp:t}}));
      L.top=L.nodes[t].next; F('pop',4,'top \u2190 top.next ('+(L.top?L.nodes[L.top].v:'NULL')+')',vL({hl:hl1(t,'del'), ptrs:{temp:t}, he:['top']}));
      delete ADDR[L.nodes[t].a]; delete L.nodes[t]; L.order.shift();
      F('pop',5,'FREE(temp)',vL({}));
      F('pop',6,'return '+item,vL({}),'ok'); done('Popped '+item+'. Its node was freed.'); return;
    }
    if(op==='peek'){
      if(L.top===null){ F('peek',1,'top = NULL \u2192 STACK EMPTY',vL({}),'bad'); done('The stack is empty: nothing to peek.','bad'); return; }
      F('peek',1,'top \u2260 NULL',vL({})); F('peek',2,'return top.data = '+L.nodes[L.top].v,vL({hl:hl1(L.top,'cur')})); done('Top element is '+L.nodes[L.top].v+'. The stack is unchanged.'); return;
    }
    if(op==='isEmpty'){
      if(L.top===null){ F('isEmpty',1,'top = NULL \u2192 TRUE',vL({})); done('isEmpty() = TRUE'); }
      else { F('isEmpty',1,'top \u2260 NULL',vL({})); F('isEmpty',2,'return FALSE',vL({})); done('isEmpty() = FALSE ('+L.order.length+' node(s)).'); } return;
    }
    if(op==='display'){
      if(L.top===null){ F('display',1,'top = NULL \u2192 STACK EMPTY',vL({}),'bad'); done('The stack is empty.','bad'); return; }
      F('display',1,'top \u2260 NULL',vL({})); var p=L.top, out=[];
      F('display',2,'temp \u2190 top',vL({hl:hl1(p,'cur'), ptrs:{temp:p}}));
      while(p!==null){ F('display',3,'temp \u2260 NULL',vL({hl:hl1(p,'cur'), ptrs:{temp:p}})); out.push(L.nodes[p].v); F('display',4,'print '+L.nodes[p].v,vL({hl:hl1(p,'cur'), ptrs:{temp:p}}),'ok'); p=L.nodes[p].next; F('display',5,'temp \u2190 temp.next ('+(p?L.nodes[p].v:'NULL')+')',vL({hl:p?hl1(p,'cur'):{}, ptrs:p?{temp:p}:{}})); }
      F('display',3,'temp = NULL \u2192 stop',vL({})); done('Display (top \u2192 bottom): '+out.join(', ')); return;
    }
  }
  function hl1(id, c){ var o={}; o[id]=c; return o; }

  var svgV=$('sv-svg');
  function render(view){ if(IMPL==='arr') drawArr(svgV, view||vA({})); else drawLL(svgV, view||vL({})); updStats(); }
  function updStats(){ if(IMPL==='arr'){ $('sv-n').textContent=A.top+1; $('sv-top').textContent=A.top; } else { $('sv-n').textContent=L.order.length; $('sv-top').textContent=L.top?('@'+L.nodes[L.top].a):'NULL'; } }
  function pseudo(alg, line){ var pc=$('sv-pc'); pc.innerHTML=''; (ALG[IMPL][alg]||[]).forEach(function(s,i){ var d=el('div', i===line&&line>0?'on':''); d.textContent=s; pc.appendChild(d); }); }
  function log(s, cls){ var lg=$('sv-log'); var d=el('div',cls||''); d.textContent=s; lg.appendChild(d); lg.scrollTop=lg.scrollHeight; }
  function msg(s, cls){ var m=$('sv-msg'); m.textContent=s; m.className='msg '+(cls||''); }
  function wait(){ if($('sv-stepmode').checked) return new Promise(function(r){ stepResolve=r; }); return sleep(parseInt($('sv-speed').value,10)); }
  $('sv-step').addEventListener('click', function(){ if(stepResolve){ var r=stepResolve; stepResolve=null; r(); } });
  $('sv-stepmode').addEventListener('change', function(){ $('sv-step').style.display=this.checked?'':'none'; if(!this.checked && stepResolve){ var r=stepResolve; stepResolve=null; r(); } });
  function setBusy(b){ busy=b; each(root.querySelectorAll('#st-s3 [data-op], #sv-rand, #sv-reset'), function(x){ x.disabled=b; }); each($('sv-impl').children, function(x){ x.disabled=b; }); if(!b) $('sv-isfull').disabled = IMPL!=='arr'; }

  async function run(op){
    if(busy) return;
    var val=parseInt($('sv-val').value,10);
    if(op==='push'){
      if(isNaN(val)){ msg('Enter a whole-number value to push.','bad'); return; }
      if(val>9999 || val<-999){ msg('Please use values between \u2212999 and 9999.','bad'); return; }
      if(IMPL==='ll' && L.order.length>=MAXL){ msg('The drawing shows at most '+MAXL+' nodes. A real linked stack keeps growing until memory runs out: that is its advantage over the array.','bad'); return; }
    }
    frames=[]; RESULT=null;
    var before = IMPL==='arr' ? cl(A) : null;
    if(IMPL==='arr') arrOp(op,val); else llOp(op,val);
    setBusy(true); $('sv-log').innerHTML=''; msg('Running\u2026','');
    log({push:'PUSH('+val+')',pop:'POP()',peek:'PEEK()',isEmpty:'IS_EMPTY()',isFull:'IS_FULL()',display:'DISPLAY()'}[op]+'   ['+(IMPL==='arr'?'array':'linked list')+']','hd');
    for(var i=0;i<frames.length;i++){
      var f=frames[i]; pseudo(f.alg,f.line);
      if(IMPL==='arr') drawArr(svgV,f.view); else drawLL(svgV,f.view);
      log(f.log, f.cls); $('sv-steps').textContent=i+1;
      await wait();
    }
    render(); if(RESULT) msg(RESULT.text, RESULT.cls); setBusy(false);
  }
  each(root.querySelectorAll('#st-s3 [data-op]'), function(b){ b.addEventListener('click', function(){ run(b.getAttribute('data-op')); }); });
  function currentVals(){ if(IMPL==='arr') return A.S.slice(0,A.top+1); var o=[]; for(var i=L.order.length-1;i>=0;i--) o.push(L.nodes[L.order[i]].v); return o; }
  each($('sv-impl').children, function(b){
    b.addEventListener('click', function(){
      if(busy) return; var vals=currentVals();
      each($('sv-impl').children, function(x){ x.classList.toggle('on', x===b); });
      IMPL=b.getAttribute('data-k'); initModels(vals.slice(0, MAXA));
      $('sv-isfull').disabled = IMPL!=='arr';
      $('sv-isfull').title = IMPL==='arr' ? '' : 'A linked stack is full only when memory runs out';
      pseudo('push',-1); render(); $('sv-log').innerHTML='';
      msg(IMPL==='arr' ? 'Array stack: top is an index; MAX = 6 cells are reserved.' : 'Linked stack: top is a pointer to the first node. isFull does not apply.','');
    });
  });
  $('sv-reset').addEventListener('click', function(){ initModels([10,20,30]); render(); pseudo('push',-1); $('sv-log').innerHTML=''; $('sv-steps').textContent='0'; msg('Stack reset to 10, 20, 30 (30 on top).',''); });
  $('sv-rand').addEventListener('click', function(){ var n=1+Math.floor(Math.random()*5), v=[]; for(var i=0;i<n;i++) v.push(5+Math.floor(Math.random()*95)); initModels(v); render(); $('sv-log').innerHTML=''; msg('New random stack with '+n+' element(s).',''); });
  initModels([10,20,30]); pseudo('push',-1); render();

  /* =================================================================
     SIDE-BY-SIDE LAB (Section 2)
     ================================================================= */
  var SB={A:null, L:null, next:10};
  var SBADDR={};
  function sbAddr(){ var a; do{ a=1000+16*Math.floor(Math.random()*560); }while(SBADDR[a]); SBADDR[a]=1; return a; }
  function sbReset(){ SB.A={S:[null,null,null,null,null,null], top:-1}; SB.L={nodes:{}, order:[], top:null, seq:0}; SBADDR={}; SB.next=10; $('sb-val').value=10; }
  function sbDraw(hlA, hlL, flyA, heL, topHot){
    drawArr($('sb-arr'), {S:SB.A.S, top:SB.A.top, hl:hlA||{}, fly:flyA||null, topHot:!!topHot});
    drawLL($('sb-ll'), {nodes:SB.L.nodes, order:SB.L.order, top:SB.L.top, hl:hlL||{}, ptrs:{}, he:heL||[]});
    var n=SB.A.top+1;
    $('sb-arr-note').textContent='top = '+SB.A.top+' | memory: '+SB.A.S.length+' cells reserved, '+n+' used';
    $('sb-ll-note').textContent='top \u2192 '+(SB.L.top?'@'+SB.L.nodes[SB.L.top].a:'NULL')+' | memory: '+n+' node(s) \u00d7 (data + next)';
  }
  function sbMsg(t,c){ var m=$('sb-msg'); m.textContent=t; m.className='msg '+(c||''); }
  $('sb-push').addEventListener('click', function(){
    var v=parseInt($('sb-val').value,10); if(isNaN(v)){ sbMsg('Enter a whole number.','bad'); return; }
    if(SB.A.top===SB.A.S.length-1){ sbDraw({},{},{v:v,i:6,out:false}); sbMsg('Array: OVERFLOW (top = MAX \u2212 1 = 5). The linked list could keep growing, but this demo keeps both in step, so the push is cancelled.','bad'); return; }
    SB.A.top++; SB.A.S[SB.A.top]=v;
    var id='s'+(SB.L.seq++); SB.L.nodes[id]={v:v, a:sbAddr(), next:SB.L.top}; SB.L.top=id; SB.L.order.unshift(id);
    var hA={}; hA[SB.A.top]='new'; var hL={}; hL[id]='new';
    sbDraw(hA,hL,null,['top',id+':next'],true);
    sbMsg('push('+v+'): array does top \u2190 top + 1 and S[top] \u2190 '+v+'; linked list creates a node, links it to the old top, and moves top.','ok');
    SB.next=v+10; $('sb-val').value=SB.next;
  });
  $('sb-pop').addEventListener('click', function(){
    if(SB.A.top===-1){ sbDraw(); sbMsg('UNDERFLOW in both: the stack is empty (top = \u22121 / top = NULL).','bad'); return; }
    var v=SB.A.S[SB.A.top], old=SB.A.top; SB.A.top--;
    var t=SB.L.top; SB.L.top=SB.L.nodes[t].next; delete SBADDR[SB.L.nodes[t].a]; delete SB.L.nodes[t]; SB.L.order.shift();
    var hA={}; hA[old]='del';
    sbDraw(hA,{},{v:v,i:old,out:true,arrow:true},['top'],true);
    sbMsg('pop() \u2192 '+v+': array only moves top down (the old value stays in S['+old+'] as garbage); linked list frees the node.','ok');
  });
  $('sb-peek').addEventListener('click', function(){
    if(SB.A.top===-1){ sbMsg('Stack is empty: nothing to peek.','bad'); return; }
    var hA={}; hA[SB.A.top]='cur'; var hL={}; hL[SB.L.top]='cur';
    sbDraw(hA,hL); sbMsg('peek() \u2192 '+SB.A.S[SB.A.top]+': read S[top] / top.data without changing anything.','ok');
  });
  $('sb-reset').addEventListener('click', function(){ sbReset(); sbDraw(); sbMsg('Both stacks are empty again.',''); });
  sbReset(); [10,20,30].forEach(function(v){ SB.A.top++; SB.A.S[SB.A.top]=v; var id='s'+(SB.L.seq++); SB.L.nodes[id]={v:v,a:sbAddr(),next:SB.L.top}; SB.L.top=id; SB.L.order.unshift(id); }); $('sb-val').value=40; sbDraw();

  /* =================================================================
     APPLICATION LAB (Section 5)
     ================================================================= */
  var AP={mode:'br', steps:[], k:0, running:false};
  var EX={br:['{[a+b]*(c-d)}','(a+b))','([)]','((a)','{[()()]}'], rev:['STACK','MCA2026','racecar'], pf:['2 3 4 * +','5 1 2 + 4 * + 3 -','6 2 / 3 *','8 2 -']};
  var HELP={br:'Push every opening bracket. On a closing bracket, the top of the stack must be its matching opener: pop it. At the end the stack must be empty.',
            rev:'Push every character, then pop them all: they come out in reverse order.',
            pf:'Tokens separated by spaces. Push numbers. On an operator, pop the right operand, then the left operand, compute, and push the result.'};
  var exI={br:0,rev:0,pf:0};
  function apBuild(){
    var s=$('ap-in').value, st=[], steps=[], m=AP.mode;
    function add(sym, act, cls){ steps.push({sym:sym, act:act, st:st.slice(), cls:cls||''}); }
    if(m==='br'){
      var pairs={')':'(', ']':'[', '}':'{'}, ok=true;
      for(var i=0;i<s.length;i++){
        var ch=s[i];
        if('([{'.indexOf(ch)>=0){ st.push(ch); add(ch,'opening \u2192 push'); }
        else if(')]}'.indexOf(ch)>=0){
          if(st.length===0){ add(ch,'closing, but stack is empty \u2192 NOT balanced','bad'); ok=false; break; }
          if(st[st.length-1]!==pairs[ch]){ add(ch,'closing, top is '+st[st.length-1]+' (needs '+pairs[ch]+') \u2192 NOT balanced','bad'); ok=false; break; }
          st.pop(); add(ch,'matches top '+pairs[ch]+' \u2192 pop');
        } else add(ch,'not a bracket \u2192 ignore');
      }
      if(ok){ if(st.length===0) add('end','stack empty \u2192 BALANCED','ok'); else add('end','stack still has '+st.join('')+' \u2192 NOT balanced (unclosed)','bad'); }
    } else if(m==='rev'){
      for(var j=0;j<s.length;j++){ st.push(s[j]); add(s[j],'push'); }
      var out='';
      while(st.length){ var c=st.pop(); out+=c; add('\u2014','pop '+c+' \u2192 output "'+out+'"'); }
      add('end','reversed string = "'+out+'"','ok');
    } else {
      var toks=s.trim().split(/\s+/), bad=false;
      for(var t=0;t<toks.length && !bad;t++){
        var tk=toks[t];
        if(/^-?\d+$/.test(tk)){ st.push(parseInt(tk,10)); add(tk,'operand \u2192 push'); }
        else if('+-*/'.indexOf(tk)>=0 && tk.length===1){
          if(st.length<2){ add(tk,'operator needs 2 operands, stack has '+st.length+' \u2192 INVALID expression','bad'); bad=true; break; }
          var b=st.pop(), a=st.pop(), r;
          if(tk==='/' && b===0){ add(tk,'division by zero \u2192 ERROR','bad'); bad=true; break; }
          r = tk==='+'?a+b : tk==='-'?a-b : tk==='*'?a*b : Math.trunc(a/b);
          st.push(r); add(tk,'pop '+b+' and '+a+'; '+a+' '+tk+' '+b+' = '+r+' \u2192 push');
        } else { add(tk,'unknown token \u2192 INVALID','bad'); bad=true; }
      }
      if(!bad){ if(st.length===1) add('end','result = '+st[0],'ok'); else add('end','stack has '+st.length+' values left \u2192 INVALID expression','bad'); }
    }
    return steps;
  }
  function apStack(arr){
    var box=$('ap-stack'); box.innerHTML='';
    if(!arr.length){ box.appendChild(el('em','','empty')); return; }
    arr.forEach(function(x,i){ var sp=el('span', i===arr.length-1?'tp':''); sp.textContent=String(x); box.appendChild(sp); });
  }
  function apRow(i){
    var s=AP.steps[i], tb=$('ap-trace');
    each(tb.querySelectorAll('tr.now'), function(r){ r.classList.remove('now'); });
    var tr=el('tr','now'); [String(i+1), s.sym, s.act, s.st.length? s.st.join(' ') : '(empty)'].forEach(function(t){ var td=el('td'); td.textContent=t; tr.appendChild(td); });
    if(s.cls) tr.classList.add(s.cls);
    tb.appendChild(tr); tr.scrollIntoView({block:'nearest'});
    apStack(s.st);
    if(i===AP.steps.length-1){ var v=$('ap-verdict'); v.textContent=s.act.replace(/^.*\u2192\s*/,'').replace(/^reversed/,'Reversed').replace(/^result/,'Result'); v.className='verdict '+(s.cls==='bad'?'bad':'ok'); }
  }
  function apStart(){ AP.steps=apBuild(); AP.k=0; $('ap-trace').innerHTML='<tr><th>#</th><th>Symbol</th><th>Action</th><th>Stack (bottom \u2192 top)</th></tr>'; $('ap-verdict').textContent=''; apStack([]); }
  $('ap-run').addEventListener('click', async function(){
    if(AP.running) return; AP.running=true; this.disabled=true; $('ap-stepb').disabled=true;
    apStart();
    for(var i=0;i<AP.steps.length;i++){ apRow(i); await sleep(650); }
    AP.k=AP.steps.length; AP.running=false; this.disabled=false; $('ap-stepb').disabled=false;
  });
  $('ap-stepb').addEventListener('click', function(){
    if(AP.running) return;
    if(AP.k===0 || AP.k>=AP.steps.length){ apStart(); }
    apRow(AP.k); AP.k++;
  });
  $('ap-ex').addEventListener('click', function(){ var m=AP.mode; exI[m]=(exI[m]+1)%EX[m].length; $('ap-in').value=EX[m][exI[m]]; apStart(); });
  $('ap-in').addEventListener('input', function(){ AP.k=0; });
  each($('ap-mode').children, function(b){
    b.addEventListener('click', function(){
      if(AP.running) return;
      each($('ap-mode').children, function(x){ x.classList.toggle('on', x===b); });
      AP.mode=b.getAttribute('data-m'); exI[AP.mode]=0; $('ap-in').value=EX[AP.mode][0]; $('ap-help').textContent=HELP[AP.mode]; apStart();
    });
  });
  $('ap-help').textContent=HELP.br; apStart();




})();
