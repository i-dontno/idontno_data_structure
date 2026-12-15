/* SORTING ALGORITHMS: labs, visualisers and figures for this lesson (runs before the teacher engine). */
var SortEngine = (function () {
  'use strict';
  /* ---------- Recorder: executes the real algorithm and (optionally) records snapshots ---------- */
  function Rec(input, opts) {
    opts = opts || {};
    this.a = input.slice();
    this.n = this.a.length;
    this.ids = [];
    for (var q = 0; q < this.n; q++) this.ids.push(q);
    this.asc = opts.order !== 'desc';
    this.record = !!opts.record;
    this.pivotRule = opts.pivot || 'last';
    this.c = 0; this.s = 0;
    this.steps = []; this.passes = [];
    this.sorted = []; for (q = 0; q < this.n; q++) this.sorted.push(false);
    this.ptr = {}; this.range = null; this.lifted = -1; this.boundary = -1; this.pass = 0;
    this.extraFn = null; this.limit = opts.limit || 60000; this.truncated = false;
  }
  Rec.prototype.out = function (x, y) { return this.asc ? x > y : x < y; }; // x must come AFTER y
  Rec.prototype.swap = function (i, j) {
    var t = this.a[i]; this.a[i] = this.a[j]; this.a[j] = t;
    t = this.ids[i]; this.ids[i] = this.ids[j]; this.ids[j] = t;
  };
  Rec.prototype.snap = function (kind, hl, msg) {
    if (this.steps.length >= this.limit) { this.truncated = true; return null; }
    var p = {}, k; for (k in this.ptr) p[k] = this.ptr[k];
    var st = {
      kind: kind, a: this.a.slice(), ids: this.ids.slice(), hl: hl || {}, msg: msg,
      c: this.c, s: this.s, sorted: this.sorted.slice(), ptr: p,
      range: this.range ? this.range.slice() : null, lifted: this.lifted,
      boundary: this.boundary, pass: this.pass, extra: this.extraFn ? this.extraFn() : null
    };
    this.steps.push(st);
    return st;
  };
  Rec.prototype.passSnap = function (label, mark) {
    this.passes.push({ label: label, a: this.a.slice(), ids: this.ids.slice(), step: this.steps.length, mark: mark || [], c: this.c, s: this.s });
  };
  function H() { var o = {}; for (var i = 0; i < arguments.length; i += 2) o[arguments[i]] = arguments[i + 1]; return o; }
  function P() { var o = {}; for (var i = 0; i < arguments.length; i += 2) { var k = arguments[i]; o[k] = o[k] ? o[k] + ',' + arguments[i + 1] : arguments[i + 1]; } return o; }
  function fmt(arr) { return '[' + arr.join(', ') + ']'; }

  /* ---------------------------------- Bubble Sort ---------------------------------- */
  function bubble(R) {
    var a = R.a, n = a.length, rec = R.record, big = R.asc ? 'largest' : 'smallest';
    rec && R.snap('info', {}, 'Bubble Sort: in every pass, compare adjacent pairs and swap any pair that is in the wrong order. The ' + big + ' remaining value "bubbles" to the end.');
    for (var p = 0; p < n - 1; p++) {
      var swapped = false, c0 = R.c, s0 = R.s;
      if (rec) { R.pass = p + 1; R.range = [0, n - 1 - p]; R.ptr = {}; R.snap('info', {}, 'Pass ' + (p + 1) + ': scan indices 0 to ' + (n - 1 - p) + ' (indices after ' + (n - 1 - p) + ' are already final).'); }
      for (var j = 0; j < n - 1 - p; j++) {
        R.c++;
        var o = R.out(a[j], a[j + 1]);
        if (rec) {
          R.ptr = P(j, 'j', j + 1, 'j+1');
          var st = R.snap('compare', H(j, 'cmp', j + 1, 'cmp'), 'Compare a[' + j + '] = ' + a[j] + ' and a[' + (j + 1) + '] = ' + a[j + 1] + (o ? ' \u2192 wrong order, so swap.' : ' \u2192 already in order, no swap.'));
          if (st) st.ask = { q: 'a[' + j + '] = ' + a[j] + ' and a[' + (j + 1) + '] = ' + a[j + 1] + ' are compared. What happens?', opts: ['Swap them', 'No swap'], ans: o ? 0 : 1 };
        }
        if (o) {
          R.swap(j, j + 1); R.s++; swapped = true;
          rec && R.snap('swap', H(j, 'swp', j + 1, 'swp'), 'Swapped: now a[' + j + '] = ' + a[j] + ', a[' + (j + 1) + '] = ' + a[j + 1] + '. The ' + big + ' value seen so far moves right.');
        }
      }
      R.sorted[n - 1 - p] = true;
      if (rec) {
        R.ptr = {};
        R.passSnap('After pass ' + (p + 1) + ' (' + (R.c - c0) + ' comparisons, ' + (R.s - s0) + ' swaps)', [n - 1 - p]);
        R.snap('pass', H(n - 1 - p, 'fin'), 'End of pass ' + (p + 1) + ': ' + a[n - 1 - p] + ' is fixed at index ' + (n - 1 - p) + '. This pass made ' + (R.c - c0) + ' comparisons and ' + (R.s - s0) + ' swaps.');
      }
      if (!swapped) {
        for (var q = 0; q < n; q++) R.sorted[q] = true;
        rec && R.snap('info', {}, 'No swaps happened in pass ' + (p + 1) + ' \u2192 the array is already sorted. Early termination: the remaining passes are skipped.');
        break;
      }
    }
    for (q = 0; q < n; q++) R.sorted[q] = true;
  }

  /* --------------------------------- Selection Sort -------------------------------- */
  function selection(R) {
    var a = R.a, n = a.length, rec = R.record, w = R.asc ? 'minimum' : 'maximum';
    rec && R.snap('info', {}, 'Selection Sort: in each pass, select the ' + w + ' of the unsorted portion and swap it into the first unsorted position.');
    for (var i = 0; i < n - 1; i++) {
      var m = i, c0 = R.c;
      if (rec) {
        R.pass = i + 1; R.boundary = i; R.range = [i, n - 1]; R.ptr = P(i, 'i', m, w === 'minimum' ? 'min' : 'max');
        R.snap('info', H(i, 'pos'), 'Pass ' + (i + 1) + ': fill index ' + i + '. Assume a[' + i + '] = ' + a[i] + ' is the ' + w + '.');
      }
      for (var j = i + 1; j < n; j++) {
        R.c++;
        var o = R.out(a[m], a[j]); // a[j] is a better candidate
        if (rec) {
          R.ptr = P(i, 'i', m, w === 'minimum' ? 'min' : 'max', j, 'j');
          var hl = H(i, 'pos', j, 'cmp'); hl[m] = 'min';
          var st = R.snap('compare', hl, 'Compare a[' + j + '] = ' + a[j] + ' with current ' + w + ' a[' + m + '] = ' + a[m] + (o ? ' \u2192 ' + a[j] + ' becomes the new ' + w + '.' : ' \u2192 ' + w + ' unchanged.'));
          if (st) st.ask = { q: 'Current ' + w + ' is ' + a[m] + '. a[' + j + '] = ' + a[j] + ' is examined. What happens?', opts: ['New ' + w + ' found', 'Keep current ' + w], ans: o ? 0 : 1 };
        }
        if (o) m = j;
      }
      if (m !== i) {
        R.swap(i, m); R.s++;
        rec && (R.ptr = P(i, 'i', m, 'j')) && R.snap('swap', H(i, 'swp', m, 'swp'), 'Swap the ' + w + ' ' + a[i] + ' (from index ' + m + ') into index ' + i + '.');
      } else {
        rec && R.snap('info', H(i, 'min'), 'The ' + w + ' is already at index ' + i + ' \u2192 no swap needed.');
      }
      R.sorted[i] = true;
      if (rec) {
        R.boundary = i + 1; R.ptr = {};
        R.passSnap('After pass ' + (i + 1) + ' (' + (R.c - c0) + ' comparisons, ' + (m !== i ? 1 : 0) + ' swap)', [i]);
        R.snap('pass', H(i, 'fin'), 'End of pass ' + (i + 1) + ': sorted portion = a[0..' + i + '], unsorted portion = a[' + (i + 1) + '..' + (n - 1) + '].');
      }
    }
    for (var q = 0; q < n; q++) R.sorted[q] = true;
    R.boundary = n;
  }

  /* --------------------------------- Insertion Sort -------------------------------- */
  function insertion(R) {
    var a = R.a, n = a.length, rec = R.record;
    if (rec) { R.boundary = Math.min(1, n); R.snap('info', {}, 'Insertion Sort: a[0] alone is a sorted portion. Each iteration takes the next element (the key) and inserts it into the correct place in the sorted portion.'); }
    for (var i = 1; i < n; i++) {
      var key = a[i], j = i - 1, c0 = R.c, s0 = R.s;
      if (rec) { R.pass = i; R.lifted = i; R.ptr = P(i, 'key'); R.snap('key', H(i, 'key'), 'Iteration i = ' + i + ': key = a[' + i + '] = ' + key + '. Lift it out; sorted portion is a[0..' + (i - 1) + '].'); }
      while (j >= 0) {
        R.c++;
        var o = R.out(a[j], key);
        if (rec) {
          R.ptr = P(j, 'j', j + 1, 'gap');
          var st = R.snap('compare', H(j, 'cmp', j + 1, 'key'), 'Compare a[' + j + '] = ' + a[j] + ' with key ' + key + (o ? ' \u2192 ' + a[j] + ' must move right.' : ' \u2192 stop: key belongs at index ' + (j + 1) + '.'));
          if (st) st.ask = { q: 'Key = ' + key + ' is compared with a[' + j + '] = ' + a[j] + '. What happens?', opts: ['Shift ' + a[j] + ' right', 'Stop and insert the key'], ans: o ? 0 : 1 };
        }
        if (!o) break;
        R.swap(j, j + 1); R.s++; // logical view: a[j] shifts to j+1, the gap (holding key) moves to j
        if (rec) { R.lifted = j; R.ptr = P(j, 'gap'); R.snap('shift', H(j + 1, 'swp', j, 'key'), 'Shift ' + a[j + 1] + ' from index ' + j + ' to index ' + (j + 1) + '. The gap moves to index ' + j + '.'); }
        j--;
      }
      if (rec) {
        R.lifted = -1; R.boundary = i + 1; R.ptr = {};
        R.snap('insert', H(j + 1, 'ins'), 'Insert key ' + key + ' at index ' + (j + 1) + '. Sorted portion grows to a[0..' + i + '].');
        R.passSnap('After i = ' + i + ' (key ' + key + ': ' + (R.c - c0) + ' comparisons, ' + (R.s - s0) + ' shifts)', [j + 1]);
      }
    }
    for (var q = 0; q < n; q++) R.sorted[q] = true;
    R.boundary = n;
  }

  /* ----------------------------------- Quick Sort ---------------------------------- */
  function quick(R) {
    var a = R.a, n = a.length, rec = R.record, calls = [];
    if (rec) {
      R.extraFn = function () { return { calls: calls.map(function (c) { return { lo: c.lo, hi: c.hi, d: c.d, p: c.p, st: c.st, pv: c.pv }; }) }; };
      R.snap('info', {}, 'Quick Sort: choose a pivot, partition the subarray so that values that belong before the pivot are on its left, then recursively sort both sides.');
    }
    function pickPivot(lo, hi) {
      var rule = R.pivotRule;
      if (rule === 'first') return lo;
      var mid = (lo + hi) >> 1;
      if (rule === 'middle') return mid;
      if (rule === 'median3' && hi - lo >= 2) {
        var x = a[lo], y = a[mid], z = a[hi];
        R.c++;
        if (x < y) { R.c++; if (y < z) return mid; R.c++; return x < z ? hi : lo; }
        R.c++; if (x < z) return lo; R.c++; return y < z ? hi : mid;
      }
      return hi;
    }
    function zones(lo, i, j, hi) {
      var h = {}; for (var k = lo; k <= i; k++) h[k] = 'lz'; for (k = i + 1; k < j; k++) h[k] = 'rz'; h[hi] = 'piv'; return h;
    }
    function partition(lo, hi, call) {
      var c0 = R.c, s0 = R.s, pi = pickPivot(lo, hi);
      if (rec) {
        var ruleName = { last: 'last element', first: 'first element', middle: 'middle element', median3: 'median of first, middle and last' }[R.pivotRule];
        R.ptr = P(lo, 'low', hi, 'high');
        R.snap('pivot', H(pi, 'piv'), 'Pivot selection (' + ruleName + '): pivot = a[' + pi + '] = ' + a[pi] + '.');
      }
      if (pi !== hi) {
        R.swap(pi, hi); R.s++;
        rec && R.snap('swap', H(pi, 'swp', hi, 'piv'), 'Move the pivot to the end of the subarray: swap a[' + pi + '] and a[' + hi + '].');
      }
      var pv = a[hi], i = lo - 1;
      call.pv = pv;
      for (var j = lo; j < hi; j++) {
        R.c++;
        var left = !R.out(a[j], pv);
        if (rec) {
          R.ptr = P(lo, 'low', hi, 'high', j, 'j'); if (i >= lo) R.ptr[i] = R.ptr[i] ? R.ptr[i] + ',i' : 'i';
          var hl = zones(lo, i, j, hi); hl[j] = 'cmp';
          var rel = R.asc ? '\u2264' : '\u2265';
          var st = R.snap('compare', hl, 'Compare a[' + j + '] = ' + a[j] + ' with pivot ' + pv + (left ? ' \u2192 ' + a[j] + ' ' + rel + ' ' + pv + ', so it belongs to the left part.' : ' \u2192 it stays in the right part.') + ' (i = ' + i + ')');
          if (st) st.ask = { q: 'Pivot = ' + pv + '. a[' + j + '] = ' + a[j] + ' is compared. Where does it belong?', opts: ['Left part (i++, swap)', 'Right part (do nothing)'], ans: left ? 0 : 1 };
        }
        if (left) {
          i++;
          if (i !== j) {
            R.swap(i, j); R.s++;
            if (rec) { R.ptr = P(lo, 'low', hi, 'high', i, 'i', j, 'j'); var h2 = zones(lo, i, j + 1, hi); h2[i] = 'swp'; h2[j] = 'swp'; R.snap('swap', h2, 'i becomes ' + i + '. Swap a[' + i + '] and a[' + j + '] to grow the left part.'); }
          } else if (rec) {
            R.ptr = P(lo, 'low', hi, 'high', i, 'i,j');
            R.snap('info', zones(lo, i, j + 1, hi), 'i becomes ' + i + '. Since i = j, the element is already in the left part (no swap).');
          }
        }
      }
      if (i + 1 !== hi) {
        R.swap(i + 1, hi); R.s++;
        if (rec) { R.ptr = P(lo, 'low', hi, 'high'); var h3 = zones(lo, i, hi, hi); h3[i + 1] = 'swp'; h3[hi] = 'swp'; R.snap('swap', h3, 'Swap pivot ' + pv + ' with a[' + (i + 1) + '] to place it between the two parts.'); }
      }
      R.sorted[i + 1] = true;
      if (rec) {
        call.p = i + 1;
        R.ptr = P(i + 1, 'pivot');
        var h4 = zones(lo, i, hi + 1, hi); h4[i + 1] = 'fin';
        if (hi !== i + 1) h4[hi] = 'rz';
        R.passSnap('After partition(' + lo + ', ' + hi + '): pivot ' + pv + ' \u2192 index ' + (i + 1) + ' (' + (R.c - c0) + ' comparisons, ' + (R.s - s0) + ' swaps)', [i + 1]);
        R.snap('pass', h4, 'Pivot ' + pv + ' reached its final index ' + (i + 1) + '. Left part a[' + lo + '..' + i + '], right part a[' + (i + 2) + '..' + hi + '].');
      }
      return i + 1;
    }
    function qs(lo, hi, d) {
      if (lo > hi) return;
      var call = { lo: lo, hi: hi, d: d, p: null, st: 'active', pv: null };
      if (rec) calls.push(call);
      if (lo < hi) {
        if (rec) { R.range = [lo, hi]; R.ptr = P(lo, 'low', hi, 'high'); R.snap('info', {}, 'Call quick_sort(low = ' + lo + ', high = ' + hi + ') on ' + fmt(a.slice(lo, hi + 1)) + '.'); }
        var p = partition(lo, hi, call);
        call.st = 'split';
        qs(lo, p - 1, d + 1);
        qs(p + 1, hi, d + 1);
        call.st = 'done';
      } else {
        R.sorted[lo] = true; call.st = 'done'; call.p = lo; call.pv = a[lo];
        if (rec) { R.range = [lo, hi]; R.ptr = P(lo, 'low=high'); R.snap('info', H(lo, 'fin'), 'Subarray a[' + lo + '..' + hi + '] has one element (' + a[lo] + ') \u2192 already in its final position.'); }
      }
    }
    qs(0, n - 1, 0);
    for (var q = 0; q < n; q++) R.sorted[q] = true;
    R.range = null;
  }

  /* ----------------------------------- Merge Sort ---------------------------------- */
  function mergeTree(lo, hi, d, out) {
    out.push({ lo: lo, hi: hi, d: d });
    if (lo < hi) { var mid = (lo + hi) >> 1; mergeTree(lo, mid, d + 1, out); mergeTree(mid + 1, hi, d + 1, out); }
    return out;
  }
  function merge(R) {
    var a = R.a, n = a.length, rec = R.record, state = {}, mi = null;
    if (rec) {
      R.extraFn = function () {
        var s = {}, k; for (k in state) s[k] = state[k];
        return { state: s, m: mi ? { L: mi.L.slice(), Rt: mi.Rt.slice(), i: mi.i, j: mi.j, k: mi.k, lo: mi.lo, mid: mi.mid, hi: mi.hi } : null };
      };
      R.snap('info', {}, 'Merge Sort (Divide and Conquer): split the array into halves until each part has one element, then merge sorted parts back together.');
    }
    function doMerge(lo, mid, hi) {
      var L = a.slice(lo, mid + 1), Li = R.ids.slice(lo, mid + 1);
      var Rt = a.slice(mid + 1, hi + 1), Ri = R.ids.slice(mid + 1, hi + 1);
      var i = 0, j = 0, k = lo, c0 = R.c;
      if (rec) {
        state[lo + '-' + hi] = 'merging'; R.range = [lo, hi];
        mi = { L: L, Rt: Rt, i: 0, j: 0, k: lo, lo: lo, mid: mid, hi: hi };
        R.ptr = P(lo, 'low', mid, 'mid', hi, 'high');
        R.snap('info', {}, 'Merge left ' + fmt(L) + ' and right ' + fmt(Rt) + ' (both already sorted) into a[' + lo + '..' + hi + '].');
      }
      while (i < L.length && j < Rt.length) {
        R.c++;
        var takeRight = R.out(L[i], Rt[j]);
        if (rec) {
          mi.i = i; mi.j = j; mi.k = k; R.ptr = P(k, 'k');
          var st = R.snap('compare', H(k, 'tgt'), 'Compare left[' + i + '] = ' + L[i] + ' with right[' + j + '] = ' + Rt[j] + ' \u2192 take ' + (takeRight ? Rt[j] + ' from the right half.' : L[i] + ' from the left half' + (L[i] === Rt[j] ? ' (equal values: left first keeps the sort stable).' : '.')));
          if (st) st.ask = { q: 'left[' + i + '] = ' + L[i] + ' vs right[' + j + '] = ' + Rt[j] + '. Which value is written to a[' + k + ']?', opts: ['Take ' + L[i] + ' (left)', 'Take ' + Rt[j] + ' (right)'], ans: takeRight ? 1 : 0 };
        }
        if (!takeRight) { a[k] = L[i]; R.ids[k] = Li[i]; i++; } else { a[k] = Rt[j]; R.ids[k] = Ri[j]; j++; }
        R.s++;
        if (rec) { mi.i = i; mi.j = j; mi.k = k + 1; R.snap('write', H(k, 'swp'), 'Write ' + a[k] + ' into a[' + k + '].'); }
        k++;
      }
      while (i < L.length) {
        a[k] = L[i]; R.ids[k] = Li[i]; i++; R.s++;
        if (rec) { mi.i = i; mi.k = k + 1; R.ptr = P(k, 'k'); R.snap('write', H(k, 'swp'), 'Right half is exhausted: copy leftover ' + a[k] + ' into a[' + k + '] (no comparison needed).'); }
        k++;
      }
      while (j < Rt.length) {
        a[k] = Rt[j]; R.ids[k] = Ri[j]; j++; R.s++;
        if (rec) { mi.j = j; mi.k = k + 1; R.ptr = P(k, 'k'); R.snap('write', H(k, 'swp'), 'Left half is exhausted: copy leftover ' + a[k] + ' into a[' + k + '] (no comparison needed).'); }
        k++;
      }
      if (rec) {
        state[lo + '-' + hi] = 'merged'; mi = null; R.ptr = {};
        var h = {}; for (var q = lo; q <= hi; q++) h[q] = 'mrg';
        R.passSnap('After merging a[' + lo + '..' + hi + '] (' + (R.c - c0) + ' comparisons, ' + (hi - lo + 1) + ' moves)', []);
        R.passes[R.passes.length - 1].rng = [lo, hi];
        R.snap('pass', h, 'a[' + lo + '..' + hi + '] is now sorted: ' + fmt(a.slice(lo, hi + 1)) + '.');
      }
    }
    function ms(lo, hi) {
      if (lo >= hi) { if (rec && lo === hi) state[lo + '-' + hi] = 'leaf'; return; }
      var mid = (lo + hi) >> 1;
      if (rec) {
        state[lo + '-' + hi] = 'split'; R.range = [lo, hi]; R.ptr = P(lo, 'low', mid, 'mid', hi, 'high');
        R.snap('split', {}, 'Divide a[' + lo + '..' + hi + '] at mid = ' + mid + ' \u2192 left a[' + lo + '..' + mid + '] and right a[' + (mid + 1) + '..' + hi + '].');
      }
      ms(lo, mid); ms(mid + 1, hi); doMerge(lo, mid, hi);
    }
    ms(0, n - 1);
    for (var q = 0; q < n; q++) R.sorted[q] = true;
    R.range = null;
  }

  var ALGOS = {
    bubble: { fn: bubble, name: 'Bubble Sort', mv: 'Swaps', mvOne: 'swap', identity: true },
    selection: { fn: selection, name: 'Selection Sort', mv: 'Swaps', mvOne: 'swap', identity: true },
    insertion: { fn: insertion, name: 'Insertion Sort', mv: 'Shifts', mvOne: 'shift', identity: true },
    quick: { fn: quick, name: 'Quick Sort', mv: 'Swaps', mvOne: 'swap', identity: true },
    merge: { fn: merge, name: 'Merge Sort', mv: 'Moves (writes)', mvOne: 'move', identity: false }
  };

  function run(algo, arr, opts) {
    opts = opts || {};
    var R = new Rec(arr, opts);
    if (R.record) { R.lifted = -1; }
    ALGOS[algo].fn(R);
    if (R.record) {
      R.ptr = {}; R.lifted = -1; R.range = null;
      R.snap('done', {}, 'Done! Sorted array (' + (R.asc ? 'ascending' : 'descending') + '): ' + fmt(R.a) + '. Total: ' + R.c + ' comparisons, ' + R.s + ' ' + ALGOS[algo].mv.toLowerCase() + '.');
    }
    return { a: R.a, ids: R.ids, c: R.c, s: R.s, steps: R.steps, passes: R.passes, truncated: R.truncated };
  }

  return { run: run, ALGOS: ALGOS, ORDER: ['bubble', 'selection', 'insertion', 'quick', 'merge'], mergeTree: mergeTree };
})();


