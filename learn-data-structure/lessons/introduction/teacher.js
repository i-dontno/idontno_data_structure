/* ==========================================================================
   LESSON DATA: Data structures & complexity (Introduction)
   Read by assets/teacher/teacher.js. Contains this lesson's slide list,
   learning goals, activities, final quiz and teacher explanations.
   Format: see assets/teacher/README.md
   ========================================================================== */
(window.IDN_TEACH = window.IDN_TEACH || {}).lesson = {
  root: 'dsa-in',

  /* ---------- slides, in order ---------- */
  slides: [
    { id: 'in-home',  label: 'Home',           badge: '⌂' },
    { id: 'in-warm',  label: 'Warm-up',        badge: '★', task: 'warm' },
    { id: 'in-goals', label: 'Goals',          badge: '🎯' },
    { id: 'in-s1',    label: 'What is it',     task: 'ops' },
    { id: 'in-s2',    label: 'Classification', task: 'cls' },
    { id: 'in-s3',    label: 'Visualiser',     task: 'big' },
    { id: 'in-s3c',   label: 'Best/avg/worst', task: 'cases' },
    { id: 'in-s4',    label: 'Growth',         task: 'grow' },
    { id: 'in-s5',    label: 'Pros & cons',    task: 'pick' },
    { id: 'in-s6',    label: 'Python' },
    { id: 'in-s7',    label: 'Practice' },
    { id: 'in-quiz',  label: 'Quiz',           badge: '✓', task: 'quiz' },
    { id: 'in-apply', label: 'Use it',         badge: '→', task: 'apply' }
  ],

  /* ---------- learning goals (tick when the matching activity is done) ---------- */
  goals: [
    { act: 'ops',   t: 'Name the <b>basic operations</b> on a data structure, with everyday examples.', sub: 'Ticks when you explore all 6 operations on the “What is it” slide.' },
    { act: 'cls',   t: '<b>Classify</b> a data structure as primitive, linear or non-linear.', sub: 'Ticks when you sort all 7 items on the “Classification” slide.' },
    { act: 'big',   t: 'Find the <b>time complexity</b> of simple loops.', sub: 'Ticks when you make all 5 predictions on the “Visualiser” slide.' },
    { act: 'cases', t: 'Tell the <b>best, worst and average</b> case of an algorithm apart.', sub: 'Ticks when you sort all 7 inputs on the “Best/avg/worst” slide.' },
    { act: 'grow',  t: 'Order the common <b>growth rates</b> and give an example of each.', sub: 'Ticks when you match all 6 examples on the “Growth” slide.' },
    { act: 'pick',  t: '<b>Choose</b> a suitable data structure for a real task.', sub: 'Ticks when you match all 6 tasks on the “Pros & cons” slide.' }
  ],

  doneText: '🏁 Lesson complete! You have finished every activity on data structures and complexity. Well done!',

  /* ---------- activities ---------- */
  activities: {

    warm: {
      type: 'warmup', tag: 'Think', title: 'How would you find “punctual”?',
      gateMsg: 'Find the quickest way to continue',
      q: 'What is the quickest way to find the word?',
      options: [
        { t: 'Start on page 1 and read every word until you reach “punctual”', ok: false,
          why: 'You would get there, but only after reading hundreds of pages. With 1,200 pages, that could take a whole afternoon.' },
        { t: 'Open near the middle, see which letter you are on, and jump forward or back, again and again', ok: true,
          why: 'Correct! The words are kept in alphabetical order, so each look tells you which half to throw away. The way the data is <b>organised</b> is what makes the search fast. That is the whole idea of data structures.' },
        { t: 'Open random pages until you are lucky', ok: false,
          why: 'You might be lucky once, but you cannot count on it. Random guessing ignores the order that the dictionary gives you for free.' }
      ]
    },

    ops: {
      type: 'hotspots', tag: 'Explore', title: 'Six basic operations',
      intro: 'Tap each operation to see what it means, with an everyday example.',
      gateMsg: 'Tap all 6 operations to continue',
      empty: '👆 Tap an operation above to see what it means.',
      items: [
        { em: '🚶', label: 'Traversing', pills: ['visit all'], title: 'Traversing',
          html: '<div class="t-facts"><div><b>what</b><span>Visit every element exactly once.</span></div><div><b>like</b><span>A teacher calling out every name in the attendance register.</span></div><div><b>code</b><span><code>for m in marks: print(m)</code></span></div></div>' },
        { em: '🔍', label: 'Searching', pills: ['find'], title: 'Searching',
          html: '<div class="t-facts"><div><b>what</b><span>Find where an element with a given value is.</span></div><div><b>like</b><span>Looking for your name on the exam seating chart.</span></div><div><b>code</b><span><code>marks.index(90)</code></span></div></div>' },
        { em: '➕', label: 'Inserting', pills: ['add'], title: 'Inserting',
          html: '<div class="t-facts"><div><b>what</b><span>Add a new element.</span></div><div><b>like</b><span>A late admission joining the class list.</span></div><div><b>code</b><span><code>marks.append(77)</code></span></div></div>' },
        { em: '➖', label: 'Deleting', pills: ['remove'], title: 'Deleting',
          html: '<div class="t-facts"><div><b>what</b><span>Remove an element.</span></div><div><b>like</b><span>Striking off a student who left the college.</span></div><div><b>code</b><span><code>marks.remove(64)</code></span></div></div>' },
        { em: '🔢', label: 'Sorting', pills: ['order'], title: 'Sorting',
          html: '<div class="t-facts"><div><b>what</b><span>Arrange the elements in order.</span></div><div><b>like</b><span>Preparing the merit list, highest marks first.</span></div><div><b>code</b><span><code>marks.sort(reverse=True)</code></span></div></div>' },
        { em: '🔗', label: 'Merging', pills: ['combine'], title: 'Merging',
          html: '<div class="t-facts"><div><b>what</b><span>Combine two structures into one.</span></div><div><b>like</b><span>Joining the lists of division A and division B into one class list.</span></div><div><b>code</b><span><code>all_marks = div_a + div_b</code></span></div></div>' }
      ]
    },

    cls: {
      type: 'match', tag: 'Practice', title: 'Primitive, linear or non-linear?',
      intro: 'Classify each item. Ask: is it a single basic value? If not, do its elements form one line, or branch out?',
      gateMsg: 'Sort all 7 items to continue',
      options: ['Primitive', 'Linear', 'Non-linear'], placeholder: 'Choose…',
      doneText: 'All 7 correct! Single values are primitive; a line of elements is linear; branches and networks are non-linear.',
      items: [
        { v: 'A <code>float</code> holding 98.6', a: 'Primitive', why: 'One basic value, directly supported by the machine.', hint: 'Is it one value or a collection?' },
        { v: 'A single <code>bool</code> flag, <code>is_paid</code>', a: 'Primitive', why: 'Just one True or False value.', hint: 'How many values does it hold?' },
        { v: 'People waiting at a ticket counter (a queue)', a: 'Linear', why: 'Each person has one person in front and one behind.', hint: 'Do the elements stand in one line?' },
        { v: 'Marks of 60 students in a list', a: 'Linear', why: 'An array: elements one after another.', hint: 'Is there a first, second, third … element?' },
        { v: 'The undo history of an editor (a stack)', a: 'Linear', why: 'Elements are piled one on top of another, in a sequence.', hint: 'Do the elements form a single sequence?' },
        { v: 'A family tree', a: 'Non-linear', why: 'One person can have several children: a hierarchy.', hint: 'Can one element lead to many others?' },
        { v: 'Metro stations and the lines between them', a: 'Non-linear', why: 'A network: a graph with many connections.', hint: 'Can a station connect to several stations?' }
      ]
    },

    big: {
      type: 'predict', tag: 'Predict', title: 'How many steps? Guess first, then check',
      intro: 'For each piece of code, choose its time complexity in terms of n.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['s = 0', 'for i in range(n):', '    s += i'], q: 'What is the time complexity?', options: ['O(1)', 'O(n)', 'O(n²)'], a: 1,
          out: ['the body runs n times', 'T(n) = O(n)'], why: 'One loop that runs n times does work that grows in a straight line with n.' },
        { prompt: ['for i in range(n):', '    for j in range(n):', '        count += 1'], q: 'What is the time complexity?', options: ['O(n)', 'O(2n)', 'O(n²)'], a: 2,
          out: ['the inner line runs n × n times', 'T(n) = O(n²)'], why: 'For each of the n values of i, the inner loop runs n times.' },
        { prompt: ['i = n', 'while i > 1:', '    i = i // 2'], q: 'What is the time complexity?', options: ['O(log n)', 'O(n)', 'O(n / 2)'], a: 0,
          out: ['i: n, n/2, n/4, … 1', 'about log₂ n steps → O(log n)'], why: 'Halving again and again reaches 1 after about log₂ n steps.' },
        { prompt: ['for i in range(n):', '    for j in range(5):', '        total += a[i]'], q: 'What is the time complexity?', options: ['O(n)', 'O(n²)', 'O(5ⁿ)'], a: 0,
          out: ['the inner line runs 5n times', 'drop the constant 5 → O(n)'], why: 'The inner loop always runs 5 times, a constant. 5n grows like n.' },
        { prompt: ['T(n) = 4n² + 100n + 7'], q: 'What is the tightest Big-O?', options: ['O(n)', 'O(n²)', 'O(n³)'], a: 1,
          out: ['keep the dominant term 4n², drop the constant 4', 'T(n) = O(n²)'], why: 'For large n, the n² term dominates. O(n³) is also true, but it is not tight.' }
      ]
    },

    cases: {
      type: 'match', tag: 'Practice', title: 'Best, worst or average?',
      intro: 'Each row describes one input of size n. Which case is it?',
      gateMsg: 'Sort all 7 inputs to continue',
      options: ['Best case', 'Average case', 'Worst case'], placeholder: 'Choose…',
      doneText: 'All 7 correct! Best = the luckiest input, worst = the unluckiest, average = the expected cost over all inputs.',
      items: [
        { v: 'Linear search: the key is the first element', a: 'Best case', why: 'One comparison is enough.', hint: 'How many comparisons are needed?' },
        { v: 'Linear search: the key is not in the array', a: 'Worst case', why: 'All n elements are compared.', hint: 'Can the search stop early?' },
        { v: 'Linear search: the key is equally likely to be anywhere', a: 'Average case', why: 'On average (n + 1) / 2 comparisons.', hint: 'This describes all positions together, not one lucky or unlucky input.' },
        { v: 'Insertion sort: the input is already sorted', a: 'Best case', why: 'Each element is compared once: n − 1 comparisons.', hint: 'Does any element need to move?' },
        { v: 'Insertion sort: the input is sorted in reverse', a: 'Worst case', why: 'Every element moves past all the earlier ones.', hint: 'How far must each new element travel?' },
        { v: 'Binary search: the key is the middle element', a: 'Best case', why: 'Found at the very first comparison.', hint: 'Where does binary search look first?' },
        { v: 'Binary search: the key is not present', a: 'Worst case', why: 'The range is halved until it is empty: about log₂ n + 1 comparisons.', hint: 'Can it stop before the range is empty?' }
      ]
    },

    grow: {
      type: 'match', tag: 'Practice', title: 'Match the growth rate',
      intro: 'Choose the time complexity of each well-known task.',
      gateMsg: 'Match all 6 examples to continue',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)', 'O(2ⁿ)'], placeholder: 'Choose…',
      doneText: 'All 6 correct! From fastest to slowest: 1, log n, n, n log n, n², 2ⁿ.',
      items: [
        { v: 'Read <code>a[i]</code> from an array', a: 'O(1)', why: 'One step, whatever n is.', hint: 'Does it depend on n at all?' },
        { v: 'Binary search in a sorted array', a: 'O(log n)', why: 'The range halves every step.', hint: 'What happens to the range each time?' },
        { v: 'Linear search', a: 'O(n)', why: 'It may look at every element once.', hint: 'In the worst case, how many elements are checked?' },
        { v: 'Merge sort', a: 'O(n log n)', why: 'log n levels of splitting, n work at each level.', hint: 'How many levels, and how much work per level?' },
        { v: 'Comparing every pair of students', a: 'O(n²)', why: 'About n × n / 2 pairs.', hint: 'Each student is compared with every other student.' },
        { v: 'Listing all subsets of n items', a: 'O(2ⁿ)', why: 'Each item is in or out: 2 × 2 × … × 2 = 2ⁿ subsets.', hint: 'For each item there are two choices.' }
      ]
    },

    pick: {
      type: 'match', tag: 'Practice', title: 'Choose the data structure',
      intro: 'For each task, choose the structure that suits it best. The table on this slide will help.',
      gateMsg: 'Match all 6 tasks to continue',
      options: ['Array', 'Stack', 'Queue', 'Hash table', 'Tree', 'Graph'], placeholder: 'Choose…',
      doneText: 'All 6 correct! The shape of the problem tells you the shape of the data structure.',
      items: [
        { v: 'Read the marks of the 25th student directly', a: 'Array', why: 'Access by position is O(1).', hint: 'You know the position you want.' },
        { v: 'Undo in a drawing app', a: 'Stack', why: 'The latest action is undone first: LIFO.', hint: 'Which action is undone first?' },
        { v: 'Print jobs sent to the lab printer', a: 'Queue', why: 'Jobs are printed in the order they arrive: FIFO.', hint: 'Who is served first?' },
        { v: 'Find a customer by mobile number', a: 'Hash table', why: 'Look up by key in O(1) on average.', hint: 'You search by a key, not by a position.' },
        { v: 'Folders and sub-folders on a laptop', a: 'Tree', why: 'A hierarchy of parents and children.', hint: 'Each folder has one parent and many children.' },
        { v: 'Metro stations and the lines between them', a: 'Graph', why: 'Many-to-many connections.', hint: 'A station can connect to many stations.' }
      ]
    },

    quiz: {
      type: 'quiz', pass: 7,
      gateMsg: 'Submit the quiz to continue',
      questions: [
        { q: 'Which of the following is a non-linear data structure?', o: ['Array', 'Stack', 'Tree', 'Queue'], a: 2, review: 'in-s2',
          why: 'In a tree one node can have many children, forming a hierarchy. Arrays, stacks and queues are linear.' },
        { q: 'Which of the following is a primitive data structure?', o: ['char', 'Linked list', 'Graph', 'Stack'], a: 0, review: 'in-s2',
          why: 'char holds a single basic value and is directly supported by the language and machine.' },
        { q: 'Big-O notation describes:', o: ['A lower bound', 'An upper bound', 'A tight bound', 'The exact running time'], a: 1, review: 'in-s3',
          why: 'f(n) = O(g(n)) means f(n) ≤ c·g(n) for all n ≥ n₀: g bounds f from above.' },
        { q: 'f(n) = 3n³ + 2n² + 5. Which is the tightest correct statement?', o: ['f(n) = Θ(n²)', 'f(n) = Θ(n³)', 'f(n) = Θ(n⁴)', 'f(n) = Θ(1)'], a: 1, review: 'in-s3',
          why: 'The dominant term is 3n³; constants and lower-order terms are dropped.' },
        { q: 'What is the time complexity of:  <code>i = 1; while i &lt; n: i = i * 2</code>', o: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'], a: 1, review: 'in-s3',
          why: 'i doubles each time, so the loop runs about log₂ n times.' },
        { q: 'What is the best-case number of comparisons for linear search in an array of n elements?', o: ['1', 'n/2', 'n', 'log n'], a: 0, review: 'in-s3c',
          why: 'If the key is the first element, one comparison is enough.' },
        { q: 'Which function grows the fastest as n increases?', o: ['n³', 'n log n', '2ⁿ', 'n²'], a: 2, review: 'in-s4',
          why: 'Any exponential function eventually overtakes every polynomial.' },
        { q: 'f(n) = Θ(g(n)) means:', o: ['f = O(g) only', 'f = Ω(g) only', 'f = O(g) and f = Ω(g)', 'f and g are equal for all n'], a: 2, review: 'in-s3',
          why: 'Θ requires both an upper and a lower bound with the same g(n).' },
        { q: 'Which of these is an <b>abstract data type</b> rather than a data structure?', o: ['Stack: push, pop, peek, isEmpty', 'An array with a top index', 'A singly linked list', 'A circular array'], a: 0, review: 'in-s1',
          why: 'An ADT says <i>what</i> operations exist. The other three are ways of <i>building</i> it.' },
        { q: '1000n and n are both O(n). What does this tell you about Big-O?', o: ['It ignores constant factors', 'The two always run equally fast', 'It gives the exact running time', 'n is always larger'], a: 0, review: 'in-s5',
          why: 'Big-O describes growth, not exact time. A 1000× constant is hidden, which is one of the limits of asymptotic analysis.' }
      ]
    },

    apply: {
      type: 'match', mode: 'check', tag: 'Your turn', title: 'The college portal',
      intro: 'Use the code above and what you learned in this lesson.',
      gateMsg: 'Answer every question correctly to finish',
      placeholder: 'Choose…', checkLabel: 'Check my answers',
      doneText: 'Perfect! You can compare two algorithms on paper and pick the right structure for the job.',
      items: [
        { v: 'What is the worst-case time of checking roll numbers one by one?', label: 'Plain scan',
          options: ['O(1)', 'O(log n)', 'O(n)'], a: 'O(n)',
          why: 'In the worst case every roll number is checked.', hint: 'How many checks if the roll number is the last one, or missing?' },
        { v: 'What is the worst-case time of binary search?', label: 'Binary search',
          options: ['O(1)', 'O(log n)', 'O(n)'], a: 'O(log n)',
          why: 'The range halves each time: 11 halvings for 3,000.', hint: 'Look at what the loop does to n.' },
        { v: 'What must be true of the roll numbers for binary search to work?', label: 'Condition',
          options: ['They are sorted', 'They are all even', 'They are fewer than 1,000'], a: 'They are sorted',
          why: 'Binary search decides which half to keep by comparing with the middle, which only works on sorted data.', hint: 'Think of the dictionary in the warm-up.' },
        { v: 'The college grows to 6,000 students. About how many more halvings are needed?', label: 'Double the data',
          options: ['1', '2', '3,000'], a: '1',
          why: 'Doubling n adds just one halving. That is the power of O(log n).', hint: 'What does one extra halving do to 6,000?' },
        { v: 'What is the best case of the plain scan?', label: 'Best case',
          options: ['1 check', 'n / 2 checks', 'n checks'], a: '1 check',
          why: 'If the very first roll number matches, the scan stops at once.', hint: 'What if the roll number is the first one?' },
        { v: 'Which structure would find a student by roll number in O(1) on average?', label: 'Fastest lookup',
          options: ['Hash table (dict)', 'Linked list', 'Stack'], a: 'Hash table (dict)',
          why: 'A hash table jumps straight to the key.', hint: 'Which structure looks up by key?' }
      ]
    }
  },

  /* ---------- teacher explanations ----------
     A sentence is a plain string, or ["sentence", action, action, …].
     Never give away quiz or practice answers here: clues only. */
  explain: {
    'in-home': [
      ['Hello, and welcome to the very first lesson of this course: data structures and complexity.', { wt: 'Today: the FOUNDATIONS 🧱' }],
      'Think of a big wedding hall kitchen. Hundreds of plates, vessels and spices, and every cook must find things quickly.',
      ['If the kitchen is well organised, cooking is fast. If everything is thrown in one heap, even a great cook becomes slow.', { w: 'Organised kitchen → fast cooking 🍛' }],
      'Data structures are the way we organise data inside a computer, so that our programs can work quickly.',
      ['And to say how quickly, we use three symbols: Big O, Omega and Theta.', { b: '#in-home .hero-tags' }],
      ['In this lesson you will learn what data structures are, how they are classified, and how we measure the time and space an algorithm needs.', { b: '#in-home .ov-grid' }],
      ['There are many labs: a classification explorer, a step counter, a bounds explorer and a growth chart.', { c: '#in-home .ov[data-go="in-s3"]' }],
      ['At the end there is a short scored quiz. You need seven out of ten to pass.', { c: '#in-home .ov[data-go="in-quiz"]' }],
      'Use the step buttons at the top, or the Back and Next buttons at the bottom, to move between slides.',
      'On every slide, press Listen to hear me explain it. Let us start with a quick warm-up. Press Next.'
    ],

    'in-warm': [
      ['Here is a small puzzle to warm up your brain.', { wt: 'Warm-up 🧠' }],
      ['Your English teacher asks you to find the meaning of the word punctual, in a printed dictionary of twelve hundred pages.', { b: '#in-warm .mem' }],
      ['The word starts with the letter P. Where is P in this big book?', { c: '#in-warm .mem .c.hl' }],
      'Think about what you would really do, sitting at your desk with the dictionary in your hands.',
      'And think about this: is there something special about the way the words are arranged?',
      ['Choose your answer below. This question is not scored, so take your time, and read the feedback for every option.', { b: '#in-warm .t-opts' }]
    ],

    'in-goals': [
      ['Let us see what you will be able to do by the end of this lesson.', { wt: 'Your goals 🎯' }],
      ['First, you will name the basic operations on a data structure, like searching and sorting.', { h: '#in-goals .t-goal:nth-child(1)' }],
      ['Second, you will classify data structures: primitive, linear or non-linear.', { h: '#in-goals .t-goal:nth-child(2)' }],
      ['Third, you will find the time complexity of simple loops.', { h: '#in-goals .t-goal:nth-child(3)' }],
      ['Time complexity simply means: how does the number of steps grow when the input grows?', { keep: 1 }, { n: 'how do the steps grow\nwhen n grows?', at: '#in-goals .t-goal:nth-child(3)', p: 'tr' }],
      ['Fourth, you will tell the best, worst and average case apart.', { h: '#in-goals .t-goal:nth-child(4)' }],
      ['Fifth, you will order the common growth rates, and sixth, you will choose a suitable data structure for a real task.', { h: '#in-goals .t-goal:nth-child(5)' }, { h: '#in-goals .t-goal:nth-child(6)' }],
      ['Each goal gets a tick when you finish its activity. Let us begin.', { c: '#in-goals .t-goal:nth-child(1) .t-tick' }]
    ],

    'in-s1': [
      ['Let us start with the definition.', { b: '#in-s1 .box.def' }],
      ['A data structure is a particular way of organising, storing and accessing data, so that it can be used efficiently.', { h: '#in-s1 .box.def p' }],
      ['Notice the difference between data and information. Seventy two is just data. Asha scored seventy two in D S A is information.', { u: '#in-s1 > .box.def + p' }],
      ['Why do we need data structures? The first reason is efficiency. Finding one name among ten lakh takes about twenty steps with binary search, but up to ten lakh with a plain scan.', { h: '#in-s1 > h3:nth-of-type(1) + ul li:nth-child(1)' }],
      ['Real problems also have natural shapes. A family tree is a hierarchy, a road map is a network, and the line at a printer is a queue.', { h: '#in-s1 > h3:nth-of-type(1) + ul li:nth-child(2)' }],
      ['This famous book title says it all: algorithms plus data structures equals programs.', { b: '#in-s1 .box.tip' }, { w: 'Algorithms + Data Structures = Programs' }],
      ['There are six basic operations we perform on any data structure.', { b: '#in-s1 > h3:nth-of-type(2) + .grid3' }],
      ['Next, an abstract data type, or A D T. It says what a type can do, but not how it is built.', { u: '#in-s1 > h3:nth-of-type(3)' }],
      'Think of an A T M. You know what it does: withdraw, deposit, check balance. You do not need to know the machine inside. That is an A D T.',
      ['This table shows each A D T, its operations, and the data structures that can build it.', { b: '#in-s1 > h3:nth-of-type(3) + p + .tbl-wrap' }],
      ['Data structures are used everywhere: databases, maps, operating systems and social networks.', { b: '#in-s1 > h3:nth-of-type(4) + .grid3' }],
      ['Below, tap each operation to see an everyday example and one line of Python. Here is traversing.', { hs: 0 }, { b: '#in-s1 .t-hs-detail' }],
      'Now tap the other five yourself.'
    ],

    'in-s2': [
      ['Data structures are classified in several ways. This tree shows the most common classification.', { wt: 'Classification 🌳' }, { b: '#cl-svg' }],
      ['Click any box in the explorer to read about it. Try clicking linear, and then non-linear.', { keep: 1 }, { n: 'click a box!', at: '#cl-svg', p: 'tr' }],
      ['First, primitive versus non-primitive. Primitive types hold a single basic value, like an integer or a character.', { b: '#in-s2 > h3:nth-of-type(1) + .grid2' }],
      ['Second, linear versus non-linear. In a linear structure the elements form one line, like coaches of a train.', { b: '#in-s2 > h3:nth-of-type(2) + .tbl-wrap' }],
      'In a non-linear structure, one element can lead to many others, like the branches of a banyan tree.',
      ['Third, static versus dynamic. A static structure has a fixed size; a dynamic one grows and shrinks while the program runs.', { b: '#in-s2 > h3:nth-of-type(3) + .tbl-wrap' }],
      ['Fourth, homogeneous versus heterogeneous: are all the elements of the same type, or not?', { u: '#in-s2 > h3:nth-of-type(4)' }],
      ['The exam tip: when asked to classify data structures, draw the tree. A neat diagram earns marks.', { b: '#in-s2 .box.exam' }],
      ['Then try the quick check lab. It shows one item at a time; you decide where it belongs.', { b: '#cq-item' }],
      ['Finally, the activity at the bottom. For each item ask: one value, one line, or branches?', { b: '#in-s2 [data-act="cls"] .t-match' }]
    ],

    'in-s3': [
      ['Now we learn how to measure an algorithm.', { wt: 'Measuring algorithms ⏱️' }],
      ['An algorithm is a finite sequence of clear steps that solves a problem. These five properties must all hold.', { b: '#in-s3 > h3:nth-of-type(1) + p + .grid3' }],
      'A recipe for chai is an algorithm: clear steps, a finite number of them, and at the end, a cup of tea.',
      ['Time complexity is the number of basic steps, written as a function of the input size n.', { u: '#in-s3 > h3:nth-of-type(3) + p' }],
      ['The frequency count method counts how many times each line runs. Here, the loop test runs n plus one times, and the body runs n times.', { b: '#in-s3 > h4:nth-of-type(1) + p + .op' }],
      ['Try the step counter lab. Pick a program and a value of n, and compare the formula with the real count.', { c: '#sc-pick' }],
      ['Space complexity is the memory a program needs: a fixed part, plus a part that grows with the input.', { b: '#in-s3 .formula' }],
      ['Then come the asymptotic notations. Big O is an upper bound: f grows no faster than g.', { b: '#in-s3 .notation .mini:nth-child(1)' }],
      ['Omega is a lower bound, and Theta is a tight bound: both above and below.', { b: '#in-s3 .notation .mini:nth-child(2)' }, { b: '#in-s3 .notation .mini:nth-child(3)' }],
      'Think of a bus ticket that says the journey takes at most two hours. That is like Big O. At least one hour is like Omega.',
      ['The worked proofs show how to find the constants c and n naught. Try the bounds explorer, and press suggest to see good values.', { c: '#be-suggest' }],
      ['Now the prediction activity at the bottom. For each piece of code, count how the steps grow with n.', { b: '#in-s3 [data-act="big"] .t-stepper' }]
    ],

    'in-s3c': [
      ['For the same input size, an algorithm can take a different number of steps on different inputs.', { wt: 'Best, average, worst 🎲' }, { b: '#in-s3c > .tbl-wrap' }],
      ['The best case is the luckiest input, the worst case is the unluckiest, and the average case is the expected cost over all inputs.', { w: 'best = luckiest   worst = unluckiest   average = expected' }],
      ['If all inputs are equally likely, the average is simply the sum of the costs divided by the number of inputs.', { b: '#in-s3c > .formula' }],
      ['This recipe gives the method, step by step. Follow it for every exam question.', { b: '#in-s3c .box.def' }],
      ['Worked example one is linear search. Think of searching for your friend in a cinema row, seat by seat.', { b: '#in-s3c > h3:nth-of-type(2) + pre.pseudo' }],
      'If your friend is in the first seat, you are lucky. If your friend is not there at all, you check every seat.',
      ['Insertion sort is interesting: an already sorted input is its best case, and a reverse sorted input is its worst.', { b: '#in-s3c > h3:nth-of-type(4) + pre.pseudo' }],
      ['Try the case analyser. Choose an algorithm and n, and it tries every possible input for you.', { c: '#ca-alg' }],
      ['This table lists the cases of common algorithms. It is very useful for revision.', { b: '#in-s3c > h3:nth-of-type(7) + .tbl-wrap' }],
      ['And do not mix up cases with notations. Best, worst and average are about inputs. O, Omega and Theta are about bounds.', { b: '#in-s3c .box.warn' }],
      ['Now try the activity at the bottom. For each input, ask: is this the luckiest, the unluckiest, or the expected cost?', { b: '#in-s3c [data-act="cases"] .t-match' }]
    ],

    'in-s4': [
      ['How fast do different functions grow? Here is the order, from slowest growing to fastest growing.', { wt: 'Growth rates 📈' }, { b: '#in-s4 .order' }],
      ['Constant, then log n, then n, then n log n, then n squared, and so on, up to n factorial.', { w: '1 < log n < n < n log n < n² < 2ⁿ < n!' }],
      ['The table gives a typical example for each one.', { b: '#in-s4 > h3:nth-of-type(1) + p + .order + .tbl-wrap' }],
      ['Use the growth chart. Switch to the log scale to see all the curves at once, and hover to read the values.', { b: '#gr-chart' }],
      ['Now the real shock. With ten lakh items, an n log n algorithm finishes in a fraction of a second, but a two to the power n algorithm would never finish.', { b: '#in-s4 > h3:nth-of-type(2) + p + .tbl-wrap' }],
      'It is like walking versus taking a flight. A faster pair of shoes will never beat the aeroplane. A faster computer cannot rescue a bad algorithm.',
      ['These rules help you find the complexity of code: drop constants, keep the dominant term, add for sequences, and multiply for nested loops.', { b: '#in-s4 > h3:nth-of-type(3) + .tbl-wrap' }],
      ['This table gives the cost of operations on common data structures. You will meet each of them in this course.', { b: '#in-s4 > h3:nth-of-type(4) + .tbl-wrap' }],
      ['Finally, the time space trade off: we can often buy speed by using more memory.', { b: '#in-s4 > h3:nth-of-type(5) + p + ul' }],
      ['Now try the matching activity. Match each task to its growth rate.', { b: '#in-s4 [data-act="grow"] .t-match' }]
    ],

    'in-s5': [
      ['How do we use all this knowledge? First, to choose the right data structure.', { wt: 'Using this knowledge 🛠️' }, { b: '#in-s5 > h3:nth-of-type(1) + .tbl-wrap' }],
      ['Read the table as a question: if you mostly need to do this, consider that structure, because of this reason.', { h: '#in-s5 > h3:nth-of-type(1) + .tbl-wrap table tr:nth-child(2)' }],
      ['Asymptotic analysis has big advantages. It does not depend on the machine, and it predicts what happens when the data grows.', { b: '#in-s5 > h3:nth-of-type(2) + .grid2' }],
      ['But it has limits too. It ignores constants: one thousand n and n are both O of n.', { b: '#in-s5 > h3:nth-of-type(3) + .grid2 .mini:nth-child(1)' }],
      'For a small class of ten students, even a slow method is quick. Big O matters most when the data is big.',
      ['Next, the common mistakes. The first one is very common: Big O does not mean worst case.', { b: '#in-s5 .box.warn' }],
      ['And the examination points. Read them twice before your exam.', { b: '#in-s5 .box.exam' }],
      ['Now try the activity at the bottom. For each task, look at its shape: by position, last first, first come first served, by key, a hierarchy, or a network.', { b: '#in-s5 [data-act="pick"] .t-match' }]
    ],

    'in-s6': [
      ['Now let us see these ideas in real Python code. There are six programs on this slide.', { wt: 'Complexity in Python 🐍' }, { b: '#in-s6 .tabs' }],
      ['Program one counts the steps of each function, using the frequency count method.', { tab: '#in-s6 .tab-btn[data-pane="in-c1"]' }, { c: '#in-s6 .tab-btn[data-pane="in-c1"]' }],
      ['This line counts the loop test, which runs n plus one times.', { h: '#in-c1 pre', line: 12 }],
      ['And this line counts the body, which runs n times. Together with the first and last steps, the total is two n plus three.', { h: '#in-c1 pre', line: 14 }, { h: '#in-c1 pre', line: 17 }],
      ['Program two counts comparisons in linear search and binary search.', { tab: '#in-s6 .tab-btn[data-pane="in-c2"]' }, { h: '#in-c2 pre', line: [3, 9] }],
      ['These lines try the best case and two worst cases of linear search.', { h: '#in-c2 pre', line: [28, 30] }],
      ['Look at the output. For ten lakh items, binary search needs only about twenty comparisons.', { b: '#in-c2 pre.out' }],
      ['Program three compares the space of an iterative and a recursive sum, and program four checks Big O constants with numbers.', { tab: '#in-s6 .tab-btn[data-pane="in-c3"]' }, { c: '#in-s6 .tab-btn[data-pane="in-c3"]' }],
      ['Use the copy button to paste any program into your own editor. Run it, then change it. That is the best way to learn.', { c: '#in-c3 .copy-btn' }]
    ],

    'in-s7': [
      ['This slide is for practice, like the exercises at the end of a textbook chapter.', { wt: 'Practice time ✍️' }],
      ['Part A has conceptual questions. Answer each one aloud, or on paper, before you open the answer.', { b: '#in-s7 > h3:nth-of-type(1) + details' }],
      ['Part B asks you to find the time complexity. For nested loops, ask how many times the innermost line runs.', { b: '#in-s7 > h3:nth-of-type(2) + .grid2' }],
      ['Part C asks you to predict the output. Trace each loop on paper, and write the value of every variable after each step.', { b: '#in-s7 > h3:nth-of-type(3) + .grid2' }],
      ['Part D is a proof. Find c one, c two and n naught, exactly as in the worked proofs.', { b: '#in-s7 > h3:nth-of-type(4) + p' }, { w: 'find c₁, c₂ and n₀' }],
      ['Part E asks you to classify everyday things. Think about their shape: a line, a hierarchy, or a network?', { b: '#in-s7 > h3:nth-of-type(5) + .tbl-wrap' }],
      ['When you are ready, go to the final quiz with this button, or simply press Next.', { c: '#in-s7 [data-go="in-quiz"]' }]
    ],

    'in-quiz': [
      ['Welcome to the final quiz. There are ten questions, and you need seven correct answers to pass.', { u: '#in-quiz .t-eyebrow' }],
      ['Before you start, let us quickly revise the main ideas, without giving away any answers.', { wt: 'Quick revision 📝' }],
      ['For classification, ask: one value, one line, or branches?', { w: 'one value? one line? branches?' }],
      ['For the notations, remember which one is the upper bound, which is the lower bound, and which is tight.', { w: 'O / Ω / Θ: upper, lower, tight' }],
      ['For a loop, ask how the counter changes: does it add, or does it multiply?', { w: 'i += 1 or i *= 2 ?' }],
      ['And for growth, remember the order of the common functions.', { w: '1 < log n < n < n log n < n² < 2ⁿ' }],
      ['Read every question slowly.', { u: '#in-quiz .t-q:nth-child(1) .t-q-t' }],
      ['Choose one answer for each question, then press Submit answers at the bottom.', { c: '#in-quiz .t-quiz-submit' }],
      'After you submit, you will see the correct answer and a short explanation for every question.',
      'If you do not pass the first time, do not worry. Review the slides it suggests, and try again. All the best!'
    ],

    'in-apply': [
      ['Let us finish with a search you see every day: the college portal.', { wt: 'Complexity in real life 🎓' }],
      ['The portal keeps three thousand roll numbers in sorted order.', { h: '#in-apply-code', line: 1 }],
      ['Checking them one by one needs, in the worst case, three thousand checks.', { h: '#in-apply-code', line: 2 }],
      ['Binary search halves the range again and again. This loop counts the halvings.', { h: '#in-apply-code', line: [4, 6] }],
      ['Compare the two numbers in the output. That is the difference between O of n and O of log n.', { b: '#in-apply pre.out' }],
      ['Now answer the questions below. Think about the warm-up dictionary: it is the same idea.', { b: '#in-apply .t-match' }],
      'Choose all the answers first, then press Check my answers. If something is wrong, read the hint and try again.',
      ['Finally, read the big idea and the key takeaways. They are a perfect summary of this lesson.', { b: '#in-apply .box.exam' }],
      'Well done for finishing the first lesson. Next, you will meet the first real data structure: the array.'
    ]
  }
};
