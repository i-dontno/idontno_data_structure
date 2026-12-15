/* EXPRESSION TREES AND HUFFMAN CODING: labs, visualisers and figures for this lesson (runs before the teacher engine). */
(function(){
  var root = document.getElementById('dsa-et'); if(!root) return;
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
  /* ---------- generic binary tree drawing ---------- */
  function drawTree(root, opt){
    opt=opt||{}; var W=opt.w||48, GAP=opt.gap||14, VG=opt.vg||60, leaf=0, nodes=[], maxd=0;
    (function lay(n,d){ n.d=d; if(d>maxd) maxd=d; if(n.ch&&n.ch.length){ n.ch.forEach(function(c){ lay(c,d+1); }); n.x=n.ch.reduce(function(a,c){return a+c.x;},0)/n.ch.length; } else { n.x=leaf++; } nodes.push(n); })(root,0);
    var step=W+GAP, px=function(x){ return 12+W/2+x*step; }, py=function(d){ return 26+d*VG; };
    var width=Math.max(120,Math.round(leaf*step+20)), height=(maxd+1)*VG+30;
    var s='<svg viewBox="0 0 '+width+' '+height+'" width="'+width+'" style="display:block;margin:0 auto;max-width:none">';
    nodes.forEach(function(n){ (n.ch||[]).forEach(function(c,i){
      s+='<line x1="'+px(n.x)+'" y1="'+(py(n.d)+12)+'" x2="'+px(c.x)+'" y2="'+(py(c.d)-12)+'" stroke-width="2" style="stroke:var(--theme-muted)"/>';
      if(opt.bits){ s+='<text x="'+((px(n.x)+px(c.x))/2+(i===0?-9:9))+'" y="'+((py(n.d)+py(c.d))/2+4)+'" text-anchor="middle" font-size="13" font-weight="700" style="font-family:var(--font-code);fill:var(--theme-bad)">'+i+'</text>'; }
    }); });
    nodes.forEach(function(n){
      var isLeaf=!(n.ch&&n.ch.length), fill,stroke,col;
      if(n===root){ fill=opt.rootFill||'var(--theme-dark)'; stroke=fill; col='var(--theme-on-dark)'; }
      else if(isLeaf){ fill='var(--theme-ok-bg)'; stroke='var(--theme-ok)'; col='var(--theme-dark)'; }
      else { fill='var(--theme-accent-soft)'; stroke='var(--theme-pen)'; col='var(--theme-dark)'; }
      var x=px(n.x), y=py(n.d);
      s+='<rect x="'+(x-W/2)+'" y="'+(y-13)+'" width="'+W+'" height="26" rx="8" stroke-width="2.2" style="fill:'+fill+';stroke:'+stroke+'"/>';
      s+='<text x="'+x+'" y="'+(y+4.5)+'" text-anchor="middle" font-size="13" font-weight="600" style="font-family:var(--font-code);fill:'+col+'">'+esc(n.label)+'</text>';
      if(n.ann){ s+='<text x="'+(x+W/2+5)+'" y="'+(y+4)+'" font-size="11.5" font-weight="700" style="font-family:var(--font-body);fill:var(--theme-bad)">'+esc(n.ann)+'</text>'; }
    });
    return s+'</svg>';
  }

  /* ---------- expression tree lab ---------- */
  var OPS={'+':1,'-':1,'*':2,'/':2,'^':3};
  function tokenize(s){ return s.match(/\d+\.?\d*|[A-Za-z_]\w*|[-+*/^()]/g)||[]; }
  function toPostfix(tokens){
    var out=[], st=[];
    tokens.forEach(function(t){
      if(t==='('){ st.push(t); }
      else if(t===')'){ while(st.length&&st[st.length-1]!=='(') out.push(st.pop()); if(!st.length) throw new Error('Mismatched parentheses'); st.pop(); }
      else if(OPS[t]){ while(st.length&&st[st.length-1]!=='('&&(OPS[st[st.length-1]] > OPS[t]||(OPS[st[st.length-1]]===OPS[t]&&t!=='^'))) out.push(st.pop()); st.push(t); }
      else out.push(t);
    });
    while(st.length){ var top=st.pop(); if(top==='(') throw new Error('Mismatched parentheses'); out.push(top); }
    return out;
  }
  function mk(v,l,r){ return {label:v, ch:(l?[l,r]:[])}; }
  function fromPostfix(tokens){
    var st=[]; tokens.forEach(function(t){
      if(OPS[t]){ if(st.length<2) throw new Error("Operator '"+t+"' needs two operands"); var r=st.pop(), l=st.pop(); st.push(mk(t,l,r)); } else st.push(mk(t));
    }); if(st.length!==1) throw new Error('Operands and operators do not match'); return st[0];
  }
  function fromPrefix(tokens){
    var st=[]; tokens.slice().reverse().forEach(function(t){
      if(OPS[t]){ if(st.length<2) throw new Error("Operator '"+t+"' needs two operands"); var l=st.pop(), r=st.pop(); st.push(mk(t,l,r)); } else st.push(mk(t));
    }); if(st.length!==1) throw new Error('Operands and operators do not match'); return st[0];
  }
  function inord(n){ return n.ch.length ? '('+inord(n.ch[0])+' '+n.label+' '+inord(n.ch[1])+')' : n.label; }
  function preord(n){ return n.ch.length ? [n.label].concat(preord(n.ch[0]),preord(n.ch[1])) : [n.label]; }
  function postord(n){ return n.ch.length ? postord(n.ch[0]).concat(postord(n.ch[1]),[n.label]) : [n.label]; }
  function evalT(n){
    if(!n.ch.length){ var v=Number(n.label); if(isNaN(v)) throw new Error('Operand "'+n.label+'" is not a number, so the tree cannot be evaluated'); n.ann='= '+v; return v; }
    var a=evalT(n.ch[0]), b=evalT(n.ch[1]), r;
    if(n.label==='+') r=a+b; else if(n.label==='-') r=a-b; else if(n.label==='*') r=a*b; else if(n.label==='^') r=Math.pow(a,b);
    else { if(b===0) throw new Error('Division by zero'); r=a/b; }
    n.ann='= '+r; return r;
  }
  var presetsE=[['(5 + 3) * (10 - 2)','infix'],['(A + B) * (C - D)','infix'],['3 + 4 * 2 / ( 1 - 5 ) ^ 2 ^ 3','infix'],['5 3 + 10 2 - *','postfix'],['* + 5 3 - 10 2','prefix'],['2 3 1 * + 9 -','postfix']];
  var pk=$('et-lab-pick');
  presetsE.forEach(function(p){ var b=el('button','btn gh sm'); b.textContent=p[0]; b.addEventListener('click', function(){ $('et-lab-in').value=p[0]; $('et-lab-mode').value=p[1]; buildE(); }); pk.appendChild(b); });
  function buildE(){
    var txt=$('et-lab-in').value, mode=$('et-lab-mode').value, msg=$('et-lab-msg'), out=$('et-lab-out'), svg=$('et-lab-svg');
    msg.className='msg'; msg.textContent=''; out.innerHTML=''; svg.innerHTML='';
    try{
      var toks, post, tree;
      if(mode==='infix'){ toks=tokenize(txt); if(!toks.length) throw new Error('Empty expression'); post=toPostfix(toks); tree=fromPostfix(post); }
      else if(mode==='postfix'){ toks=txt.trim().split(/\s+/).filter(Boolean); if(!toks.length) throw new Error('Empty expression'); post=toks; tree=fromPostfix(toks); }
      else { toks=txt.trim().split(/\s+/).filter(Boolean); if(!toks.length) throw new Error('Empty expression'); tree=fromPrefix(toks); post=postord(tree); }
      var valTxt;
      try{ valTxt='<b>'+evalT(tree)+'</b>'; }catch(e){ valTxt='<span class="badc">'+esc(e.message)+'</span>'; }
      svg.innerHTML=drawTree(tree);
      out.innerHTML='<div><b>Infix (inorder):</b> '+esc(inord(tree))+'</div><div><b>Prefix (preorder):</b> '+esc(preord(tree).join(' '))+'</div><div><b>Postfix (postorder):</b> '+esc(postord(tree).join(' '))+'</div><div><b>Value:</b> '+valTxt+'</div>';
    }catch(e){ msg.className='msg bad'; msg.textContent='Invalid expression: '+e.message; }
  }
  $('et-lab-go').addEventListener('click', buildE);
  $('et-lab-in').addEventListener('keydown', function(e){ if(e.key==='Enter') buildE(); });
  buildE();

  /* ---------- huffman lab ---------- */
  var hRoot=null, hCodes={};
  function huffBuild(text){
    var freq=[], idx={};
    for(var i=0;i<text.length;i++){ var c=text[i]; if(idx[c]===undefined){ idx[c]=freq.length; freq.push({ch:c,f:0}); } freq[idx[c]].f++; }
    var heap=freq.map(function(e,i){ return {f:e.f, o:i, node:{label:(e.ch===' '?'␣':e.ch)+':'+e.f, ch:[], chr:e.ch}}; });
    var order=heap.length, steps=[];
    function popMin(){ var bi=0; for(var i=1;i<heap.length;i++){ if(heap[i].f<heap[bi].f||(heap[i].f===heap[bi].f&&heap[i].o<heap[bi].o)) bi=i; } return heap.splice(bi,1)[0]; }
    while(heap.length>1){
      var a=popMin(), b=popMin(), n={label:String(a.f+b.f), ch:[a.node,b.node]};
      steps.push('merge '+a.node.label+' + '+b.node.label+' → '+(a.f+b.f));
      heap.push({f:a.f+b.f,o:order++,node:n});
    }
    var root=heap[0].node, codes={};
    (function walk(n,p){ if(!n.ch.length){ codes[n.chr]=p||'0'; return; } walk(n.ch[0],p+'0'); walk(n.ch[1],p+'1'); })(root,'');
    return {root:root,codes:codes,freq:freq,steps:steps};
  }
  var presetsH=['AAAAABBBCCDDE','huffman coding','mississippi','abracadabra','AAAA','ABCD'];
  var hpk=$('hf-pick');
  presetsH.forEach(function(p){ var b=el('button','btn gh sm'); b.textContent=p; b.addEventListener('click', function(){ $('hf-in').value=p; buildH(); }); hpk.appendChild(b); });
  function buildH(){
    var text=$('hf-in').value, msg=$('hf-msg'); msg.className='msg'; msg.textContent='';
    $('hf-svg').innerHTML=''; $('hf-table').innerHTML=''; $('hf-out').innerHTML=''; $('hf-dec-out').innerHTML='';
    if(!text){ hRoot=null; hCodes={}; msg.className='msg bad'; msg.textContent='Empty input: there is nothing to encode (the Python code returns an empty tree).'; return; }
    var r=huffBuild(text); hRoot=r.root; hCodes=r.codes;
    var shown = r.root.ch.length ? r.root : {label:r.root.label, ch:[]};
    $('hf-svg').innerHTML=drawTree(shown,{bits:true, rootFill:'var(--theme-dark)'});
    var rows='<thead><tr><th>Char</th><th>Freq</th><th>Code</th><th>Length</th><th>Freq × length</th></tr></thead><tbody>', total=0;
    r.freq.slice().sort(function(a,b){ return (hCodes[a.ch].length-hCodes[b.ch].length)||(a.ch<b.ch?-1:1); }).forEach(function(e){
      var len=hCodes[e.ch].length; total+=e.f*len;
      rows+='<tr><td><code>'+esc(e.ch===' '?'␣':e.ch)+'</code></td><td>'+e.f+'</td><td><code>'+hCodes[e.ch]+'</code></td><td>'+len+'</td><td>'+e.f*len+'</td></tr>';
    });
    $('hf-table').innerHTML=rows+'</tbody>';
    var bits=''; for(var i=0;i<text.length;i++) bits+=hCodes[text[i]];
    var orig=text.length*8, saved=Math.round(100*(1-bits.length/orig));
    $('hf-out').innerHTML='<div><b>Merge steps:</b></div>'+(r.steps.length?r.steps.map(function(s,i){ return '<div>'+(i+1)+'. '+esc(s)+'</div>'; }).join(''):'<div>(only one distinct character: no merging needed, its code is 0)</div>')
      +'<div style="margin-top:6px"><b>Encoded:</b> <span style="word-break:break-all">'+bits+'</span></div><div><b>Size:</b> '+orig+' bits (8 per character) → <b>'+bits.length+'</b> bits ('+(saved>=0?'saved '+saved+'%':'larger by '+(-saved)+'%')+')</div>';
  }
  $('hf-go').addEventListener('click', buildH);
  $('hf-in').addEventListener('keydown', function(e){ if(e.key==='Enter') buildH(); });
  $('hf-dec').addEventListener('click', function(){
    var bits=$('hf-bits').value.replace(/\s+/g,''), o=$('hf-dec-out');
    if(!hRoot){ o.innerHTML='<span class="badc">Build a tree first.</span>'; return; }
    if(/[^01]/.test(bits)){ o.innerHTML='<span class="badc">Use only 0 and 1.</span>'; return; }
    var res='', n=hRoot, single=!hRoot.ch.length;
    if(single){ res=new Array(bits.length+1).join(hRoot.chr); n=hRoot; }
    else { for(var i=0;i<bits.length;i++){ n=bits[i]==='0'?n.ch[0]:n.ch[1]; if(!n.ch.length){ res+=n.chr; n=hRoot; } } }
    var left = (!single && n!==hRoot) ? ' <span class="badc">(the last '+'bits end in the middle of a code: incomplete)</span>' : '';
    o.innerHTML='<b>Decoded:</b> '+esc(res)+left;
  });
  buildH();
})();
