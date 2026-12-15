/* HASHING: labs, visualisers and figures for this lesson (runs before the teacher engine). */
(function(){
  var root = document.getElementById('dsa-hs'); if(!root) return;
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


  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
  /* ---------- hash function calculator ---------- */
  function calcHashes(){
    var k=parseInt($('hf1-k').value,10), m=parseInt($('hf1-m').value,10), o=$('hf1-out');
    if(isNaN(k)||k<0||isNaN(m)||m<2){ o.innerHTML='<span class="badc">Enter a non-negative key and a table size of at least 2.</span>'; return; }
    var A=0.6180339887, prod=k*A, frac=prod%1, mul=Math.floor(m*frac);
    var sq=String(k*k), r=String(m-1).length, st=Math.floor((sq.length-r)/2), mid=parseInt(sq.substr(st,r),10)%m;
    var d=String(k), parts=[], i; for(i=0;i<d.length;i+=2) parts.push(parseInt(d.substr(i,2),10));
    var fsum=parts.reduce(function(a,b){return a+b;},0);
    o.innerHTML='<div><b>Division:</b> '+k+' % '+m+' = <b>'+(k%m)+'</b></div>'
      +'<div><b>Multiplication:</b> '+k+' × '+A+' = '+prod.toFixed(4)+', fraction '+frac.toFixed(4)+', floor('+m+' × '+frac.toFixed(4)+') = <b>'+mul+'</b></div>'
      +'<div><b>Mid-square:</b> '+k+'² = '+sq+', middle '+r+' digit(s) = '+sq.substr(st,r)+' → <b>'+mid+'</b></div>'
      +'<div><b>Folding (groups of 2):</b> '+parts.join(' + ')+' = '+fsum+', '+fsum+' % '+m+' = <b>'+(fsum%m)+'</b></div>';
  }
  $('hf1-go').addEventListener('click', calcHashes);
  $('hf1-k').addEventListener('keydown', function(e){ if(e.key==='Enter') calcHashes(); });
  calcHashes();

  /* ---------- hash table simulator ---------- */
  var SIM={method:'chain', m:7, chain:[], slots:[], n:0};
  function simReset(){
    var m=parseInt($('hs-sim-size').value,10); if(isNaN(m)||m<3) m=3; if(m>13) m=13; $('hs-sim-size').value=m;
    SIM.method=$('hs-sim-m').value; SIM.m=m; SIM.n=0; SIM.chain=[]; SIM.slots=[];
    for(var i=0;i<m;i++){ SIM.chain.push([]); SIM.slots.push(null); }
    $('hs-sim-log').innerHTML=''; $('hs-sim-msg').textContent=''; simRender();
  }
  function h1(k){ return k%SIM.m; }
  function h2(k){ return 1+(k%(SIM.m-1)); }
  function probe(k,i){
    if(SIM.method==='linear') return (h1(k)+i)%SIM.m;
    if(SIM.method==='quad') return (h1(k)+i*i)%SIM.m;
    return (h1(k)+i*h2(k))%SIM.m;
  }
  function log(t, cls){ var d=el('div',cls||'',esc(t)); $('hs-sim-log').appendChild(d); $('hs-sim-log').scrollTop=1e6; }
  function simRender(hit, cls){
    var t=$('hs-sim-table'); t.innerHTML='';
    for(var i=0;i<SIM.m;i++){
      var row=el('div','hs-row'); row.appendChild(el('div','hs-idx',String(i)));
      var cell=el('div','hs-cell');
      if(SIM.method==='chain'){
        var ch=SIM.chain[i];
        if(!ch.length){ cell.className+=' empty'; cell.textContent='null'; }
        else ch.forEach(function(k,j){ cell.appendChild(el('span','hs-node',String(k))); if(j<ch.length-1) cell.appendChild(el('span','hs-ar','→')); });
      } else {
        var s=SIM.slots[i];
        if(s===null){ cell.className+=' empty'; cell.textContent='empty'; }
        else if(s==='DEL'){ cell.className+=' del'; cell.textContent='deleted'; }
        else cell.textContent=String(s);
      }
      if(hit===i) cell.className+=(' '+(cls||'hit'));
      row.appendChild(cell); t.appendChild(row);
    }
    $('hs-sim-n').textContent=SIM.n; $('hs-sim-lf').textContent=(SIM.n/SIM.m).toFixed(2);
  }
  function getKey(){ var k=parseInt($('hs-sim-k').value,10); if(isNaN(k)||k<0){ $('hs-sim-msg').className='msg bad'; $('hs-sim-msg').textContent='Enter a non-negative integer key.'; return null; } $('hs-sim-msg').className='msg'; $('hs-sim-msg').textContent=''; return k; }
  function simInsert(k){
    if(k===null||k===undefined) return;
    log('Insert '+k+': h('+k+') = '+k+' % '+SIM.m+' = '+h1(k),'hd');
    if(SIM.method==='chain'){
      var idx=h1(k), ch=SIM.chain[idx];
      if(ch.indexOf(k)>-1){ log('  key already present: nothing to add (duplicates are updated, not repeated)','bad'); simRender(idx); return; }
      if(ch.length) log('  collision with '+ch.join(', ')+' -> append to the chain','bad'); else log('  empty bucket','ok');
      ch.push(k); SIM.n++; simRender(idx,'new'); return;
    }
    var firstFree=-1;
    for(var i=0;i<SIM.m;i++){
      var idx2=probe(k,i), s=SIM.slots[idx2];
      log('  probe '+i+': index '+idx2+' -> '+(s===null?'empty':s==='DEL'?'deleted':s), s===null?'ok':'bad');
      if(s===null){ var t=firstFree>-1?firstFree:idx2; SIM.slots[t]=k; SIM.n++; log('  placed at index '+t,'ok'); simRender(t,'new'); return; }
      if(s==='DEL'){ if(firstFree<0) firstFree=idx2; }
      else if(s===k){ log('  key already present','bad'); simRender(idx2); return; }
    }
    if(firstFree>-1){ SIM.slots[firstFree]=k; SIM.n++; log('  placed in the first deleted slot, index '+firstFree,'ok'); simRender(firstFree,'new'); return; }
    log('  no free slot found in '+SIM.m+' probes: insertion FAILED'+(SIM.method==='quad'?' (the i² sequence reaches only some slots)':''),'bad'); simRender();
  }
  function simSearch(k){
    if(k===null) return;
    log('Search '+k+': start at index '+h1(k),'hd');
    if(SIM.method==='chain'){
      var idx=h1(k), ch=SIM.chain[idx], steps=0;
      for(var j=0;j<ch.length;j++){ steps++; log('  compare '+ch[j]+' == '+k+' ? '+(ch[j]===k), ch[j]===k?'ok':'bad'); if(ch[j]===k){ log('  FOUND after '+steps+' comparison(s)','ok'); simRender(idx); return; } }
      log('  NOT FOUND (chain exhausted after '+steps+' comparison(s))','bad'); simRender(idx,'del'); return;
    }
    for(var i=0;i<SIM.m;i++){
      var idx2=probe(k,i), s=SIM.slots[idx2];
      log('  probe '+i+': index '+idx2+' -> '+(s===null?'empty':s==='DEL'?'deleted (skip)':s), s===k?'ok':'');
      if(s===null){ log('  empty slot reached: NOT FOUND','bad'); simRender(idx2,'del'); return; }
      if(s===k){ log('  FOUND at index '+idx2,'ok'); simRender(idx2); return; }
    }
    log('  probed every slot: NOT FOUND','bad'); simRender();
  }
  function simDelete(k){
    if(k===null) return;
    log('Delete '+k+': start at index '+h1(k),'hd');
    if(SIM.method==='chain'){
      var idx=h1(k), p=SIM.chain[idx].indexOf(k);
      if(p<0){ log('  not in the chain: nothing deleted','bad'); simRender(idx); return; }
      SIM.chain[idx].splice(p,1); SIM.n--; log('  removed from the chain','ok'); simRender(idx); return;
    }
    for(var i=0;i<SIM.m;i++){
      var idx2=probe(k,i), s=SIM.slots[idx2];
      log('  probe '+i+': index '+idx2+' -> '+(s===null?'empty':s==='DEL'?'deleted (skip)':s));
      if(s===null){ log('  not found: nothing deleted','bad'); simRender(idx2); return; }
      if(s===k){ SIM.slots[idx2]='DEL'; SIM.n--; log('  marked as a tombstone (not emptied!)','ok'); simRender(idx2,'del'); return; }
    }
    log('  not found','bad'); simRender();
  }
  $('hs-sim-ins').addEventListener('click', function(){ simInsert(getKey()); });
  $('hs-sim-sea').addEventListener('click', function(){ simSearch(getKey()); });
  $('hs-sim-del').addEventListener('click', function(){ simDelete(getKey()); });
  $('hs-sim-reset').addEventListener('click', simReset);
  $('hs-sim-m').addEventListener('change', simReset);
  $('hs-sim-size').addEventListener('change', simReset);
  $('hs-sim-demo').addEventListener('click', function(){ simReset(); [10,17,24,31,15].forEach(simInsert); });
  simReset();
})();
