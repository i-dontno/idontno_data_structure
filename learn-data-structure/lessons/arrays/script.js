/* ARRAYS: labs, visualisers and figures for this lesson (runs before the teacher engine). */
(function(){
  var root = document.getElementById('dsa-arr');
  if(!root) return;
  function $(id){ return document.getElementById(id); }
  function el(tag, cls, html){ var e=document.createElement(tag); if(cls) e.className=cls; if(html!==undefined) e.innerHTML=html; return e; }
  function sleep(ms){ return new Promise(function(r){ setTimeout(r, ms); }); }

  /* ---------------- tabs ---------------- */
  var tabGroups = root.querySelectorAll('.tabs');
  Array.prototype.forEach.call(tabGroups, function(group){
    var btns = group.querySelectorAll('.tab-btn');
    Array.prototype.forEach.call(btns, function(b){
      b.addEventListener('click', function(){
        Array.prototype.forEach.call(btns, function(x){
          x.classList.remove('on');
          var p = $(x.getAttribute('data-pane')); if(p) p.classList.remove('on');
        });
        b.classList.add('on');
        var pane = $(b.getAttribute('data-pane')); if(pane) pane.classList.add('on');
      });
    });
  });

  /* ---------------- copy buttons ---------------- */
  Array.prototype.forEach.call(root.querySelectorAll('.copy-btn'), function(btn){
    btn.addEventListener('click', function(){
      var text = btn.parentNode.querySelector('pre').textContent;
      function done(){ btn.textContent='Copied!'; setTimeout(function(){ btn.textContent='Copy'; },1500); }
      if(navigator.clipboard && window.isSecureContext){
        navigator.clipboard.writeText(text).then(done, fallback);
      } else { fallback(); }
      function fallback(){
        var ta=document.createElement('textarea'); ta.value=text; ta.style.position='fixed'; ta.style.opacity='0';
        document.body.appendChild(ta); ta.select();
        try{ document.execCommand('copy'); done(); }catch(e){ btn.textContent='Press Ctrl+C'; }
        document.body.removeChild(ta);
      }
    });
  });

  /* ---------------- 1D address lab ---------------- */
  function num(id){ return parseInt($(id).value, 10); }
  function calc1D(){
    var B=num('a1-b'), w=num('a1-w'), lb=num('a1-lb'), ub=num('a1-ub'), i=num('a1-i');
    var out=$('a1-out'), stage=$('a1-stage');
    stage.innerHTML='';
    if([B,w,lb,ub,i].some(isNaN)){ out.innerHTML='<span style="color:var(--theme-bad)">Please fill every field with a whole number.</span>'; return; }
    if(w<1){ out.innerHTML='<span style="color:var(--theme-bad)">Element size w must be at least 1 byte.</span>'; return; }
    if(ub<lb){ out.innerHTML='<span style="color:var(--theme-bad)">UB must be greater than or equal to LB.</span>'; return; }
    var n=ub-lb+1;
    var valid = (i>=lb && i<=ub);
    var loc = B + w*(i-lb);
    // draw up to 16 cells, keeping the target visible
    var maxShow=16, start=lb, end=ub;
    if(n>maxShow){
      start = valid ? Math.max(lb, Math.min(i-7, ub-maxShow+1)) : lb;
      end = start+maxShow-1;
    }
    if(start>lb){ stage.appendChild(el('div','cell', '<div class="box-v" style="border:0;background:none">…</div>')); }
    for(var k=start;k<=end;k++){
      var c=el('div','cell'+(k===i?' cur':''), '<div class="box-v">'+(k===i?'★':'')+'</div><div class="idx">['+k+']</div><div class="adr">'+(B+w*(k-lb))+'</div>');
      stage.appendChild(c);
    }
    if(end<ub){ stage.appendChild(el('div','cell', '<div class="box-v" style="border:0;background:none">…</div>')); }
    var h='Number of elements n = UB − LB + 1 = '+ub+' − ('+lb+') + 1 = <b>'+n+'</b><br>'+
          'Total memory = n × w = '+n+' × '+w+' = <b>'+(n*w)+' bytes</b><br>';
    if(valid){
      h+='LOC(A['+i+']) = B + w × (i − LB) = '+B+' + '+w+' × ('+i+' − ('+lb+')) = '+B+' + '+w+' × '+(i-lb)+' = <b>'+loc+'</b>';
    } else {
      h+='<span style="color:var(--theme-bad)">Index '+i+' is out of bounds. Valid indices are '+lb+' … '+ub+'.</span>';
    }
    out.innerHTML=h;
  }
  $('a1-go').addEventListener('click', calc1D);

  /* ---------------- 2D address lab ---------------- */
  var playing2D=false;
  function read2D(){
    return {B:num('a2-b'), w:num('a2-w'), lr:num('a2-lr'), ur:num('a2-ur'), lc:num('a2-lc'), uc:num('a2-uc'), i:num('a2-i'), j:num('a2-j'), ord:$('a2-ord').value};
  }
  function addr2D(p, r, c){
    var M=p.ur-p.lr+1, N=p.uc-p.lc+1;
    return p.ord==='r' ? p.B + p.w*((r-p.lr)*N + (c-p.lc)) : p.B + p.w*((c-p.lc)*M + (r-p.lr));
  }
  function calc2D(){
    var p=read2D(), out=$('a2-out'), g=$('a2-grid');
    g.innerHTML=''; $('a2-seq').textContent='';
    var vals=[p.B,p.w,p.lr,p.ur,p.lc,p.uc,p.i,p.j];
    if(vals.some(isNaN)){ out.innerHTML='<span style="color:var(--theme-bad)">Please fill every field with a whole number.</span>'; return false; }
    if(p.w<1){ out.innerHTML='<span style="color:var(--theme-bad)">Element size w must be at least 1 byte.</span>'; return false; }
    if(p.ur<p.lr || p.uc<p.lc){ out.innerHTML='<span style="color:var(--theme-bad)">Upper bounds must be ≥ lower bounds.</span>'; return false; }
    var M=p.ur-p.lr+1, N=p.uc-p.lc+1;
    if(M>8 || N>8){ out.innerHTML='<span style="color:var(--theme-bad)">For the drawing, keep the matrix within 8 × 8.</span>'; return false; }
    g.style.gridTemplateColumns='40px repeat('+N+', auto)';
    g.appendChild(el('div','hd',''));
    for(var c=p.lc;c<=p.uc;c++) g.appendChild(el('div','hd','col '+c));
    for(var r=p.lr;r<=p.ur;r++){
      g.appendChild(el('div','hd','row '+r));
      for(var c2=p.lc;c2<=p.uc;c2++){
        var d=el('div', (r===p.i && c2===p.j)?'tg':'', '['+r+']['+c2+']<small>'+addr2D(p,r,c2)+'</small>');
        d.setAttribute('data-r', r); d.setAttribute('data-c', c2);
        g.appendChild(d);
      }
    }
    var valid = p.i>=p.lr && p.i<=p.ur && p.j>=p.lc && p.j<=p.uc;
    var h='M (rows) = '+p.ur+' − ('+p.lr+') + 1 = <b>'+M+'</b> &nbsp; N (cols) = '+p.uc+' − ('+p.lc+') + 1 = <b>'+N+'</b><br>';
    if(!valid){ h+='<span style="color:var(--theme-bad)">A['+p.i+']['+p.j+'] is out of bounds.</span>'; out.innerHTML=h; return true; }
    if(p.ord==='r'){
      var k=(p.i-p.lr)*N+(p.j-p.lc);
      h+='<b>Row-major</b>: LOC = B + w × [ (i − LR) × N + (j − LC) ]<br>'+
         '= '+p.B+' + '+p.w+' × [ ('+p.i+' − '+p.lr+') × '+N+' + ('+p.j+' − '+p.lc+') ]<br>'+
         '= '+p.B+' + '+p.w+' × [ '+((p.i-p.lr)*N)+' + '+(p.j-p.lc)+' ] = '+p.B+' + '+p.w+' × '+k+' = <b>'+(p.B+p.w*k)+'</b>';
    } else {
      var k2=(p.j-p.lc)*M+(p.i-p.lr);
      h+='<b>Column-major</b>: LOC = B + w × [ (j − LC) × M + (i − LR) ]<br>'+
         '= '+p.B+' + '+p.w+' × [ ('+p.j+' − '+p.lc+') × '+M+' + ('+p.i+' − '+p.lr+') ]<br>'+
         '= '+p.B+' + '+p.w+' × [ '+((p.j-p.lc)*M)+' + '+(p.i-p.lr)+' ] = '+p.B+' + '+p.w+' × '+k2+' = <b>'+(p.B+p.w*k2)+'</b>';
    }
    out.innerHTML=h;
    return true;
  }
  $('a2-go').addEventListener('click', calc2D);
  $('a2-ord').addEventListener('change', calc2D);
  $('a2-play').addEventListener('click', function(){
    if(playing2D) return;
    if(!calc2D()) return;
    var p=read2D(), g=$('a2-grid'), seq=$('a2-seq');
    var order=[];
    if(p.ord==='r'){ for(var r=p.lr;r<=p.ur;r++) for(var c=p.lc;c<=p.uc;c++) order.push([r,c]); }
    else { for(var c3=p.lc;c3<=p.uc;c3++) for(var r3=p.lr;r3<=p.ur;r3++) order.push([r3,c3]); }
    playing2D=true; $('a2-play').disabled=true;
    var parts=[];
    (async function(){
      for(var k=0;k<order.length;k++){
        var cell=g.querySelector('[data-r="'+order[k][0]+'"][data-c="'+order[k][1]+'"]');
        cell.classList.add('now');
        parts.push(order[k][0]+','+order[k][1]);
        seq.textContent='Memory order: '+parts.join(' → ');
        await sleep(order.length>30?140:300);
        cell.classList.remove('now');
        if(!cell.classList.contains('tg')) cell.classList.add('seen');
      }
      playing2D=false; $('a2-play').disabled=false;
    })();
  });
  calc1D(); calc2D();

  /* ---------------- operations visualizer ---------------- */
  var CAP=10, A=[12,25,31,47,56,null,null,null,null,null], n=5, busy=false;
  var PSEUDO={
    trav:['TRAVERSE(A, n)','1. i ← 0','2. while i < n:','3.     PROCESS(A[i])','4.     i ← i + 1','5. exit'],
    ins:['INSERT(A, n, CAP, pos, item)','1. if n = CAP: OVERFLOW, exit','2. if pos < 0 or pos > n: INVALID, exit','3. j ← n − 1','4. while j ≥ pos:','5.     A[j+1] ← A[j]      // shift right','6.     j ← j − 1','7. A[pos] ← item','8. n ← n + 1'],
    del:['DELETE(A, n, pos)','1. if n = 0: UNDERFLOW, exit','2. if pos < 0 or pos ≥ n: INVALID, exit','3. item ← A[pos]','4. for j ← pos to n − 2:','5.     A[j] ← A[j+1]      // shift left','6. n ← n − 1','7. return item']
  };
  var curPseudo='ins';
  function showPseudo(key, line){
    curPseudo=key; var pc=$('v-pc'); pc.innerHTML='';
    PSEUDO[key].forEach(function(t, idx){ var d=el('div', idx===line?'on':''); d.textContent=t; pc.appendChild(d); });
  }
  function hl(line){ var rows=$('v-pc').children; for(var k=0;k<rows.length;k++) rows[k].className=(k===line?'on':''); }
  function log(t, cls){ var lg=$('v-log'); var d=el('div', cls||''); d.textContent=t; lg.appendChild(d); lg.scrollTop=lg.scrollHeight; }
  function msg(t, cls){ var m=$('v-msg'); m.textContent=t; m.className='msg '+(cls||''); }
  function render(marks){
    marks=marks||{};
    var st=$('v-stage'); st.innerHTML='';
    for(var k=0;k<CAP;k++){
      var cls='cell'+(k>=n && marks[k]===undefined ? ' empty':'')+(marks[k]?' '+marks[k]:'');
      var v=(A[k]===null||A[k]===undefined)?'':A[k];
      var c=el('div', cls, '<div class="box-v">'+v+'</div><div class="idx">['+k+']</div><div class="adr">'+(1000+4*k)+'</div>');
      if(marks['ptr'+k]) c.insertBefore(el('div','ptr',marks['ptr'+k]), c.firstChild);
      st.appendChild(c);
    }
    $('v-n').textContent=n;
  }
  function setBusy(b){
    busy=b;
    ['v-trav','v-ins','v-del','v-rand','v-reset'].forEach(function(id){ $(id).disabled=b; });
  }
  function speed(){ return parseInt($('v-speed').value,10); }

  async function traverse(){
    setBusy(true); showPseudo('trav',0); $('v-log').innerHTML=''; $('v-sh').textContent='0';
    log('TRAVERSE: n = '+n,'hd');
    var visits=0, sum=0; hl(1); await sleep(speed());
    if(n===0){ hl(2); log('i = 0, n = 0 → loop never runs (empty array)','bad'); msg('Array is empty, nothing to traverse.','bad'); hl(5); setBusy(false); $('v-vis').textContent='0'; return; }
    for(var i=0;i<n;i++){
      var m={}; for(var d=0;d<i;d++) m[d]='done'; m[i]='cur'; m['ptr'+i]='i';
      hl(2); render(m); await sleep(speed()/2);
      hl(3); visits++; sum+=A[i]; log('visit A['+i+'] = '+A[i]+'   (running sum = '+sum+')'); $('v-vis').textContent=visits;
      await sleep(speed()/2); hl(4);
    }
    hl(5); var m2={}; for(var d2=0;d2<n;d2++) m2[d2]='done'; render(m2);
    log('Done: '+visits+' visits, sum = '+sum,'ok');
    msg('Traversal complete: visited all '+n+' elements once. Sum = '+sum+'.','ok');
    setBusy(false);
  }

  async function insert(){
    var item=parseInt($('v-val').value,10), pos=parseInt($('v-pos').value,10);
    if(isNaN(item)||isNaN(pos)){ msg('Enter a whole-number value and position.','bad'); return; }
    if(item>9999||item<-999){ msg('Please use values between −999 and 9999 so they fit in the cells.','bad'); return; }
    setBusy(true); showPseudo('ins',0); $('v-log').innerHTML=''; $('v-vis').textContent='0';
    log('INSERT '+item+' at pos '+pos+'  (n = '+n+')','hd');
    hl(1); render(); await sleep(speed());
    if(n===CAP){ log('n = CAP = '+CAP+' → OVERFLOW','bad'); msg('Overflow! The array is full (n = CAP = 10).','bad'); setBusy(false); return; }
    hl(2); await sleep(speed());
    if(pos<0||pos>n){ log('pos '+pos+' not in 0..'+n+' → INVALID','bad'); msg('Invalid position. For insertion, pos must be between 0 and n = '+n+'.','bad'); setBusy(false); return; }
    hl(3); var j=n-1, shifts=0; log('j = '+j); await sleep(speed());
    while(true){
      hl(4); var mk={}; if(j>=0){ mk['ptr'+j]='j'; } render(mk); await sleep(speed()/2);
      if(!(j>=pos)){ log('j = '+j+' < pos → stop shifting'); break; }
      hl(5); A[j+1]=A[j]; shifts++; $('v-sh').textContent=shifts;
      var mk2={}; mk2[j]='shift'; mk2[j+1]='shift'; mk2['ptr'+j]='j';
      render(mk2);
      log('A['+(j+1)+'] ← A['+j+'] = '+A[j+1]); await sleep(speed());
      hl(6); j--;
    }
    hl(7); A[pos]=item; n++; var mk3={}; mk3[pos]='ins'; render(mk3); log('A['+pos+'] ← '+item,'ok'); await sleep(speed());
    hl(8); log('n ← '+n+'   total shifts = '+shifts,'ok');
    $('v-sh').textContent=shifts;
    msg('Inserted '+item+' at index '+pos+' with '+shifts+' shift(s) = n − pos = '+(n-1)+' − '+pos+'.','ok');
    await sleep(speed()); render(); setBusy(false);
  }

  async function del(){
    var pos=parseInt($('v-pos').value,10);
    if(isNaN(pos)){ msg('Enter a whole-number position.','bad'); return; }
    setBusy(true); showPseudo('del',0); $('v-log').innerHTML=''; $('v-vis').textContent='0';
    log('DELETE at pos '+pos+'  (n = '+n+')','hd');
    hl(1); render(); await sleep(speed());
    if(n===0){ log('n = 0 → UNDERFLOW','bad'); msg('Underflow! The array is empty.','bad'); setBusy(false); return; }
    hl(2); await sleep(speed());
    if(pos<0||pos>=n){ log('pos '+pos+' not in 0..'+(n-1)+' → INVALID','bad'); msg('Invalid position. For deletion, pos must be between 0 and n − 1 = '+(n-1)+'.','bad'); setBusy(false); return; }
    hl(3); var item=A[pos]; var mk={}; mk[pos]='del'; render(mk); log('item ← A['+pos+'] = '+item); await sleep(speed());
    var shifts=0;
    for(var j=pos;j<=n-2;j++){
      hl(4); var m1={}; m1['ptr'+j]='j'; render(m1); await sleep(speed()/2);
      hl(5); A[j]=A[j+1]; shifts++; $('v-sh').textContent=shifts;
      var m2={}; m2[j]='shift'; m2[j+1]='shift'; m2['ptr'+j]='j'; render(m2);
      log('A['+j+'] ← A['+(j+1)+'] = '+A[j]); await sleep(speed());
    }
    hl(4); await sleep(speed()/2);
    hl(6); A[n-1]=null; n--; render(); log('n ← '+n,'ok'); await sleep(speed());
    hl(7); log('return '+item+'   total shifts = '+shifts,'ok');
    msg('Deleted '+item+' from index '+pos+' with '+shifts+' shift(s) = n − pos − 1 = '+(n+1)+' − '+pos+' − 1.','ok');
    setBusy(false);
  }

  $('v-trav').addEventListener('click', function(){ if(!busy) traverse(); });
  $('v-ins').addEventListener('click', function(){ if(!busy) insert(); });
  $('v-del').addEventListener('click', function(){ if(!busy) del(); });
  $('v-reset').addEventListener('click', function(){
    A=[12,25,31,47,56,null,null,null,null,null]; n=5; $('v-log').innerHTML=''; $('v-sh').textContent='0'; $('v-vis').textContent='0';
    showPseudo(curPseudo,-1); render(); msg('Array reset to [12, 25, 31, 47, 56].','');
  });
  $('v-rand').addEventListener('click', function(){
    n=3+Math.floor(Math.random()*5);
    for(var k=0;k<CAP;k++) A[k]= k<n ? 1+Math.floor(Math.random()*99) : null;
    $('v-log').innerHTML=''; $('v-sh').textContent='0'; $('v-vis').textContent='0';
    render(); msg('New random array with n = '+n+'.','');
  });
  showPseudo('ins',-1); render();
})();
