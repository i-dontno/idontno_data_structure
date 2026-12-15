/* PYTHON BUILT-IN TYPES: labs, visualisers and figures for this lesson (runs before the teacher engine). */
(function(){
  var root = document.getElementById('dsa-py'); if(!root) return;
  function $(id){ return document.getElementById(id); }
  function el(tag, cls, html){ var e=document.createElement(tag); if(cls) e.className=cls; if(html!==undefined) e.innerHTML=html; return e; }
  function each(list, fn){ Array.prototype.forEach.call(list, fn); }
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
  var CONV = {"42": {"int": {"ok": true, "r": "42"}, "float": {"ok": true, "r": "42.0"}, "str": {"ok": true, "r": "'42'"}, "list": {"ok": false, "r": "TypeError: 'int' object is not iterable"}, "tuple": {"ok": false, "r": "TypeError: 'int' object is not iterable"}, "set": {"ok": false, "r": "TypeError: 'int' object is not iterable"}, "bool": {"ok": true, "r": "True"}}, "'42'": {"int": {"ok": true, "r": "42"}, "float": {"ok": true, "r": "42.0"}, "str": {"ok": true, "r": "'42'"}, "list": {"ok": true, "r": "['4', '2']"}, "tuple": {"ok": true, "r": "('4', '2')"}, "set": {"ok": true, "r": "{'2', '4'}"}, "bool": {"ok": true, "r": "True"}}, "'3.14'": {"int": {"ok": false, "r": "ValueError: invalid literal for int() with base 10: '3.14'"}, "float": {"ok": true, "r": "3.14"}, "str": {"ok": true, "r": "'3.14'"}, "list": {"ok": true, "r": "['3', '.', '1', '4']"}, "tuple": {"ok": true, "r": "('3', '.', '1', '4')"}, "set": {"ok": true, "r": "{'.', '1', '3', '4'}"}, "bool": {"ok": true, "r": "True"}}, "'hello'": {"int": {"ok": false, "r": "ValueError: invalid literal for int() with base 10: 'hello'"}, "float": {"ok": false, "r": "ValueError: could not convert string to float: 'hello'"}, "str": {"ok": true, "r": "'hello'"}, "list": {"ok": true, "r": "['h', 'e', 'l', 'l', 'o']"}, "tuple": {"ok": true, "r": "('h', 'e', 'l', 'l', 'o')"}, "set": {"ok": true, "r": "{'e', 'h', 'l', 'o'}"}, "bool": {"ok": true, "r": "True"}}, "3.99": {"int": {"ok": true, "r": "3"}, "float": {"ok": true, "r": "3.99"}, "str": {"ok": true, "r": "'3.99'"}, "list": {"ok": false, "r": "TypeError: 'float' object is not iterable"}, "tuple": {"ok": false, "r": "TypeError: 'float' object is not iterable"}, "set": {"ok": false, "r": "TypeError: 'float' object is not iterable"}, "bool": {"ok": true, "r": "True"}}, "-3.99": {"int": {"ok": true, "r": "-3"}, "float": {"ok": true, "r": "-3.99"}, "str": {"ok": true, "r": "'-3.99'"}, "list": {"ok": false, "r": "TypeError: 'float' object is not iterable"}, "tuple": {"ok": false, "r": "TypeError: 'float' object is not iterable"}, "set": {"ok": false, "r": "TypeError: 'float' object is not iterable"}, "bool": {"ok": true, "r": "True"}}, "0": {"int": {"ok": true, "r": "0"}, "float": {"ok": true, "r": "0.0"}, "str": {"ok": true, "r": "'0'"}, "list": {"ok": false, "r": "TypeError: 'int' object is not iterable"}, "tuple": {"ok": false, "r": "TypeError: 'int' object is not iterable"}, "set": {"ok": false, "r": "TypeError: 'int' object is not iterable"}, "bool": {"ok": true, "r": "False"}}, "''": {"int": {"ok": false, "r": "ValueError: invalid literal for int() with base 10: ''"}, "float": {"ok": false, "r": "ValueError: could not convert string to float: ''"}, "str": {"ok": true, "r": "''"}, "list": {"ok": true, "r": "[]"}, "tuple": {"ok": true, "r": "()"}, "set": {"ok": true, "r": "set()"}, "bool": {"ok": true, "r": "False"}}, "[1, 2, 2, 3]": {"int": {"ok": false, "r": "TypeError: int() argument must be a string, a bytes-like object or a real number, not 'list'"}, "float": {"ok": false, "r": "TypeError: float() argument must be a string or a real number, not 'list'"}, "str": {"ok": true, "r": "'[1, 2, 2, 3]'"}, "list": {"ok": true, "r": "[1, 2, 2, 3]"}, "tuple": {"ok": true, "r": "(1, 2, 2, 3)"}, "set": {"ok": true, "r": "{1, 2, 3}"}, "bool": {"ok": true, "r": "True"}}, "(1, 2)": {"int": {"ok": false, "r": "TypeError: int() argument must be a string, a bytes-like object or a real number, not 'tuple'"}, "float": {"ok": false, "r": "TypeError: float() argument must be a string or a real number, not 'tuple'"}, "str": {"ok": true, "r": "'(1, 2)'"}, "list": {"ok": true, "r": "[1, 2]"}, "tuple": {"ok": true, "r": "(1, 2)"}, "set": {"ok": true, "r": "{1, 2}"}, "bool": {"ok": true, "r": "True"}}, "'abc'": {"int": {"ok": false, "r": "ValueError: invalid literal for int() with base 10: 'abc'"}, "float": {"ok": false, "r": "ValueError: could not convert string to float: 'abc'"}, "str": {"ok": true, "r": "'abc'"}, "list": {"ok": true, "r": "['a', 'b', 'c']"}, "tuple": {"ok": true, "r": "('a', 'b', 'c')"}, "set": {"ok": true, "r": "{'a', 'b', 'c'}"}, "bool": {"ok": true, "r": "True"}}, "None": {"int": {"ok": false, "r": "TypeError: int() argument must be a string, a bytes-like object or a real number, not 'NoneType'"}, "float": {"ok": false, "r": "TypeError: float() argument must be a string or a real number, not 'NoneType'"}, "str": {"ok": true, "r": "'None'"}, "list": {"ok": false, "r": "TypeError: 'NoneType' object is not iterable"}, "tuple": {"ok": false, "r": "TypeError: 'NoneType' object is not iterable"}, "set": {"ok": false, "r": "TypeError: 'NoneType' object is not iterable"}, "bool": {"ok": true, "r": "False"}}, "True": {"int": {"ok": true, "r": "1"}, "float": {"ok": true, "r": "1.0"}, "str": {"ok": true, "r": "'True'"}, "list": {"ok": false, "r": "TypeError: 'bool' object is not iterable"}, "tuple": {"ok": false, "r": "TypeError: 'bool' object is not iterable"}, "set": {"ok": false, "r": "TypeError: 'bool' object is not iterable"}, "bool": {"ok": true, "r": "True"}}, "{'a': 1, 'b': 2}": {"int": {"ok": false, "r": "TypeError: int() argument must be a string, a bytes-like object or a real number, not 'dict'"}, "float": {"ok": false, "r": "TypeError: float() argument must be a string or a real number, not 'dict'"}, "str": {"ok": true, "r": "\"{'a': 1, 'b': 2}\""}, "list": {"ok": true, "r": "['a', 'b']"}, "tuple": {"ok": true, "r": "('a', 'b')"}, "set": {"ok": true, "r": "{'a', 'b'}"}, "bool": {"ok": true, "r": "True"}}}, MUT = [{"t": "list", "setup": "nums = [1, 2, 3]", "op": "nums.append(4)", "ok": true, "same": true, "res": "[1, 2, 3, 4]"}, {"t": "list", "setup": "nums = [1, 2, 3]", "op": "nums[0] = 99", "ok": true, "same": true, "res": "[99, 2, 3]"}, {"t": "dict", "setup": "d = {'a': 1}", "op": "d['b'] = 2", "ok": true, "same": true, "res": "{'a': 1, 'b': 2}"}, {"t": "set", "setup": "s = {1, 2}", "op": "s.add(3)", "ok": true, "same": true, "res": "{1, 2, 3}"}, {"t": "bytearray", "setup": "ba = bytearray(b'ab')", "op": "ba[0] = 65", "ok": true, "same": true, "res": "bytearray(b'Ab')"}, {"t": "tuple", "setup": "t = (1, 2, 3)", "op": "t[0] = 99", "ok": false, "err": "TypeError: 'tuple' object does not support item assignment"}, {"t": "tuple", "setup": "t = (1, 2, 3)", "op": "t += (4,)", "ok": true, "same": false, "res": "(1, 2, 3, 4)"}, {"t": "str", "setup": "s = 'hello'", "op": "s[0] = 'J'", "ok": false, "err": "TypeError: 'str' object does not support item assignment"}, {"t": "str", "setup": "s = 'hello'", "op": "s += '!'", "ok": true, "same": false, "res": "'hello!'"}, {"t": "int", "setup": "n = 10", "op": "n += 1", "ok": true, "same": false, "res": "11"}, {"t": "float", "setup": "f = 2.5", "op": "f += 1", "ok": true, "same": false, "res": "3.5"}, {"t": "frozenset", "setup": "fs = frozenset([1, 2])", "op": "fs.add(3)", "ok": false, "err": "AttributeError: 'frozenset' object has no attribute 'add'"}];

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

  /* ---------- mutability lab ---------- */
  var ms=$('py-mut-sel');
  MUT.forEach(function(m,i){ var o=document.createElement('option'); o.value=i; o.textContent=m.t+':  '+m.op; ms.appendChild(o); });
  $('py-mut-run').addEventListener('click', function(){
    var m=MUT[ms.value], h='<div><b>Type:</b> '+esc(m.t)+'</div><div><b>Setup:</b> '+esc(m.setup)+'</div><div><b>Operation:</b> '+esc(m.op)+'</div>';
    if(m.ok){
      h+='<div><b>Result:</b> '+esc(m.res)+'</div><div><b>Same object (same id)?</b> '+(m.same?'<span class="good">Yes: changed in place (mutable)</span>':'<span class="badc">No: a new object was created (immutable)</span>')+'</div>';
    } else {
      h+='<div><b>Result:</b> <span class="badc">'+esc(m.err)+'</span></div><div>The object cannot be changed in place: it is <b>immutable</b>.</div>';
    }
    $('py-mut-out').innerHTML=h;
  });

  /* ---------- type explorer ---------- */
  var INFO={
    'int':['Numeric','single value','Immutable','n/a'], 'float':['Numeric','single value','Immutable','n/a'], 'complex':['Numeric','single value','Immutable','n/a'],
    'bool':['Boolean','single value','Immutable','n/a'], 'str':['Sequence','Ordered','Immutable','Yes'], 'list':['Sequence','Ordered','Mutable','Yes'],
    'tuple':['Sequence','Ordered','Immutable','Yes'], 'range':['Sequence','Ordered','Immutable','No (unique values)'], 'dict':['Mapping','Ordered by insertion','Mutable','Keys: No, values: Yes'],
    'set':['Set','Unordered','Mutable','No'], 'frozenset':['Set','Unordered','Immutable','No'], 'bytes':['Binary','Ordered','Immutable','Yes'],
    'bytearray':['Binary','Ordered','Mutable','Yes'], 'memoryview':['Binary','Ordered','Depends on the buffer','Yes'], 'NoneType':['None type','single value','Immutable','n/a']
  };
  function classify(src){
    var s=src.trim(), m;
    if(!s) return null;
    if(/^(True|False)$/.test(s)) return 'bool';
    if(s==='None') return 'NoneType';
    if(/^[+-]?(0[xX][0-9a-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|\d[\d_]*)$/.test(s)) return 'int';
    if(/^[+-]?(\d[\d_]*\.\d*|\.\d+|\d[\d_]*)([eE][+-]?\d+)?$/.test(s)) return 'float';
    if(/^[+-]?(\d+(\.\d*)?|\.\d+)?([+-](\d+(\.\d*)?|\.\d+))?[jJ]$/.test(s) && /[jJ]$/.test(s)) return 'complex';
    if(/^b(['"]).*\1$/s.test(s)) return 'bytes';
    if(/^(['"])[\s\S]*\1$/.test(s)) return 'str';
    if(/^range\(.*\)$/.test(s)) return 'range';
    if(/^frozenset\(.*\)$/.test(s)) return 'frozenset';
    if(/^bytearray\(.*\)$/.test(s)) return 'bytearray';
    if(/^memoryview\(.*\)$/.test(s)) return 'memoryview';
    if(/^set\(.*\)$/.test(s)) return 'set';
    if(/^\[[\s\S]*\]$/.test(s)) return 'list';
    if(/^\([\s\S]*\)$/.test(s)){ var inner=s.slice(1,-1).trim(); return (inner===''||inner.indexOf(',')>-1) ? 'tuple' : classify(inner); }
    if(/^\{[\s\S]*\}$/.test(s)){
      var body=s.slice(1,-1).replace(/(['"]).*?\1/g,'x'); if(body.trim()==='') return 'dict';
      return body.indexOf(':')>-1 ? 'dict' : 'set';
    }
    if(s.indexOf(',')>-1 && !/[()\[\]{}]/.test(s)) return 'tuple';
    return null;
  }
  var presets=['42','3.14','2+3j','True','"hello"','[1, 2, 2, 3]','(1, 2)','(5)','(5,)','{}','{1, 2, 3}','{"a": 1}','range(5)','frozenset([1, 2])','b"hi"','None'];
  var pk=$('py-ex-pick'), exIn=$('py-ex-in');
  presets.forEach(function(p){ var b=el('button','btn gh sm'); b.textContent=p; b.addEventListener('click', function(){ exIn.value=p; identify(); }); pk.appendChild(b); });
  function identify(){
    var t=classify(exIn.value), o=$('py-ex-out');
    if(!t){ o.innerHTML='<span class="badc">Not recognised.</span> Try a literal such as <b>42</b>, <b>"text"</b>, <b>[1, 2]</b> or <b>{"a": 1}</b>.'; return; }
    var i=INFO[t];
    o.innerHTML='<div><b>type(x):</b> &lt;class \''+t+'\'&gt;</div><div><b>Category:</b> '+i[0]+'</div><div><b>Order:</b> '+i[1]+'</div><div><b>Mutable?</b> '+(i[2]==='Mutable'?'<span class="good">Mutable</span>':i[2])+'</div><div><b>Duplicates allowed:</b> '+i[3]+'</div>';
  }
  $('py-ex-go').addEventListener('click', identify);
  exIn.addEventListener('keydown', function(e){ if(e.key==='Enter') identify(); });
  identify();

  /* ---------- conversion lab ---------- */
  var cv=$('py-cv-val'), cf=$('py-cv-fn');
  Object.keys(CONV).forEach(function(k){ var o=document.createElement('option'); o.value=k; o.textContent=k; cv.appendChild(o); });
  ['int','float','str','list','tuple','set','bool'].forEach(function(f){ var o=document.createElement('option'); o.value=f; o.textContent=f+'( )'; cf.appendChild(o); });
  $('py-cv-run').addEventListener('click', function(){
    var r=CONV[cv.value][cf.value];
    $('py-cv-out').innerHTML='<div><b>Code:</b> '+esc(cf.value+'('+cv.value+')')+'</div><div><b>'+(r.ok?'Result:':'Error:')+'</b> '+(r.ok?'<span class="good">'+esc(r.r)+'</span>':'<span class="badc">'+esc(r.r)+'</span>')+'</div>';
  });
})();