(function () {
  'use strict';
  var E = SortEngine, ROOT = document.getElementById('dsa-so');
  if (!ROOT) return;
  var EXAMPLE = [38, 27, 43, 3, 9, 82, 10];
  var ORDER = E.ORDER, A = E.ALGOS;
  var DELAYS = [1500, 1050, 780, 580, 420, 300, 200, 130, 75, 35];
  var LETTERS = 'abcdefghijklmnopqrstuvwxyz';

  /* ------------------------------ helpers ------------------------------ */
  function $(s, el) { return (el || ROOT).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || ROOT).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function rint(lo, hi) { return lo + Math.floor(Math.random() * (hi - lo + 1)); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = rint(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function randArr(n, lo, hi) { var o = []; for (var i = 0; i < n; i++) o.push(rint(lo, hi)); return o; }
  function distinct(n, lo, hi) { var pool = []; for (var v = lo; v <= hi; v++) pool.push(v); return shuffle(pool).slice(0, n); }
  function chips(arr, cls) { return '<span class="arr">' + arr.map(function (v, k) { var c = cls ? cls(k, v) : ''; return '<i' + (c ? ' class="' + c + '"' : '') + '>' + v + '</i>'; }).join('') + '</span>'; }
  function fmt(a) { return '[' + a.join(', ') + ']'; }
  function sameArr(a, b) { if (!b || a.length !== b.length) return false; for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false; return true; }
  function parseList(text, maxN) {
    var parts = String(text).split(/[\s,;]+/).filter(function (x) { return x !== ''; });
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var v = Number(parts[i]);
      if (!isFinite(v) || parts[i] === '') return { err: '"' + parts[i] + '" is not a number.' };
      if (Math.abs(v) > 99999) return { err: 'Please keep values between -99999 and 99999.' };
      out.push(v);
    }
    if (maxN && out.length > maxN) return { err: 'Please enter at most ' + maxN + ' numbers.' };
    return { arr: out };
  }
  function dupTags(arr) {
    var cnt = {}, seen = {}, tags = [];
    arr.forEach(function (v) { cnt[v] = (cnt[v] || 0) + 1; });
    arr.forEach(function (v, i) { if (cnt[v] > 1) { seen[v] = (seen[v] || 0); tags[i] = LETTERS[seen[v] % 26]; seen[v]++; } else tags[i] = ''; });
    return tags;
  }
  function copyText(txt, btn) {
    function done() { var o = btn.textContent; btn.textContent = 'Copied \u2713'; setTimeout(function () { btn.textContent = o; }, 1400); }
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(txt).then(done, fallback); } else fallback();
    function fallback() { var ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) { btn.textContent = 'Press Ctrl+C'; } document.body.removeChild(ta); }
  }

  /* ------------------------------ code tabs ------------------------------ */
  $$('.code').forEach(function (box) {
    var tabs = $$('.code-tab', box), panes = $$('.pane', box);
    tabs.forEach(function (t, i) { t.addEventListener('click', function () { tabs.forEach(function (x, k) { x.classList.toggle('on', k === i); panes[k].classList.toggle('on', k === i); }); }); });
    var cb = $('.copy', box);
    if (cb) cb.addEventListener('click', function () { var p = $('.pane.on pre', box) || $('pre', box); copyText(p.textContent, cb); });
  });

  /* ------------------------------ legends ------------------------------ */
  function legendItems(algo, asc) {
    var w = asc ? 'minimum' : 'maximum';
    return {
      bubble: [['--a-c-def', 'Not yet final'], ['--a-c-cmp', 'Compared pair'], ['--a-c-swp', 'Swapped'], ['--a-c-fin', 'Final position']],
      selection: [['pos', 'Position i being filled'], ['--a-c-min', 'Current ' + w], ['--a-c-cmp', 'Compared (j)'], ['--a-c-swp', 'Swapped'], ['--a-c-fin', 'Sorted portion (final)']],
      insertion: [['--a-c-key', 'Key (lifted out)'], ['--a-c-cmp', 'Compared with key'], ['--a-c-swp', 'Shifted right'], ['--a-c-sp', 'Sorted portion (not final yet)'], ['--a-c-def', 'Unsorted portion']],
      quick: [['--a-c-piv', 'Pivot'], ['--a-c-cmp', 'Compared with pivot'], ['--a-c-swp', 'Swapped'], ['--a-c-lz', 'Left part (' + (asc ? '\u2264' : '\u2265') + ' pivot)'], ['--a-c-rz', 'Right part'], ['--a-c-fin', 'Final position'], ['dim', 'Outside current subarray']],
      merge: [['tgt', 'Next write position k'], ['--a-c-swp', 'Just written'], ['--a-c-mrg', 'Merged (sorted) subarray'], ['--a-c-def', 'Not merged yet'], ['dim', 'Outside current subarray']]
    }[algo];
  }
  function legendHTML(algo, asc) {
    return legendItems(algo, asc).map(function (it) {
      var st = it[0] === 'pos' ? 'background:var(--a-c-def);box-shadow:inset 0 0 0 2px var(--theme-dark)' : it[0] === 'tgt' ? 'background:repeating-linear-gradient(45deg,var(--theme-surface),var(--theme-surface) 3px,var(--theme-accent-soft) 3px,var(--theme-accent-soft) 6px);box-shadow:inset 0 0 0 1.5px var(--theme-accent-edge)' : it[0] === 'dim' ? 'background:var(--a-c-def);opacity:.3' : 'background:var(' + it[0] + ')';
      return '<span><i style="' + st + '"></i>' + it[1] + '</span>';
    }).join('');
  }
  var HIST_TITLE = { bubble: 'Array after each pass', selection: 'Array after each pass', insertion: 'Array after each iteration', quick: 'Array after each partition', merge: 'Intermediate merged arrays' };

  /* =============================== VISUALIZER =============================== */
  function Viz(host, cfg) {
    this.host = host; this.cfg = cfg || {};
    this.algo = this.cfg.algo || 'bubble'; this.order = 'asc'; this.pivot = 'last';
    this.arr = (this.cfg.arr || EXAMPLE).slice(); this.speed = 5;
    this.cur = 0; this.timer = null; this.playing = false;
    host.innerHTML = this.markup();
    this.wire();
    this.compute();
  }
  Viz.prototype.q = function (r) { return this.host.querySelector('[data-r="' + r + '"]'); };
  Viz.prototype.markup = function () {
    var c = this.cfg, h = '';
    var sizes = ''; for (var s = 4; s <= 30; s++) sizes += '<option' + (s === (c.challenge ? 6 : 8) ? ' selected' : '') + '>' + s + '</option>';
    h += '<div class="ctl">';
    if (!c.locked) h += '<div><label class="lb">Algorithm</label><select data-r="algo">' + ORDER.map(function (k) { return '<option value="' + k + '">' + A[k].name + '</option>'; }).join('') + '</select></div>';
    h += '<div><label class="lb">Order</label><select data-r="order"><option value="asc">Ascending</option><option value="desc">Descending</option></select></div>';
    h += '<div data-r="pivwrap"><label class="lb">Pivot rule</label><select data-r="pivot"><option value="last">Last element</option><option value="first">First element</option><option value="middle">Middle element</option><option value="median3">Median of three</option></select></div>';
    if (!c.challenge) h += '<div><label class="lb">Speed</label><input type="range" min="1" max="10" value="5" data-r="speed" aria-label="Animation speed"></div>';
    h += '</div>';
    h += '<div class="ctl">';
    if (!c.challenge) h += '<div style="flex:1;min-width:190px"><label class="lb">Your array (2\u201330 numbers)</label><input type="text" class="mono" data-r="input" aria-label="Array input"></div><button type="button" class="a-btn" data-r="apply">Use this array</button>';
    h += '<div><label class="lb">Size</label><select data-r="size">' + sizes + '</select></div><button type="button" class="a-btn" data-r="rand">\ud83c\udfb2 Random</button>';
    if (!c.challenge) h += '<button type="button" class="a-btn sm" data-r="p-sorted">Sorted</button><button type="button" class="a-btn sm" data-r="p-rev">Reversed</button><button type="button" class="a-btn sm" data-r="p-dup">Duplicates</button><button type="button" class="a-btn sm" data-r="p-ex">Example A</button>';
    h += '</div><div class="err" data-r="err"></div>';
    h += '<div class="vz-op"><span class="kind" data-r="kind">info</span><span data-r="msg" aria-live="polite"></span></div><div data-r="stab"></div>';
    h += '<div class="vz-stagewrap"><div class="vz-stage" data-r="stage"></div><div class="vz-ptr" data-r="ptr"></div><div class="vz-idx" data-r="idx"></div></div>';
    if (!c.challenge) {
      h += '<div class="vz-transport">' +
        '<button type="button" class="a-btn" data-r="restart" title="Restart the visualization from step 0">\u23ee Restart</button>' +
        '<button type="button" class="a-btn" data-r="back" title="One step back">\u25c0 Back</button>' +
        '<button type="button" class="a-btn pri" data-r="play" style="min-width:104px">\u25b6 Start</button>' +
        '<button type="button" class="a-btn" data-r="fwd" title="One step forward">Forward \u25b6</button>' +
        '<button type="button" class="a-btn" data-r="reset" title="Reset to example array A">\u27f2 Reset array</button>' +
        '<input type="range" min="0" max="1" value="0" data-r="scrub" aria-label="Step slider">' +
        (c.toPg ? '<button type="button" class="a-btn sm acc" data-r="topg">Open in Playground \u2197</button>' : '') + '</div>';
    } else {
      h += '<div class="ask" data-r="ask"></div>';
    }
    h += '<div class="vz-stats"><div class="a-stat"><small>Step</small><b data-r="st-step">0</b></div><div class="a-stat"><small>Comparisons</small><b data-r="st-c">0</b></div><div class="a-stat"><small data-r="st-mvl">Swaps</small><b data-r="st-s">0</b></div><div class="a-stat"><small data-r="st-pl">Pass</small><b data-r="st-p">\u2013</b></div>' + (c.challenge ? '<div class="a-stat"><small>Your score</small><b data-r="st-score">0 / 0</b></div>' : '') + '</div>';
    h += '<div class="legend" data-r="legend"></div>';
    if (!c.challenge) h += '<div class="vz-panels"><div class="panel" data-r="extra"></div><div class="panel"><h5 data-r="histT">History</h5><div class="hist" data-r="hist"></div></div></div>';
    if (c.board) h += '<div class="panel board" style="margin-top:12px"><h5>Same input array \u2192 all five algorithms (exact counts)</h5><div data-r="board"></div></div>';
    return h;
  };
  Viz.prototype.wire = function () {
    var me = this, q = function (r) { return me.q(r); };
    if (q('algo')) q('algo').addEventListener('change', function () { me.algo = this.value; me.compute(); });
    q('order').addEventListener('change', function () { me.order = this.value; me.compute(); });
    q('pivot').addEventListener('change', function () { me.pivot = this.value; me.compute(); });
    if (q('speed')) q('speed').addEventListener('input', function () { me.speed = +this.value; });
    q('rand').addEventListener('click', function () { var n = +q('size').value; me.setArray(me.cfg.challenge ? distinct(n, 1, 60) : randArr(n, 1, 99)); });
    if (this.cfg.challenge) return;
    q('apply').addEventListener('click', function () { me.applyInput(); });
    q('input').addEventListener('keydown', function (e) { if (e.key === 'Enter') me.applyInput(); });
    q('p-sorted').addEventListener('click', function () { var n = +q('size').value; me.setArray(randArr(n, 1, 99).sort(function (a, b) { return a - b; })); });
    q('p-rev').addEventListener('click', function () { var n = +q('size').value; me.setArray(randArr(n, 1, 99).sort(function (a, b) { return b - a; })); });
    q('p-dup').addEventListener('click', function () { var n = +q('size').value; me.setArray(randArr(n, 1, Math.max(2, Math.round(n / 3)))); });
    q('p-ex').addEventListener('click', function () { me.setArray(EXAMPLE); });
    q('restart').addEventListener('click', function () { me.stop(); me.cur = 0; me.render(); });
    q('back').addEventListener('click', function () { me.stop(); if (me.cur > 0) { me.cur--; me.render(); } });
    q('fwd').addEventListener('click', function () { me.stop(); if (me.cur < me.steps.length - 1) { me.cur++; me.render(); } });
    q('play').addEventListener('click', function () { if (me.playing) me.stop(); else me.play(); me.render(); });
    q('reset').addEventListener('click', function () { me.setArray(EXAMPLE); });
    q('scrub').addEventListener('input', function () { me.stop(); me.cur = +this.value; me.render(); });
    if (q('topg')) q('topg').addEventListener('click', function () { if (SRT.pg) { SRT.pg.order = me.order; SRT.pg.q('order').value = me.order; SRT.pg.pivot = me.pivot; SRT.pg.q('pivot').value = me.pivot; SRT.pg.setAlgo(me.algo, me.arr); if (SRT.goTo) SRT.goTo('srt-pg'); } });
  };
  Viz.prototype.applyInput = function () {
    var r = parseList(this.q('input').value), err = this.q('err');
    if (r.err) { err.textContent = r.err; return; }
    if (r.arr.length < 2 || r.arr.length > 30) { err.textContent = 'Please enter between 2 and 30 numbers (separated by commas or spaces).'; return; }
    if (r.arr.some(function (v) { return Math.abs(v) > 999; })) { err.textContent = 'For a readable animation, please use values between -999 and 999.'; return; }
    err.textContent = ''; this.setArray(r.arr);
  };
  Viz.prototype.setArray = function (arr) { this.arr = arr.slice(); var e = this.q('err'); if (e) e.textContent = ''; this.compute(); };
  Viz.prototype.setAlgo = function (algo, arr) { this.algo = algo; if (this.q('algo')) this.q('algo').value = algo; if (arr) this.arr = arr.slice(); this.compute(); };
  Viz.prototype.compute = function () {
    this.stop();
    var r = E.run(this.algo, this.arr, { order: this.order, record: true, pivot: this.pivot });
    this.res = r; this.steps = r.steps; this.cur = 0;
    this.identity = A[this.algo].identity;
    this.tags = dupTags(this.arr);
    this.hasDup = this.tags.some(function (t) { return t; });
    this.mn = Math.min.apply(null, this.arr); this.mx = Math.max.apply(null, this.arr);
    var n = this.arr.length, stage = this.q('stage');
    stage.innerHTML = ''; stage.classList.toggle('dense', n > 16);
    this.bars = [];
    for (var k = 0; k < n; k++) { var b = document.createElement('div'); b.className = 'bar'; b.innerHTML = '<span class="v"></span>'; stage.appendChild(b); this.bars.push(b); }
    this.divider = document.createElement('div'); this.divider.className = 'vz-divider'; this.divider.innerHTML = '<span class="l">sorted</span><span class="r">unsorted</span>'; stage.appendChild(this.divider);
    var w = 100 / n, idx = '';
    for (k = 0; k < n; k++) idx += '<span style="left:' + (k * w) + '%;width:' + w + '%">' + k + '</span>';
    this.q('idx').innerHTML = idx;
    if (this.q('scrub')) this.q('scrub').max = this.steps.length - 1;
    this.q('pivwrap').style.display = this.algo === 'quick' ? '' : 'none';
    this.q('legend').innerHTML = legendHTML(this.algo, this.order === 'asc');
    if (this.q('histT')) this.q('histT').textContent = HIST_TITLE[this.algo];
    this.q('st-mvl').textContent = A[this.algo].mv;
    this.q('st-pl').textContent = { bubble: 'Pass', selection: 'Pass', insertion: 'Iteration i', quick: 'Subarray', merge: 'Subarray' }[this.algo];
    if (this.q('input')) this.q('input').value = this.arr.join(', ');
    this.renderBoard();
    if (this.cfg.challenge) { this.score = { ok: 0, total: 0 }; this.nextAsk(0); return; }
    this.render();
  };
  Viz.prototype.play = function () {
    var me = this;
    if (this.cur >= this.steps.length - 1) this.cur = 0;
    this.playing = true;
    (function tick() {
      me.timer = setTimeout(function () {
        if (!me.playing) return;
        if (me.cur < me.steps.length - 1) { me.cur++; me.render(); tick(); } else { me.stop(); me.render(); }
      }, DELAYS[me.speed - 1]);
    })();
  };
  Viz.prototype.stop = function () { this.playing = false; if (this.timer) clearTimeout(this.timer); this.timer = null; };
  Viz.prototype.barClass = function (st, k) {
    var s = st.hl[k], cls = 'bar';
    if (!s && st.sorted[k]) s = 'fin';
    if (!s && this.algo === 'insertion' && k < st.boundary && st.kind !== 'done') s = 'sp';
    if (k === st.lifted) { cls += ' lift'; if (!s) s = 'key'; }
    if (s) cls += ' ' + s;
    if ((this.algo === 'quick' || this.algo === 'merge') && st.range && (k < st.range[0] || k > st.range[1]) && s !== 'fin') cls += ' dim';
    return cls;
  };
  Viz.prototype.render = function () {
    var st = this.steps[this.cur], n = st.a.length, w = 100 / n, me = this;
    for (var k = 0; k < n; k++) {
      var el = this.identity ? this.bars[st.ids[k]] : this.bars[k];
      el.style.left = 'calc(' + (k * w) + '% + 2px)';
      el.style.width = 'calc(' + w + '% - 4px)';
      var h = this.mx === this.mn ? 55 : 10 + 84 * (st.a[k] - this.mn) / (this.mx - this.mn);
      el.style.height = h + '%';
      var tg = this.tags[st.ids[k]];
      el.firstChild.innerHTML = st.a[k] + (tg ? '<sub>' + tg + '</sub>' : '');
      el.className = this.barClass(st, k);
      el.title = 'a[' + k + '] = ' + st.a[k];
    }
    var showDiv = (this.algo === 'insertion' || this.algo === 'selection') && st.boundary > 0 && st.boundary < n && st.kind !== 'done';
    this.divider.style.display = showDiv ? '' : 'none';
    if (showDiv) this.divider.style.left = (st.boundary * w) + '%';
    var ptr = '';
    for (var key in st.ptr) ptr += '<span style="left:' + (key * w) + '%;width:' + w + '%">' + esc(st.ptr[key]) + '</span>';
    this.q('ptr').innerHTML = ptr;
    var kind = this.q('kind'); kind.className = 'kind ' + st.kind; kind.textContent = st.kind;
    this.q('msg').textContent = st.msg;
    this.q('stab').innerHTML = (st.kind === 'done' && this.hasDup) ? this.stability(st) : '';
    this.q('st-step').textContent = this.cur + ' / ' + (this.steps.length - 1);
    this.q('st-c').textContent = st.c; this.q('st-s').textContent = st.s;
    this.q('st-p').textContent = (this.algo === 'quick' || this.algo === 'merge') ? (st.range ? 'a[' + st.range[0] + '..' + st.range[1] + ']' : '\u2013') : (st.pass || '\u2013');
    if (!this.cfg.challenge) {
      this.q('extra').innerHTML = this.extraHTML(st);
      var hist = this.res.passes.filter(function (p) { return p.step <= me.cur; });
      var hb = this.q('hist');
      hb.innerHTML = hist.length ? hist.map(function (p) {
        return '<div><small>' + esc(p.label) + '</small>' + chips(p.a, function (kk) { return p.mark.indexOf(kk) >= 0 ? 'f' : (p.rng && kk >= p.rng[0] && kk <= p.rng[1] ? 'r' : ''); }) + '</div>';
      }).join('') : '<small style="color:var(--a-muted)">Snapshots appear here as the algorithm runs.</small>';
      hb.scrollTop = hb.scrollHeight;
      this.q('scrub').value = this.cur;
      this.q('play').textContent = this.playing ? '\u23f8 Pause' : (this.cur >= this.steps.length - 1 ? '\u21bb Replay' : (this.cur > 0 ? '\u25b6 Resume' : '\u25b6 Start'));
      this.q('back').disabled = this.cur === 0; this.q('fwd').disabled = this.cur >= this.steps.length - 1;
    }
    if (this.cfg.board) $$('tr[data-a]', this.q('board')).forEach(function (tr) { tr.classList.toggle('on', tr.getAttribute('data-a') === me.algo); });
  };
  Viz.prototype.stability = function (st) {
    var tags = this.tags, bad = null;
    for (var i = 0; i < st.a.length && !bad; i++) for (var j = i + 1; j < st.a.length; j++) if (st.a[i] === st.a[j] && st.ids[i] > st.ids[j]) { bad = [i, j]; break; }
    var stable = { bubble: 1, insertion: 1, merge: 1 }[this.algo];
    if (!bad) return '<div class="key" style="margin:8px 0 0;font-size:14.5px"><b>Stability check on this input: \u2713 equal values kept their original order.</b>' + (stable ? A[this.algo].name + ' is a stable algorithm.' : 'Note: ' + A[this.algo].name + ' is still <b>unstable in general</b>. This input just happened not to expose it.') + '</div>';
    var v = st.a[bad[0]];
    return '<div class="a-warn" style="margin:8px 0 0;font-size:14.5px"><b>Stability check on this input: \u2717 equal values changed order.</b>' + v + '<sub>' + tags[st.ids[bad[0]]] + '</sub> now comes before ' + v + '<sub>' + tags[st.ids[bad[1]]] + '</sub>, which is the reverse of the original order. ' + A[this.algo].name + ' is unstable.</div>';
  };
  Viz.prototype.extraHTML = function (st) {
    var n = st.a.length, asc = this.order === 'asc', h = '', algo = this.algo;
    if (algo === 'bubble') {
      var fixed = st.a.filter(function (v, k) { return st.sorted[k]; });
      h = '<h5>Bubble Sort status</h5><div>Pass: <b>' + (st.pass || '\u2013') + '</b> (at most ' + (n - 1) + ' passes)</div>' +
        '<div>Unsorted region: <b>' + (st.range && st.kind !== 'done' ? 'a[0..' + st.range[1] + ']' : '\u2014') + '</b></div>' +
        '<div style="margin:4px 0">Fixed at the end: ' + (fixed.length ? chips(st.a.map(function (v, k) { return st.sorted[k] ? v : null; }).filter(function (v) { return v !== null; }), function () { return 'f'; }) : '\u2014') + '</div>' +
        '<small>The ' + (asc ? 'largest' : 'smallest') + ' remaining value is carried to the right in every pass. A pass with 0 swaps ends the sort early.</small>';
    } else if (algo === 'selection') {
      var b = Math.max(0, st.boundary), mi = -1, k;
      for (k in st.hl) if (st.hl[k] === 'min') mi = +k;
      h = '<h5>Sorted | unsorted portions</h5><div style="margin:4px 0">Sorted (final): ' + (b ? chips(st.a.slice(0, b), function () { return 'f'; }) : '\u2014') + '</div>' +
        '<div style="margin:4px 0">Unsorted: ' + (b < n ? chips(st.a.slice(b), function (kk) { return kk + b === mi ? 'm' : ''; }) : '\u2014') + '</div>' +
        '<div>Current ' + (asc ? 'minimum' : 'maximum') + ': <b>' + (mi >= 0 ? st.a[mi] + ' at index ' + mi : '\u2014') + '</b></div>';
    } else if (algo === 'insertion') {
      var lifted = st.lifted, hi = lifted >= 0 ? st.pass : Math.max(0, st.boundary) - 1;
      var sortedPart = st.a.slice(0, hi + 1);
      h = '<h5>Key, sorted and unsorted portions</h5><div>Key: ' + (lifted >= 0 ? chips([st.a[lifted]], function () { return 'k'; }) : '\u2014') + '</div>' +
        '<div style="margin:4px 0">Sorted portion: ' + (sortedPart.length ? chips(sortedPart.map(function (v, kk) { return kk === lifted ? '\u2423' : v; }), function (kk) { return kk === lifted ? 'g' : 's'; }) : '\u2014') + '</div>' +
        '<div style="margin:4px 0">Unsorted portion: ' + (hi + 1 < n && st.kind !== 'done' ? chips(st.a.slice(hi + 1)) : '\u2014') + '</div>' +
        '<small>\u2423 = the gap where the key will be inserted. Shifts so far: <b>' + st.s + '</b>.</small>';
    } else if (algo === 'quick') {
      var calls = (st.extra && st.extra.calls) || [];
      h = '<h5>Recursive calls (subarrays)</h5><div class="calls">' + (calls.length ? calls.map(function (c) {
        var active = st.range && c.lo === st.range[0] && c.hi === st.range[1] && c.st !== 'done' && st.kind !== 'done';
        var txt = 'quick_sort(' + c.lo + ', ' + c.hi + ')';
        if (c.lo === c.hi) txt += ' \u2192 one element (' + c.pv + '), final';
        else if (c.p !== null) txt += ' \u2192 pivot ' + c.pv + ' placed at ' + c.p;
        else if (c.pv !== null) txt += ' \u2192 partitioning around ' + c.pv;
        return '<div class="' + (active ? 'active' : (c.st === 'done' ? 'done' : '')) + '" style="margin-left:' + (c.d * 14) + 'px">' + txt + '</div>';
      }).join('') : '<small>No calls yet.</small>') + '</div><small>Pivot rule: <b>' + { last: 'last element', first: 'first element', middle: 'middle element', median3: 'median of three' }[this.pivot] + '</b>. Calls on empty subarrays are not listed.</small>';
    } else if (algo === 'merge') {
      var ex = st.extra || { state: {} }, nodes = E.mergeTree(0, n - 1, 0, []), maxD = 0;
      nodes.forEach(function (nd) { if (nd.d > maxD) maxD = nd.d; });
      h = '<h5>Divide &amp; conquer tree</h5><div class="tree">';
      for (var d = 0; d <= maxD; d++) {
        var row = nodes.filter(function (nd) { return nd.d === d; }), pos = 0, r = '';
        row.forEach(function (nd) {
          if (nd.lo > pos) r += '<span class="gap" style="flex-grow:' + (nd.lo - pos) + '"></span>';
          var s = ex.state[nd.lo + '-' + nd.hi] || 'pending';
          r += '<span class="nd ' + s + '" style="flex-grow:' + (nd.hi - nd.lo + 1) + '" title="a[' + nd.lo + '..' + nd.hi + ']">' + st.a.slice(nd.lo, nd.hi + 1).join(' ') + '</span>';
          pos = nd.hi + 1;
        });
        if (pos < n) r += '<span class="gap" style="flex-grow:' + (n - pos) + '"></span>';
        h += '<div class="row">' + r + '</div>';
      }
      h += '</div>';
      if (ex.m) {
        var m = ex.m;
        h += '<div style="margin-top:8px">Left a[' + m.lo + '..' + m.mid + ']: ' + chips(m.L, function (kk) { return kk < m.i ? 'g' : (kk === m.i ? 'c' : ''); }) + '</div>' +
          '<div style="margin-top:4px">Right a[' + (m.mid + 1) + '..' + m.hi + ']: ' + chips(m.Rt, function (kk) { return kk < m.j ? 'g' : (kk === m.j ? 'c' : ''); }) + '</div>' +
          '<small>Highlighted = current pointers i and j; dashed = already copied. Next write: a[' + m.k + '].</small>';
      } else h += '<small>Grey border = split, amber = merging now, green = merged/sorted.</small>';
    }
    return h;
  };
  Viz.prototype.renderBoard = function () {
    if (!this.cfg.board) return;
    var me = this, rows = ORDER.map(function (k) { var r = E.run(k, me.arr, { order: me.order, pivot: me.pivot }); return { k: k, c: r.c, s: r.s }; });
    var maxC = Math.max.apply(null, rows.map(function (r) { return r.c; })) || 1;
    var maxS = Math.max.apply(null, rows.map(function (r) { return r.s; })) || 1;
    this.q('board').innerHTML = '<div style="margin-bottom:6px;font-size:14px">Input: <span class="mono">' + fmt(this.arr) + '</span> \u00b7 ' + (this.order === 'asc' ? 'ascending' : 'descending') + ' \u00b7 n = ' + this.arr.length + ' (click a row to visualize that algorithm)</div>' +
      '<div class="tbl" style="margin:0"><table><thead><tr><th>Algorithm</th><th>Comparisons</th><th style="width:28%"></th><th>Swaps / shifts / moves</th><th style="width:22%"></th></tr></thead><tbody>' +
      rows.map(function (r) {
        return '<tr data-a="' + r.k + '"><td>' + A[r.k].name + (r.k === 'quick' ? ' <small>(' + me.pivot + ' pivot)</small>' : '') + '</td><td class="mono">' + r.c + '</td><td><div class="minibar" style="width:' + (100 * r.c / maxC) + '%"></div></td><td class="mono">' + r.s + ' ' + A[r.k].mvOne + (r.s === 1 ? '' : 's') + '</td><td><div class="minibar" style="background:var(--a-accent2);width:' + (100 * r.s / maxS) + '%"></div></td></tr>';
      }).join('') + '</tbody></table></div><small style="color:var(--a-muted)">These are exact operation counts for this input and these implementations, not running times. A swap, a shift and a move are different kinds of operation, so compare them with care.</small>';
    $$('tr[data-a]', this.q('board')).forEach(function (tr) { tr.addEventListener('click', function () { me.setAlgo(tr.getAttribute('data-a')); }); });
  };
  /* ------------------------------ challenge mode ------------------------------ */
  Viz.prototype.nextAsk = function (from) {
    var i = from; while (i < this.steps.length && !this.steps[i].ask) i++;
    var box = this.q('ask'), me = this;
    this.q('st-score').textContent = this.score.ok + ' / ' + this.score.total;
    if (i >= this.steps.length) {
      this.cur = this.steps.length - 1; this.render();
      var pct = this.score.total ? Math.round(100 * this.score.ok / this.score.total) : 0;
      box.innerHTML = '<div class="q">\ud83c\udf89 Finished! You predicted <b>' + this.score.ok + ' of ' + this.score.total + '</b> moves correctly (' + pct + '%).</div><div class="opts"><button type="button" class="a-btn pri" data-x="again">Same array again</button><button type="button" class="a-btn" data-x="new">New random array</button></div>';
      box.querySelector('[data-x=again]').addEventListener('click', function () { me.compute(); });
      box.querySelector('[data-x=new]').addEventListener('click', function () { me.setArray(distinct(+me.q('size').value, 1, 60)); });
      return;
    }
    this.cur = i; this.render();
    var st = this.steps[i];
    box.innerHTML = '<div class="q">\u2753 ' + esc(st.ask.q) + '</div><div class="opts">' + st.ask.opts.map(function (o, k) { return '<button type="button" class="a-btn" data-k="' + k + '">' + esc(o) + '</button>'; }).join('') + '</div><div class="fb" data-x="fb"></div>';
    this.q('msg').textContent = 'Your turn: predict what ' + A[this.algo].name + ' does next.';
    $$('button[data-k]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var k = +b.getAttribute('data-k'), ok = k === st.ask.ans;
        me.score.total++; if (ok) me.score.ok++;
        $$('button[data-k]', box).forEach(function (x) { x.disabled = true; });
        b.classList.add(ok ? 'acc' : 'pri');
        var fb = box.querySelector('[data-x=fb]');
        fb.className = 'fb ' + (ok ? 'ok' : 'no');
        fb.innerHTML = (ok ? '\u2713 Correct. ' : '\u2717 Not quite. ') + esc(st.msg) + ' <button type="button" class="a-btn sm pri" data-x="go" style="margin-left:6px">Continue \u25b6</button>';
        me.q('msg').textContent = st.msg;
        me.q('st-score').textContent = me.score.ok + ' / ' + me.score.total;
        fb.querySelector('[data-x=go]').addEventListener('click', function () { me.animateTo(i + 1); });
      });
    });
  };
  Viz.prototype.animateTo = function (from) {
    var me = this, end = from; while (end < this.steps.length && !this.steps[end].ask) end++;
    var box = this.q('ask'); box.innerHTML = '<div class="q" style="color:var(--a-muted)">Running the algorithm\u2026</div>';
    var i = from;
    (function step() {
      if (i >= end || i >= me.steps.length) { me.nextAsk(end); return; }
      me.cur = i; me.render(); i++;
      me.timer = setTimeout(step, 380);
    })();
  };

  /* =============================== mount visualizers =============================== */
  var SRT = window.SRT_SORT = { viz: [] };
  var pgHost = document.getElementById('srt-playground');
  if (pgHost) SRT.pg = new Viz(pgHost, { algo: 'bubble', board: true });
  $$('[data-srt-viz]').forEach(function (el) { SRT.viz.push(new Viz(el, { algo: el.getAttribute('data-srt-viz'), locked: true, toPg: true })); });
  var chHost = document.getElementById('srt-challenge');
  if (chHost) SRT.ch = new Viz(chHost, { algo: 'bubble', challenge: true, arr: [29, 10, 14, 37, 13, 5] });


  /* go to a slide: the teacher engine moves to the slide of any clicked [data-go] */
  var GO = {"srt-s1": "so-s1", "srt-pg": "so-s2", "srt-s2": "so-s3", "srt-s3": "so-s4", "srt-s4": "so-s5", "srt-s5": "so-s6", "srt-s6": "so-s7", "srt-s7": "so-s8", "srt-s8": "so-s9", "srt-s9": "so-s10"};
  SRT.goTo = function (id) {
    var t = document.createElement('span'); t.setAttribute('data-go', GO[id] || id); t.hidden = true;
    ROOT.appendChild(t); t.click(); ROOT.removeChild(t);
  };

  /* =============================== COMPARISON LAB =============================== */
  (function lab() {
    var typeSel = document.getElementById('srt-lab-type'); if (!typeSel) return;
    var last = null;
    typeSel.addEventListener('change', function () { document.getElementById('srt-lab-customrow').style.display = this.value === 'custom' ? '' : 'none'; });
    document.getElementById('srt-lab-usepg').addEventListener('click', function () {
      typeSel.value = 'custom'; document.getElementById('srt-lab-customrow').style.display = '';
      document.getElementById('srt-lab-custom').value = SRT.pg.arr.join(', ');
      document.getElementById('srt-lab-order').value = SRT.pg.order;
      document.getElementById('srt-lab-pivot').value = SRT.pg.pivot;
    });
    document.getElementById('srt-lab-scale').addEventListener('change', function () { if (last) charts(last); });
    function gen(type, n, asc) {
      var a;
      if (type === 'dup') return randArr(n, 1, 5);
      a = randArr(n, 1, Math.max(99, n * 5));
      var cmp = asc ? function (x, y) { return x - y; } : function (x, y) { return y - x; };
      if (type === 'sorted') a.sort(cmp);
      else if (type === 'reverse') a.sort(function (x, y) { return -cmp(x, y); });
      else if (type === 'nearly') { a.sort(cmp); var sw = Math.max(1, Math.round(n * 0.05)); for (var s = 0; s < sw; s++) { var i = rint(0, n - 2), t = a[i]; a[i] = a[i + 1]; a[i + 1] = t; } }
      return a;
    }
    function theo(algo, type, pivot) {
      var badPivot = pivot === 'last' || pivot === 'first';
      var T = {
        bubble: { sorted: 'O(n): best case (one pass, then early exit)', reverse: 'O(n\u00b2): worst case', random: 'O(n\u00b2): average case', nearly: 'Close to O(n): few inversions, few passes', dup: 'O(n\u00b2)' },
        selection: { sorted: 'O(n\u00b2): same in every case', reverse: 'O(n\u00b2): same in every case', random: 'O(n\u00b2): same in every case', nearly: 'O(n\u00b2): not adaptive', dup: 'O(n\u00b2)' },
        insertion: { sorted: 'O(n): best case', reverse: 'O(n\u00b2): worst case', random: 'O(n\u00b2): average case', nearly: 'Close to O(n): O(n + inversions)', dup: 'O(n\u00b2) (but fewer shifts than random)' },
        quick: { sorted: badPivot ? 'O(n\u00b2): worst case (pivot is always min/max)' : 'O(n log n): this pivot rule splits well', reverse: badPivot ? 'O(n\u00b2): worst case' : 'O(n log n)', random: 'O(n log n): average case', nearly: badPivot ? 'Close to O(n\u00b2): very unbalanced partitions' : 'O(n log n)', dup: 'Degrades towards O(n\u00b2): Lomuto puts all equal keys on one side' },
        merge: { sorted: 'O(n log n): every case', reverse: 'O(n log n): every case', random: 'O(n log n): every case', nearly: 'O(n log n): not adaptive', dup: 'O(n log n)' }
      };
      return type === 'custom' ? '\u2014' : T[algo][type];
    }
    function median(a) { a = a.slice().sort(function (x, y) { return x - y; }); return a[a.length >> 1]; }
    function fmtMs(ms) { return ms < 0.05 ? '&lt; 0.05 ms <small>(too fast to measure reliably)</small>' : ms.toFixed(ms < 1 ? 3 : 2) + ' ms'; }
    document.getElementById('srt-lab-run').addEventListener('click', function () {
      var btn = this, err = document.getElementById('srt-lab-err'); err.textContent = '';
      var type = typeSel.value, n = +document.getElementById('srt-lab-size').value, order = document.getElementById('srt-lab-order').value;
      var pivot = document.getElementById('srt-lab-pivot').value, reps = +document.getElementById('srt-lab-reps').value, asc = order === 'asc', arr;
      if (type === 'custom') {
        var r = parseList(document.getElementById('srt-lab-custom').value, 3000);
        if (r.err) { err.textContent = r.err; return; }
        if (r.arr.length < 2) { err.textContent = 'Enter at least 2 numbers.'; return; }
        arr = r.arr; n = arr.length;
      } else arr = gen(type, n, asc);
      btn.disabled = true; btn.textContent = 'Running\u2026';
      var results = [], idx = 0, tbody = document.getElementById('srt-lab-tbody');
      tbody.innerHTML = '<tr><td colspan="5">Running on identical copies of the same array\u2026</td></tr>';
      (function next() {
        if (idx >= ORDER.length) { finish(); return; }
        var k = ORDER[idx++];
        var res = E.run(k, arr, { order: order, pivot: pivot });
        var ok = true; for (var q = 1; q < res.a.length; q++) if (asc ? res.a[q - 1] > res.a[q] : res.a[q - 1] < res.a[q]) ok = false;
        E.run(k, arr, { order: order, pivot: pivot }); // warm-up
        var times = [];
        for (var t = 0; t < reps; t++) { var t0 = performance.now(); E.run(k, arr, { order: order, pivot: pivot }); times.push(performance.now() - t0); }
        results.push({ k: k, c: res.c, s: res.s, ms: median(times), ok: ok });
        setTimeout(next, 10);
      })();
      function finish() {
        btn.disabled = false; btn.textContent = '\u25b6 Run all five algorithms';
        var preview = arr.length <= 20 ? fmt(arr) : fmt(arr.slice(0, 12)) .replace(']', ', \u2026 ]');
        document.getElementById('srt-lab-info').innerHTML = '<b>Input</b> (' + { random: 'random', sorted: 'already sorted', reverse: 'reverse sorted', nearly: 'nearly sorted', dup: 'many duplicates (values 1\u20135)', custom: 'your array' }[type] + ', n = ' + n + ', ' + (asc ? 'ascending' : 'descending') + '): <span class="mono" style="font-size:13px">' + preview + '</span><br>All five algorithms received <b>identical copies</b> of this array. For reference: n(n\u22121)/2 = ' + (n * (n - 1) / 2).toLocaleString() + ' and n\u00b7log\u2082n \u2248 ' + Math.round(n * Math.log2(n)).toLocaleString() + '.';
        tbody.innerHTML = results.map(function (r) {
          return '<tr><td><b>' + A[r.k].name + '</b>' + (r.k === 'quick' ? '<br><small>' + pivot + ' pivot</small>' : '') + (r.ok ? '' : ' \u26a0\ufe0f') + '</td><td>' + theo(r.k, type, pivot) + '</td><td class="mono">' + r.c.toLocaleString() + '</td><td class="mono">' + r.s.toLocaleString() + ' <small>' + A[r.k].mvOne + 's</small></td><td class="mono">' + fmtMs(r.ms) + '</td></tr>';
        }).join('');
        last = results; charts(results);
      }
    });
    function charts(res) {
      var log = document.getElementById('srt-lab-scale').value === 'log';
      function draw(id, key, cls) {
        var f = function (v) { return log ? Math.log10(v + 1) : v; };
        var max = Math.max.apply(null, res.map(function (r) { return f(r[key]); })) || 1;
        document.getElementById(id).innerHTML = res.map(function (r) {
          var pct = 100 * f(r[key]) / max, label = r[key].toLocaleString() + (key === 's' ? ' ' + A[r.k].mvOne + 's' : '');
          return '<span>' + A[r.k].name + '</span><div class="track" title="' + A[r.k].name + ': ' + label + '"><div class="fill' + cls + '" style="width:' + Math.max(pct * 0.58, 0.5) + '%"></div><span class="val" style="left:calc(' + Math.max(pct * 0.58, 0.5) + '% + 6px)">' + label + '</span></div>';
        }).join('');
      }
      draw('srt-lab-ch1', 'c', ''); draw('srt-lab-ch2', 's', ' m');
    }
  })();

  /* =========================== ALGORITHM IDENTIFICATION =========================== */
  (function ident() {
    var box = document.getElementById('srt-id-box'); if (!box) return;
    var score = { ok: 0, total: 0 };
    var PATTERN = {
      bubble: 'Bubble Sort: the largest values gather at the <b>end</b> in final order, while the front still looks like the original array with neighbours swapped.',
      selection: 'Selection Sort: the smallest values sit at the <b>front</b> in final order, and the rest is the original array with a few <b>long-distance swaps</b>.',
      insertion: 'Insertion Sort: a <b>prefix</b> is sorted (but holds only the original first elements, not necessarily the smallest), and the suffix is <b>untouched</b>.',
      quick: 'Quick Sort: one element (the pivot) is in its final place, everything \u2264 it is on its left and everything greater is on its right, but neither side is sorted.',
      merge: 'Merge Sort: small <b>blocks</b> (pairs, then groups of four\u2026) are each sorted internally, but the blocks are not in order relative to each other.'
    };
    var CHAR = [
      ['Which algorithm repeatedly compares <b>adjacent</b> elements and swaps them if they are out of order?', 'bubble', 'Comparing neighbours a[j] and a[j+1] in every pass is the defining feature of Bubble Sort.'],
      ['Which algorithm <b>selects the minimum</b> element from the unsorted portion in every pass?', 'selection', 'Selection Sort scans the unsorted portion for the minimum and swaps it to the front of that portion.'],
      ['Which algorithm <b>inserts</b> each element into its correct position within a growing sorted portion by shifting larger elements?', 'insertion', 'Insertion Sort holds a key and shifts larger elements right to open a gap for it.'],
      ['Which algorithm uses a <b>pivot</b> and a <b>partitioning</b> step?', 'quick', 'Quick Sort partitions around a pivot and then recurses on both sides.'],
      ['Which algorithm <b>divides</b> the array into halves and <b>merges</b> sorted subarrays?', 'merge', 'Merge Sort splits at mid and combines sorted halves with the merge procedure.'],
      ['Which algorithm always makes exactly n(n\u22121)/2 comparisons but at most n \u2212 1 swaps?', 'selection', 'The minimum search always scans the whole unsorted part, but only one swap is made per pass.'],
      ['Which algorithm guarantees O(n log n) in every case but needs O(n) auxiliary memory?', 'merge', 'Merge Sort always splits evenly; its temporary arrays need O(n) extra space.'],
      ['Which algorithm makes only n \u2212 1 comparisons and 0 shifts on an already sorted array, and is <b>online</b>?', 'insertion', 'Each key is compared once with its left neighbour and stays in place; new elements can be inserted as they arrive.'],
      ['Which algorithm hits its <b>worst case</b> when the chosen element is always the smallest or the largest?', 'quick', 'A min/max pivot produces partitions of sizes 0 and n \u2212 1, which leads to O(n\u00b2).'],
      ['Which algorithm uses a <code>swapped</code> flag to stop early when a pass makes no swaps?', 'bubble', 'Early termination is the standard optimization of Bubble Sort.'],
      ['Which algorithm is the basis of <b>external sorting</b> of files too large for RAM?', 'merge', 'External merge sort merges sorted runs read sequentially from disk.'],
      ['Which algorithm is in-place, unstable, O(n log n) on average and uses O(log n) stack space on average?', 'quick', 'Quick Sort partitions in place; its recursion stack is O(log n) on average.']
    ];
    var charOrder = shuffle(CHAR.map(function (_, i) { return i; })), charPos = 0;
    function stateQuestion() {
      for (var tries = 0; tries < 200; tries++) {
        var arr = distinct(7, 1, 60), algo = ORDER[rint(0, 4)];
        var runs = {}; ORDER.forEach(function (k) { runs[k] = E.run(k, arr, { record: true }); });
        var ps = runs[algo].passes;
        var pick = algo === 'merge' ? rint(1, Math.min(2, ps.length - 2)) : (algo === 'quick' ? 0 : rint(0, Math.min(1, ps.length - 2)));
        if (!ps[pick]) continue;
        var S = ps[pick].a, sorted = arr.slice().sort(function (a, b) { return a - b; });
        if (sameArr(S, arr) || sameArr(S, sorted)) continue;
        var clash = ORDER.some(function (k) { return k !== algo && runs[k].passes.some(function (p) { return sameArr(p.a, S); }); });
        if (clash) continue;
        return { arr: arr, S: S, algo: algo, runs: runs, pick: pick };
      }
      return null;
    }
    function render() {
      var mode = document.getElementById('srt-id-mode').value;
      var useState = mode === 'state' || (mode === 'mixed' && Math.random() < 0.55), html, ans, exp;
      if (useState) {
        var qd = stateQuestion();
        if (!qd) useState = false;
        else {
          ans = qd.algo;
          html = '<div class="q" style="font-weight:600">An array is being sorted in <b>ascending</b> order. Which algorithm produced this intermediate state?</div>' +
            '<div style="margin:8px 0">Original: ' + chips(qd.arr) + '</div><div style="margin:8px 0">Intermediate state: ' + chips(qd.S, function () { return 'c'; }) + '</div>';
          var ps = qd.runs[ans].passes;
          exp = PATTERN[ans] + '<div style="margin-top:6px"><b>Proof: ' + A[ans].name + ' run on this array</b> (the asked state is highlighted):</div>' +
            ps.slice(0, Math.min(ps.length, qd.pick + 3)).map(function (p, i) { return '<div style="margin:3px 0"><small>' + esc(p.label) + '</small><br>' + chips(p.a, function () { return i === qd.pick ? 'c' : ''; }) + '</div>'; }).join('') +
            '<small>None of the other four algorithms produces this exact state at any stage on this input.</small>';
        }
      }
      if (!useState) {
        if (charPos >= charOrder.length) { charOrder = shuffle(charOrder); charPos = 0; }
        var cq = CHAR[charOrder[charPos++]];
        ans = cq[1]; html = '<div class="q" style="font-weight:600">' + cq[0] + '</div>'; exp = cq[2];
      }
      box.innerHTML = '<div class="ask" style="background:var(--theme-surface);border-color:var(--a-line)">' + html + '<div class="opts" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">' + ORDER.map(function (k) { return '<button type="button" class="a-btn" data-k="' + k + '">' + A[k].name + '</button>'; }).join('') + '</div><div class="fb" data-x="fb"></div></div>';
      $$('button[data-k]', box).forEach(function (b) {
        b.addEventListener('click', function () {
          var ok = b.getAttribute('data-k') === ans;
          score.total++; if (ok) score.ok++;
          document.getElementById('srt-id-score').textContent = 'Score: ' + score.ok + ' / ' + score.total;
          $$('button[data-k]', box).forEach(function (x) { x.disabled = true; if (x.getAttribute('data-k') === ans) x.classList.add('acc'); });
          if (!ok) b.classList.add('pri');
          var fb = box.querySelector('[data-x=fb]'); fb.className = 'fb ' + (ok ? 'ok' : 'no');
          fb.innerHTML = (ok ? '\u2713 Correct!' : '\u2717 The answer is ' + A[ans].name + '.') + '<div class="sol" style="font-weight:400;color:var(--a-ink)">' + exp + '</div>';
        });
      });
    }
    document.getElementById('srt-id-next').addEventListener('click', render);
    document.getElementById('srt-id-mode').addEventListener('change', render);
    render();
  })();

  /* =============================== TRACE PRACTICE =============================== */
  (function trace() {
    var box = document.getElementById('srt-tr-box'); if (!box) return;
    var score = { ok: 0, total: 0 };
    var NAMES = { bubble: 'Bubble Sort', selection: 'Selection Sort', insertion: 'Insertion Sort', quick: 'Quick Sort (Lomuto, last-element pivot)', merge: 'Merge Sort' };
    function passList(r, upto) { return '<ol>' + r.passes.slice(0, upto).map(function (p) { return '<li>' + esc(p.label) + ': ' + chips(p.a, function (k) { return p.mark.indexOf(k) >= 0 ? 'f' : ''; }) + '</li>'; }).join('') + '</ol>'; }
    function stepMsgs(steps, from, to, kinds) { var o = []; for (var i = from; i <= to; i++) if (kinds.indexOf(steps[i].kind) >= 0) o.push('<li>' + esc(steps[i].msg) + '</li>'); return '<ol>' + o.join('') + '</ol>'; }
    var GEN = {
      pass: function () {
        var algo = ['bubble', 'selection', 'insertion'][rint(0, 2)], arr = distinct(6, 1, 60), r = E.run(algo, arr, { record: true });
        var k = rint(1, Math.min(3, r.passes.length)), word = algo === 'insertion' ? 'iteration i = ' + k + ' (after inserting a[' + k + '])' : 'pass ' + k;
        return { q: 'Apply <b>' + NAMES[algo] + '</b> to ' + chips(arr) + '. Write the array after <b>' + word + '</b>.', f: [{ l: 'Array (comma separated)', t: 'list', a: r.passes[k - 1].a }], sol: passList(r, k) + '<small>Green = element(s) fixed or inserted in that ' + (algo === 'insertion' ? 'iteration' : 'pass') + '.</small>' };
      },
      comps: function () {
        var algo = ORDER[rint(0, 4)], arr = distinct(rint(5, 6), 1, 60), r = E.run(algo, arr, { record: true });
        var extra = algo === 'selection' ? '<p>Shortcut: Selection Sort always makes n(n\u22121)/2 = ' + r.c + ' comparisons.</p>' : (algo === 'merge' ? '<p>Leftover copies after one half is exhausted need no comparison.</p>' : '');
        return { q: 'How many <b>comparisons</b> does <b>' + NAMES[algo] + '</b> make to sort ' + chips(arr) + ' in ascending order?', f: [{ l: 'Total comparisons', t: 'num', a: r.c }], sol: extra + passList(r, r.passes.length) + '<p><b>Total comparisons = ' + r.c + '</b> (add up the per-' + (algo === 'quick' ? 'partition' : algo === 'merge' ? 'merge' : 'pass') + ' counts).</p>' };
      },
      moves: function () {
        var algo = ['bubble', 'selection', 'insertion', 'quick'][rint(0, 3)], arr = distinct(rint(5, 6), 1, 60), r = E.run(algo, arr, { record: true });
        var what = algo === 'insertion' ? 'shifts' : 'swaps';
        var rule = algo === 'selection' ? ' (no swap when the minimum is already in place)' : algo === 'quick' ? ' (count only swaps of two different positions; skip i = j)' : '';
        return { q: 'How many <b>' + what + '</b> does <b>' + NAMES[algo] + '</b> make to sort ' + chips(arr) + '?' + rule, f: [{ l: 'Total ' + what, t: 'num', a: r.s }], sol: passList(r, r.passes.length) + '<p><b>Total ' + what + ' = ' + r.s + '</b>.' + (algo === 'bubble' || algo === 'insertion' ? ' This equals the number of inversions in the input.' : '') + '</p>' };
      },
      pivot: function () {
        var arr = distinct(rint(6, 7), 1, 60), r = E.run('quick', arr, { record: true }), p0 = r.passes[0];
        var end = p0.step, startIdx = 0; while (r.steps[startIdx].kind !== 'pivot') startIdx++;
        var pidx = p0.mark[0];
        return { q: 'Quick Sort (Lomuto, pivot = <b>last element</b>) is applied to ' + chips(arr) + '. After the <b>first partition</b>: (a) at which index does the pivot ' + arr[arr.length - 1] + ' end up? (b) What is the array?', f: [{ l: '(a) Pivot\'s final index', t: 'num', a: pidx }, { l: '(b) Array after partition', t: 'list', a: p0.a }], sol: stepMsgs(r.steps, startIdx, end, ['pivot', 'compare', 'swap', 'info', 'pass']) };
      },
      merge: function () {
        var n = rint(6, 8), all = distinct(n, 1, 60), ln = ((n - 1) >> 1) + 1;
        var L = all.slice(0, ln).sort(function (a, b) { return a - b; }), R = all.slice(ln).sort(function (a, b) { return a - b; });
        var r = E.run('merge', L.concat(R), { record: true }), s = r.steps, st = s.length - 1;
        while (st > 0 && !(s[st].kind === 'info' && s[st].msg.indexOf('Merge left') === 0)) st--;
        var cmp = 0; for (var i = st; i < s.length; i++) if (s[i].kind === 'compare') cmp++;
        return { q: 'Merge the sorted subarrays left = ' + chips(L) + ' and right = ' + chips(R) + ' using the Merge procedure. Write (a) the merged array and (b) the number of comparisons.', f: [{ l: '(a) Merged array', t: 'list', a: r.a }, { l: '(b) Comparisons', t: 'num', a: cmp }], sol: stepMsgs(s, st, s.length - 1, ['compare', 'write']) };
      },
      portion: function () {
        var algo = ['selection', 'insertion'][rint(0, 1)], arr = distinct(6, 1, 60), r = E.run(algo, arr, { record: true });
        var k = rint(1, 3), a = r.passes[k - 1].a, cut = algo === 'selection' ? k : k + 1;
        var word = algo === 'insertion' ? 'iteration i = ' + k : 'pass ' + k;
        return { q: 'During <b>' + NAMES[algo] + '</b> on ' + chips(arr) + ', what are the <b>sorted portion</b> and the <b>unsorted portion</b> after ' + word + '?', f: [{ l: 'Sorted portion', t: 'list', a: a.slice(0, cut) }, { l: 'Unsorted portion', t: 'list', a: a.slice(cut) }],
          sol: passList(r, k) + '<p>' + (algo === 'selection' ? 'After pass ' + k + ', Selection Sort has fixed the first ' + k + ' positions with the ' + k + ' smallest values (final).' : 'After iteration i = ' + k + ', the first ' + (k + 1) + ' original elements are sorted among themselves; they are <b>not</b> necessarily final.') + '</p><p>Sorted: ' + chips(a.slice(0, cut), function () { return algo === 'selection' ? 'f' : 's'; }) + ' &nbsp; Unsorted: ' + chips(a.slice(cut)) + '</p>' };
      }
    };
    function render() {
      var t = document.getElementById('srt-tr-type').value, keys = Object.keys(GEN);
      if (t === 'any') t = keys[rint(0, keys.length - 1)];
      var P = GEN[t](), counted = false;
      box.innerHTML = '<div class="ask" style="background:var(--theme-surface);border-color:var(--a-line)"><div class="q">' + P.q + '</div>' +
        P.f.map(function (f, i) { return '<div style="margin:6px 0"><label class="lb">' + f.l + '</label><input type="text" class="mono" data-f="' + i + '" style="width:100%;max-width:360px" placeholder="' + (f.t === 'list' ? 'e.g. 3, 9, 10' : 'a number') + '"> <span data-m="' + i + '"></span></div>'; }).join('') +
        '<div class="opts" style="display:flex;gap:8px;margin-top:8px"><button type="button" class="a-btn pri" data-x="chk">Check answer</button><button type="button" class="a-btn" data-x="sol">Show solution</button></div><div class="fb" data-x="fb"></div><div data-x="solbox"></div></div>';
      function showSol() { box.querySelector('[data-x=solbox]').innerHTML = '<div class="sol"><b>Step-by-step solution</b>' + P.sol + '<p style="margin:0">Answer: ' + P.f.map(function (f) { return f.l + ' = <b>' + (f.t === 'list' ? fmt(f.a) : f.a) + '</b>'; }).join('; ') + '</p></div>'; }
      box.querySelector('[data-x=chk]').addEventListener('click', function () {
        var all = true;
        P.f.forEach(function (f, i) {
          var v = box.querySelector('[data-f="' + i + '"]').value, ok;
          if (f.t === 'list') { var r = parseList(v); ok = !r.err && sameArr(r.arr, f.a); } else ok = v.trim() !== '' && Number(v) === f.a;
          box.querySelector('[data-m="' + i + '"]').innerHTML = ok ? '\u2705' : '\u274c';
          if (!ok) all = false;
        });
        if (!counted) { counted = true; score.total++; if (all) score.ok++; document.getElementById('srt-tr-score').textContent = 'Solved: ' + score.ok + ' / ' + score.total; }
        var fb = box.querySelector('[data-x=fb]'); fb.className = 'fb ' + (all ? 'ok' : 'no');
        fb.textContent = all ? '\u2713 All correct! Compare your working with the solution below.' : '\u2717 Not quite. Study the step-by-step solution below.';
        showSol();
      });
      box.querySelector('[data-x=sol]').addEventListener('click', showSol);
    }
    document.getElementById('srt-tr-new').addEventListener('click', render);
    document.getElementById('srt-tr-type').addEventListener('change', render);
    render();
  })();

  /* =========================== COMPLEXITY IDENTIFICATION =========================== */
  (function cx() {
    var body = document.getElementById('srt-cx-body'); if (!body) return;
    var OPTS = ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n\u00b2)'];
    var ANS = { bubble: ['O(n)', 'O(n\u00b2)', 'O(n\u00b2)', 'O(1)'], selection: ['O(n\u00b2)', 'O(n\u00b2)', 'O(n\u00b2)', 'O(1)'], insertion: ['O(n)', 'O(n\u00b2)', 'O(n\u00b2)', 'O(1)'], quick: ['O(n log n)', 'O(n log n)', 'O(n\u00b2)', 'O(log n)'], merge: ['O(n log n)', 'O(n log n)', 'O(n log n)', 'O(n)'] };
    body.innerHTML = ORDER.map(function (k) { return '<tr><td><b>' + A[k].name + '</b></td>' + ANS[k].map(function (_, i) { return '<td><select data-k="' + k + '" data-i="' + i + '"><option value="">\u2014</option>' + OPTS.map(function (o) { return '<option>' + o + '</option>'; }).join('') + '</select></td>'; }).join('') + '</tr>'; }).join('');
    var sels = $$('select', body);
    function check(show) {
      var ok = 0;
      sels.forEach(function (s) { var a = ANS[s.getAttribute('data-k')][+s.getAttribute('data-i')]; if (show) s.value = a; var good = s.value === a; if (good) ok++; s.parentNode.className = s.value ? (good ? 'ok' : 'bad') : ''; });
      document.getElementById('srt-cx-score').textContent = ok + ' / ' + sels.length + ' correct';
      document.getElementById('srt-cx-note').innerHTML = '<div class="note"><b>Remember</b>Quick Sort\'s worst-case stack space is O(n). Merge Sort\'s O(n) comes from its temporary arrays. Bubble Sort\'s best case O(n) needs the <code>swapped</code> flag.</div>';
    }
    document.getElementById('srt-cx-check').addEventListener('click', function () { check(false); });
    document.getElementById('srt-cx-show').addEventListener('click', function () { check(true); });
    document.getElementById('srt-cx-reset').addEventListener('click', function () { sels.forEach(function (s) { s.value = ''; s.parentNode.className = ''; }); document.getElementById('srt-cx-score').textContent = ''; document.getElementById('srt-cx-note').innerHTML = ''; });
  })();

})();
