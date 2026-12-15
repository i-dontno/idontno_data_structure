/* APPLICATIONS OF STACKS AND QUEUES: labs, visualisers and figures for this lesson (runs before the teacher engine). */
(function(){
  var root = document.getElementById('dsa-ap');
  if(!root) return;
  function $(id){ return document.getElementById(id); }
  function el(tag, cls, html){ var e=document.createElement(tag); if(cls) e.className=cls; if(html!==undefined) e.innerHTML=html; return e; }
  function sleep(ms){ return new Promise(function(r){ setTimeout(r, ms); }); }
  function each(list, fn){ Array.prototype.forEach.call(list, fn); }
  var ALG = {"exp": {"i2p": ["ALGORITHM INFIX_TO_POSTFIX(infix)", "1. S \u2190 empty stack;  postfix \u2190 empty", "2. for each token t of infix, from left to right:", "3.     if t is an operand: append t to postfix", "4.     else if t = \"(\": PUSH(S, t)", "5.     else if t = \")\":", "6.         while TOP(S) \u2260 \"(\": append POP(S) to postfix", "7.         POP(S)    // discard the \"(\"", "8.     else:    // t is an operator", "9.         while S not empty and TOP(S) \u2260 \"(\" and POPS_BEFORE(TOP(S), t):", "10.             append POP(S) to postfix", "11.         PUSH(S, t)", "12. while S not empty: append POP(S) to postfix", "13. return postfix"], "evpost": ["ALGORITHM EVALUATE_POSTFIX(postfix)", "1. S \u2190 empty stack", "2. for each token t of postfix, from left to right:", "3.     if t is an operand: PUSH(S, t)", "4.     else:    // t is an operator", "5.         B \u2190 POP(S)    // right operand comes out first", "6.         A \u2190 POP(S)    // left operand", "7.         PUSH(S, A t B)", "8. return POP(S)    // exactly one value must remain"], "evpre": ["ALGORITHM EVALUATE_PREFIX(prefix)", "1. S \u2190 empty stack", "2. for each token t of prefix, from RIGHT to LEFT:", "3.     if t is an operand: PUSH(S, t)", "4.     else:    // t is an operator", "5.         A \u2190 POP(S)    // left operand comes out first", "6.         B \u2190 POP(S)    // right operand", "7.         PUSH(S, A t B)", "8. return POP(S)"]}, "undo": {"do": ["ALGORITHM DO_ACTION(a)", "1. apply action a to the document", "2. PUSH(UndoStack, a)", "3. make RedoStack empty    // a new action cancels the redo history"], "undo": ["ALGORITHM UNDO()", "1. if UndoStack is empty: print \"Nothing to undo\"; exit", "2. a \u2190 POP(UndoStack)    // most recent action", "3. reverse action a on the document", "4. PUSH(RedoStack, a)"], "redo": ["ALGORITHM REDO()", "1. if RedoStack is empty: print \"Nothing to redo\"; exit", "2. a \u2190 POP(RedoStack)", "3. apply action a to the document again", "4. PUSH(UndoStack, a)"]}, "sched": {"fcfs": ["ALGORITHM FCFS(jobs)", "1. Q \u2190 empty queue;  ENQUEUE every job in order of arrival", "2. time \u2190 0", "3. while Q not empty:", "4.     j \u2190 DEQUEUE(Q)    // oldest job", "5.     if time < j.arrival: time \u2190 j.arrival    // CPU idle", "6.     j.start \u2190 time;  time \u2190 time + j.burst", "7.     j.finish \u2190 time", "8. for each job: TAT \u2190 finish \u2212 arrival;  WT \u2190 TAT \u2212 burst"], "rr": ["ALGORITHM ROUND_ROBIN(jobs, q)", "1. Q \u2190 empty queue;  time \u2190 0;  ENQUEUE jobs with arrival \u2264 time", "2. while Q not empty or some job has not arrived:", "3.     if Q empty: time \u2190 next arrival; ENQUEUE arrived jobs    // idle", "4.     j \u2190 DEQUEUE(Q)", "5.     run \u2190 min(q, j.remaining);  time \u2190 time + run", "6.     j.remaining \u2190 j.remaining \u2212 run", "7.     ENQUEUE jobs that arrived up to time    // new arrivals first", "8.     if j.remaining > 0: ENQUEUE(Q, j)    // back to the rear", "9.     else: j.finish \u2190 time", "10. for each job: TAT \u2190 finish \u2212 arrival;  WT \u2190 TAT \u2212 burst"]}};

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



  function pseudo(box, lines, line){ box.innerHTML=''; (lines||[]).forEach(function(s,i){ var d=el('div', i===line&&line>0?'on':''); d.textContent=s; box.appendChild(d); }); }

  /* =================================================================
     EXPRESSION ENGINE (shared by the translator lab and the visualiser)
     ================================================================= */
  var PREC={'+':1,'-':1,'*':2,'/':2,'%':2,'^':3}, RIGHT={'^':1};
  function isOp(t){ return PREC.hasOwnProperty(t); }
  function isNum(t){ return /^\d+$/.test(t); }
  function isOperand(t){ return /^(\d+|[A-Za-z])$/.test(t); }
  function fmt(x){ if(typeof x!=='number') return String(x); if(Math.abs(x-Math.round(x))<1e-9) return String(Math.round(x)); return String(Math.round(x*10000)/10000); }
  function tokenizeInfix(s){
    var out=[], i=0;
    while(i<s.length){
      var c=s[i];
      if(/\s/.test(c)){ i++; continue; }
      if(/\d/.test(c)){ var j=i; while(j<s.length && /\d/.test(s[j])) j++; out.push(s.slice(i,j)); i=j; continue; }
      if(/[A-Za-z]/.test(c) || isOp(c) || c==='(' || c===')'){ out.push(c); i++; continue; }
      if(c==='\u2212'){ out.push('-'); i++; continue; }
      throw new Error('Unexpected character "'+c+'".');
    }
    return out;
  }
  function validateInfix(toks){
    if(!toks.length) throw new Error('The expression is empty.');
    var expectOperand=true, depth=0;
    toks.forEach(function(t){
      if(isOperand(t)){ if(!expectOperand) throw new Error('Missing operator before "'+t+'".'); expectOperand=false; }
      else if(t==='('){ if(!expectOperand) throw new Error('Missing operator before "(".'); depth++; }
      else if(t===')'){ if(expectOperand) throw new Error('Missing operand before ")".'); depth--; if(depth<0) throw new Error('A ")" has no matching "(".'); }
      else { if(expectOperand) throw new Error(t==='-'?'Unary minus is not supported: write (0-5) instead of -5.':'Operator "'+t+'" is missing its left operand.'); expectOperand=true; }
    });
    if(expectOperand) throw new Error('The expression ends with an operator.');
    if(depth>0) throw new Error('A "(" is never closed.');
  }
  function popsBefore(top, t){ return PREC[top]>PREC[t] || (PREC[top]===PREC[t] && !RIGHT[t]); }
  function apply(op,a,b){
    if(op==='+') return a+b; if(op==='-') return a-b; if(op==='*') return a*b;
    if(op==='/'){ if(b===0) throw new Error('Division by zero.'); return a/b; }
    if(op==='%'){ if(b===0) throw new Error('Modulo by zero.'); return a%b; }
    return Math.pow(a,b);
  }
  // Infix -> postfix with a full trace (frames)
  function i2pFrames(src){
    var toks=tokenizeInfix(src); validateInfix(toks);
    var S=[], out=[], F=[];
    function f(i,line,act,extra){ F.push({i:i, line:line, act:act, stack:S.slice(), out:out.slice(), extra:extra||{}}); }
    toks.forEach(function(t,i){
      if(isOperand(t)){ out.push(t); f(i,3,'"'+t+'" is an operand \u2192 append to postfix',{nw:'out'}); }
      else if(t==='('){ S.push(t); f(i,4,'"(" \u2192 push',{nw:'stack'}); }
      else if(t===')'){
        f(i,5,'")" \u2192 pop until "("');
        while(S[S.length-1]!=='('){ var x=S.pop(); out.push(x); f(i,6,'pop "'+x+'" \u2192 append',{nw:'out'}); }
        S.pop(); f(i,7,'pop and discard "("');
      } else {
        f(i,8,'"'+t+'" is an operator (precedence '+PREC[t]+(RIGHT[t]?', right-assoc':'')+')');
        while(S.length && S[S.length-1]!=='(' && popsBefore(S[S.length-1],t)){ var y=S.pop(); out.push(y); f(i,10,'top "'+y+'" '+(PREC[y]>PREC[t]?'has higher precedence':'has equal precedence, '+t+' is left-assoc')+' \u2192 pop "'+y+'"',{nw:'out'}); }
        S.push(t); f(i,11,'push "'+t+'"',{nw:'stack'});
      }
    });
    while(S.length){ var z=S.pop(); out.push(z); f(toks.length,12,'end of input: pop "'+z+'" \u2192 append',{nw:'out'}); }
    f(toks.length,13,'done: postfix = '+out.join(' '),{fin:true});
    return {toks:toks, frames:F, result:out.join(' ')};
  }
  function splitRPN(s){ s=s.trim().replace(/\u2212/g,'-'); if(!s) throw new Error('The expression is empty.'); var t = /\s/.test(s) ? s.split(/\s+/) : s.split(''); t.forEach(function(x){ if(!isNum(x) && !isOp(x)) throw new Error(/^[A-Za-z]$/.test(x)?'Evaluation needs numbers; "'+x+'" is a variable.':'Invalid token "'+x+'".'); }); return t; }
  function evalFrames(src, prefix){
    var toks=splitRPN(src), S=[], F=[];
    function f(i,line,act,extra){ F.push({i:i, line:line, act:act, stack:S.map(fmt), extra:extra||{}}); }
    var order=[]; for(var k=0;k<toks.length;k++) order.push(prefix? toks.length-1-k : k);
    for(var n=0;n<order.length;n++){
      var i=order[n], t=toks[i];
      if(isNum(t)){ S.push(+t); f(i,3,'operand '+t+' \u2192 push',{nw:'stack'}); continue; }
      f(i,4,'operator "'+t+'"');
      if(S.length<2) throw {frames:F, msg:'Invalid expression: "'+t+'" needs two operands but the stack has '+S.length+'.'};
      var a,b;
      if(prefix){ a=S.pop(); f(i,5,'A \u2190 pop = '+fmt(a)+' (left operand)'); b=S.pop(); f(i,6,'B \u2190 pop = '+fmt(b)+' (right operand)'); }
      else { b=S.pop(); f(i,5,'B \u2190 pop = '+fmt(b)+' (right operand)'); a=S.pop(); f(i,6,'A \u2190 pop = '+fmt(a)+' (left operand)'); }
      var r; try{ r=apply(t,a,b); }catch(e){ throw {frames:F, msg:e.message}; }
      S.push(r); f(i,7,fmt(a)+' '+t+' '+fmt(b)+' = '+fmt(r)+' \u2192 push',{nw:'stack'});
    }
    if(S.length!==1) throw {frames:F, msg:'Invalid expression: '+S.length+' values are left on the stack (there should be exactly one).'};
    f(prefix?-1:toks.length,8,'result = '+fmt(S[0]),{fin:true});
    return {toks:toks, frames:F, result:S[0]};
  }
  function infixToPrefix(src){
    var toks=tokenizeInfix(src); validateInfix(toks);
    var rev=toks.slice().reverse().map(function(t){ return t==='('?')':t===')'?'(':t; });
    var S=[], out=[];
    rev.forEach(function(t){
      if(isOperand(t)) out.push(t);
      else if(t==='(') S.push(t);
      else if(t===')'){ while(S[S.length-1]!=='(') out.push(S.pop()); S.pop(); }
      else { while(S.length && S[S.length-1]!=='(' && (PREC[S[S.length-1]] > PREC[t] || (PREC[S[S.length-1]]===PREC[t] && RIGHT[t]))) out.push(S.pop()); S.push(t); }
    });
    while(S.length) out.push(S.pop());
    return out.reverse().join(' ');
  }
  function postfixToParen(post){
    var S=[], order=[];
    post.split(' ').forEach(function(t){ if(isOperand(t)) S.push(t); else { var b=S.pop(), a=S.pop(), e='('+a+' '+t+' '+b+')'; order.push(a+' '+t+' '+b); S.push(e); } });
    return {paren:S[0], order:order};
  }

  /* ---------------- Notation translator (Section 2) ---------------- */
  var NTEX=['A+(B*C-(D/E^F)*G)*H','a+b*c','(a+b)*c','a-b+c','a^b^c','5*(6+2)-12/4','3+4*2/(1-5)^2','(A+B)*C-D/E'], ntI=0;
  function ntUpdate(){
    var s=$('nt-in').value, ids=['nt-par','nt-post','nt-pre','nt-order','nt-val'];
    try{
      var r=i2pFrames(s), pp=postfixToParen(r.result);
      $('nt-par').textContent = pp.paren;
      $('nt-post').textContent=r.result; $('nt-pre').textContent=infixToPrefix(s);
      var od=$('nt-order'); od.innerHTML=''; if(!pp.order.length) od.textContent='(no operators)'; pp.order.forEach(function(o,i){ var d=el('div'); d.textContent=(i+1)+') '+o; od.appendChild(d); });
      if(r.toks.every(function(t){ return !/^[A-Za-z]$/.test(t); })){
        try{ $('nt-val').textContent=fmt(evalFrames(r.result,false).result); }catch(e){ $('nt-val').textContent=e.msg||e.message; }
      } else $('nt-val').textContent='(contains variables: use numbers to see a value)';
      ids.forEach(function(id){ $(id).style.color=''; });
    }catch(e){ ids.forEach(function(id){ $(id).textContent=''; }); $('nt-post').textContent=e.message; $('nt-post').style.color='var(--theme-bad)'; }
  }
  $('nt-in').addEventListener('input', ntUpdate);
  $('nt-ex').addEventListener('click', function(){ ntI=(ntI+1)%NTEX.length; $('nt-in').value=NTEX[ntI]; ntUpdate(); });
  ntUpdate();

  /* ---------------- Expression visualiser (Section 3) ---------------- */
  var EV={mode:'i2p', data:null, k:0, running:false, err:null};
  var EVEX={i2p:['A+B*(C-D)/E','A+(B*C-(D/E^F)*G)*H','a^b^c','(A+B)*C-D/E','2*(3+4)-10/5'], evpost:['5 6 2 + * 12 4 / -','2 3 1 * + 9 -','6 2 3 + - 3 8 2 / + * 2 ^ 3 +','5 3 2 * +','5 +'], evpre:['- * 5 + 6 2 / 12 4','+ 9 * 2 6','* + 2 3 - 7 4','/ 8 0']}, evI={i2p:0,evpost:0,evpre:0};
  var EVHELP={i2p:'Letters or whole numbers, operators + \u2212 * / % ^ and brackets. The operator stack decides when each operator is output.',
              evpost:'Separate tokens with spaces (e.g. 12 4 /). Scan left to right; on an operator pop B, then A.',
              evpre:'Separate tokens with spaces. Scan right to left; on an operator pop A (left operand) first, then B.'};
  function evBuild(){
    var src=$('ev-in').value; EV.err=null; EV.k=0;
    try{ EV.data = EV.mode==='i2p' ? i2pFrames(src) : evalFrames(src, EV.mode==='evpre'); }
    catch(e){
      if(e && e.frames){ var toks; try{ toks=splitRPN(src); }catch(x){ toks=[]; } EV.data={toks:toks, frames:e.frames, result:null}; EV.err=e.msg; }
      else { EV.data=null; EV.err=e.message; }
    }
    $('ev-trace').innerHTML='<tr><th>#</th><th>Token</th><th>Action</th><th>Stack</th>'+(EV.mode==='i2p'?'<th>Postfix</th>':'')+'</tr>';
    $('ev-res').textContent=''; $('ev-res').className='result';
    evDraw(-1);
    if(!EV.data){ $('ev-res').textContent=EV.err; $('ev-res').className='result bad'; }
  }
  function evDraw(k){
    var d=EV.data, f = d && k>=0 ? d.frames[k] : null;
    var tb=$('ev-toks'); tb.innerHTML='';
    if(d){ d.toks.forEach(function(t,i){ var c=''; if(f){ var prefix=EV.mode==='evpre'; if(i===f.i) c='cur'; else if(prefix ? i>f.i : i<f.i) c='done'; } if(isOp(t)||t==='('||t===')') c+=' opr'; var sp=el('span',c); sp.textContent=t; tb.appendChild(sp); }); }
    else tb.appendChild(el('em','','invalid input'));
    var st=$('ev-stack'); st.innerHTML='';
    var stack = f ? f.stack : [];
    if(!stack.length) st.appendChild(el('em','','empty'));
    else st.appendChild(el('div','cap2','TOP'));
    for(var si=stack.length-1; si>=0; si--){ var sp=el('span', si===stack.length-1 ? (f && f.extra.nw==='stack' ? 'tp nw' : 'tp') : ''); sp.textContent=String(stack[si]); st.appendChild(sp); }
    st.appendChild(el('div','cap2','BOTTOM'));
    var ob=$('ev-out'); ob.innerHTML='';
    if(EV.mode==='i2p'){ var out = f ? f.out : []; if(!out.length) ob.appendChild(el('em','','empty')); out.forEach(function(x,i){ var sp=el('span', (f && f.extra.nw==='out' && i===out.length-1)?'cur':''); sp.textContent=x; ob.appendChild(sp); }); }
    else { ob.appendChild(el('em','', f && f.extra.fin ? 'final value = '+fmt(d.result) : (stack.length? 'top of stack = '+stack[stack.length-1] : '\u2014'))); }
    pseudo($('ev-pc'), ALG.exp[EV.mode], f ? f.line : -1);
    if(f){
      var tr=$('ev-trace'); each(tr.querySelectorAll('tr.now'), function(r){ r.classList.remove('now'); });
      var row=el('tr','now'), tok = f.i>=0 && f.i<d.toks.length ? d.toks[f.i] : 'end';
      [String(k+1), tok, f.act, stack.join(' ')].concat(EV.mode==='i2p'?[f.out.join(' ')]:[]).forEach(function(t){ var td=el('td'); td.textContent=t; row.appendChild(td); });
      tr.appendChild(row); row.scrollIntoView({block:'nearest'});
      if(k===d.frames.length-1){
        if(EV.err){ $('ev-res').textContent=EV.err; $('ev-res').className='result bad'; }
        else { $('ev-res').textContent = EV.mode==='i2p' ? 'Postfix: '+d.result : 'Result = '+fmt(d.result); $('ev-res').className='result ok'; }
      }
    }
  }
  $('ev-run').addEventListener('click', async function(){
    if(EV.running) return; EV.running=true; this.disabled=true; $('ev-step').disabled=true;
    evBuild();
    if(EV.data){ for(var k=0;k<EV.data.frames.length;k++){ evDraw(k); await sleep(parseInt($('ev-speed').value,10)); } EV.k=EV.data.frames.length; }
    EV.running=false; this.disabled=false; $('ev-step').disabled=false;
  });
  $('ev-step').addEventListener('click', function(){
    if(EV.running) return;
    if(!EV.data || EV.k===0 || EV.k>=EV.data.frames.length){ evBuild(); if(!EV.data) return; }
    evDraw(EV.k); EV.k++;
  });
  $('ev-ex').addEventListener('click', function(){ var m=EV.mode; evI[m]=(evI[m]+1)%EVEX[m].length; $('ev-in').value=EVEX[m][evI[m]]; evBuild(); });
  $('ev-in').addEventListener('input', function(){ EV.k=0; });
  each($('ev-mode').children, function(b){ b.addEventListener('click', function(){ if(EV.running) return; each($('ev-mode').children, function(x){ x.classList.toggle('on', x===b); }); EV.mode=b.getAttribute('data-m'); evI[EV.mode]=0; $('ev-in').value=EVEX[EV.mode][0]; $('ev-help').textContent=EVHELP[EV.mode]; $('ev-outlbl').textContent = EV.mode==='i2p' ? 'Postfix output' : 'Value'; evBuild(); }); });
  $('ev-help').textContent=EVHELP.i2p; evBuild();

  /* ---------------- Undo / redo simulator ---------------- */
  var UR={words:[], us:[], rs:[], busy:false, lastNew:-1};
  function urLabel(a){ return (a.k==='type'?'+':'\u2212')+a.w; }
  function urDraw(hiU, hiR){
    var doc=$('ur-doc'); doc.innerHTML='';
    UR.words.forEach(function(w,i){ var sp=el('span','w'+(i===UR.lastNew?' nw':'')); sp.textContent=w; doc.appendChild(sp); doc.appendChild(document.createTextNode(' ')); });
    doc.appendChild(el('span','caret'));
    [['ur-us',UR.us,hiU],['ur-rs',UR.rs,hiR]].forEach(function(p){
      var box=$(p[0]); box.innerHTML='';
      if(!p[1].length) box.appendChild(el('em','','empty'));
      else box.appendChild(el('div','cap2','TOP'));
      for(var i=p[1].length-1; i>=0; i--){ var a=p[1][i], top=i===p[1].length-1; var sp=el('span', top ? 'tp'+(p[2]?' nw':'') : ''); sp.textContent=(a.k==='type'?'type "':'delete "')+a.w+'"'; box.appendChild(sp); }
      box.appendChild(el('div','cap2','BOTTOM'));
    });
  }
  function urLog(s,c){ var lg=$('ur-log'); var d=el('div',c||''); d.textContent=s; lg.appendChild(d); lg.scrollTop=lg.scrollHeight; }
  function urMsg(s,c){ var m=$('ur-msg'); m.textContent=s; m.className='msg '+(c||''); }
  function urBusy(b){ UR.busy=b; ['ur-type','ur-del','ur-undo','ur-redo','ur-clear'].forEach(function(id){ $(id).disabled=b; }); }
  async function urSteps(alg, steps){
    urBusy(true);
    for(var i=0;i<steps.length;i++){ var s=steps[i]; if(s.fn) s.fn(); pseudo($('ur-pc'), ALG.undo[alg], s.line); urDraw(s.hu, s.hr); if(s.log) urLog(s.log, s.c); await sleep(420); }
    urBusy(false);
  }
  function urDo(action){
    var redoCount=UR.rs.length;
    urLog((action.k==='type'?'TYPE "':'DELETE "')+action.w+'"','hd');
    urSteps('do',[
      {line:1, fn:function(){ if(action.k==='type'){ UR.words.push(action.w); UR.lastNew=UR.words.length-1; } else { UR.words.pop(); UR.lastNew=-1; } }, log:(action.k==='type'?'append "':'remove "')+action.w+'" in the document'},
      {line:2, fn:function(){ UR.us.push(action); }, hu:true, log:'push '+urLabel(action)+' onto the undo stack'},
      {line:3, fn:function(){ UR.rs=[]; }, log: redoCount ? 'redo stack cleared ('+redoCount+' action(s) discarded)' : 'redo stack is already empty', c: redoCount?'bad':''}
    ]).then(function(){ urMsg(redoCount ? 'New action recorded. The redo history ('+redoCount+' action(s)) was discarded.' : 'Action recorded on the undo stack.', redoCount?'bad':'ok'); });
  }
  $('ur-type').addEventListener('click', function(){
    if(UR.busy) return; var w=$('ur-word').value.trim();
    if(!w){ urMsg('Type a word first.','bad'); return; }
    if(w.length>24){ urMsg('Please use a word of at most 24 characters.','bad'); return; }
    if(UR.words.length>=12){ urMsg('The demo document holds up to 12 words. Delete or undo some first.','bad'); return; }
    urDo({k:'type', w:w});
    var next={'Stacks':'and','and':'Queues','Queues':'are','are':'everywhere'}; $('ur-word').value = next[w] || '';
  });
  $('ur-del').addEventListener('click', function(){ if(UR.busy) return; if(!UR.words.length){ urMsg('The document is empty: nothing to delete.','bad'); return; } urDo({k:'delete', w:UR.words[UR.words.length-1]}); });
  $('ur-undo').addEventListener('click', function(){
    if(UR.busy) return;
    urLog('UNDO','hd');
    if(!UR.us.length){ pseudo($('ur-pc'), ALG.undo.undo, 1); urLog('undo stack empty \u2192 nothing to undo','bad'); urMsg('Nothing to undo.','bad'); return; }
    var a=UR.us[UR.us.length-1];
    urSteps('undo',[
      {line:1, log:'undo stack not empty'},
      {line:2, fn:function(){ UR.us.pop(); }, log:'pop '+urLabel(a)+' from the undo stack'},
      {line:3, fn:function(){ if(a.k==='type'){ UR.words.pop(); UR.lastNew=-1; } else { UR.words.push(a.w); UR.lastNew=UR.words.length-1; } }, log:(a.k==='type'?'reverse: remove "':'reverse: put back "')+a.w+'"'},
      {line:4, fn:function(){ UR.rs.push(a); }, hr:true, log:'push '+urLabel(a)+' onto the redo stack'}
    ]).then(function(){ urMsg('Undid '+(a.k==='type'?'typing':'deleting')+' "'+a.w+'".','ok'); });
  });
  $('ur-redo').addEventListener('click', function(){
    if(UR.busy) return;
    urLog('REDO','hd');
    if(!UR.rs.length){ pseudo($('ur-pc'), ALG.undo.redo, 1); urLog('redo stack empty \u2192 nothing to redo','bad'); urMsg('Nothing to redo.','bad'); return; }
    var a=UR.rs[UR.rs.length-1];
    urSteps('redo',[
      {line:1, log:'redo stack not empty'},
      {line:2, fn:function(){ UR.rs.pop(); }, log:'pop '+urLabel(a)+' from the redo stack'},
      {line:3, fn:function(){ if(a.k==='type'){ UR.words.push(a.w); UR.lastNew=UR.words.length-1; } else { UR.words.pop(); UR.lastNew=-1; } }, log:'apply again: '+(a.k==='type'?'type "':'delete "')+a.w+'"'},
      {line:4, fn:function(){ UR.us.push(a); }, hu:true, log:'push '+urLabel(a)+' onto the undo stack'}
    ]).then(function(){ urMsg('Redid '+(a.k==='type'?'typing':'deleting')+' "'+a.w+'".','ok'); });
  });
  $('ur-clear').addEventListener('click', function(){ if(UR.busy) return; UR.words=[]; UR.us=[]; UR.rs=[]; UR.lastNew=-1; $('ur-log').innerHTML=''; $('ur-word').value='Stacks'; pseudo($('ur-pc'), ALG.undo['do'], -1); urDraw(); urMsg('Empty document, empty stacks.',''); });
  pseudo($('ur-pc'), ALG.undo['do'], -1); urDraw();

  /* ---------------- Job scheduling simulator ---------------- */
  var JS={mode:'fcfs', steps:[], k:0, running:false, jobs:[], err:''};
  var JCOL=['var(--theme-accent-2)','var(--theme-ok-bg)','color-mix(in srgb, var(--chart-1) 34%, var(--theme-surface))','color-mix(in srgb, var(--chart-5) 34%, var(--theme-surface))','color-mix(in srgb, var(--chart-4) 45%, var(--theme-surface))','color-mix(in srgb, var(--chart-3) 34%, var(--theme-surface))','var(--theme-bad-bg)','color-mix(in srgb, var(--chart-2) 34%, var(--theme-surface))'];
  function jsParse(){
    var parts=$('js-in').value.split(','), jobs=[], err='';
    parts.forEach(function(p){ p=p.trim(); if(!p) return; var m=p.match(/^([A-Za-z0-9_]+)\s*[:\s]\s*(\d+)\s*[:\s]\s*(\d+)$/); if(!m || +m[3]<1){ err='Could not read "'+p+'". Use name:arrival:burst, e.g. J1:0:5.'; return; } jobs.push({n:m[1], a:+m[2], b:+m[3]}); });
    if(!err && !jobs.length) err='Enter at least one job.';
    if(jobs.length>8) err='Please use at most 8 jobs.';
    var names={}; jobs.forEach(function(j){ if(names[j.n]) err='Job names must be different ("'+j.n+'" repeats).'; names[j.n]=1; });
    var tot=jobs.reduce(function(s,j){ return s+j.b; },0); if(tot>60) err='Keep the total burst time at 60 or less for a readable chart.';
    if(jobs.some(function(j){ return j.a>40; })) err='Keep arrival times at 40 or less.';
    jobs.forEach(function(j,i){ j.color=JCOL[i%JCOL.length]; j.idx=i; });
    return {jobs:jobs, err:err};
  }
  function simulate(jobs, mode, q){
    var sorted=jobs.slice().sort(function(x,y){ return x.a-y.a || x.idx-y.idx; });
    var steps=[], time=0, finish={};
    if(mode==='fcfs'){
      var Q=sorted.map(function(j){ return j.n; }), by={}; jobs.forEach(function(j){ by[j.n]=j; });
      while(Q.length){
        var j=by[Q[0]];
        if(time<j.a){ steps.push({idle:true, start:time, end:j.a, line:5, queue:Q.slice(), note:'CPU idle until '+j.n+' arrives at '+j.a}); time=j.a; }
        Q.shift(); var st=time; time+=j.b; finish[j.n]=time;
        steps.push({job:j.n, color:j.color, start:st, end:time, line:6, queue:Q.filter(function(n){ return by[n].a<=time; }), note:j.n+' runs '+st+'\u2013'+time+' and finishes'});
      }
      return {steps:steps, finish:finish};
    }
    var pending=sorted.slice(), ready=[], rem={}, by2={}; jobs.forEach(function(j){ rem[j.n]=j.b; by2[j.n]=j; });
    function admit(t){ var added=[]; while(pending.length && pending[0].a<=t){ var p=pending.shift(); ready.push(p.n); added.push(p.n); } return added; }
    admit(time);
    while(ready.length || pending.length){
      if(!ready.length){ var na=pending[0].a; steps.push({idle:true, start:time, end:na, line:3, queue:[], note:'ready queue empty: CPU idle until '+na}); time=na; admit(time); }
      var jn=ready.shift(), run=Math.min(q, rem[jn]), s0=time; time+=run; rem[jn]-=run;
      var arrived=admit(time), note=jn+' runs '+s0+'\u2013'+time;
      if(arrived.length) note+='; arrived meanwhile: '+arrived.join(', ');
      if(rem[jn]>0){ ready.push(jn); note+='; '+jn+' has '+rem[jn]+' left \u2192 back to the rear'; } else { finish[jn]=time; note+='; '+jn+' finishes'; }
      steps.push({job:jn, color:by2[jn].color, start:s0, end:time, line:rem[jn]>0?8:9, queue:ready.slice(), note:note});
    }
    return {steps:steps, finish:finish};
  }
  function averages(jobs, finish){ var tw=0, tt=0; jobs.forEach(function(j){ var t=finish[j.n]-j.a; tt+=t; tw+=t-j.b; }); return {tat:tt/jobs.length, wt:tw/jobs.length}; }
  function jsChips(names){ var box=$('js-queue'); box.innerHTML=''; if(!names.length){ box.appendChild(el('em','','empty')); return; } box.appendChild(el('span','end','FRONT \u2192')); names.forEach(function(n,i){ var sp=el('span', i===0?'f':''); sp.textContent=n; box.appendChild(sp); }); box.appendChild(el('span','end','\u2190 REAR')); }
  function jsBuild(){
    var p=jsParse(), q=parseInt($('js-q').value,10);
    JS.err=p.err; JS.jobs=p.jobs; JS.k=0;
    if(!JS.err && JS.mode==='rr' && (isNaN(q)||q<1)) JS.err='Time quantum must be a positive whole number.';
    $('js-gantt').innerHTML=''; $('js-res').innerHTML=''; $('js-time').textContent='0'; $('js-cpu').textContent='idle'; jsChips([]);
    pseudo($('js-pc'), ALG.sched[JS.mode], -1);
    if(JS.err){ $('js-res').innerHTML='<p style="color:var(--theme-bad);font-weight:600"></p>'; $('js-res').firstChild.textContent=JS.err; JS.steps=[]; return; }
    var r=simulate(JS.jobs, JS.mode, q); JS.steps=r.steps; JS.finish=r.finish;
    var first=JS.jobs.filter(function(j){ return j.a===0; }).map(function(j){ return j.n; });
    jsChips(first);
  }
  function jsShow(k){
    var s=JS.steps[k];
    $('js-time').textContent=s.end; $('js-cpu').textContent = s.idle ? 'idle' : s.job+' ('+s.start+'\u2013'+s.end+')';
    jsChips(s.queue);
    pseudo($('js-pc'), ALG.sched[JS.mode], s.line);
    var g=el('div', s.idle?'idle':''); g.style.flex=String(s.end-s.start); if(!s.idle) g.style.background=s.color;
    var b=el('b'); b.textContent = s.idle ? 'idle' : s.job; g.appendChild(b); var sm=el('small'); sm.textContent=String(s.start); g.appendChild(sm); g.title=s.note;
    var endT=$('js-gantt').querySelector('.gend'); if(endT) endT.parentNode.removeChild(endT);
    $('js-gantt').appendChild(g);
    var e2=el('span','gend'); e2.textContent=String(s.end); $('js-gantt').appendChild(e2);
    var res=$('js-res'); var note=res.querySelector('.note'); if(!note){ res.innerHTML=''; note=el('p','note'); note.style.fontWeight='600'; res.appendChild(note); } note.textContent='Step '+(k+1)+': '+s.note;
    if(k===JS.steps.length-1){
      var h='<table><tr><th>Job</th><th>Arrival</th><th>Burst</th><th>Finish</th><th>TAT = finish \u2212 arrival</th><th>WT = TAT \u2212 burst</th></tr>';
      JS.jobs.forEach(function(j){ var f=JS.finish[j.n], t=f-j.a; h+='<tr><td>'+j.n+'</td><td>'+j.a+'</td><td>'+j.b+'</td><td>'+f+'</td><td>'+t+'</td><td>'+(t-j.b)+'</td></tr>'; });
      var av=averages(JS.jobs, JS.finish);
      h+='<tr><td colspan="4"><b>Average</b></td><td><b>'+av.tat.toFixed(2)+'</b></td><td><b>'+av.wt.toFixed(2)+'</b></td></tr></table>';
      res.innerHTML=h; $('js-cpu').textContent='all jobs done';
      pseudo($('js-pc'), ALG.sched[JS.mode], JS.mode==='fcfs'?8:10);
    }
  }
  $('js-run').addEventListener('click', async function(){
    if(JS.running) return; JS.running=true; this.disabled=true; $('js-step').disabled=true;
    jsBuild(); await sleep(350);
    for(var k=0;k<JS.steps.length;k++){ jsShow(k); await sleep(750); }
    JS.k=JS.steps.length; JS.running=false; this.disabled=false; $('js-step').disabled=false;
  });
  $('js-step').addEventListener('click', function(){ if(JS.running) return; if(JS.k===0 || JS.k>=JS.steps.length){ jsBuild(); if(JS.err) return; } jsShow(JS.k); JS.k++; });
  $('js-cmp').addEventListener('click', function(){
    if(JS.running) return;
    var p=jsParse(), q=parseInt($('js-q').value,10);
    if(p.err){ $('js-res').innerHTML='<p style="color:var(--theme-bad);font-weight:600"></p>'; $('js-res').firstChild.textContent=p.err; return; }
    if(isNaN(q)||q<1) q=2;
    var f=simulate(p.jobs,'fcfs',q), r=simulate(p.jobs,'rr',q), af=averages(p.jobs,f.finish), ar=averages(p.jobs,r.finish);
    var h='<table><tr><th>Policy</th><th>Avg TAT</th><th>Avg WT</th><th>Finish times</th></tr>';
    h+='<tr><td>FCFS</td><td>'+af.tat.toFixed(2)+'</td><td>'+af.wt.toFixed(2)+'</td><td>'+p.jobs.map(function(j){ return j.n+'='+f.finish[j.n]; }).join(', ')+'</td></tr>';
    h+='<tr><td>Round robin (q = '+q+')</td><td>'+ar.tat.toFixed(2)+'</td><td>'+ar.wt.toFixed(2)+'</td><td>'+p.jobs.map(function(j){ return j.n+'='+r.finish[j.n]; }).join(', ')+'</td></tr></table>';
    h+='<p style="font-size:.9em;color:var(--ink2)">Lower averages are better. Try a larger quantum: round robin starts to behave like FCFS.</p>';
    $('js-res').innerHTML=h; JS.k=0;
  });
  each($('js-mode').children, function(b){ b.addEventListener('click', function(){ if(JS.running) return; each($('js-mode').children, function(x){ x.classList.toggle('on', x===b); }); JS.mode=b.getAttribute('data-m'); jsBuild(); }); });
  ['js-in','js-q'].forEach(function(id){ $(id).addEventListener('input', function(){ JS.k=0; }); });
  jsBuild();
})();
