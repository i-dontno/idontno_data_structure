/* ==========================================================================
   LESSON DATA: Recursion
   Read by assets/teacher/teacher.js. Contains this lesson's slide list,
   learning goals, activities, final quiz and teacher explanations.
   Format: see assets/teacher/README.md
   ========================================================================== */
(window.IDN_TEACH = window.IDN_TEACH || {}).lesson = {
  root: 'dsa-rc',

  /* ---------- slides, in order ---------- */
  slides: [
    { id: 'rc-home',  label: 'Home',                  badge: '⌂' },
    { id: 'rc-warm',  label: 'Warm-up',               badge: '★', task: 'warm' },
    { id: 'rc-goals', label: 'Goals',                 badge: '🎯' },
    { id: 'rc-s1',    label: 'Introduction',          task: 'spot' },
    { id: 'rc-s2',    label: 'How it works',          task: 'parts' },
    { id: 'rc-s3',    label: 'The call stack',        task: 'stack' },
    { id: 'rc-s4',    label: 'Simple examples',       task: 'out' },
    { id: 'rc-s5',    label: 'Types of recursion',    task: 'types' },
    { id: 'rc-s6',    label: 'Base case & depth',     task: 'base' },
    { id: 'rc-s7',    label: 'Iteration & complexity', task: 'cx' },
    { id: 'rc-s8',    label: 'Use in DSA' },
    { id: 'rc-s9',    label: 'Mistakes & interview' },
    { id: 'rc-s10',   label: 'Practice & wrap-up' },
    { id: 'rc-quiz',  label: 'Quiz',                  badge: '✓', task: 'quiz' },
    { id: 'rc-apply', label: 'Use it',                badge: '→', task: 'apply' }
  ],

  /* ---------- learning goals (tick when the matching activity is done) ---------- */
  goals: [
    { act: 'spot',  t: 'Spot <b>recursion</b> in everyday life.', sub: 'Ticks when you explore all 6 examples on the “Introduction” slide.' },
    { act: 'parts', t: 'Tell the <b>base case</b> from the <b>recursive case</b>.', sub: 'Ticks when you sort all 6 lines on the “How it works” slide.' },
    { act: 'stack', t: 'Trace the <b>call stack</b>: push, base case, unwinding.', sub: 'Ticks when you make all 5 predictions on the “Call stack” slide.' },
    { act: 'out',   t: 'Predict the <b>output</b> of small recursive programs.', sub: 'Ticks when you make all 5 predictions on the “Simple examples” slide.' },
    { act: 'types', t: 'Name the <b>type</b> of recursion: indirect, tail, non-tail, tree.', sub: 'Ticks when you sort all 6 functions on the “Types” slide.' },
    { act: 'base',  t: 'Predict when a function <b>stops</b> and when it raises <b>RecursionError</b>.', sub: 'Ticks when you sort all 6 cases on the “Base case & depth” slide.' },
    { act: 'cx',    t: 'State the <b>time and space</b> cost of recursive functions.', sub: 'Ticks when you match all 6 rows on the “Complexity” slide.' }
  ],

  doneText: '🏁 Lesson complete! You have finished every activity on recursion. Well done!',

  /* ---------- activities ---------- */
  activities: {

    warm: {
      type: 'warmup', tag: 'Think', title: 'Find your position',
      gateMsg: 'Find the smart way to continue',
      q: 'How can you find your position without leaving your place?',
      options: [
        { t: 'Leave the queue, walk to the counter and count everyone', ok: false,
          why: 'You would lose your place! And in a winding queue, counting everyone is slow and easy to get wrong.' },
        { t: 'Ask the person in front: “What is your position?” and add 1 to the answer', ok: true,
          why: 'Correct! That person asks the one in front of them, and so on, until the person at the counter simply says “1”. Then the answers come back, each one adding 1. That is recursion: the same question, on a smaller queue, until it becomes easy.' },
        { t: 'Guess, because there is no way to know', ok: false,
          why: 'There is a way, and it does not need you to see the whole queue. Think: who knows something that could help you?' }
      ]
    },

    spot: {
      type: 'hotspots', tag: 'Explore', title: 'Recursion around you',
      intro: 'Tap each example to see its smaller copy, and where it stops.',
      gateMsg: 'Tap all 6 examples to continue',
      empty: '👆 Tap an example above to see its smaller problem and its base case.',
      items: [
        { em: '🎁', label: 'Nested boxes', pills: ['gift', 'base case'], title: 'A gift inside boxes inside boxes',
          html: '<div class="t-facts"><div><b>repeat</b><span>Open the box. If there is another box inside, do the same thing to it.</span></div><div><b>smaller</b><span>Each inner box is smaller than the last.</span></div><div><b>stop</b><span>A box with the gift and no box inside.</span></div></div>' },
        { em: '📁', label: 'Folders', pills: ['laptop', 'tree'], title: 'Folders inside folders',
          html: '<div class="t-facts"><div><b>repeat</b><span>To find a folder’s size, add its files, plus the size of each sub-folder found the same way.</span></div><div><b>smaller</b><span>A sub-folder holds less than its parent.</span></div><div><b>stop</b><span>A folder with only files.</span></div></div>' },
        { em: '💈', label: 'Salon mirrors', pills: ['mirrors', 'no stop!'], title: 'Two mirrors facing each other',
          html: '<div class="t-facts"><div><b>repeat</b><span>Each mirror shows the other mirror, which shows the first one again…</span></div><div><b>smaller</b><span>Each picture is a little smaller.</span></div><div><b>stop</b><span>None! This is like recursion with no base case: it goes on and on.</span></div></div>' },
        { em: '🌳', label: 'Family tree', pills: ['tree', 'branches'], title: 'Counting your ancestors',
          html: '<div class="t-facts"><div><b>repeat</b><span>My ancestors = my parents + each parent’s ancestors.</span></div><div><b>smaller</b><span>Each step goes one generation back.</span></div><div><b>stop</b><span>The oldest person the record knows about.</span></div></div>' },
        { em: '🧍', label: 'Queue position', pills: ['warm-up', 'add 1'], title: 'Your position in a queue',
          html: '<div class="t-facts"><div><b>repeat</b><span>My position = position of the person in front + 1.</span></div><div><b>smaller</b><span>The queue in front of them is one person shorter.</span></div><div><b>stop</b><span>The person at the counter knows they are number 1.</span></div></div>' },
        { em: '🔢', label: 'Factorial', pills: ['maths', 'n!'], title: '5! = 5 × 4!',
          html: '<div class="t-facts"><div><b>repeat</b><span>n! = n × (n − 1)!</span></div><div><b>smaller</b><span>Each step uses a number one smaller.</span></div><div><b>stop</b><span>1! = 1, which needs no more work.</span></div></div>' }
      ]
    },

    parts: {
      type: 'match', tag: 'Practice', title: 'Base case or recursive case?',
      intro: 'Each line comes from a recursive function. Does it stop the recursion, or does it call the function again?',
      gateMsg: 'Sort all 6 lines to continue',
      options: ['Base case', 'Recursive case'], placeholder: 'Choose…',
      doneText: 'All 6 correct! A base case answers directly; a recursive case calls the function on a smaller input.',
      items: [
        { v: '<code>if n == 0: return 0</code>', a: 'Base case', why: 'It answers directly, with no further call.', hint: 'Does this line call the function again?' },
        { v: '<code>return n + sum_n(n - 1)</code>', a: 'Recursive case', why: 'It calls sum_n on a smaller n.', hint: 'Look for the function’s own name on the right.' },
        { v: '<code>if len(s) &lt;= 1: return s</code>', a: 'Base case', why: 'A string of length 0 or 1 is already its own reverse.', hint: 'Is this the smallest input?' },
        { v: '<code>return reverse(s[1:]) + s[0]</code>', a: 'Recursive case', why: 'It reverses a shorter string, then adds the first letter.', hint: 'Is reverse called again here?' },
        { v: '<code>if not items: return 0</code>', a: 'Base case', why: 'The sum of an empty list is 0.', hint: 'What does an empty list need?' },
        { v: '<code>return items[0] + list_sum(items[1:])</code>', a: 'Recursive case', why: 'It sums the rest of the list with the same function.', hint: 'Is the list getting shorter in a new call?' }
      ]
    },

    stack: {
      type: 'predict', tag: 'Predict', title: 'Trace the call stack',
      intro: 'We run <code>factorial(3)</code>, where <code>factorial(n)</code> returns 1 when n ≤ 1, else <code>n * factorial(n - 1)</code>. Predict each step.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: [['# stack (bottom → top): factorial(3)', 'c'], 'factorial(3) needs 3 * factorial(2)'],
          q: 'Which frame is pushed next?', options: ['factorial(3) again', 'factorial(2)', 'factorial(0)'], a: 1,
          out: ['push factorial(2)', 'stack: factorial(3), factorial(2)'], why: 'Each call works on a smaller n, so 3 calls factorial(2).' },
        { prompt: [['# the calls keep going until n <= 1', 'c'], 'stack: factorial(3), factorial(2), factorial(1)'],
          q: 'Which call returns first?', options: ['factorial(3)', 'factorial(2)', 'factorial(1)'], a: 2,
          out: ['factorial(1) returns 1   (base case)'], why: 'The top frame finishes first. factorial(1) is the base case, so it returns without another call.' },
        { prompt: ['factorial(1) returned 1', 'factorial(2) can now finish: 2 * 1'],
          q: 'What does <code>factorial(2)</code> return?', options: ['1', '2', '3'], a: 1,
          out: ['factorial(2) returns 2', 'stack: factorial(3)'], why: 'It multiplies its own n, 2, by the answer 1 that came back.' },
        { prompt: ['factorial(2) returned 2', 'factorial(3) can now finish: 3 * 2'],
          q: 'What does <code>factorial(3)</code> return?', options: ['5', '6', '9'], a: 1,
          out: ['factorial(3) returns 6', 'stack: empty'], why: '3 × 2 = 6. The stack unwinds in the reverse order of the calls.' },
        { prompt: [['# now a bigger call', 'c'], 'factorial(4)'],
          q: 'What is the deepest the stack gets?', options: ['3 frames', '4 frames', '5 frames'], a: 1,
          out: ['factorial(4) → factorial(3) → factorial(2) → factorial(1)', 'max depth = 4'], why: 'One frame for each n from 4 down to 1. Depth grows with n, so the stack space is O(n).' }
      ]
    },

    out: {
      type: 'predict', tag: 'Predict', title: 'What does it print?',
      intro: 'Read each small program and predict its output. Watch where the print is: before or after the call.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['def f(n):', '    if n == 0: return', '    print(n, end=" ")', '    f(n - 1)', 'f(3)'],
          q: 'What is printed?', options: ['3 2 1', '1 2 3', '3 2 1 0'], a: 0,
          out: ['3 2 1'], why: 'The print runs <b>before</b> the call, so each number is printed on the way down.' },
        { prompt: ['def g(n):', '    if n == 0: return', '    g(n - 1)', '    print(n, end=" ")', 'g(3)'],
          q: 'What is printed?', options: ['3 2 1', '1 2 3', 'nothing'], a: 1,
          out: ['1 2 3'], why: 'Now the print runs <b>after</b> the call returns, so the numbers come out on the way back up.' },
        { prompt: ['def sum_digits(n):', '    if n < 10: return n', '    return n % 10 + sum_digits(n // 10)', 'print(sum_digits(472))'],
          q: 'What is printed?', options: ['13', '472', '7'], a: 0,
          out: ['13'], why: '2 + sum_digits(47) = 2 + 7 + sum_digits(4) = 2 + 7 + 4 = 13.' },
        { prompt: ['def power(b, e):', '    if e == 0: return 1', '    return b * power(b, e - 1)', 'print(power(2, 5))'],
          q: 'What is printed?', options: ['10', '25', '32'], a: 2,
          out: ['32'], why: '2 × 2 × 2 × 2 × 2 × 1 = 32.' },
        { prompt: ['def rev(s):', '    if len(s) <= 1: return s', '    return rev(s[1:]) + s[0]', 'print(rev("abc"))'],
          q: 'What is printed?', options: ['abc', 'cba', 'bca'], a: 1,
          out: ['cba'], why: 'rev("abc") = rev("bc") + "a" = (rev("c") + "b") + "a" = "cba".' }
      ]
    },

    types: {
      type: 'match', tag: 'Practice', title: 'Which type of recursion?',
      intro: 'Choose the type that best describes the key feature of each function.',
      gateMsg: 'Sort all 6 functions to continue',
      options: ['Indirect', 'Tail', 'Non-tail', 'Tree'], placeholder: 'Choose…',
      doneText: 'All 6 correct! Indirect = functions call each other; tail = the call is the last step; non-tail = work remains after the call; tree = two or more calls branch out.',
      items: [
        { v: '<code>is_even(n)</code> calls <code>is_odd(n - 1)</code>, which calls <code>is_even</code>', a: 'Indirect',
          why: 'Two functions call each other in a cycle.', hint: 'Does the function call itself, or another function that calls it back?' },
        { v: '<code>return fib(n - 1) + fib(n - 2)</code>', a: 'Tree',
          why: 'Each call makes two more calls, so the calls branch like a tree.', hint: 'How many recursive calls are in one line?' },
        { v: '<code>return n * fact(n - 1)</code>', a: 'Non-tail',
          why: 'The multiplication still has to happen after the call returns.', hint: 'Is there any work left after the call comes back?' },
        { v: '<code>return fact_tail(n - 1, n * acc)</code>', a: 'Tail',
          why: 'The call is the very last thing; its answer is returned unchanged.', hint: 'Is anything done to the answer after the call?' },
        { v: '<code>return choose(n-1, k-1) + choose(n-1, k)</code>', a: 'Tree',
          why: 'Two calls in one step: the calls branch.', hint: 'Count the calls in this line.' },
        { v: '<code>return items[0] + list_sum(items[1:])</code>', a: 'Non-tail',
          why: 'The addition waits for the call to return.', hint: 'Does an addition still wait after the call?' }
      ]
    },

    base: {
      type: 'match', tag: 'Practice', title: 'Does it stop?',
      intro: 'For each call, decide: does it finish, or does it raise RecursionError? Use Python’s default limit of about 1000.',
      gateMsg: 'Sort all 6 cases to continue',
      options: ['Works', 'RecursionError'], placeholder: 'Choose…',
      doneText: 'All 6 correct! A function stops only if its base case exists, can be reached, and is reached within the depth limit.',
      items: [
        { v: '<code>def f(n): return n * f(n - 1)</code> then <code>f(5)</code>', a: 'RecursionError',
          why: 'There is no base case, so the calls never stop.', hint: 'Where is the stopping rule?' },
        { v: '<code>def f(n): if n &lt;= 1: return 1; return n * f(n - 1)</code> then <code>f(5)</code>', a: 'Works',
          why: '5, 4, 3, 2, 1: the base case is reached.', hint: 'Follow n down. Does it reach 1?' },
        { v: '<code>def f(n): if n == 1: return 1; return n * f(n - 2)</code> then <code>f(4)</code>', a: 'RecursionError',
          why: '4, 2, 0, −2 … n jumps over 1, so the base case is never reached.', hint: 'Follow n: 4, 2, … Does it ever equal 1?' },
        { v: 'The same function, but <code>f(5)</code>', a: 'Works',
          why: '5, 3, 1: this time n lands exactly on 1.', hint: 'Follow n: 5, 3, …' },
        { v: '<code>def f(n): if n == 0: return 0; return f(n)</code> then <code>f(3)</code>', a: 'RecursionError',
          why: 'The argument never gets smaller, so it never moves toward the base case.', hint: 'Does the argument change between calls?' },
        { v: 'A correct <code>sum_n(n)</code> called as <code>sum_n(5000)</code>', a: 'RecursionError',
          why: 'It needs about 5000 nested calls, far more than the default limit of 1000.', hint: 'How deep would the stack get, compared with the limit?' }
      ]
    },

    cx: {
      type: 'match', tag: 'Practice', title: 'How much does it cost?',
      intro: 'Choose the cost for each row. Count the calls for time, and the deepest chain of calls for space.',
      gateMsg: 'Match all 6 rows to continue',
      options: ['O(log n)', 'O(n)', 'O(2ⁿ)'], placeholder: 'Choose…',
      doneText: 'All 6 correct! One call per step is O(n); halving is O(log n); two calls per step is exponential.',
      items: [
        { v: 'Time of <code>factorial(n)</code>', a: 'O(n)', why: 'n calls, each doing constant work.', hint: 'How many calls does factorial make?' },
        { v: 'Stack space of <code>factorial(n)</code>', a: 'O(n)', why: 'n frames are on the stack at the deepest point.', hint: 'How many frames wait at the same time?' },
        { v: 'Time of naive <code>fib(n)</code>', a: 'O(2ⁿ)', why: 'Each call makes two more calls, so the number of calls roughly doubles.', hint: 'Each call makes how many new calls?' },
        { v: 'Time of <code>fib(n)</code> with memoization', a: 'O(n)', why: 'Each value from 0 to n is computed once.', hint: 'With a cache, how many different values are computed?' },
        { v: 'Number of calls in recursive binary search', a: 'O(log n)', why: 'Each call throws away half of the range.', hint: 'What happens to the range in each call?' },
        { v: 'Stack space of recursive binary search', a: 'O(log n)', why: 'The chain of calls is only as long as the number of halvings.', hint: 'How deep can the chain of halvings go?' }
      ]
    },

    quiz: {
      type: 'quiz', pass: 7,
      gateMsg: 'Submit the quiz to continue',
      questions: [
        { q: 'What stops a recursive function from running forever?', o: ['The recursive case', 'The base case', 'The return type', 'The recursion limit only'], a: 1, review: 'rc-s6',
          why: 'The <strong>base case</strong> is the condition that returns an answer without another recursive call. The recursion limit only stops it by raising an error.' },
        { q: 'What does <code>factorial(3)</code> return for <code>def factorial(n): return 1 if n &lt;= 1 else n * factorial(n-1)</code>?', o: ['3', '6', '9', 'RecursionError'], a: 1, review: 'rc-s2',
          why: '3 × 2 × 1 = 6.' },
        { q: 'Which data structure does the call stack follow?', o: ['First in, first out', 'Last in, first out', 'Random access', 'Sorted order'], a: 1, review: 'rc-s3',
          why: 'The most recent call finishes first, so the stack is last in, first out (LIFO).' },
        { q: 'What is the time complexity of naive recursive <code>fib(n)</code>?', o: ['O(n)', 'O(log n)', 'O(2^n) (exponential)', 'O(1)'], a: 2, review: 'rc-s7',
          why: 'Each call makes two more calls, so the number of calls roughly doubles with n.' },
        { q: 'What is the space complexity of recursive <code>sum_n(n)</code>?', o: ['O(1)', 'O(n)', 'O(n²)', 'O(log n)'], a: 1, review: 'rc-s7',
          why: 'There are n nested calls at the deepest point, so n stack frames are in memory.' },
        { q: 'Which kind of recursion is <code>is_even(n)</code> calling <code>is_odd(n-1)</code>, which calls <code>is_even</code>?', o: ['Direct', 'Tail', 'Indirect', 'Linear'], a: 2, review: 'rc-s5',
          why: 'Two functions call each other in a cycle: that is <strong>indirect</strong> recursion.' },
        { q: 'What error does Python raise when the recursion depth is exceeded?', o: ['StackOverflowError', 'RecursionError', 'MemoryError', 'ValueError'], a: 1, review: 'rc-s6',
          why: 'Python raises <code>RecursionError: maximum recursion depth exceeded</code>.' },
        { q: 'Which recurrence describes binary search?', o: ['T(n) = T(n-1) + 1', 'T(n) = 2T(n/2) + n', 'T(n) = T(n/2) + 1', 'T(n) = 2T(n-1)'], a: 2, review: 'rc-s7',
          why: 'One call on half the data plus constant work gives <code>T(n) = T(n/2) + 1</code>, which is O(log n).' },
        { q: '<code>def f(n): return n + f(n - 1)</code> raises RecursionError. What is the right fix?', o: ['Add <code>if n == 0: return 0</code> at the start', 'Call <code>sys.setrecursionlimit(10**6)</code>', 'Change the call to <code>f(n + 1)</code>', 'Wrap the call in try / except'], a: 0, review: 'rc-s6',
          why: 'The function has no base case. Raising the limit only delays the crash; the stopping rule is what is missing.' },
        { q: 'Why is naive recursive <code>fib(n)</code> so slow?', o: ['Each call uses a lot of memory', 'It computes the same values again and again', 'Python cannot run recursion quickly at all', 'Its base case is wrong'], a: 1, review: 'rc-s7',
          why: 'fib(n − 2) is computed inside fib(n − 1) and again directly, and so on down the tree. Memoization stores each answer once.' }
      ]
    },

    apply: {
      type: 'match', mode: 'check', tag: 'Your turn', title: 'Inside folder_size',
      intro: 'Use the code above. <code>photos</code> holds one file and two sub-folders, one of which has a sub-folder of its own.',
      gateMsg: 'Answer every question correctly to finish',
      placeholder: 'Choose…', checkLabel: 'Check my answers',
      doneText: 'Perfect! You can find the base case, the recursive case, the number of calls and the depth of a real recursive function.',
      items: [
        { v: 'Which line is the recursive case?', label: 'Recursive case',
          options: ['total += folder_size(item)', 'total += item', 'return total'], a: 'total += folder_size(item)',
          why: 'It calls folder_size again, on a smaller folder.', hint: 'Which line calls the function by its own name?' },
        { v: 'What is handled directly, without another call?', label: 'Base case',
          options: ['a file (a plain number)', 'a sub-folder', 'nothing'], a: 'a file (a plain number)',
          why: 'A file size is simply added. An empty folder also returns 0 straight away.', hint: 'Look at the else branch.' },
        { v: 'How many times is <code>folder_size</code> called in total?', label: 'Number of calls',
          options: ['3', '4', '5'], a: '4',
          why: 'Once for photos, once for [40, 60], once for [[15, 5], 30], and once for [15, 5].', hint: 'One call for the main folder, plus one for every list inside it, at any level.' },
        { v: 'What is the deepest the call stack gets?', label: 'Maximum depth',
          options: ['2 frames', '3 frames', '4 frames'], a: '3 frames',
          why: 'photos → [[15, 5], 30] → [15, 5].', hint: 'Follow the most deeply nested list.' },
        { v: 'A folder with two sub-folders makes two calls. Which type of recursion is this?', label: 'Type',
          options: ['Tail', 'Tree', 'Indirect'], a: 'Tree',
          why: 'One call can make several calls, so the calls branch like a tree.', hint: 'Can one call make more than one call?' },
        { v: 'What happens for a folder nested 5000 levels deep?', label: '5000 levels',
          options: ['It works', 'RecursionError', 'It returns 0'], a: 'RecursionError',
          why: 'That needs about 5000 frames, beyond the default limit of about 1000.', hint: 'Compare the depth with Python’s default limit.' }
      ]
    }
  },

  /* ---------- teacher explanations ----------
     A sentence is a plain string, or ["sentence", action, action, …].
     Never give away quiz or practice answers here: clues only. */
  explain: {
    'rc-home': [
      ['Hello, and welcome to this lesson on recursion, one of the most beautiful ideas in programming.', { wt: 'Today: RECURSION 🔁' }],
      ['Think of a stack of steel tiffin boxes, one inside the other, the way your mother packs them for a long journey.', { w: 'Tiffin boxes, one inside the other 🍱' }],
      'To find the sweet at the very centre, you open one box, and find a smaller box. You do the same thing again, and again, until you reach the sweet.',
      'Recursion is exactly this: a function solves a problem by calling itself on a smaller version of the same problem.',
      ['Look at the strip at the top. factorial of four calls factorial of three, which calls factorial of two, until factorial of one simply answers.', { b: '#rc-home .hero-types' }],
      ['That last one is called the base case. It is the box with the sweet inside.', { c: '#rc-home .hero-types .hot' }],
      ['In this lesson you will learn how recursion works, how Python keeps track of the calls, and where recursion is used in data structures.', { b: '#rc-home .ov-grid' }],
      ['There is an animated call stack visualiser on the third slide.', { c: '#rc-home .ov[data-go="rc-s3"]' }],
      ['And at the end there is a short scored quiz. You need seven out of ten to pass.', { c: '#rc-home .ov[data-go="rc-quiz"]' }],
      'On every slide, press Listen to hear me explain it. Let us start with a warm-up. Press Next.'
    ],

    'rc-warm': [
      ['Here is a small puzzle to warm up your brain.', { wt: 'Warm-up 🧠' }],
      ['You are standing in a long, winding queue at the railway reservation counter.', { b: '#rc-warm .mem' }],
      ['You are here, at the back. You cannot see the counter, and you must not leave your place.', { c: '#rc-warm .mem .c.hl' }],
      'But you really want to know: what is my position in this queue?',
      'Here is a hint. You cannot see the whole queue, but you can talk to the person just in front of you. What do they know that could help?',
      ['Choose your answer below. This question is not scored, so take your time, and read the feedback for every option.', { b: '#rc-warm .t-opts' }]
    ],

    'rc-goals': [
      ['Let us see what you will be able to do by the end of this lesson.', { wt: 'Your goals 🎯' }],
      ['First, you will spot recursion in everyday life.', { h: '#rc-goals .t-goal:nth-child(1)' }],
      ['Second, you will tell the base case from the recursive case.', { h: '#rc-goals .t-goal:nth-child(2)' }],
      ['The base case is where the function stops. The recursive case is where it calls itself again.', { keep: 1 }, { n: 'base case = stop\nrecursive case = call again', at: '#rc-goals .t-goal:nth-child(2)', p: 'tr' }],
      ['Third, you will trace the call stack, and fourth, predict the output of small programs.', { h: '#rc-goals .t-goal:nth-child(3)' }, { h: '#rc-goals .t-goal:nth-child(4)' }],
      ['Fifth, you will name the type of recursion.', { h: '#rc-goals .t-goal:nth-child(5)' }],
      ['Sixth, you will predict when a function stops, and when it crashes with a recursion error.', { h: '#rc-goals .t-goal:nth-child(6)' }],
      ['And seventh, you will state the time and space cost of recursive functions.', { h: '#rc-goals .t-goal:nth-child(7)' }],
      ['Each goal gets a tick when you finish its activity. Let us begin.', { c: '#rc-goals .t-goal:nth-child(1) .t-tick' }]
    ],

    'rc-s1': [
      ['Let us start with the definition.', { b: '#rc-s1 .box.def' }],
      ['Recursion is a technique in which a function solves a problem by calling itself on a smaller version of the same problem.', { h: '#rc-s1 .box.def strong:nth-of-type(1)' }],
      'It keeps going until the problem becomes so small that the answer is obvious.',
      ['Python keeps track of every unfinished call on something called the call stack. We will see it on slide three.', { u: '#rc-s1 > h3:nth-of-type(1)' }],
      ['Why does recursion matter for data structures? Because trees and graphs are recursive by nature. A tree is a root, with smaller trees below it.', { h: '#rc-s1 > ul li:nth-child(1)' }],
      ['Famous algorithms like merge sort, quick sort and binary search are written recursively.', { h: '#rc-s1 > ul li:nth-child(2)' }],
      ['Here is the nested boxes example in code. Open a box; if it holds another box, apply the same rule to that box.', { b: '#rc-s1 > h3:nth-of-type(3) + p + .code-wrap' }],
      ['Recursion is not the only way to repeat work. A loop can do the same job. This code shows a countdown written both ways.', { b: '#rc-s1 > h3:nth-of-type(4) + p + .code-wrap' }],
      ['The tip box gives you the mental model. Ask two questions: what is the smallest case I can answer directly, and how do I make the problem smaller?', { b: '#rc-s1 .box.tip' }, { w: '1. smallest case?   2. how to shrink it?' }],
      ['Below, tap each everyday example to see its smaller problem and where it stops. Here are the nested boxes.', { hs: 0 }, { b: '#rc-s1 .t-hs-detail' }],
      'Now tap the other five yourself. One of them never stops. See if you can find it before you tap.'
    ],

    'rc-s2': [
      ['Let us see exactly how a recursive function is built.', { wt: 'How recursion works ⚙️' }, { b: '#rc-s2 > .grid2' }],
      ['Every recursive function has a base case, which stops the recursion, and a recursive case, which calls the function on a smaller input.', { w: 'base case → STOP      recursive case → call on a SMALLER input' }],
      ['Here is the general shape. First the base condition, then the call on a smaller problem.', { b: '#rc-s2 > pre.pseudo' }],
      ['Now the factorial function. If n is one or less, it returns one. That is the base case.', { h: '#rc-s2 > h3:nth-of-type(3) + p + .code-wrap pre', line: [2, 3] }],
      ['Otherwise it returns n times factorial of n minus one. That is the recursive case.', { h: '#rc-s2 > h3:nth-of-type(3) + p + .code-wrap pre', line: 4 }],
      ['Follow the diagram. Calls go down, on the left, until the base case. Then the answers come back up.', { b: '#rc-s2 .diagram' }],
      'It is like the queue in the warm-up. The question travels to the front, and the answers travel back, each person adding one.',
      ['The table walks through every step. Notice that factorial of three cannot finish until factorial of two has finished.', { b: '#rc-s2 > .tbl-wrap' }],
      ['This small tracer prints every call and every return. You can reuse it to understand any recursive function.', { b: '#rc-s2 > h3:nth-of-type(4) + p + .code-wrap' }],
      ['Now try the activity at the bottom. For each line, ask: does it answer directly, or does it call the function again?', { b: '#rc-s2 [data-act="parts"] .t-match' }]
    ],

    'rc-s3': [
      ['How does Python remember all those unfinished calls? With the call stack.', { wt: 'The call stack 📚' }, { b: '#rc-s3 .box.def' }],
      ['Every call creates a stack frame: a small block that stores the call\'s parameters, its local variables, and where to return.', { u: '#rc-s3 > h3:nth-of-type(1)' }],
      ['When a function is called, its frame is pushed on top. When it returns, its frame is popped.', { b: '#rc-s3 > ul' }],
      'Think of a pile of plates in a hostel mess. The last plate placed on top is the first one taken off. Calls work the same way.',
      ['These small stacks show factorial of three, step by step.', { b: '#rc-s3 .mini-stacks' }],
      ['Orange is the frame that is running right now. Green is a frame that has just returned its answer.', { u: '#rc-s3 > h3:nth-of-type(2) + p' }],
      ['Now try the visualiser. Choose a function and a value of n, and press build.', { c: '#rc-build' }],
      ['Then press step, again and again, and watch the frames being pushed and popped.', { c: '#rc-step' }],
      ['Watch the depth counter too. It tells you how many frames are waiting at the same time.', { c: '#rc-dp' }],
      ['The exam point: for factorial of n, the stack reaches depth n before the first return.', { b: '#rc-s3 .box.exam' }],
      ['Now try the prediction activity at the bottom. Draw the stack on paper as you go.', { b: '#rc-s3 [data-act="stack"] .t-stepper' }]
    ],

    'rc-s4': [
      ['Here are nine classic problems. Each one has the idea, the code and the real output.', { wt: 'Nine classic examples 🧩' }, { b: '#rc-s4 > p' }],
      ['The first two are almost the same, but they print in opposite orders.', { b: '#rc-s4 > p + .op' }],
      'The secret is where the print sits. Printing before the call prints on the way down. Printing after the call prints on the way back up.',
      ['Sum of the first n numbers: the sum of n is n, plus the sum of n minus one.', { b: '#rc-s4 > p + .op + .op + .op > p' }],
      ['Power uses the same idea: b to the power e is b times b to the power e minus one. The faster version halves the power each time.', { b: '#rc-s4 > p + .op + .op + .op + .op + .op > p' }],
      ['Sum of digits takes the last digit using modulo ten, and calls itself on the remaining digits.', { b: '#rc-s4 > p + .op + .op + .op + .op + .op + .op + .op > p' }],
      'Like counting the money in a stack of notes: take the top note, then count the rest the same way.',
      ['Reversing a string and checking a palindrome both work on a shorter string each time.', { b: '#rc-s4 > p + .op + .op + .op + .op + .op + .op + .op + .op + .op > p' }],
      ['For every example, find two things before you read the code: the base case, and how the input gets smaller.', { w: 'find: the base case + how it shrinks' }],
      ['Now try the prediction activity. Look carefully at where each print is placed.', { b: '#rc-s4 [data-act="out"] .t-stepper' }]
    ],

    'rc-s5': [
      ['Recursion comes in several types. Let us meet them one by one.', { wt: 'Types of recursion 🌿' }],
      ['Direct recursion: the function calls itself.', { b: '#rc-s5 > h3:nth-of-type(1) + p + .diagram' }],
      ['Indirect recursion: function A calls B, and B calls A back, forming a cycle.', { b: '#rc-s5 > h3:nth-of-type(2) + p + .diagram' }],
      'Like two friends who keep saying, you call first, no, you call first.',
      ['Tail recursion: the recursive call is the very last thing the function does. Non-tail: some work is still left after the call returns.', { u: '#rc-s5 > h3:nth-of-type(3)' }],
      ['This table shows the difference for factorial. In the non-tail version, the multiplications wait on the stack.', { b: '#rc-s5 > .tbl-wrap' }],
      ['Important: Python does not optimise tail calls, so tail recursion does not save stack space in Python.', { b: '#rc-s5 .box.warn' }],
      ['Linear recursion makes at most one call each time. Tree recursion makes two or more, so the calls branch.', { u: '#rc-s5 > h3:nth-of-type(5)' }],
      ['Look at the recursion tree of fib of four. See how fib of two is computed more than once?', { b: '#rc-s5 > h3:nth-of-type(5) + p + .diagram' }],
      ['The comparison table sums it all up. Remember that these types overlap: one function can be direct, non-tail and tree recursion at the same time.', { b: '#rc-s5 > h3:nth-of-type(7) + .tbl-wrap' }],
      ['Now try the matching activity. For each function, look for its key feature.', { b: '#rc-s5 [data-act="types"] .t-match' }]
    ],

    'rc-s6': [
      ['The base case is the most important line in any recursive function.', { wt: 'Base case and depth 🛑' }, { b: '#rc-s6 > h3:nth-of-type(1) + .box.def' }],
      ['Without it, every call makes another call, forever, until Python runs out of room.', { b: '#rc-s6 .wrongright' }],
      'It is like an auto rickshaw with no brakes. It will stop eventually, but not in a good way.',
      ['The recursive case must always move toward the base case, usually by making the input smaller.', { u: '#rc-s6 > h3:nth-of-type(3)' }],
      ['How do you choose the base condition? Find the smallest input you can answer without thinking: zero, one, an empty list, or an empty string.', { b: '#rc-s6 > h3:nth-of-type(4) + ul' }],
      ['Recursion depth is the number of calls that are active at the same time. Python allows about one thousand by default.', { b: '#rc-s6 > h3:nth-of-type(5) + .box.def' }, { w: 'default limit ≈ 1000 calls deep' }],
      ['Go past it, and Python raises a recursion error, as this output shows.', { b: '#rc-s6 > h3:nth-of-type(5) ~ pre.out' }],
      ['Here are the common reasons for infinite recursion. The second one is sneaky: a base case that the input jumps over.', { h: '#rc-s6 > h3:nth-of-type(6) + ul li:nth-child(2)' }],
      ['You can raise the limit with set recursion limit, but use it with caution. It does not give you more memory.', { b: '#rc-s6 .box.warn' }],
      ['For very deep problems, the safer fix is to rewrite the recursion as a loop.', { b: '#rc-s6 > .box.warn + .code-wrap' }],
      ['Now try the activity at the bottom. For each case, follow the value of n, and decide if it ever reaches the base case.', { b: '#rc-s6 [data-act="base"] .t-match' }]
    ],

    'rc-s7': [
      ['Recursion or a loop? Both can solve the same problems. Let us compare them.', { wt: 'Recursion vs iteration ⚖️' }, { b: '#rc-s7 > h3:nth-of-type(1) + .tbl-wrap' }],
      ['A loop uses less memory, because it does not create a stack frame for every step. Recursion is often shorter and closer to the maths.', { w: 'loop → less memory      recursion → shorter code' }],
      ['Now, how do we find the time and space of a recursive function? Count the calls for time, and the deepest chain of calls for space.', { b: '#rc-s7 > h3:nth-of-type(2) + p' }],
      ['This table lists the classic functions. Factorial makes n calls, so it is O of n.', { h: '#rc-s7 > h3:nth-of-type(2) + p + .tbl-wrap tbody tr:nth-child(2)' }],
      ['Naive Fibonacci is exponential, because every call makes two more calls.', { h: '#rc-s7 > h3:nth-of-type(2) + p + .tbl-wrap tbody tr:nth-child(3)' }],
      'Imagine every student telling the news to two friends, who each tell two more. Very soon the whole college is talking.',
      ['A recurrence relation describes the cost of a call in terms of smaller calls. Unrolling it, step by step, gives the answer.', { b: '#rc-s7 > pre.pseudo' }],
      ['This output counts the real calls. Look how fast the naive Fibonacci count grows, and how memoization fixes it.', { b: '#rc-s7 > h4:nth-of-type(2) ~ .code-wrap + .out-label + pre.out + .code-wrap + .out-label + pre.out' }],
      ['Binary search needs only about log n calls, because each call throws away half of the range.', { u: '#rc-s7 > h4:nth-of-type(3)' }],
      ['Try the Fibonacci call counter. Type a small n, like twenty, and press count calls.', { c: '#rc-fn-go' }],
      ['Then try the matching activity. For each row, ask: how many calls, and how deep?', { b: '#rc-s7 [data-act="cx"] .t-match' }]
    ],

    'rc-s8': [
      ['Recursion is everywhere in data structures and algorithms. Each tab has a short, tested example.', { wt: 'Recursion in DSA 🌍' }, { b: '#rc-s8 .tabs' }],
      ['Tree traversal: every subtree is itself a tree, so visiting a tree means visiting its subtrees the same way.', { tab: '#rc-s8 .tab-btn[data-pane="rc-a1"]' }, { c: '#rc-s8 .tab-btn[data-pane="rc-a1"]' }],
      ['Merge sort splits the list in half, sorts each half recursively, then merges them.', { tab: '#rc-s8 .tab-btn[data-pane="rc-a3"]' }, { c: '#rc-s8 .tab-btn[data-pane="rc-a3"]' }],
      'Like sorting a huge pile of answer sheets: split the pile between two teachers, each sorts their half, and then you merge the two sorted piles.',
      ['Depth first search in a graph goes as deep as possible along one path, then backtracks.', { tab: '#rc-s8 .tab-btn[data-pane="rc-a5"]' }, { c: '#rc-s8 .tab-btn[data-pane="rc-a5"]' }],
      ['The Tower of Hanoi is the classic puzzle that is naturally recursive.', { tab: '#rc-s8 .tab-btn[data-pane="rc-a7"]' }, { c: '#rc-s8 .tab-btn[data-pane="rc-a7"]' }],
      ['The last table weighs the advantages and disadvantages. Read the row on memory carefully.', { tab: '#rc-s8 .tab-btn[data-pane="rc-a1"]' }, { b: '#rc-s8 > h3:nth-of-type(2) + .tbl-wrap' }],
      'Short, elegant code is the big win. Extra memory and the depth limit are the price.'
    ],

    'rc-s9': [
      ['Every beginner makes these mistakes with recursion. Let us learn them once.', { wt: 'Common mistakes ⚠️' }],
      ['Mistake one: a missing base case. The function never stops.', { b: '#rc-s9 > h3:nth-of-type(1) + .op > h4' }],
      ['Mistake two: a wrong base condition that the input never reaches.', { b: '#rc-s9 > h3:nth-of-type(1) + .op + .op > h4' }],
      ['Mistake four is very common in exams: forgetting to return the recursive result. Then the answer is lost, and you get None.', { b: '#rc-s9 > h3:nth-of-type(1) + .op + .op + .op + .op > h4' }],
      ['Mistake five: unnecessary repeated calls, like plain Fibonacci. Memoization fixes it.', { b: '#rc-s9 > h3:nth-of-type(1) + .op + .op + .op + .op + .op > h4' }],
      ['Below are fifteen interview questions. Answer each one aloud before you open it.', { b: '#rc-s9 > h3:nth-of-type(2) + details' }],
      ['Question six asks about stack unwinding. Think about what happens after the base case is reached.', { c: '#rc-s9 > details:nth-of-type(6) summary' }]
    ],

    'rc-s10': [
      ['This slide is for practice. There are ten problems, from beginner to advanced.', { wt: 'Practice time ✍️' }, { b: '#rc-s10 > p + .exer' }],
      ['For each problem, first write the base case, then the recursive case. Only then write the full code.', { w: '1. base case   2. recursive case   3. code' }],
      ['The level tag tells you how hard each problem is.', { c: '#rc-s10 > p + .exer .lvl' }],
      ['The solutions are below. Open one only after you have tried the problem yourself.', { b: '#rc-s10 > h3:nth-of-type(2) + details' }],
      ['The frequently asked questions answer doubts that many students have, like whether recursion is better than a loop.', { b: '#rc-s10 > h3:nth-of-type(3) + details' }],
      ['When you are ready, go to the final quiz with this button, or simply press Next.', { c: '#rc-s10 [data-go="rc-quiz"]' }],
      ['The key takeaways make a perfect revision note before your exam.', { b: '#rc-s10 .box.tip' }]
    ],

    'rc-quiz': [
      ['Welcome to the final quiz. There are ten questions, and you need seven correct answers to pass.', { u: '#rc-quiz .t-eyebrow' }],
      ['Before you start, let us quickly revise the main ideas, without giving away any answers.', { wt: 'Quick revision 📝' }],
      ['Every recursive function needs a way to stop.', { w: 'what makes it STOP?' }],
      ['The call stack works like a pile of plates.', { w: 'the call stack: which comes off first?' }],
      ['For time, count the calls. For space, count the deepest chain of calls.', { w: 'time → calls      space → depth' }],
      ['For the types, look for the key feature: who calls whom, how many calls, and is there work after the call?', { w: 'who calls whom? how many calls? work after?' }],
      ['Read every question slowly.', { u: '#rc-quiz .t-q:nth-child(1) .t-q-t' }],
      ['Choose one answer for each question, then press Submit answers at the bottom.', { c: '#rc-quiz .t-quiz-submit' }],
      'After you submit, you will see the correct answer and a short explanation for every question.',
      'If you do not pass the first time, do not worry. Review the slides it suggests, and try again. All the best!'
    ],

    'rc-apply': [
      ['Let us finish with recursion on your own laptop: finding the size of a folder.', { wt: 'Recursion on your laptop 💻' }],
      ['A folder can hold files, and also other folders, which can hold more folders. That is a problem made of smaller copies of itself.', { b: '#rc-apply-code' }],
      ['Here a folder is a Python list. A number is a file size, and a list inside it is a sub-folder.', { h: '#rc-apply-code', line: 10 }],
      ['The function looks at each item in the folder.', { h: '#rc-apply-code', line: 3 }],
      ['If the item is a sub-folder, it does the same job on that smaller folder.', { h: '#rc-apply-code', line: [4, 5] }],
      ['Otherwise the item is a file, and its size is simply added.', { h: '#rc-apply-code', line: [6, 7] }],
      ['The output is the total size in megabytes.', { b: '#rc-apply pre.out' }],
      ['Now answer the questions below. Trace the calls on paper, one list at a time.', { b: '#rc-apply .t-match' }],
      'Choose all the answers first, then press Check my answers. If something is wrong, read the hint and try again.',
      ['Finally, read the big idea and the key takeaways.', { b: '#rc-apply .box.exam' }],
      'Well done for finishing this lesson. Remember the queue: ask a smaller question, and trust the answer that comes back.'
    ]
  }
};
