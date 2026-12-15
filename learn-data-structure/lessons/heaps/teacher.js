/* ==========================================================================
   LESSON DATA: Heaps
   Read by assets/teacher/teacher.js. Contains this lesson's slide list,
   learning goals, activities, final quiz and teacher explanations.
   Format: see assets/teacher/README.md
   ========================================================================== */
(window.IDN_TEACH = window.IDN_TEACH || {}).lesson = {
  root: 'dsa-hp',

  /* ---------- slides, in order ---------- */
  slides: [
    { id: 'hp-home',  label: 'Home',           badge: '⌂' },
    { id: 'hp-warm',  label: 'Warm-up',        badge: '★', task: 'warm' },
    { id: 'hp-goals', label: 'Goals',          badge: '🎯' },
    { id: 'hp-s1',    label: 'What is a heap', task: 'heapq' },
    { id: 'hp-s2',    label: 'Properties' },
    { id: 'hp-s3',    label: 'Array form',     task: 'idx' },
    { id: 'hp-s4',    label: 'Playground' },
    { id: 'hp-s5',    label: 'Insert',         task: 'up' },
    { id: 'hp-s6',    label: 'Delete top',     task: 'down' },
    { id: 'hp-s7',    label: 'Heapify' },
    { id: 'hp-s8',    label: 'Heap sort' },
    { id: 'hp-s9',    label: 'Python' },
    { id: 'hp-s10',   label: 'Complexity',     task: 'cx' },
    { id: 'hp-s11',   label: 'Uses' },
    { id: 'hp-s12',   label: 'Max vs min' },
    { id: 'hp-quiz',  label: 'Quiz',           badge: '✓', task: 'quiz' },
    { id: 'hp-apply', label: 'Use it',         badge: '→', task: 'apply' }
  ],

  /* ---------- learning goals (tick when the matching activity is done) ---------- */
  goals: [
    { act: 'heapq', t: 'Decide whether an array is a <b>max heap</b>, a <b>min heap</b> or <b>not a heap</b>.', sub: 'Ticks when you sort all 6 arrays on the “What is a heap” slide.' },
    { act: 'idx',   t: 'Find a node’s <b>parent and children</b> in the heap array.', sub: 'Ticks when you make all 5 predictions on the “Array form” slide.' },
    { act: 'up',    t: 'Trace <b>insertion</b> with sift-up.', sub: 'Ticks when you make all 5 predictions on the “Insert” slide.' },
    { act: 'down',  t: 'Trace <b>deleting the top</b> with sift-down.', sub: 'Ticks when you make all 5 predictions on the “Delete top” slide.' },
    { act: 'cx',    t: 'State the <b>time complexity</b> of every heap operation.', sub: 'Ticks when you match all 6 operations on the “Complexity” slide.' }
  ],

  doneText: '🏁 Lesson complete! You have finished every activity on heaps. Well done!',

  /* ---------- activities ---------- */
  activities: {

    warm: {
      type: 'warmup', tag: 'Think', title: 'Who does the doctor see first?',
      gateMsg: 'Find the right answer to continue',
      q: 'The doctor is free at 7:11 pm. Who should be seen first?',
      options: [
        { t: 'The student with the sprained ankle, because she came first', ok: false,
          why: 'In a normal queue, yes. But an emergency room does not serve in order of arrival: a life may depend on it.' },
        { t: 'The elderly woman with chest pain, because she is the most urgent', ok: true,
          why: 'Correct! The emergency room always picks the most urgent patient, wherever that patient is in the line. A heap is built to do exactly this: give you the most important item in one step.' },
        { t: 'The man with the small cut, because it will be quick', ok: false,
          why: 'Quick is not the same as urgent. The doctor must treat the most serious case first.' }
      ]
    },

    heapq: {
      type: 'match', tag: 'Practice', title: 'Heap or not?',
      intro: 'Each array is a complete tree stored level by level. Check every parent against its children: index i has children 2i + 1 and 2i + 2.',
      gateMsg: 'Sort all 6 arrays to continue',
      options: ['Max heap', 'Min heap', 'Not a heap'], placeholder: 'Choose…',
      doneText: 'All 6 correct! Only a parent and its own children are compared. Siblings can be in any order.',
      items: [
        { v: '<code>[90, 70, 80, 40, 50, 60]</code>', a: 'Max heap',
          why: '90 ≥ 70, 80; 70 ≥ 40, 50; 80 ≥ 60.', hint: 'Is every parent bigger than its children?' },
        { v: '<code>[10, 20, 15, 30, 40, 25]</code>', a: 'Min heap',
          why: '10 ≤ 20, 15; 20 ≤ 30, 40; 15 ≤ 25.', hint: 'Is every parent smaller than its children?' },
        { v: '<code>[50, 30, 60, 10]</code>', a: 'Not a heap',
          why: '60 is bigger than its parent 50, but 30 is smaller: neither rule holds everywhere.', hint: 'Compare index 2 with index 0.' },
        { v: '<code>[1, 2, 3, 4, 5]</code>', a: 'Min heap',
          why: 'A sorted ascending array is always a valid min heap.', hint: 'Check index 1 against indices 3 and 4.' },
        { v: '<code>[9, 4, 7, 1, 2, 6]</code>', a: 'Max heap',
          why: '9 ≥ 4, 7; 4 ≥ 1, 2; 7 ≥ 6.', hint: 'Check every parent from index 0 to index 2.' },
        { v: '<code>[10, 30, 20, 15]</code>', a: 'Not a heap',
          why: '15 is smaller than its parent 30, so it is not a min heap; 30 is bigger than 10, so it is not a max heap.', hint: 'Which index is the parent of index 3?' }
      ]
    },

    idx: {
      type: 'predict', tag: 'Predict', title: 'Parents and children in the array',
      intro: 'Use the formula table on this slide. Indices are 0-based unless the step says otherwise.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['0-based:  left(i) = 2i + 1', 'i = 3'],
          q: 'What is the index of the left child?', options: ['6', '7', '8'], a: 1,
          out: ['left(3) = 2 × 3 + 1 = 7'],
          why: 'Double the index and add one.' },
        { prompt: ['0-based:  right(i) = 2i + 2', 'i = 2'],
          q: 'What is the index of the right child?', options: ['5', '6', '4'], a: 1,
          out: ['right(2) = 2 × 2 + 2 = 6'],
          why: 'Double the index and add two.' },
        { prompt: ['0-based:  parent(i) = (i − 1) // 2', 'i = 6'],
          q: 'What is the index of the parent?', options: ['2', '3', '5'], a: 0,
          out: ['parent(6) = 5 // 2 = 2'],
          why: 'Subtract one, then halve, rounding down.' },
        { prompt: ['1-based:  left(i) = 2i', 'i = 3'],
          q: 'What is the index of the left child in a 1-based array?', options: ['6', '7', '4'], a: 0,
          out: ['left(3) = 2 × 3 = 6'],
          why: 'With 1-based indexing the formulas lose the “+ 1”.' },
        { prompt: ['heap = [90, 70, 80, 40, 50, 60]   (0-based)', 'value 50 is at index 4'],
          q: 'What is the value of its parent?', options: ['90', '70', '80'], a: 1,
          out: ['parent(4) = 3 // 2 = 1', 'heap[1] = 70'],
          why: 'First find the index, then read the value there.' }
      ]
    },

    up: {
      type: 'predict', tag: 'Predict', title: 'Trace sift-up',
      intro: 'Max heap. Insert 60 into [50, 30, 40, 10, 20]. Predict each step, then compare with the worked example above.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['heap = [50, 30, 40, 10, 20]', 'insert 60'],
          q: 'At which index is 60 placed first?', options: ['0', '2', '5'], a: 2,
          out: ['[50, 30, 40, 10, 20, 60]   (index 5, the end)'],
          why: 'A new value always goes at the end, so the shape stays complete.' },
        { prompt: ['[50, 30, 40, 10, 20, 60]', '60 is at index 5'],
          q: 'Which value is its parent?', options: ['30', '40', '50'], a: 1,
          out: ['parent(5) = 4 // 2 = 2', 'heap[2] = 40'],
          why: 'Use parent(i) = (i − 1) // 2.' },
        { prompt: [['# 60 > 40, so they swap', 'c'], 'array after the first swap = ?'],
          q: 'What is the array after the first swap?', options: ['[50, 30, 60, 10, 20, 40]', '[60, 30, 40, 10, 20, 50]', '[50, 60, 40, 10, 20, 30]'], a: 0,
          out: ['[50, 30, 60, 10, 20, 40]   (60 now at index 2)'],
          why: 'Only the new value and its parent change places.' },
        { prompt: ['[50, 30, 60, 10, 20, 40]', '60 at index 2, parent 50 at index 0'],
          q: 'Does 60 move up again?', options: ['Yes, 60 > 50', 'No, it stops here'], a: 0,
          out: ['swap  →  [60, 30, 50, 10, 20, 40]', '60 is at the top: stop'],
          why: 'Keep swapping while the value is bigger than its parent.' },
        { prompt: [['# the whole insertion', 'c'], 'swaps = ?'],
          q: 'How many swaps did the insertion need?', options: ['1', '2', '3'], a: 1,
          out: ['40 ↔ 60, then 50 ↔ 60  →  2 swaps', 'at most the height: O(log n)'],
          why: 'The value can climb at most the height of the tree.' }
      ]
    },

    down: {
      type: 'predict', tag: 'Predict', title: 'Trace sift-down',
      intro: 'Max heap. Delete the top from [90, 70, 80, 40, 50, 60].',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['heap = [90, 70, 80, 40, 50, 60]', 'delete the top'],
          q: 'Which value is moved to the top first?', options: ['80, the bigger child', '60, the last value', '40, the smallest'], a: 1,
          out: ['save 90', 'move 60 to the top  →  [60, 70, 80, 40, 50]'],
          why: 'Moving the last value keeps the shape complete. The order is fixed next.' },
        { prompt: ['[60, 70, 80, 40, 50]', 'children of index 0: 70 and 80'],
          q: 'Which child does 60 swap with?', options: ['70', '80', 'Neither'], a: 1,
          out: ['bigger child = 80  →  swap', '[80, 70, 60, 40, 50]'],
          why: 'In a max heap, swap with the bigger child, so the new parent is bigger than both.' },
        { prompt: ['[80, 70, 60, 40, 50]', '60 is now at index 2'],
          q: 'What happens next?', options: ['60 swaps with 50', 'It stops: index 2 has no children', '60 swaps with 70'], a: 1,
          out: ['children of index 2 would be 5 and 6: outside the heap', 'stop'],
          why: 'A node with no children cannot move down any further.' },
        { prompt: [['# the delete operation', 'c'], 'return value = ?'],
          q: 'Which value does the delete return?', options: ['90', '80', '60'], a: 0,
          out: ['returns 90 (the old top)', 'heap = [80, 70, 60, 40, 50]'],
          why: 'The top was saved at the start, before it was overwritten.' },
        { prompt: [['# the whole deletion', 'c'], 'swaps = ?'],
          q: 'How many swaps did sift-down need here?', options: ['1', '2', '3'], a: 0,
          out: ['60 ↔ 80  →  1 swap', 'at most the height: O(log n)'],
          why: 'Here the value stopped after one level.' }
      ]
    },

    cx: {
      type: 'match', tag: 'Practice', title: 'How fast is it?',
      intro: 'n is the number of values in the heap. Choose the time complexity.',
      gateMsg: 'Match all 6 operations to continue',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], placeholder: 'Choose…',
      doneText: 'All 6 correct! The top is free, one path costs O(log n), and only search and sorting touch everything.',
      items: [
        { v: 'Find the maximum in a max heap', a: 'O(1)',
          why: 'It is always at index 0.', hint: 'Where is the biggest value kept?' },
        { v: 'Insert a value', a: 'O(log n)',
          why: 'It may climb from the bottom to the top.', hint: 'How tall is a heap?' },
        { v: 'Delete the top', a: 'O(log n)',
          why: 'The moved value may sink from the top to the bottom.', hint: 'Sift-down follows one path.' },
        { v: 'Build a heap bottom-up from an array', a: 'O(n)',
          why: 'Most nodes are near the bottom and barely move.', hint: 'Look at the calculator on this slide.' },
        { v: 'Search for any given value', a: 'O(n)',
          why: 'A heap is not sorted, so you may have to look everywhere.', hint: 'Can you choose left or right like in a BST?' },
        { v: 'Heap sort', a: 'O(n log n)',
          why: 'n removals, each O(log n).', hint: 'How many times do you remove the top?' }
      ]
    },

    quiz: {
      type: 'quiz', pass: 7,
      gateMsg: 'Submit the quiz to continue',
      questions: [
        { q: 'Which value is always at the top (root) of a max heap?', o: ['Minimum', 'Maximum', 'Median', 'Last inserted'], a: 1, review: 'hp-s1',
          why: 'Every parent is bigger than or equal to its children, so the biggest value is at the top.' },
        { q: 'Worst-case time to insert into a heap?', o: ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'], a: 2, review: 'hp-s5',
          why: 'The new value can move up at most as many levels as the height, which is ⌊log2 n⌋.' },
        { q: 'Left child index in a 0-based heap array?', o: ['2*i', '2*i + 1', '2*i + 2', '(i - 1)//2'], a: 1, review: 'hp-s3',
          why: 'Left = 2i + 1, right = 2i + 2, parent = (i − 1)//2.' },
        { q: 'Time to build a heap bottom-up from an array?', o: ['O(log n)', 'O(n)', 'O(n log n)', 'O(n^2)'], a: 1, review: 'hp-s7',
          why: 'Most nodes are near the bottom and move very little, so the total work is about n.' },
        { q: 'Why does array storage work so well for heaps?', o: ['Every node has two children', 'The tree is complete, so there are no gaps', 'Values are sorted', 'Each node has a pointer'], a: 1, review: 'hp-s3',
          why: 'A complete tree fills positions 0, 1, 2, … without holes.' },
        { q: 'Is [50, 30, 60, 10] a valid max heap?', o: ['Yes', 'No, 60 is larger than its parent 50', 'No, it is not complete', 'Yes, but only as a min heap'], a: 1, review: 'hp-s3',
          why: 'Index 2 (60) has parent index 0 (50). A max heap needs parent ≥ child.' },
        { q: 'After deleting the root, which element replaces it first?', o: ['The smaller child', 'The larger child', 'The last element of the array', 'A random leaf'], a: 2, review: 'hp-s6',
          why: 'The last value keeps the shape complete. Then sift-down fixes the order.' },
        { q: 'In heap sort for ascending order, which heap do we build?', o: ['Min heap', 'Max heap', 'BST', 'Either, with no change'], a: 1, review: 'hp-s8',
          why: 'The biggest value is moved to the end again and again, so the sorted part grows from the right.' },
        { q: 'In a 0-based heap array, what is the parent index of index 9?', o: ['4', '5', '3', '8'], a: 0, review: 'hp-s3',
          why: '(9 − 1) // 2 = 4.' },
        { q: 'Which algorithm uses a min heap to pick the cheapest next step?', o: ['Binary search', 'Dijkstra’s shortest path', 'Inorder traversal', 'Linear search'], a: 1, review: 'hp-s11',
          why: 'Dijkstra repeatedly removes the vertex with the smallest distance, which a min heap gives in O(log n).' }
      ]
    },

    apply: {
      type: 'match', mode: 'check', tag: 'Your turn', title: 'The emergency room queue',
      intro: 'Use the code above. In <code>heapq</code>, tuples are compared by their first value: the priority.',
      gateMsg: 'Answer every question correctly to finish',
      placeholder: 'Choose…', checkLabel: 'Check my answers',
      doneText: 'Perfect! heapq is a min heap, so the smallest priority number, the most urgent patient, is always at the top.',
      items: [
        { v: 'What kind of heap is <code>heapq</code>?', label: 'Kind of heap',
          options: ['Max heap', 'Min heap'], a: 'Min heap',
          why: 'heappop always returns the smallest value.', hint: 'Which priority number came out first?' },
        { v: 'Who is seen first?', label: 'Seen first',
          options: ['Sprained ankle', 'Chest pain', 'Minor cut'], a: 'Chest pain',
          why: 'Priority 1 is the smallest.', hint: 'Look at the first output line.' },
        { v: 'Who is at the top after that, in <code>er[0]</code>?', label: 'Next at the top',
          options: ['High fever', 'Sprained ankle', 'Minor cut'], a: 'High fever',
          why: 'Priority 2 is the smallest left.', hint: 'Look at the second output line.' },
        { v: 'How long does <code>heappush</code> take?', label: 'heappush',
          options: ['O(1)', 'O(log n)', 'O(n)'], a: 'O(log n)',
          why: 'The new item may sift up the height of the heap.', hint: 'It is an insert.' },
        { v: 'How long does reading <code>er[0]</code> take?', label: 'Peek',
          options: ['O(1)', 'O(log n)', 'O(n)'], a: 'O(1)',
          why: 'The top is always at index 0.', hint: 'Does reading change the heap?' },
        { v: 'If nobody else arrives, who is seen last?', label: 'Seen last',
          options: ['Sprained ankle', 'High fever', 'Minor cut'], a: 'Minor cut',
          why: 'Priority 5 is the largest number.', hint: 'Which patient has the biggest priority number?' }
      ]
    }
  },

  /* ---------- teacher explanations ----------
     A sentence is a plain string, or ["sentence", action, action, …].
     Never give away quiz or practice answers here: clues only. */
  explain: {
    'hp-home': [
      ['Hello, and welcome to this lesson on heaps.', { wt: 'Today: HEAPS ⛰️' }],
      'A heap answers one question very fast: what is the most important item right now?',
      ['The biggest value, or the smallest, is always at the top, one step away.', { w: 'the top is always one step away' }],
      ['In this lesson you will learn the two rules of a heap, how it lives in an array, and how insert, delete, heapify and heap sort work.', { b: '#hp-home .ov-grid' }],
      ['The heap playground lets you watch every comparison and swap.', { c: '#hp-home .ov[data-go="hp-s4"]' }],
      ['At the end there is a short scored quiz. You need seven out of ten to pass.', { c: '#hp-home .ov[data-go="hp-quiz"]' }],
      'On every slide, press Listen to hear me explain it, and watch the marks I draw on the screen.',
      'Let us start with a quick warm-up. Press Next.'
    ],

    'hp-warm': [
      ['Here is a small puzzle from a hospital.', { wt: 'Warm-up 🧠' }],
      ['Three patients arrive at the emergency room, one after another.', { b: '#hp-warm .grid2' }],
      'There is only one doctor free. A ticket queue would serve them in order of arrival.',
      'But is order of arrival the right rule in an emergency room?',
      ['Choose your answer below. This question is not scored, so take your time, and read the feedback for every option you try.', { b: '#hp-warm .t-opts' }]
    ],

    'hp-goals': [
      ['Let us see what you will be able to do by the end of this lesson.', { wt: 'Your goals 🎯' }],
      ['First, you will decide whether an array is a max heap, a min heap, or not a heap.', { h: '#hp-goals .t-goal:nth-child(1)' }],
      ['Second, you will find any node’s parent and children in the array.', { h: '#hp-goals .t-goal:nth-child(2)' }],
      ['Third and fourth, you will trace insertion and deletion, step by step.', { h: '#hp-goals .t-goal:nth-child(3)' }, { h: '#hp-goals .t-goal:nth-child(4)' }],
      ['Sifting simply means moving a value up or down, one level at a time, until it is in the right place.', { keep: 1 }, { n: 'sift = move up or down', at: '#hp-goals .t-goal:nth-child(3)', p: 'tr' }],
      ['And fifth, you will state how fast every heap operation is.', { h: '#hp-goals .t-goal:nth-child(5)' }],
      ['Each goal gets a tick when you finish its activity. Let us begin.', { c: '#hp-goals .t-goal:nth-child(1) .t-tick' }, { n: 'gets a tick ✓', at: '#hp-goals .t-goal:nth-child(1) .t-tick', p: 'right' }]
    ],

    'hp-s1': [
      ['A heap is a tree that follows two rules.', { wt: 'Two rules ✌️' }],
      ['The shape rule: it is a complete binary tree, filled level by level, from left to right.', { b: '#hp-s1 > p.sub + .a-grid .card:nth-child(1)' }],
      ['The order rule: every parent is bigger than or equal to its children in a max heap, or smaller than or equal in a min heap.', { b: '#hp-s1 > p.sub + .a-grid .card:nth-child(2)' }],
      ['Here are two examples. In the max heap the biggest value is at the top; in the min heap, the smallest.', { b: '#hp-s1 > p.sub + .a-grid + .a-grid' }],
      'Think of the head boy or head girl of a school house. They are senior to their own group, but nobody compares two groups with each other.',
      ['That is why a heap is not a binary search tree. Only a parent and its own children are compared.', { b: '#hp-s1 .note' }],
      ['A heap is usually stored in an array, with no pointers at all.', { h: '#hp-s1 ul.n li:nth-child(1)' }],
      ['Now try the activity at the bottom. For each array, check every parent against its two children.', { b: '#hp-s1 [data-act="heapq"] .t-match' }]
    ],

    'hp-s2': [
      ['This table lists eight properties of a heap. Let us look at the most important ones.', { wt: 'Properties 📋' }, { b: '#hp-s2 .wrap' }],
      ['A heap is always a complete binary tree.', { h: '#hp-s2 .wrap tr:nth-child(2)' }],
      ['There is no order between siblings. The left child can be bigger or smaller than the right child.', { h: '#hp-s2 .wrap tr:nth-child(5)' }],
      ['Its height is small: the floor of log base two of n.', { h: '#hp-s2 .wrap tr:nth-child(6)' }],
      ['And a heap is not fully sorted. Only parents and children are in order.', { h: '#hp-s2 .wrap tr:nth-child(8)' }],
      'Think of a tournament ranking. You know who the champion is, but the other players are not in a strict order.',
      ['Use this calculator to see the height for any number of nodes.', { c: '#hn' }, { b: '#hout' }],
      ['Read the last note carefully: a gap on the left of the last level means the tree is not complete, so it cannot be a heap.', { h: '#hp-s2 ul.n li:nth-child(3)' }]
    ],

    'hp-s3': [
      ['Because a heap is complete, it fits in an array with no gaps.', { wt: 'Heap in an array 🧮' }],
      ['Type some numbers here. The page draws them as a tree, and checks whether they form a heap.', { c: '#exin' }],
      ['Click any node or any cell to see its parent and its children.', { b: '#exsv' }],
      ['The formulas are in this table. For index i, the left child is at two i plus one, and the right child at two i plus two.', { b: '#hp-s3 .wrap' }, { w: 'left = 2i + 1 · right = 2i + 2 · parent = (i − 1) // 2' }],
      ['These buttons switch between zero-based and one-based indexing. The formulas change slightly.', { b: '#hp-s3 > p.sub + .row' }],
      'It is like flats in a building. If you know the flat number, a simple rule tells you which flats are directly above and below.',
      ['Pink nodes show a parent and child that break the heap rule.', { h: '#hp-s3 ul.n li:nth-child(1)' }],
      ['Now try the prediction activity at the bottom. Use the formulas, not the picture.', { b: '#hp-s3 [data-act="idx"] .t-stepper' }]
    ],

    'hp-s4': [
      ['This is the heap playground. Everything you learn in the next slides, you can try here.', { wt: 'Playground 🎮' }],
      ['Choose a max heap or a min heap.', { b: '#hp-s4 > p.sub + .row' }],
      ['Type a value and press Insert, or press Remove top.', { c: '#pi' }],
      ['Then press Next to see each comparison and swap, one at a time, on the tree and on the array.', { c: '#pnx' }, { b: '#psv' }],
      ['Or press Auto-play to watch it all.', { c: '#pap' }],
      ['Try this: insert ten, twenty, thirty, forty, fifty into a max heap, then press Remove top again and again.', { h: '#hp-s4 ul.n li:nth-child(2)' }],
      'Notice the order in which the values come out. That observation is the whole idea of heap sort.'
    ],

    'hp-s5': [
      ['To insert a value, put it at the end, then move it up until the order is right.', { wt: 'Insert: sift up ⬆️' }],
      ['Step one: place the new value at the end of the array, so the shape stays complete.', { h: '#hp-s5 ol.n li:nth-child(1)' }],
      ['Step two: find its parent.', { h: '#hp-s5 ol.n li:nth-child(2)' }],
      ['If the new value is bigger than its parent, in a max heap, swap them, and repeat.', { h: '#hp-s5 ol.n li:nth-child(3)' }, { h: '#hp-s5 ol.n li:nth-child(4)' }],
      'It is like a new employee who is better than their boss. They get promoted one level at a time until they reach the right position.',
      ['Here is a worked example. Step through it.', { b: '#hp-s5 .sx' }],
      ['The value moves up at most the height of the tree, so insertion is O of log n.', { b: '#hp-s5 .note' }],
      ['Now try the prediction activity at the bottom. Write the array after every step.', { b: '#hp-s5 [data-act="up"] .t-stepper' }]
    ],

    'hp-s6': [
      ['Removing the top leaves a hole at the very top. How do we fill it?', { wt: 'Delete top: sift down ⬇️' }],
      ['First save the top value. Then move the last value to the top, so the shape stays complete.', { h: '#hp-s6 ol.n li:nth-child(1)' }, { h: '#hp-s6 ol.n li:nth-child(2)' }],
      ['Now compare the new top with its two children, and swap it with the bigger child.', { h: '#hp-s6 ol.n li:nth-child(3)' }, { h: '#hp-s6 ol.n li:nth-child(4)' }],
      'Why the bigger child? Because the new parent must be bigger than both children. If you pick the smaller one, the rule breaks immediately.',
      ['Here is the worked example. Step through it.', { b: '#hp-s6 .sx' }],
      ['This table compares insertion and deletion: one moves up, the other moves down, and both are O of log n.', { b: '#hp-s6 .wrap' }],
      ['Now try the prediction activity at the bottom.', { b: '#hp-s6 [data-act="down"] .t-stepper' }]
    ],

    'hp-s7': [
      ['Heapify fixes one node when both of its subtrees are already heaps.', { wt: 'Heapify and build-heap 🏗️' }, { u: '#hp-s7 > p.sub' }],
      ['Find the largest of the node and its two children. If it is not the node, swap, and continue down.', { b: '#hp-s7 > h3:nth-of-type(1) + ol.n' }],
      ['Here is heapify, step by step.', { b: '#hp-s7 > h3:nth-of-type(1) + ol.n + .sx' }],
      ['To build a heap from any array, start at the last node that has children, and heapify every node back to the root.', { b: '#hp-s7 > h3:nth-of-type(2) + p' }],
      'Working from the bottom up means the subtrees below are always heaps already when we fix a parent.',
      ['And here is the surprise: building a heap this way takes only O of n time.', { b: '#hp-s7 .note' }],
      ['This table compares the two ways to build a heap.', { b: '#hp-s7 > h3:nth-of-type(3) + .wrap' }],
      ['Type an array and press Compare, to see both methods side by side.', { c: '#tgo' }],
      ['Notice that the two results can be different arrays. Both are valid heaps.', { h: '#hp-s7 ul.n li:nth-child(1)' }]
    ],

    'hp-s8': [
      ['Heap sort uses a max heap to sort an array, in place.', { wt: 'Heap sort 🔢' }],
      ['First build a max heap.', { h: '#hp-s8 ol.n li:nth-child(1)' }],
      ['Then swap the top, the biggest value, with the last value of the heap, and make the heap one smaller.', { h: '#hp-s8 ol.n li:nth-child(2)' }, { h: '#hp-s8 ol.n li:nth-child(3)' }],
      ['Fix the top with heapify, and repeat.', { h: '#hp-s8 ol.n li:nth-child(4)' }],
      'It is like picking the tallest student from a class, sending them to the back of the line, and repeating until everyone is in order.',
      ['Step through it here. The green sorted part grows from the right.', { b: '#hp-s8 .sx' }],
      ['Heap sort is O of n log n in every case, and needs no extra array.', { b: '#hp-s8 .wrap' }],
      ['But it is not stable: equal values may change their order.', { h: '#hp-s8 ul.n li:nth-child(2)' }]
    ],

    'hp-s9': [
      ['Now let us see heaps in Python. There are three programs.', { wt: 'Heaps in Python 🐍' }],
      ['Choose a program with these buttons.', { b: '#hp-s9 .row' }],
      ['The first is a max heap class written from scratch, with insert and remove.', { b: '#c0' }],
      'The second builds a heap and sorts with it. The third uses Python’s built-in heapq module, which is a min heap.',
      'In real programs, use heapq. Write your own only to learn how it works, or in an exam.',
      ['Use the copy button to paste a program into your own editor, and run it.', { c: '#cp' }]
    ],

    'hp-s10': [
      ['How fast are heap operations? Let us read the table.', { wt: 'Complexity ⏱️' }, { b: '#hp-s10 .wrap' }],
      ['Finding the top is O of one: it is always at index zero.', { h: '#hp-s10 .wrap tr:nth-child(2)' }],
      ['Insert and delete the top are O of log n, because they follow one path.', { h: '#hp-s10 .wrap tr:nth-child(3)' }, { h: '#hp-s10 .wrap tr:nth-child(4)' }],
      ['But searching for any value is O of n, because a heap is not sorted.', { h: '#hp-s10 .wrap tr:nth-child(7)' }],
      ['Why is building a heap only O of n? Drag this slider to see the total work, level by level.', { c: '#bh' }, { b: '#bho' }],
      'Half the nodes are leaves and do not move at all. Only a few nodes near the top can move far.',
      ['Now try the matching activity at the bottom.', { b: '#hp-s10 [data-act="cx"] .t-match' }]
    ],

    'hp-s11': [
      ['A heap is used whenever you need the biggest or smallest value again and again, quickly.', { wt: 'Where heaps are used 🌍' }],
      ['Click an application to see how a heap helps.', { b: '#aptabs' }],
      ['The details appear here.', { b: '#apdet' }],
      ['This table sums up the applications and their costs.', { b: '#hp-s11 > h3:nth-of-type(1) + .wrap' }],
      ['Now the advantages and disadvantages, side by side.', { b: '#hp-s11 .a-grid' }],
      'The biggest advantage is fast access to the top. The biggest disadvantage is slow search for anything else.',
      ['This table compares a heap with a balanced search tree and a sorted array.', { b: '#hp-s11 > h3:nth-of-type(3) + .wrap' }],
      ['Finally, test yourself with these quick heap-or-not questions.', { b: '#apquiz' }]
    ],

    'hp-s12': [
      ['Let us compare a max heap and a min heap side by side.', { wt: 'Max heap vs min heap 🔁' }, { b: '#hp-s12 .wrap' }],
      ['In a max heap, an inserted value moves up if it is greater than its parent; in a min heap, if it is smaller.', { h: '#hp-s12 .wrap tr:nth-child(4)' }],
      ['When deleting, a max heap swaps with the larger child, a min heap with the smaller child.', { h: '#hp-s12 .wrap tr:nth-child(5)' }],
      ['Now the common mistakes. The first one is the most common: a heap is not a binary search tree.', { b: '#hp-s12 > h3:nth-of-type(1) + ul.n' }],
      ['Another frequent mistake is starting build-heap from the top instead of the bottom.', { h: '#hp-s12 > h3:nth-of-type(1) + ul.n li:nth-child(5)' }],
      ['And heaps are everywhere: priority queues, graph algorithms, and finding the top k values.', { b: '#hp-s12 > h3:nth-of-type(2) + ul.n' }],
      'When you are ready, press Next for the final quiz.'
    ],

    'hp-quiz': [
      ['Welcome to the final quiz. There are ten questions, and you need seven correct answers to pass.', { u: '#hp-quiz .t-eyebrow' }],
      ['Before you start, let us quickly revise the main ideas, without giving away any answers.', { wt: 'Quick revision 📝' }],
      ['A heap has two rules: complete shape, and parent before children.', { w: 'shape rule + order rule' }],
      ['Know the index formulas by heart.', { w: 'left 2i + 1 · right 2i + 2 · parent (i − 1) // 2' }],
      ['Insert at the end and sift up; delete the top by moving the last value up and sifting down.', { w: 'insert ⬆️ · delete ⬇️' }],
      ['And remember which operations cost log n, and which cost n.', { w: 'one path = log n' }],
      ['Read every question slowly.', { u: '#hp-quiz .t-q:nth-child(1) .t-q-t' }],
      ['Choose one answer for each question, then press Submit answers at the bottom.', { c: '#hp-quiz .t-quiz-submit' }],
      'After you submit, you will see the correct answer and a short explanation for every question.',
      'If you do not pass the first time, do not worry. Review the slides it suggests, and try again. All the best!'
    ],

    'hp-apply': [
      ['Let us go back to the emergency room, this time in code.', { wt: 'Heaps in a hospital 🏥' }],
      ['The software keeps the patients in Python’s heapq, as pairs of priority and name. One means most urgent.', { h: '#hp-apply-code', line: [1, 2] }],
      ['Four patients are added.', { h: '#hp-apply-code', line: [3, 6] }],
      ['Then the doctor calls the next patient, and the program shows who is at the top now.', { h: '#hp-apply-code', line: [7, 8] }, { b: '#hp-apply pre.out' }, { n: 'smallest number first', at: '#hp-apply-code', p: 'tr' }],
      ['Now answer the questions below. For each one, ask: is heapq a max heap or a min heap?', { b: '#hp-apply .t-match' }],
      'Choose all the answers first, then press Check my answers. If something is wrong, read the hint and try again.',
      ['Finally, read the big idea and the key takeaways. They are a perfect summary for your revision notes.', { b: '#hp-apply .box.exam' }],
      'Well done for finishing this lesson. Next time you see a hospital triage desk, remember: it is a heap in action!'
    ]
  }
};
