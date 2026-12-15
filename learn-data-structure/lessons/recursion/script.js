/* RECURSION: labs, visualisers and figures for this lesson (runs before the teacher engine). */
(function(){
  var root = document.getElementById('dsa-rc'); if(!root) return;
  function $(id){ return document.getElementById(id); }
  function el(tag, cls, html){ var e=document.createElement(tag); if(cls) e.className=cls; if(html!==undefined) e.innerHTML=html; return e; }
  function each(list, fn){ Array.prototype.forEach.call(list, fn); }
    /* tabs */
  each(root.querySelectorAll('.tabs'), function(group){
    var btns = group.querySelectorAll('.tab-btn');
    each(btns, function(b){ b.addEventListener('click', function(){
      each(btns, function(x){ x.classList.remove('on'); var p=$(x.getAttribute('data-pane')); if(p) p.classList.remove('on'); });
      b.classList.add('on'); var pane=$(b.getAttribute('data-pane')); if(pane) pane.classList.add('on');
    }); });
  });
  /* copy buttons */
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


  /* ---------- call stack visualiser ---------- */
  function genEvents(kind, n){
    var ev=[], calls=0;
    function P(lab, note){ calls++; ev.push({t:'push', lab:lab, note:note}); }
    function R(lab, val, note){ ev.push({t:'pop', lab:lab, val:val, note:note}); }
    function fact(k){
      var lab='factorial('+k+')';
      P(lab, k<=1 ? 'Call '+lab+': n ≤ 1, this is the base case.' : 'Call '+lab+': needs factorial('+(k-1)+') first, so it waits.');
      var r; if(k<=1){ r=1; R(lab,r,lab+' returns 1 (base case).'); return r; }
      var s=fact(k-1); r=k*s; R(lab,r,lab+' returns '+k+' × '+s+' = '+r+'.'); return r;
    }
    function sum(k){
      var lab='sum_n('+k+')';
      P(lab, k===0 ? 'Call '+lab+': n is 0, base case.' : 'Call '+lab+': needs sum_n('+(k-1)+') first, so it waits.');
      var r; if(k===0){ r=0; R(lab,r,lab+' returns 0 (base case).'); return r; }
      var s=sum(k-1); r=k+s; R(lab,r,lab+' returns '+k+' + '+s+' = '+r+'.'); return r;
    }
    function fib(k){
      var lab='fib('+k+')';
      P(lab, k<=1 ? 'Call '+lab+': base case.' : 'Call '+lab+': needs fib('+(k-1)+') and fib('+(k-2)+').');
      var r; if(k<=1){ r=k; R(lab,r,lab+' returns '+k+' (base case).'); return r; }
      var a=fib(k-1), b=fib(k-2); r=a+b; R(lab,r,lab+' returns '+a+' + '+b+' = '+r+'.'); return r;
    }
    function pw(k){
      var lab='power(2, '+k+')';
      P(lab, k===0 ? 'Call '+lab+': exponent 0, base case.' : 'Call '+lab+': needs power(2, '+(k-1)+') first.');
      var r; if(k===0){ r=1; R(lab,r,lab+' returns 1 (base case).'); return r; }
      var s=pw(k-1); r=2*s; R(lab,r,lab+' returns 2 × '+s+' = '+r+'.'); return r;
    }
    ({fact:fact,sum:sum,fib:fib,pow:pw})[kind](n);
    return {ev:ev, calls:calls};
  }
  var EV=[], TOTAL=0, step=0, timer=null;
  function stackAt(i){ // state after i events; last event shown partially
    var st=[], mx=0;
    for(var k=0;k<i;k++){
      var e=EV[k], last=(k===i-1);
      if(e.t==='push'){ st.push({lab:e.lab, ret:null}); }
      else { if(last){ st[st.length-1].ret=e.val; } else { st.pop(); } }
    }
    return st;
  }
  function maxDepthUpTo(i){ var d=0,m=0; for(var k=0;k<i;k++){ if(EV[k].t==='push'){ d++; if(d>m) m=d; } else d--; } return m; }
  function renderStack(){
    var st=stackAt(step), box=$('rc-stk'); box.innerHTML='';
    if(!st.length){ box.appendChild(el('div','empty', step===0 ? 'Stack is empty. Press Step.' : 'Stack is empty: all calls have returned.')); }
    st.forEach(function(f,idx){
      var cls='fr'+(f.ret!==null?' ret':(idx===st.length-1?' top':''));
      box.appendChild(el('div',cls,'<span>'+f.lab+'</span><small>'+(f.ret!==null?'returns '+f.ret:(idx===st.length-1?'running':'waiting'))+'</small>'));
    });
    var log=$('rc-log'); log.innerHTML='';
    for(var k=0;k<step;k++){ log.appendChild(el('div', EV[k].t==='pop'?'ok':'hd', (k+1)+'. '+EV[k].note)); }
    log.scrollTop=log.scrollHeight;
    $('rc-st').textContent=step; $('rc-tt').textContent=EV.length;
    $('rc-dp').textContent=st.length; $('rc-mx').textContent=maxDepthUpTo(step);
    $('rc-cl').textContent=TOTAL;
    $('rc-msg').textContent = step>=EV.length && EV.length ? 'Finished. Final answer: '+EV[EV.length-1].val : '';
    $('rc-step').disabled = step>=EV.length; $('rc-prev2').disabled = step===0;
  }
  function stopPlay(){ if(timer){ clearInterval(timer); timer=null; $('rc-play').textContent='Auto play'; } }
  function loadViz(){
    stopPlay();
    var n=parseInt($('rc-n').value,10); if(isNaN(n)||n<0) n=0;
    var kind=$('rc-fn').value, cap=(kind==='fib'?6:8); if(n>cap) n=cap; $('rc-n').value=n;
    var g=genEvents(kind,n); EV=g.ev; TOTAL=g.calls; step=0; renderStack();
  }
  $('rc-build').addEventListener('click', loadViz);
  $('rc-fn').addEventListener('change', function(){ $('rc-n').value = (this.value==='fib'?4:4); loadViz(); });
  $('rc-step').addEventListener('click', function(){ if(step<EV.length){ step++; renderStack(); } });
  $('rc-prev2').addEventListener('click', function(){ stopPlay(); if(step>0){ step--; renderStack(); } });
  $('rc-reset').addEventListener('click', function(){ stopPlay(); step=0; renderStack(); });
  $('rc-play').addEventListener('click', function(){
    if(timer){ stopPlay(); return; }
    if(step>=EV.length) step=0;
    this.textContent='Pause';
    timer=setInterval(function(){ if(step>=EV.length){ stopPlay(); return; } step++; renderStack(); }, 700);
  });
  loadViz();

  /* ---------- fibonacci call counter ---------- */
  function fibCalls(n){ var a=1,b=1; if(n<=1) return 1; for(var i=2;i<=n;i++){ var c=a+b+1; a=b; b=c; } return b; }
  function fibRun(){
    var n=parseInt($('rc-fn-n').value,10); if(isNaN(n)||n<0) n=0; if(n>35) n=35; $('rc-fn-n').value=n;
    var naive=fibCalls(n), memo = n<=1 ? 1 : 2*n-1;
    $('rc-fn-out').innerHTML='<div><b>fib('+n+')</b></div><div>Naive recursion: <b>'+naive.toLocaleString()+'</b> calls</div><div>With memoization: <b>'+memo.toLocaleString()+'</b> calls</div><div>Saved: <b>'+(naive/memo>=2?Math.round(naive/memo).toLocaleString()+'× fewer calls':'about the same')+'</b></div>';
  }
  $('rc-fn-go').addEventListener('click', fibRun); fibRun();
})();
