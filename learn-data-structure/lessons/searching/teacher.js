/* ==========================================================================
   LESSON DATA: Linear and binary search
   Read by assets/teacher/teacher.js. Contains this lesson's slide list,
   learning goals, activities, final quiz and teacher explanations.
   Format: see assets/teacher/README.md
   ========================================================================== */
(window.IDN_TEACH = window.IDN_TEACH || {}).lesson = {
  root: 'dsa-sr',

  /* ---------- slides, in order ---------- */
  slides: [
    { id: 'sr-home',  label: 'Home',             badge: '⌂' },
    { id: 'sr-warm',  label: 'Warm-up',          badge: '★', task: 'warm' },
    { id: 'sr-goals', label: 'Goals',            badge: '🎯' },
    { id: 'sr-s1',    label: 'What is it',       task: 'which' },
    { id: 'sr-s2',    label: 'Concepts & lab',   task: 'halve' },
    { id: 'sr-s3',    label: 'Visualiser',       task: 'trace' },
    { id: 'sr-s4',    label: 'Complexity',       task: 'cx' },
    { id: 'sr-s5',    label: 'Linear vs binary' },
    { id: 'sr-s6',    label: 'Special cases',    task: 'bug' },
    { id: 'sr-s7',    label: 'Python' },
    { id: 'sr-s8',    label: 'Practice' },
    { id: 'sr-quiz',  label: 'Quiz',             badge: '✓', task: 'quiz' },
    { id: 'sr-apply', label: 'Use it',           badge: '→', task: 'apply' }
  ],

  /* ---------- learning goals (tick when the matching activity is done) ---------- */
  goals: [
    { act: 'which', t: 'Choose between <b>linear</b> and <b>binary</b> search for a real situation.', sub: 'Ticks when you match all 6 situations on the “What is it” slide.' },
    { act: 'halve', t: 'Work out the <b>maximum number of comparisons</b> binary search needs.', sub: 'Ticks when you make all 5 predictions on the “Concepts & lab” slide.' },
    { act: 'trace', t: 'Trace binary search with <b>low</b>, <b>high</b> and <b>mid</b>.', sub: 'Ticks when you make all 5 predictions on the “Visualiser” slide.' },
    { act: 'cx',    t: 'State the <b>best, average and worst</b> cases of both searches.', sub: 'Ticks when you match all 6 cases on the “Complexity” slide.' },
    { act: 'bug',   t: 'Spot the <b>common bugs</b> in binary search code.', sub: 'Ticks when you judge all 6 pieces of code on the “Special cases” slide.' }
  ],

  doneText: '🏁 Lesson complete! You have finished every activity on searching. Well done!',

  /* ---------- activities ---------- */
  activities: {

    warm: {
      type: 'warmup', tag: 'Think', title: 'Where is 482193?',
      gateMsg: 'Find the right answer to continue',
      q: 'What is the smartest way to find roll number 482193 in the sorted list?',
      options: [
        { t: 'Start at the first roll number and read every number until you reach it', ok: false,
          why: 'That would work, but you might read more than eighty thousand numbers first. It ignores the fact that the list is in order.' },
        { t: 'Open a page near the middle, see whether 482193 comes before or after it, and keep only that half', ok: true,
          why: 'Correct! Because the numbers are in order, one look at the middle tells you which half to throw away. Doing this again and again is binary search.' },
        { t: 'Open random pages until you are lucky', ok: false,
          why: 'Luck is not a method. You could open the same pages again and again.' }
      ]
    },

    which: {
      type: 'match', tag: 'Practice', title: 'Linear or binary?',
      intro: 'Remember: binary search needs sorted data that you can jump into by index.',
      gateMsg: 'Match all 6 situations to continue',
      options: ['Linear search', 'Binary search'], placeholder: 'Choose…',
      doneText: 'All 6 correct! Sorted data with random access: binary search. Unsorted, tiny, or a linked list: linear search.',
      items: [
        { v: 'Find a word in a printed English dictionary', a: 'Binary search',
          why: 'The words are in alphabetical order, so you can open near the middle and go left or right.', hint: 'Is the data in order?' },
        { v: 'Find a name in an unsorted attendance sheet', a: 'Linear search',
          why: 'Without order, the middle tells you nothing.', hint: 'Is the data in order?' },
        { v: 'Guess my number between 1 and 100', a: 'Binary search',
          why: 'Guess 50, then 25 or 75, and so on: never more than 7 guesses.', hint: 'Each answer is “higher” or “lower”.' },
        { v: 'Find an item in a shopping cart of 5 items', a: 'Linear search',
          why: 'For a tiny unsorted list, a simple scan is fastest to write and fast enough.', hint: 'How small is the list?' },
        { v: 'Find a record among one crore sorted Aadhaar-like IDs', a: 'Binary search',
          why: 'About 24 comparisons instead of up to one crore.', hint: 'How big is the list, and is it sorted?' },
        { v: 'Find a value in a singly linked list', a: 'Linear search',
          why: 'Reaching the middle of a linked list already takes O(n), so binary search gives no benefit.', hint: 'Can you jump to the middle node in one step?' }
      ]
    },

    halve: {
      type: 'predict', tag: 'Predict', title: 'How many comparisons, at most?',
      intro: 'Binary search keeps at most half of the list after each comparison. Worst case: ⌊log₂ n⌋ + 1 comparisons.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['n = 64 elements', 'after 1 comparison: at most 32 left'],
          q: 'How many elements can be left after 3 comparisons?', options: ['16', '8', '4'], a: 1,
          out: ['64 → 32 → 16 → 8'],
          why: 'Halve three times.' },
        { prompt: ['n = 16', '⌊log₂ 16⌋ + 1'],
          q: 'What is the maximum number of comparisons?', options: ['4', '5', '8'], a: 1,
          out: ['log₂ 16 = 4', '4 + 1 = 5 comparisons'],
          why: '16 → 8 → 4 → 2 → 1 is four halvings, plus the last comparison.' },
        { prompt: ['n = 1,000', '2⁹ = 512,  2¹⁰ = 1024'],
          q: 'What is the maximum number of comparisons?', options: ['10', '100', '500'], a: 0,
          out: ['⌊log₂ 1000⌋ = 9', '9 + 1 = 10 comparisons'],
          why: '1000 lies between 2⁹ and 2¹⁰.' },
        { prompt: ['n = 1,000,000', '2²⁰ ≈ 1,048,576'],
          q: 'What is the maximum number of comparisons?', options: ['20', '1,000', '500,000'], a: 0,
          out: ['⌊log₂ 1,000,000⌋ = 19', '19 + 1 = 20 comparisons'],
          why: 'A million is just under 2²⁰. Linear search could need a million comparisons.' },
        { prompt: ['the list doubles: n = 2,000,000'],
          q: 'How many more comparisons does binary search need in the worst case?', options: ['1 more', '20 more', 'twice as many'], a: 0,
          out: ['21 comparisons', 'doubling n adds just one halving step'],
          why: 'That is what O(log n) means: doubling the data adds only one step.' }
      ]
    },

    trace: {
      type: 'predict', tag: 'Predict', title: 'Trace binary search for 72',
      intro: 'A = [5, 12, 18, 23, 31, 39, 47, 56, 64, 72, 88], indexes 0 to 10. Search for key = 72. Use mid = (low + high) // 2.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['low = 0, high = 10'],
          q: 'What is the first mid, and A[mid]?', options: ['mid = 5, A[mid] = 39', 'mid = 6, A[mid] = 47', 'mid = 4, A[mid] = 31'], a: 0,
          out: ['mid = (0 + 10) // 2 = 5', 'A[5] = 39'],
          why: 'Add low and high, then divide by two, rounding down.' },
        { prompt: ['72 > 39'],
          q: 'What changes?', options: ['high = 4', 'low = 6', 'low = 5'], a: 1,
          out: ['the key is in the right half', 'low = mid + 1 = 6'],
          why: 'Never set low = mid: A[mid] is already checked, so move past it.' },
        { prompt: ['low = 6, high = 10'],
          q: 'What is the next mid, and A[mid]?', options: ['mid = 7, A[mid] = 56', 'mid = 8, A[mid] = 64', 'mid = 9, A[mid] = 72'], a: 1,
          out: ['mid = (6 + 10) // 2 = 8', 'A[8] = 64', '72 > 64 → low = 9'],
          why: 'Compute the new mid from the new low.' },
        { prompt: ['low = 9, high = 10'],
          q: 'What is the next mid?', options: ['9', '10', '8'], a: 0,
          out: ['mid = (9 + 10) // 2 = 9', 'A[9] = 72 = key → found at index 9'],
          why: '19 // 2 rounds down to 9.' },
        { prompt: ['found at index 9'],
          q: 'How many comparisons did the whole search take?', options: ['3', '9', '10'], a: 0,
          out: ['39, 64, 72 → 3 comparisons', 'linear search would need 10'],
          why: 'Count the middles that were checked.' }
      ]
    },

    cx: {
      type: 'match', tag: 'Practice', title: 'Best, average, worst',
      intro: 'n is the number of elements. Use the summary table on this slide.',
      gateMsg: 'Match all 6 cases to continue',
      options: ['O(1)', 'O(log n)', 'O(n)'], placeholder: 'Choose…',
      doneText: 'All 6 correct! Both searches can be lucky (O(1)), but in the worst case linear search is O(n) and binary search is O(log n).',
      items: [
        { v: 'Linear search, best case', a: 'O(1)',
          why: 'The key is the very first element.', hint: 'The luckiest case.' },
        { v: 'Linear search, worst case', a: 'O(n)',
          why: 'The key is last or absent: all n elements are compared.', hint: 'The unluckiest case.' },
        { v: 'Linear search, unsuccessful search', a: 'O(n)',
          why: 'You only know the key is absent after checking every element.', hint: 'When can you say “not found”?' },
        { v: 'Binary search, best case', a: 'O(1)',
          why: 'The key is exactly at the first middle.', hint: 'The luckiest case.' },
        { v: 'Binary search, worst case', a: 'O(log n)',
          why: 'At most ⌊log₂ n⌋ + 1 comparisons.', hint: 'The list is halved every time.' },
        { v: 'Extra space of iterative binary search', a: 'O(1)',
          why: 'Only low, high and mid are stored. The recursive version needs O(log n) stack frames.', hint: 'How many variables does the loop use?' }
      ]
    },

    bug: {
      type: 'match', tag: 'Practice', title: 'Bug or no bug?',
      intro: 'Each line describes one piece of search code. Decide what happens. The mistakes on this slide will help.',
      gateMsg: 'Judge all 6 pieces of code to continue',
      options: ['Works correctly', 'Can give a wrong answer', 'Can loop forever'], placeholder: 'Choose…',
      doneText: 'All 6 correct! Most binary search bugs are about the interval: the loop condition and how low and high move.',
      items: [
        { v: '<code>while low &lt;= high</code> … <code>high = mid</code>', a: 'Can loop forever',
          why: 'When low = high = mid, the interval never shrinks.', hint: 'Does the interval always get smaller?' },
        { v: 'Binary search on <code>[42, 7, 91, 15, 63]</code>', a: 'Can give a wrong answer',
          why: 'The data is not sorted, so throwing away a half may throw away the key.', hint: 'What does binary search need?' },
        { v: '<code>while low &lt; high</code> with <code>high = mid − 1</code>', a: 'Can give a wrong answer',
          why: 'When low = high, the last element is never checked.', hint: 'Which interval is never tested?' },
        { v: '<code>mid = low + (high − low) // 2</code>', a: 'Works correctly',
          why: 'It gives the same mid as (low + high) // 2, and avoids overflow in languages like C and Java.', hint: 'Simplify it on paper.' },
        { v: 'Linear search with <code>else: return -1</code> inside the loop', a: 'Can give a wrong answer',
          why: 'It gives up after the first element that does not match.', hint: 'When is it safe to say “not found”?' },
        { v: 'Binary search for 8 in <code>[4, 8, 8, 8, 15]</code>', a: 'Works correctly',
          why: 'Duplicates are fine: it finds one of the 8s. Use the first-occurrence version if you need the first one.', hint: 'Is the list sorted?' }
      ]
    },

    quiz: {
      type: 'quiz', pass: 7,
      questions: [
        { q: 'What is the worst-case time complexity of linear search on n elements?', o: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], a: 2, review: 'sr-s4',
          why: 'In the worst case (key last or absent), every one of the n elements is compared.' },
        { q: 'Which condition must hold before binary search can be applied?', o: ['The array must have even length', 'The array must be sorted', 'The array must have no duplicates', 'The key must be present'], a: 1, review: 'sr-s2',
          why: 'Binary search decides which half to discard by comparing with the middle. That only works if the data is sorted.' },
        { q: 'What is the maximum number of comparisons binary search makes on 1,000 elements?', o: ['10', '100', '500', '1000'], a: 0, review: 'sr-s2',
          why: '⌊log₂ 1000⌋ + 1 = 9 + 1 = 10.' },
        { q: 'What is the average number of comparisons in a successful linear search, if the key is equally likely to be anywhere?', o: ['n', 'n / 2', '(n + 1) / 2', 'log₂ n'], a: 2, review: 'sr-s4',
          why: '(1 + 2 + … + n) / n = (n + 1) / 2.' },
        { q: 'In binary search on A = [5, 12, 18, 23, 31, 39, 47], what is the first mid, and which element is compared first?', o: ['mid = 3, A[mid] = 23', 'mid = 4, A[mid] = 31', 'mid = 2, A[mid] = 18', 'mid = 3, A[mid] = 31'], a: 0, review: 'sr-s3',
          why: 'low = 0, high = 6, mid = 6 // 2 = 3, and A[3] = 23.' },
        { q: 'The recurrence T(n) = T(n/2) + c describes…', o: ['Linear search', 'Binary search', 'Merge sort', 'Sentinel search'], a: 1, review: 'sr-s4',
          why: 'One comparison, then a problem of half the size. It solves to O(log n).' },
        { q: 'Why is binary search inefficient on a singly linked list?', o: ['Linked lists cannot be sorted', 'Reaching the middle node takes O(n) time', 'Linked lists store only integers', 'Recursion is not allowed'], a: 1, review: 'sr-s6',
          why: 'There is no random access: you must walk through the nodes to reach the middle.' },
        { q: 'What is the space complexity of RECURSIVE binary search?', o: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], a: 1, review: 'sr-s4',
          why: 'Each recursive call adds a stack frame, and there are at most ⌊log₂ n⌋ + 1 calls. The iterative version uses O(1).' },
        { q: 'You must search an unsorted list of 1,000 phone numbers just once. What is the best choice?', o: ['Sort it, then binary search', 'Binary search directly', 'Search the middle only', 'Linear search'], a: 3, review: 'sr-s5',
          why: 'Sorting costs about n log n, which is more than one linear scan. Sorting pays off only when you search many times.' },
        { q: 'Standard binary search for 8 in [4, 8, 8, 8, 15] returns which index?', o: ['1', '2', '3', '−1'], a: 1, review: 'sr-s6',
          why: 'low = 0, high = 4, mid = 2, and A[2] = 8: found at once. It returns some occurrence, not necessarily the first.' }
      ]
    },

    apply: {
      type: 'match', mode: 'check', tag: 'Your turn', title: 'The railway enquiry app',
      intro: 'Use the code and the output above. The list <code>trains</code> has 7 sorted train numbers, at indexes 0 to 6.',
      gateMsg: 'Answer every question correctly to finish',
      placeholder: 'Choose…', checkLabel: 'Check my answers',
      doneText: 'Perfect! With 7 sorted trains, binary search never needs more than 3 comparisons, whether the train exists or not.',
      items: [
        { v: 'Which train number is compared first?', label: 'First compared',
          options: ['12001', '12627', '22691'], a: '12627',
          why: 'mid = (0 + 6) // 2 = 3, and trains[3] = 12627.', hint: 'Work out the first mid.' },
        { v: 'At which index is train 12951 found?', label: 'Index of 12951',
          options: ['3', '4', '5'], a: '4',
          why: 'The first output line is (4, 3): index 4.', hint: 'Look at the first output line.' },
        { v: 'How many comparisons did that search take?', label: 'Comparisons',
          options: ['1', '3', '5'], a: '3',
          why: '12627, then 16345, then 12951.', hint: 'The second number in the pair.' },
        { v: 'What does <code>find(trains, 12345)</code> return?', label: 'Missing train',
          options: ['(-1, 3)', '(2, 3)', '(-1, 7)'], a: '(-1, 3)',
          why: 'The train is not in the list, and binary search gives up after only 3 comparisons.', hint: 'Look at the second output line.' },
        { v: 'What is the most comparisons this search can need for 7 trains?', label: 'Worst case',
          options: ['3', '4', '7'], a: '3',
          why: '⌊log₂ 7⌋ + 1 = 2 + 1 = 3.', hint: 'Use ⌊log₂ n⌋ + 1.' },
        { v: 'Why must the train numbers be sorted?', label: 'Why sorted',
          options: ['So the list looks neat', 'So one comparison tells us which half to throw away', 'So Python can index the list'], a: 'So one comparison tells us which half to throw away',
          why: 'Only in a sorted list does “bigger than the middle” mean “in the right half”.', hint: 'Think about what low = mid + 1 assumes.' }
      ]
    }
  },

  /* ---------- teacher explanations ----------
     A sentence is a plain string, or ["sentence", action, action, …].
     Never give away quiz or practice answers here: clues only. */
  explain: {
    'sr-home': [
      ['Hello, and welcome to this lesson on searching.', { wt: 'Today: SEARCHING 🔍' }],
      'Searching means finding out whether a value is in a collection, and where.',
      ['You will learn two classic methods: linear search, and binary search.', { w: 'one by one · or halve each time' }],
      ['The sections cover the ideas, a step-by-step visualiser, complexity, common mistakes and Python code.', { b: '#sr-home .ov-grid' }],
      ['The visualiser lets you race the two searches against each other.', { c: '#sr-home .ov[data-go="sr-s3"]' }],
      ['At the end there is a short scored quiz. You need seven out of ten to pass.', { c: '#sr-home .ov[data-go="sr-quiz"]' }],
      'On every slide, press Listen to hear me explain it, and watch the marks I draw on the screen.',
      'Let us start with a quick warm-up. Press Next.'
    ],

    'sr-warm': [
      ['Here is a puzzle from results day.', { wt: 'Warm-up 🧠' }],
      ['One lakh roll numbers are printed in the newspaper, in increasing order.', { b: '#sr-warm .grid2 .mini:nth-child(1)' }],
      ['You need to find one roll number, as quickly as possible.', { b: '#sr-warm .grid2 .mini:nth-child(2)' }],
      'Think about how you would really do it with the newspaper in your hands.',
      ['Choose your answer below. This question is not scored, so take your time, and read the feedback for every option you try.', { b: '#sr-warm .t-opts' }]
    ],

    'sr-goals': [
      ['Let us see what you will be able to do by the end of this lesson.', { wt: 'Your goals 🎯' }],
      ['First, you will choose the right search for a real situation.', { h: '#sr-goals .t-goal:nth-child(1)' }],
      ['Second, you will work out how many comparisons binary search needs, at most.', { h: '#sr-goals .t-goal:nth-child(2)' }],
      ['Third, you will trace binary search with three markers: low, high and mid.', { h: '#sr-goals .t-goal:nth-child(3)' }],
      ['Low and high mark the part of the list that is still possible.', { keep: 1 }, { n: 'low … high = still possible', at: '#sr-goals .t-goal:nth-child(3)', p: 'tr' }],
      ['Then you will state the complexity of both searches, and spot common bugs.', { h: '#sr-goals .t-goal:nth-child(4)' }, { h: '#sr-goals .t-goal:nth-child(5)' }],
      ['Each goal gets a tick when you finish its activity. Let us begin.', { c: '#sr-goals .t-goal:nth-child(1) .t-tick' }, { n: 'gets a tick ✓', at: '#sr-goals .t-goal:nth-child(1) .t-tick', p: 'right' }]
    ],

    'sr-s1': [
      ['Searching means finding whether a key is present, and where it is.', { wt: 'What is searching? 🔍' }],
      ['The value we look for is the key. A successful search returns its index; an unsuccessful one returns minus one.', { b: '#sr-s1 .sr-def' }],
      ['There are two strategies. Linear search checks every element in turn. Binary search looks at the middle of a sorted list and throws half away.', { b: '#sr-s1 .sr-vs' }],
      ['Look at this sorted list of eleven numbers. We want to find fifty-six.', { b: '#sr-s1 .sr-mini' }],
      ['Linear search needs eight comparisons. Binary search needs only four.', { b: '#sr-s1 .sr-mini + ul' }],
      'For a million elements, the difference is huge: up to a million comparisons, against just twenty.',
      ['You use these ideas every day: dictionaries, databases, even the guess-my-number game.', { b: '#sr-s1 .sr-grid' }],
      ['Now try the matching activity at the bottom. For each situation, ask: is the data sorted?', { b: '#sr-s1 [data-act="which"] .t-match' }]
    ],

    'sr-s2': [
      ['Let us learn the words we will use.', { wt: 'Core concepts 📘' }, { b: '#sr-s2 > h3:nth-of-type(1) + .sr-tbl-wrap' }],
      ['Low and high mark the current interval, and mid is the middle index.', { h: '#sr-s2 > h3:nth-of-type(1) + .sr-tbl-wrap tr:nth-child(4)' }, { h: '#sr-s2 > h3:nth-of-type(1) + .sr-tbl-wrap tr:nth-child(5)' }],
      ['Linear search needs nothing special. Binary search needs sorted data and random access to the middle.', { b: '#sr-s2 .sr-two' }],
      ['Why log n? After each comparison at most half the list is left, so after k steps, n divided by two to the k is one.', { b: '#sr-s2 .sr-formula' }, { w: 'n → n/2 → n/4 → … → 1' }],
      'It is like folding a newspaper in half again and again. After about thirty folds, a billion pages would be down to one.',
      ['This table shows it: a billion elements need only thirty comparisons.', { b: '#sr-s2 .sr-formula + p + .sr-tbl-wrap' }],
      ['Play the guess-the-number game in this lab. Try to win with as few guesses as possible.', { b: '#sr-lab' }, { c: '#sr-g-in' }],
      ['Then try the prediction activity at the bottom.', { b: '#sr-s2 [data-act="halve"] .t-stepper' }]
    ],

    'sr-s3': [
      ['First, linear search: start at index zero, compare, and move on until you find the key or reach the end.', { wt: 'Both searches, step by step 👣' }, { b: '#sr-s3 > h3:nth-of-type(1) + h4 + ol' }],
      ['Here is its pseudocode: a single loop.', { b: '#sr-s3 .sr-pseudo' }],
      ['These two tables trace it: five comparisons to find five, and all seven to say forty is not there.', { b: '#sr-s3 .sr-two' }],
      ['Now binary search. Set low and high, compute mid, and keep only the half that can contain the key.', { b: '#sr-s3 > h3:nth-of-type(2) + h4 + ol' }],
      ['This is the iterative version.', { b: '#sr-s3 > h4:nth-of-type(5) + .sr-pseudo' }],
      ['Follow this trace for fifty-six, row by row: low, high, mid, and the decision.', { b: '#sr-s3 > h4:nth-of-type(7) + p + .sr-tbl-wrap' }],
      'It is like finding a page in a thick book: open it in the middle, then go left or right.',
      ['Now use the visualiser. Choose an algorithm, then press Step to watch each comparison.', { b: '#sr-viz' }, { c: '#sr-v-algo' }, { c: '#sr-v-step' }],
      ['Then try the prediction activity at the bottom. Write low, high and mid on paper as you go.', { b: '#sr-s3 [data-act="trace"] .t-stepper' }]
    ],

    'sr-s4': [
      ['How fast is linear search? Best case one comparison, worst case n.', { wt: 'Complexity ⏱️' }, { b: '#sr-s4 > h3:nth-of-type(1) + ul' }],
      ['On average, if the key is equally likely to be anywhere, it takes n plus one, over two comparisons.', { b: '#sr-s4 > h3:nth-of-type(1) + ul + .sr-formula' }],
      ['For binary search, each comparison halves the problem. This recurrence solves to log n.', { b: '#sr-s4 > h3:nth-of-type(2) + p + .sr-formula' }],
      ['These are real measured counts. Notice how slowly the binary columns grow.', { b: '#sr-s4 > h3:nth-of-type(3) + p + .sr-tbl-wrap' }],
      'Ten times more data means ten times more work for linear search, but only about three more steps for binary search.',
      ['This summary table is perfect for your revision notes.', { b: '#sr-s4 > h3:nth-of-type(4) + .sr-tbl-wrap' }],
      ['Now try the matching activity at the bottom.', { b: '#sr-s4 [data-act="cx"] .t-match' }]
    ],

    'sr-s5': [
      ['Let us compare the two searches point by point.', { wt: 'Linear vs binary ⚖️' }, { b: '#sr-s5 > h3:nth-of-type(1) + .sr-tbl-wrap' }],
      ['The biggest difference: binary search needs sorted data.', { h: '#sr-s5 > h3:nth-of-type(1) + .sr-tbl-wrap tr:nth-child(3)' }],
      ['And it needs random access, so it works on arrays, not on linked lists.', { h: '#sr-s5 > h3:nth-of-type(1) + .sr-tbl-wrap tr:nth-child(4)' }],
      ['They also have things in common.', { b: '#sr-s5 > h3:nth-of-type(2) + ul' }],
      'But sorting is not free. If you search only once, sorting first can cost more than a simple scan.',
      ['Use this calculator. Choose the size of the list and how many searches you will do, and see which plan wins.', { b: '#sr-be' }, { c: '#sr-be-n' }],
      ['And here is a trick to remember the names.', { b: '#sr-s5 .sr-tip' }]
    ],

    'sr-s6': [
      ['Let us look at special cases.', { wt: 'Special cases & bugs 🐞' }, { b: '#sr-s6 > h3:nth-of-type(1) + .sr-tbl-wrap' }],
      ['The most dangerous one: binary search on unsorted data gives wrong answers, without any error message.', { h: '#sr-s6 > h3:nth-of-type(1) + .sr-tbl-wrap tr:nth-child(6)' }],
      ['Here are the advantages and disadvantages of each search.', { b: '#sr-s6 .sr-two' }],
      ['Now five common mistakes. The first: running binary search on unsorted data.', { b: '#sr-s6 > h3:nth-of-type(3) + .sr-warn' }],
      ['The second: writing low equals mid, or high equals mid. The interval may stop shrinking.', { b: '#sr-s6 > h3:nth-of-type(3) + .sr-warn + .sr-warn' }],
      'Think of a cricket umpire who keeps saying “maybe” instead of “out” or “not out”. The match would never end.',
      ['Read these exam points carefully.', { b: '#sr-s6 .sr-exam' }],
      ['Now try the activity at the bottom. For each piece of code, imagine running it on a small list.', { b: '#sr-s6 [data-act="bug"] .t-match' }]
    ],

    'sr-s7': [
      ['Now the Python code. There are four complete programs.', { wt: 'Python 🐍' }, { b: '#sr-s7 .sr-tabs' }],
      ['The first is linear search.', { b: '#sr-p1' }],
      ['The second is binary search, both iterative and recursive.', { tab: '#sr-s7 .sr-tab[data-pane="sr-p2"]' }, { b: '#sr-p2' }],
      ['The third handles duplicates, and shows Python’s bisect module.', { tab: '#sr-s7 .sr-tab[data-pane="sr-p3"]' }, { b: '#sr-p3' }],
      'In real Python programs, use bisect. It is tested and fast.',
      ['The fourth counts comparisons for both searches, so you can check the theory yourself.', { tab: '#sr-s7 .sr-tab[data-pane="sr-p4"]' }, { b: '#sr-p4' }],
      ['Copy any program and run it on your own computer.', { tab: '#sr-s7 .sr-tab[data-pane="sr-p1"]' }]
    ],

    'sr-s8': [
      ['Time to practise. Try each question yourself, then open the answer.', { wt: 'Practice 💪' }, { b: '#sr-s8 > h3:nth-of-type(1) + details' }],
      ['This one asks you to trace binary search. Write a table with low, high, mid and the decision.', { b: '#sr-s8 > h3:nth-of-type(2) + p' }],
      ['Here, predict what the program prints before you open the answer.', { b: '#sr-s8 > h3:nth-of-type(3) + .sr-code' }],
      ['These programming exercises are great practice for exams and interviews.', { b: '#sr-s8 > h3:nth-of-type(5) + ol' }],
      ['The scored quiz has its own slide. Press this button, or Next, when you are ready.', { c: '#sr-s8 [data-go="sr-quiz"]' }]
    ],

    'sr-quiz': [
      ['Welcome to the final quiz. There are ten questions, and you need seven correct answers to pass.', { u: '#sr-quiz .t-eyebrow' }],
      ['Before you start, let us quickly revise the main ideas, without giving away any answers.', { wt: 'Quick revision 📝' }],
      ['Linear search checks one element at a time.', { w: 'linear: one by one' }],
      ['Binary search needs sorted data, and halves the interval every step.', { w: 'binary: sorted + halve' }],
      ['Use the formula for the maximum number of comparisons.', { w: '⌊log₂ n⌋ + 1' }],
      ['Read every question slowly, and trace on paper when you need to.', { u: '#sr-quiz .t-q:nth-child(1) .t-q-t' }],
      ['Choose one answer for each question, then press Submit answers at the bottom.', { c: '#sr-quiz .t-quiz-submit' }],
      'After you submit, you will see the correct answer and a short explanation for every question.',
      'If you do not pass the first time, do not worry. Review the slides it suggests, and try again. All the best!'
    ],

    'sr-apply': [
      ['Let us look at a railway enquiry app.', { wt: 'Searching at the station 🚆' }],
      ['The train numbers are kept in a sorted list.', { h: '#sr-apply-code', line: [1, 1] }],
      ['The find function is a binary search that also counts its steps.', { h: '#sr-apply-code', line: [2, 13] }, { n: 'steps = comparisons', at: '#sr-apply-code', p: 'tr' }],
      ['It searches for one train that exists, and one that does not.', { h: '#sr-apply-code', line: [14, 15] }, { b: '#sr-apply pre.out' }],
      ['Now answer the questions below. Trace low, high and mid on paper if you need to.', { b: '#sr-apply .t-match' }],
      'Choose all the answers first, then press Check my answers. If something is wrong, read the hint and try again.',
      ['Finally, read the big idea and the key takeaways. They are a perfect summary for your revision notes.', { b: '#sr-apply .box.exam' }],
      'Well done for finishing this lesson. Next time you look up a train, remember: binary search is helping you!'
    ]
  }
};
