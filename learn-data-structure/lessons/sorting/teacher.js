/* ==========================================================================
   LESSON DATA: Sorting algorithms
   Read by assets/teacher/teacher.js. Contains this lesson's slide list,
   learning goals, activities, final quiz and teacher explanations.
   Format: see assets/teacher/README.md
   ========================================================================== */
(window.IDN_TEACH = window.IDN_TEACH || {}).lesson = {
  root: 'dsa-so',

  /* ---------- slides, in order ---------- */
  slides: [
    { id: 'so-home',  label: 'Home',         badge: '⌂' },
    { id: 'so-warm',  label: 'Warm-up',      badge: '★', task: 'warm' },
    { id: 'so-goals', label: 'Goals',        badge: '🎯' },
    { id: 'so-s1',    label: 'Introduction', task: 'terms' },
    { id: 'so-s2',    label: 'Playground' },
    { id: 'so-s3',    label: 'Bubble',       task: 'bubble' },
    { id: 'so-s4',    label: 'Selection',    task: 'select' },
    { id: 'so-s5',    label: 'Insertion' },
    { id: 'so-s6',    label: 'Quick',        task: 'part' },
    { id: 'so-s7',    label: 'Merge',        task: 'merge' },
    { id: 'so-s8',    label: 'Comparison',   task: 'cx' },
    { id: 'so-s9',    label: 'Practice' },
    { id: 'so-s10',   label: 'Outcomes' },
    { id: 'so-quiz',  label: 'Quiz',         badge: '✓', task: 'quiz' },
    { id: 'so-apply', label: 'Use it',       badge: '→', task: 'apply' }
  ],

  /* ---------- learning goals (tick when the matching activity is done) ---------- */
  goals: [
    { act: 'terms',  t: 'Use the words of sorting: <b>stable</b>, <b>in-place</b>, internal and external.', sub: 'Ticks when you match all 6 statements on the “Introduction” slide.' },
    { act: 'bubble', t: 'Trace <b>bubble sort</b>, pass by pass.', sub: 'Ticks when you make all 5 predictions on the “Bubble” slide.' },
    { act: 'select', t: 'Trace <b>selection sort</b> and count its comparisons.', sub: 'Ticks when you make all 5 predictions on the “Selection” slide.' },
    { act: 'part',   t: 'Partition an array around a <b>pivot</b> for quick sort.', sub: 'Ticks when you make all 5 predictions on the “Quick” slide.' },
    { act: 'merge',  t: '<b>Merge</b> two sorted halves.', sub: 'Ticks when you make all 5 predictions on the “Merge” slide.' },
    { act: 'cx',     t: 'Compare the <b>time complexity</b> of all five algorithms.', sub: 'Ticks when you match all 6 cases on the “Comparison” slide.' }
  ],

  doneText: '🏁 Lesson complete! You have finished every activity on sorting. Well done!',

  /* ---------- activities ---------- */
  activities: {

    warm: {
      type: 'warmup', tag: 'Think', title: 'Which sheet is sure to be in place?',
      gateMsg: 'Find the right answer to continue',
      q: 'After one walk from left to right, which mark is sure to be at the right end?',
      options: [
        { t: '10, because it was already at the end', ok: false,
          why: 'Watch the 82: every time it is compared with its right neighbour, it is bigger, so it is swapped further right. It will push 10 out of the last place.' },
        { t: '82, the highest mark', ok: true,
          why: 'Correct! The biggest mark wins every comparison it takes part in, so it is carried all the way to the end. This is the idea of bubble sort: the largest value “bubbles up” in each pass.' },
        { t: '3, the lowest mark', ok: false,
          why: 'The lowest mark moves only one step to the left in each walk, so it does not reach its place quickly. And its place is at the left end, not the right.' }
      ]
    },

    terms: {
      type: 'match', tag: 'Practice', title: 'Name the idea',
      intro: 'Each statement describes one idea from this slide.',
      gateMsg: 'Match all 6 statements to continue',
      options: ['Stable', 'In-place', 'Internal sorting', 'External sorting', 'Descending order'], placeholder: 'Choose…',
      doneText: 'All 6 correct! You now know the words used in the rest of this lesson.',
      items: [
        { v: 'Asha and Ravi both scored 80; after sorting by marks, Asha still comes before Ravi', a: 'Stable',
          why: 'Equal keys keep their original order.', hint: 'Look at the table of names and marks.' },
        { v: 'The sort uses only a constant amount of extra memory', a: 'In-place',
          why: 'It rearranges the original array itself.', hint: 'No second array is needed.' },
        { v: 'All the data fits in RAM while it is sorted', a: 'Internal sorting',
          why: 'Everything is in main memory.', hint: 'Where is the data kept?' },
        { v: 'The data is too large for RAM, so it is sorted in chunks on disk', a: 'External sorting',
          why: 'Parts are loaded, sorted and merged.', hint: 'Where is the data kept?' },
        { v: '<code>82, 43, 38, 27, 10, 9, 3</code>', a: 'Descending order',
          why: 'Largest first: each element is ≥ the next.', hint: 'Which end is the biggest value at?' },
        { v: 'Merge sort keeps equal keys in their original order', a: 'Stable',
          why: 'On a tie it takes from the left half first.', hint: 'It is about equal keys.' }
      ]
    },

    bubble: {
      type: 'predict', tag: 'Predict', title: 'Trace bubble sort',
      intro: 'A = [38, 27, 43, 3, 9, 82, 10], ascending. Compare a[j] and a[j + 1], and swap if a[j] is larger.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['pass 1, j = 0', 'compare 38 and 27'],
          q: 'What happens?', options: ['No swap', 'Swap: [27, 38, …]', 'Stop the pass'], a: 1,
          out: ['38 > 27 → swap', '[27, 38, 43, 3, 9, 82, 10]'],
          why: 'The left value is larger, so they change places.' },
        { prompt: ['finish pass 1'],
          q: 'Which value is fixed at the end after pass 1?', options: ['10', '43', '82'], a: 2,
          out: ['[27, 38, 3, 9, 43, 10, 82]', '82 is in its final place'],
          why: 'The largest value is carried to the end in the first pass.' },
        { prompt: ['pass 1 swaps: 38↔27, 43↔3, 43↔9, 82↔10'],
          q: 'How many swaps did pass 1 make?', options: ['3', '4', '6'], a: 1,
          out: ['4 swaps, 6 comparisons'],
          why: 'Count the pairs that were out of order.' },
        { prompt: ['pass 2 on n = 7', 'inner loop: j from 0 to n − 2 − p'],
          q: 'How many comparisons does pass 2 make?', options: ['6', '5', '4'], a: 1,
          out: ['7 − 1 − 1 = 5 comparisons', 'the last place is already fixed'],
          why: 'Each pass compares one pair fewer, because one more value is fixed at the end.' },
        { prompt: ['bubble sort with the swapped flag', 'input already sorted: [3, 9, 10, 27]'],
          q: 'How many passes does it make?', options: ['1', '3', '4'], a: 0,
          out: ['pass 1: 3 comparisons, 0 swaps → stop', 'best case O(n)'],
          why: 'A pass with no swaps proves the array is sorted, so the loop stops early.' }
      ]
    },

    select: {
      type: 'predict', tag: 'Predict', title: 'Trace selection sort',
      intro: 'A = [38, 27, 43, 3, 9, 82, 10], ascending. In each pass, find the minimum of the unsorted part and swap it to the front of that part.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['pass 1: i = 0', 'unsorted part: [38, 27, 43, 3, 9, 82, 10]'],
          q: 'What is the minimum?', options: ['27', '3', '9'], a: 1,
          out: ['minimum = 3 at index 3'],
          why: 'Scan the whole unsorted part, remembering the smallest so far.' },
        { prompt: ['swap a[0] and a[3]'],
          q: 'What is the array after pass 1?', options: ['[3, 27, 43, 38, 9, 82, 10]', '[3, 38, 27, 43, 9, 82, 10]', '[27, 38, 3, 9, 43, 10, 82]'], a: 0,
          out: ['[3 | 27, 43, 38, 9, 82, 10]'],
          why: 'Only two values change places: 38 and 3.' },
        { prompt: ['pass 2: i = 1', 'unsorted part: [27, 43, 38, 9, 82, 10]'],
          q: 'What is the minimum now?', options: ['9', '10', '27'], a: 0,
          out: ['minimum = 9 → swap with 27', '[3, 9 | 43, 38, 27, 82, 10]'],
          why: 'The sorted part grows by one value from the left.' },
        { prompt: ['n = 7', 'comparisons = (n − 1) + (n − 2) + … + 1'],
          q: 'How many comparisons in total?', options: ['21', '42', '7'], a: 0,
          out: ['6 + 5 + 4 + 3 + 2 + 1 = 21 = n(n − 1)/2'],
          why: 'Selection sort always makes this many comparisons, whatever the input.' },
        { prompt: ['n = 7'],
          q: 'What is the most swaps selection sort can make?', options: ['6', '21', '7'], a: 0,
          out: ['at most one swap per pass', 'n − 1 = 6 swaps'],
          why: 'This is why selection sort is useful when writing to memory is expensive.' }
      ]
    },

    part: {
      type: 'predict', tag: 'Predict', title: 'Lomuto partition',
      intro: 'A = [38, 27, 43, 3, 9, 82, 10]. Pivot = the last element. i marks the end of the “≤ pivot” part and starts at −1.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['quick_sort(0, 6)'],
          q: 'Which value is the pivot?', options: ['38', '10', '82'], a: 1,
          out: ['pivot = a[6] = 10'],
          why: 'This lesson always uses the last element as the pivot.' },
        { prompt: ['j = 0, 1, 2: 38, 27, 43 are all > 10', 'j = 3: a[3] = 3'],
          q: 'What happens at j = 3?', options: ['Nothing', 'i becomes 0 and a[0] ↔ a[3]', 'The pivot moves'], a: 1,
          out: ['3 ≤ 10 → i = 0, swap a[0] and a[3]', '[3, 27, 43, 38, 9, 82, 10]'],
          why: 'A value ≤ pivot joins the left part, so i grows by one and the value is swapped in.' },
        { prompt: ['j = 4: a[4] = 9'],
          q: 'What is the array after this step?', options: ['[3, 9, 43, 38, 27, 82, 10]', '[3, 27, 9, 38, 43, 82, 10]', '[9, 3, 43, 38, 27, 82, 10]'], a: 0,
          out: ['9 ≤ 10 → i = 1, swap a[1] and a[4]'],
          why: 'Same rule: i moves to 1, and 9 swaps with 27.' },
        { prompt: ['j = 5: 82 > 10', 'finally swap a[i + 1] with the pivot'],
          q: 'At which index does the pivot end up?', options: ['1', '2', '6'], a: 1,
          out: ['i + 1 = 2', '[3, 9, 10, 38, 27, 82, 43]'],
          why: 'Two values are ≤ 10, so the pivot goes right after them.' },
        { prompt: ['pivot fixed at index 2'],
          q: 'Which calls come next?', options: ['quick_sort(0, 1) and quick_sort(3, 6)', 'quick_sort(0, 2) and quick_sort(2, 6)', 'merge(0, 6)'], a: 0,
          out: ['left part [3, 9] and right part [38, 27, 82, 43]', 'the pivot itself is never moved again'],
          why: 'The pivot is in its final place, so both sides leave it out.' }
      ]
    },

    merge: {
      type: 'predict', tag: 'Predict', title: 'The final merge',
      intro: 'Merge the sorted halves L = [3, 27, 38, 43] and R = [9, 10, 82]. Compare the front of each half and take the smaller.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['L = [3, 27, 38, 43]', 'R = [9, 10, 82]'],
          q: 'Which value is taken first?', options: ['3', '9', '27'], a: 0,
          out: ['3 vs 9 → take 3', 'result = [3]'],
          why: 'Only the fronts of the two halves are compared.' },
        { prompt: ['L front = 27, R front = 9'],
          q: 'Which value is taken next?', options: ['27', '9', '10'], a: 1,
          out: ['27 vs 9 → take 9', 'result = [3, 9]'],
          why: '9 is smaller, so it comes from the right half.' },
        { prompt: ['result = [3, 9, 10]', 'L front = 27, R front = 82'],
          q: 'Which value is taken next?', options: ['82', '27', '38'], a: 1,
          out: ['27 vs 82 → take 27', 'then 38 and 43 also beat 82'],
          why: 'The left half keeps winning while its values are smaller than 82.' },
        { prompt: ['result = [3, 9, 10, 27, 38, 43]', 'L is empty, R = [82]'],
          q: 'What happens to 82?', options: ['It is compared again', 'It is copied to the end without a comparison', 'It is dropped'], a: 1,
          out: ['[3, 9, 10, 27, 38, 43, 82]'],
          why: 'When one half runs out, the rest of the other half is already sorted and is copied over.' },
        { prompt: ['3-9, 27-9, 27-10, 27-82, 38-82, 43-82'],
          q: 'How many comparisons did this merge make?', options: ['6', '7', '4'], a: 0,
          out: ['6 comparisons for 7 values'],
          why: 'A merge of n values needs at most n − 1 comparisons.' }
      ]
    },

    cx: {
      type: 'match', tag: 'Practice', title: 'How fast is it?',
      intro: 'Use the theoretical comparison table on this slide.',
      gateMsg: 'Match all 6 cases to continue',
      options: ['O(n)', 'O(n log n)', 'O(n²)'], placeholder: 'Choose…',
      doneText: 'All 6 correct! Remember the two surprises: insertion sort is O(n) on sorted input, and quick sort is O(n²) on it.',
      items: [
        { v: 'Bubble sort with the swapped flag, best case', a: 'O(n)',
          why: 'One pass with no swaps, then it stops.', hint: 'The input is already sorted.' },
        { v: 'Selection sort, best case', a: 'O(n²)',
          why: 'It always scans the whole unsorted part.', hint: 'Does it ever stop early?' },
        { v: 'Insertion sort, best case', a: 'O(n)',
          why: 'Each key is compared once and never moves.', hint: 'The input is already sorted.' },
        { v: 'Quick sort with the last element as pivot, worst case', a: 'O(n²)',
          why: 'On sorted input the pivot is always the largest, so the partitions are n − 1 and 0.', hint: 'Think of a sorted array.' },
        { v: 'Quick sort, average case', a: 'O(n log n)',
          why: 'Balanced partitions give about log n levels of n work each.', hint: 'Random input.' },
        { v: 'Merge sort, worst case', a: 'O(n log n)',
          why: 'It always splits exactly in half.', hint: 'Merge sort has no bad input.' }
      ]
    },

    quiz: {
      type: 'quiz', pass: 7,
      questions: [
        { q: 'Which of these sorting algorithms is <b>stable</b>?', o: ['Selection Sort', 'Quick Sort (Lomuto)', 'Merge Sort', 'None of these'], a: 2, review: 'so-s7',
          why: 'Merge Sort takes from the left half on ties (<code>&lt;=</code>), so equal keys keep their order. Selection Sort and Quick Sort use long-distance swaps, which can reorder equal keys.' },
        { q: 'What is the best-case time complexity of Bubble Sort <b>with</b> the <code>swapped</code> flag?', o: ['O(1)', 'O(n)', 'O(n log n)', 'O(n²)'], a: 1, review: 'so-s3',
          why: 'On sorted input, the first pass makes n − 1 comparisons and no swaps, and then the loop stops.' },
        { q: 'How many comparisons does Selection Sort make for n = 10 elements?', o: ['45', '9', '55', '100'], a: 0, review: 'so-s4',
          why: 'Always n(n − 1)/2 = 10 × 9 / 2 = 45, whatever the input.' },
        { q: 'The number of shifts made by Insertion Sort is equal to:', o: ['n − 1', 'n log n', 'the number of passes', 'the number of inversions in the input'], a: 3, review: 'so-s5',
          why: 'Each shift removes exactly one inversion (a pair i < j with a[i] > a[j]).' },
        { q: 'Quick Sort with the <b>last element</b> as pivot shows its worst case on:', o: ['a random array', 'an array where all elements are distinct', 'an already sorted array', 'an array of size 2'], a: 2, review: 'so-s6',
          why: 'On sorted input the pivot is always the maximum, so the partitions have sizes n − 1 and 0, which gives O(n²).' },
        { q: 'What is the auxiliary space complexity of (array-based) Merge Sort?', o: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], a: 2, review: 'so-s7',
          why: 'The temporary left and right arrays hold up to n elements. The O(log n) stack does not change the total.' },
        { q: 'Bubble Sort (ascending) on [5, 1, 4, 2, 8]. What is the array after pass 1?', o: ['[1, 5, 4, 2, 8]', '[1, 2, 4, 5, 8]', '[1, 4, 5, 2, 8]', '[1, 4, 2, 5, 8]'], a: 3, review: 'so-s3',
          why: '5 is carried right: swap with 1, swap with 4, swap with 2; 5 < 8 so no swap. Result: [1, 4, 2, 5, 8].' },
        { q: 'Lomuto partition (pivot = last element) on [7, 2, 9, 4, 5]. What is the final index of the pivot?', o: ['1', '2', '3', '4'], a: 1, review: 'so-s6',
          why: 'Two elements (2 and 4) are ≤ 5, so the pivot lands at index 2.' },
        { q: 'Which algorithm performs <b>at most n − 1 swaps</b>?', o: ['Bubble Sort', 'Insertion Sort', 'Selection Sort', 'Quick Sort'], a: 2, review: 'so-s4',
          why: 'Selection Sort makes at most one swap per pass, and there are n − 1 passes.' },
        { q: 'What is the average-case <b>recursion stack</b> space of Quick Sort?', o: ['O(log n)', 'O(1)', 'O(n)', 'O(n log n)'], a: 0, review: 'so-s6',
          why: 'With balanced partitions the recursion depth is about log₂ n. The worst case is O(n).' }
      ]
    },

    apply: {
      type: 'match', mode: 'check', tag: 'Your turn', title: 'The points table',
      intro: 'Use the code and the output above. <code>reverse=True</code> puts the highest first, and Python keeps equal keys in their original order.',
      gateMsg: 'Answer every question correctly to finish',
      placeholder: 'Choose…', checkLabel: 'Check my answers',
      doneText: 'Perfect! A stable sort lets you trust the order of equal keys, and a tuple key breaks ties for you.',
      items: [
        { v: 'Which team tops the table?', label: 'Top team',
          options: ['Chennai', 'Kolkata', 'Gujarat'], a: 'Kolkata',
          why: 'Kolkata has 18 points, the most.', hint: 'Look at the first name in either output line.' },
        { v: 'In the first list, why does Chennai come before Bengaluru?', label: 'Chennai first',
          options: ['Its net run rate is higher', 'The sort is stable, and Chennai came first in the input', 'Alphabetical order'], a: 'The sort is stable, and Chennai came first in the input',
          why: 'The first sort looks only at points. Both have 16, so the original order is kept.', hint: 'Which key does the first sort use?' },
        { v: 'In the second table, which team is fourth?', label: 'Fourth',
          options: ['Mumbai', 'Gujarat', 'Bengaluru'], a: 'Gujarat',
          why: 'Mumbai and Gujarat both have 14 points, and Gujarat’s NRR 0.65 is higher.', hint: 'Look at the second output line.' },
        { v: 'What does the key <code>(t[1], t[2])</code> do?', label: 'Tuple key',
          options: ['Sorts by points, then breaks ties by NRR', 'Sorts by NRR only', 'Sorts by name'], a: 'Sorts by points, then breaks ties by NRR',
          why: 'Tuples are compared item by item.', hint: 'Which item is compared first?' },
        { v: 'How long does <code>sorted()</code> take for n teams?', label: 'Time',
          options: ['O(n)', 'O(n log n)', 'O(n²)'], a: 'O(n log n)',
          why: 'Python’s sort is a merge-based O(n log n) algorithm.', hint: 'It is a fast, general-purpose sort.' },
        { v: 'If an unstable sort such as selection sort sorted by points only, could Bengaluru come before Chennai?', label: 'Unstable sort',
          options: ['Yes', 'No'], a: 'Yes',
          why: 'An unstable sort may change the order of equal keys.', hint: 'What does unstable mean?' }
      ]
    }
  },

  /* ---------- teacher explanations ----------
     A sentence is a plain string, or ["sentence", action, action, …].
     Never give away quiz or practice answers here: clues only. */
  explain: {
    'so-home': [
      ['Hello, and welcome to this lesson on sorting.', { wt: 'Today: SORTING 📊' }],
      'Sorting means putting data in order, for example from the smallest value to the largest.',
      ['You will learn five algorithms: bubble, selection, insertion, quick and merge sort.', { b: '#so-home .ov-grid' }],
      ['There is a playground where all five run on the same array.', { c: '#so-home .ov[data-go="so-s2"]' }],
      ['At the end there is a short scored quiz. You need seven out of ten to pass.', { c: '#so-home .ov[data-go="so-quiz"]' }],
      'On every slide, press Listen to hear me explain it, and watch the marks I draw on the screen.',
      'Let us start with a quick warm-up. Press Next.'
    ],

    'so-warm': [
      ['Here is a puzzle with exam answer sheets.', { wt: 'Warm-up 🧠' }],
      'Seven sheets are on the table, and they must be arranged from the lowest mark to the highest.',
      ['Kavya has an idea: compare neighbours, and swap them if they are in the wrong order.', { b: '#so-warm .grid2 .mini:nth-child(1)' }],
      'Imagine her walking once from the left end to the right end.',
      ['Choose your answer below. This question is not scored, so take your time, and read the feedback for every option you try.', { b: '#so-warm .t-opts' }]
    ],

    'so-goals': [
      ['Let us see what you will be able to do by the end of this lesson.', { wt: 'Your goals 🎯' }],
      ['First, you will learn the words of sorting, such as stable and in-place.', { h: '#so-goals .t-goal:nth-child(1)' }],
      ['Then you will trace four algorithms, step by step: bubble, selection, quick and merge sort.', { h: '#so-goals .t-goal:nth-child(2)' }, { h: '#so-goals .t-goal:nth-child(3)' }, { h: '#so-goals .t-goal:nth-child(4)' }, { h: '#so-goals .t-goal:nth-child(5)' }],
      ['To trace means to write down the array after every step, as the computer would.', { keep: 1 }, { n: 'trace = follow every step', at: '#so-goals .t-goal:nth-child(2)', p: 'tr' }],
      ['Finally, you will compare how fast all five algorithms are.', { h: '#so-goals .t-goal:nth-child(6)' }],
      ['Each goal gets a tick when you finish its activity. Let us begin.', { c: '#so-goals .t-goal:nth-child(1) .t-tick' }, { n: 'gets a tick ✓', at: '#so-goals .t-goal:nth-child(1) .t-tick', p: 'right' }]
    ],

    'so-s1': [
      ['Every example in this lesson uses the same array of seven numbers. That makes the algorithms easy to compare.', { wt: 'Introduction 📚' }, { b: '#so-s1 .note' }],
      ['Sorting is needed for fast searching, easy processing and readable reports.', { b: '#so-s1 > h3:nth-of-type(2) + ul' }],
      ['Ascending means smallest first. Descending means largest first.', { b: '#so-s1 > h3:nth-of-type(3) + .a-grid2' }],
      ['Think of a merit list: students are sorted by marks, highest first.', { b: '#so-s1 > h3:nth-of-type(4) + .a-grid3' }],
      ['A sort is stable if equal keys keep their order. Here, Asha and Ravi both scored eighty.', { b: '#so-s1 > h3:nth-of-type(6) + p + .tbl' }],
      ['In-place means the sort uses almost no extra memory.', { b: '#so-s1 > h3:nth-of-type(7) + .a-grid2' }],
      ['Learn these key terms, and the counting rule: it decides what we count as a comparison and a swap.', { b: '#so-s1 .a-warn' }],
      ['Now try the matching activity at the bottom.', { b: '#so-s1 [data-act="terms"] .t-match' }]
    ],

    'so-s2': [
      ['This is the sorting playground, the centre of the lesson.', { wt: 'Playground 🎮' }, { b: '#so-s2 > .sec-head ~ p' }],
      ['Type an array, or choose a preset, then pick an algorithm.', { b: '#srt-playground' }],
      'Press Play to watch the bars move, or step through one comparison at a time.',
      ['Read this note to understand the colours and the numbers.', { b: '#so-s2 .note' }],
      'Try the same array with every algorithm, and watch the comparison and swap counters. Which one finishes with the fewest steps?'
    ],

    'so-s3': [
      ['Bubble sort compares neighbours and swaps them if they are in the wrong order.', { wt: 'Bubble sort 🫧' }, { b: '#so-s3 > h3:nth-of-type(1) + p' }],
      'After each pass, the largest remaining value has bubbled up to its place at the end, like a bubble rising in a glass of soda.',
      ['Here is pass one in detail.', { b: '#so-s3 > h4:nth-of-type(1) + .tbl' }],
      ['And here are all the passes. If a pass makes no swaps, the array is sorted and we stop early.', { b: '#so-s3 > h4:nth-of-type(2) + .tbl' }],
      ['This is the pseudocode. Notice the swapped flag.', { b: '#so-s3 .pseudo' }],
      ['Watch it in the visualiser.', { b: '#so-s3 .viz' }],
      ['Bubble sort is O of n squared in the average and worst case, but O of n on sorted input.', { b: '#so-s3 > h3:nth-of-type(6) + .tbl' }],
      ['Now try the prediction activity at the bottom.', { b: '#so-s3 [data-act="bubble"] .t-stepper' }]
    ],

    'so-s4': [
      ['Selection sort finds the minimum of the unsorted part, and swaps it to the front of that part.', { wt: 'Selection sort 👆' }, { b: '#so-s4 > h3:nth-of-type(1) + p' }],
      'It is like a teacher picking the shortest student from the group, again and again, to form a line.',
      ['Follow the passes in this table. The sorted part grows from the left.', { b: '#so-s4 > h3:nth-of-type(3) + .tbl' }],
      ['Here is the pseudocode.', { b: '#so-s4 .pseudo' }],
      ['Watch the current minimum move in the visualiser.', { b: '#so-s4 .viz' }],
      ['Selection sort always makes the same number of comparisons, but very few swaps.', { b: '#so-s4 > h3:nth-of-type(7) + .tbl' }],
      ['Now try the prediction activity at the bottom.', { b: '#so-s4 [data-act="select"] .t-stepper' }]
    ],

    'so-s5': [
      ['Insertion sort works the way you arrange playing cards in your hand.', { wt: 'Insertion sort 🃏' }, { b: '#so-s5 > h3:nth-of-type(1) + p' }],
      'You pick up one card at a time, and slide it left into its correct place among the cards you already hold.',
      ['Follow each key in this table. The larger values shift one place right to make room.', { b: '#so-s5 > h3:nth-of-type(3) + .tbl' }],
      ['Here is the pseudocode.', { b: '#so-s5 .pseudo' }],
      ['Watch the key being lifted and inserted.', { b: '#so-s5 .viz' }],
      ['Insertion sort is O of n on nearly sorted data, which makes it very useful in practice.', { b: '#so-s5 > h3:nth-of-type(7) + .tbl' }],
      ['Read these exam points.', { b: '#so-s5 .a-exam' }]
    ],

    'so-s6': [
      ['Quick sort picks a pivot, puts smaller values on its left and larger values on its right, and then sorts each side.', { wt: 'Quick sort ⚡' }, { b: '#so-s6 > h3:nth-of-type(1) + p' }],
      ['The choice of pivot matters a lot.', { b: '#so-s6 > h3:nth-of-type(2) + p + .a-warn' }],
      ['These are the steps of the Lomuto partition.', { b: '#so-s6 > h3:nth-of-type(3) + ol' }],
      'Think of a PT teacher who picks one student, and sends everyone shorter to the left and everyone taller to the right.',
      ['Here is the first partition, step by step.', { b: '#so-s6 > h4:nth-of-type(1) + .tbl' }],
      ['And all the recursive calls.', { b: '#so-s6 > h4:nth-of-type(2) + .tbl' }],
      ['Watch the pivot in the visualiser.', { b: '#so-s6 .viz' }],
      ['Quick sort is O of n log n on average, but O of n squared when the pivot is always the largest or smallest.', { b: '#so-s6 > h3:nth-of-type(9) + .tbl' }],
      ['Now try the prediction activity at the bottom.', { b: '#so-s6 [data-act="part"] .t-stepper' }]
    ],

    'so-s7': [
      ['Merge sort splits the array into halves, sorts each half, and merges them.', { wt: 'Merge sort 🔀' }, { b: '#so-s7 > h3:nth-of-type(1) + p' }],
      ['These are its three steps: divide, conquer, combine.', { b: '#so-s7 .a-grid3' }],
      ['Here the array is split until every part has one element.', { b: '#so-s7 > h3:nth-of-type(3) + .card' }],
      ['Merging compares the fronts of two sorted halves, and takes the smaller.', { b: '#so-s7 > h3:nth-of-type(4) + p + .tbl' }],
      'It is like two sorted queues at a ticket counter merging into one: you always call the shorter-numbered token first.',
      ['Watch the merge in the visualiser.', { b: '#so-s7 .viz' }],
      ['Merge sort is always O of n log n, but it needs extra memory for the halves.', { b: '#so-s7 .key' }],
      ['Now try the prediction activity at the bottom.', { b: '#so-s7 [data-act="merge"] .t-stepper' }]
    ],

    'so-s8': [
      ['Let us compare all five algorithms.', { wt: 'Comparison ⚖️' }, { b: '#so-s8 > h3:nth-of-type(1) + .tbl' }],
      ['Look at the best case: two algorithms are O of n.', { h: '#so-s8 > h3:nth-of-type(1) + .tbl tbody tr:nth-child(1)' }],
      ['And the worst case: only merge sort stays at n log n.', { h: '#so-s8 > h3:nth-of-type(1) + .tbl tbody tr:nth-child(3)' }],
      ['Which ones are stable?', { h: '#so-s8 > h3:nth-of-type(1) + .tbl tbody tr:nth-child(5)' }],
      ['These are exact counts on the same inputs.', { b: '#so-s8 > h3:nth-of-type(2) + p + .tbl' }],
      ['No single algorithm wins on every input.', { b: '#so-s8 .note' }],
      ['Run the comparison lab with larger arrays, and see the difference grow.', { c: '#srt-lab-run' }],
      ['Now try the matching activity at the bottom.', { b: '#so-s8 [data-act="cx"] .t-match' }]
    ],

    'so-s9': [
      ['Time to practise. Start with these conceptual questions.', { wt: 'Practice 💪' }, { b: '#so-s9 > h3:nth-of-type(1) + details' }],
      ['The identification trainer shows an array in the middle of sorting. Can you tell which algorithm produced it?', { b: '#srt-id-box' }],
      ['Trace practice gives you new problems with full solutions.', { b: '#srt-tr-box' }],
      ['Predict each output before you reveal it.', { b: '#so-s9 > h3:nth-of-type(4) + p' }],
      ['Fill in the complexity table, then press Check.', { b: '#so-s9 .cx' }],
      ['The scored quiz has its own slide. Press this button, or Next, when you are ready.', { c: '#so-s9 [data-go="so-quiz"]' }],
      ['And finally, be the algorithm: decide every move yourself in this challenge.', { b: '#srt-challenge' }]
    ],

    'so-s10': [
      ['Here is what you can now do.', { wt: 'Learning outcomes 🏁' }, { b: '#so-s10 .outcomes' }],
      ['And here is a quick guide for choosing a sort.', { b: '#so-s10 .key' }],
      'Small or nearly sorted data: insertion sort. Need a guarantee and stability: merge sort. Fast in practice: quick sort.',
      'When you are ready, press Next for the final quiz.'
    ],

    'so-quiz': [
      ['Welcome to the final quiz. There are ten questions, and you need seven correct answers to pass.', { u: '#so-quiz .t-eyebrow' }],
      ['Before you start, let us quickly revise the main ideas, without giving away any answers.', { wt: 'Quick revision 📝' }],
      ['Bubble, selection and insertion sort are simple, but O of n squared on average.', { w: 'simple sorts: O(n²)' }],
      ['Quick sort and merge sort divide and conquer.', { w: 'divide & conquer: O(n log n)' }],
      ['Remember which ones are stable, and which ones are in-place.', { w: 'stable? in-place?' }],
      ['Read every question slowly, and trace on paper when you need to.', { u: '#so-quiz .t-q:nth-child(1) .t-q-t' }],
      ['Choose one answer for each question, then press Submit answers at the bottom.', { c: '#so-quiz .t-quiz-submit' }],
      'After you submit, you will see the correct answer and a short explanation for every question.',
      'If you do not pass the first time, do not worry. Review the slides it suggests, and try again. All the best!'
    ],

    'so-apply': [
      ['Let us build a cricket points table.', { wt: 'Sorting a points table 🏏' }],
      ['Each team has a name, points and net run rate.', { h: '#so-apply-code', line: [1, 2] }],
      ['First the teams are sorted by points only, highest first.', { h: '#so-apply-code', line: [3, 4] }],
      ['Then by points, with net run rate breaking the ties.', { h: '#so-apply-code', line: [5, 6] }, { b: '#so-apply pre.out' }, { n: 'tuple key = tie-breaker', at: '#so-apply-code', p: 'tr' }],
      ['Now answer the questions below. Think about what stable means.', { b: '#so-apply .t-match' }],
      'Choose all the answers first, then press Check my answers. If something is wrong, read the hint and try again.',
      ['Finally, read the big idea and the key takeaways. They are a perfect summary for your revision notes.', { b: '#so-apply .box.exam' }],
      'Well done for finishing this lesson. Next time you see a points table, remember: it is sorting in action!'
    ]
  }
};
