/* ==========================================================================
   LESSON DATA: Arrays
   Read by assets/teacher/teacher.js. Contains this lesson's slide list,
   learning goals, activities, final quiz and teacher explanations.
   Format: see assets/teacher/README.md
   ========================================================================== */
(window.IDN_TEACH = window.IDN_TEACH || {}).lesson = {
  root: 'dsa-arr',

  /* ---------- slides, in order ---------- */
  slides: [
    { id: 'arr-home',  label: 'Home',              badge: '⌂' },
    { id: 'arr-warm',  label: 'Warm-up',           badge: '★', task: 'warm' },
    { id: 'arr-goals', label: 'Goals',             badge: '🎯' },
    { id: 'arr-s1',    label: 'What is it',        task: 'idx' },
    { id: 'arr-s2',    label: 'Concepts & lab',    task: 'addr' },
    { id: 'arr-s3',    label: 'Visualiser',        task: 'shift' },
    { id: 'arr-s4',    label: 'Complexity',        task: 'cx' },
    { id: 'arr-s5',    label: 'Uses, pros & cons', task: 'fit' },
    { id: 'arr-s6',    label: 'Python' },
    { id: 'arr-s7',    label: 'Practice' },
    { id: 'arr-quiz',  label: 'Quiz',              badge: '✓', task: 'quiz' },
    { id: 'arr-apply', label: 'Use it',            badge: '→', task: 'apply' }
  ],

  /* ---------- learning goals (tick when the matching activity is done) ---------- */
  goals: [
    { act: 'idx',   t: 'Describe an array: <b>same-type elements</b>, side by side in memory, reached by an <b>index</b>.', sub: 'Ticks when you explore all 6 examples on the “What is it” slide.' },
    { act: 'addr',  t: 'Calculate the <b>address</b> of any element of a 1D or 2D array.', sub: 'Ticks when you make all 5 predictions on the “Concepts & lab” slide.' },
    { act: 'shift', t: 'Trace <b>insertion and deletion</b> and count the shifts.', sub: 'Ticks when you make all 5 predictions on the “Visualiser” slide.' },
    { act: 'cx',    t: 'State the <b>time complexity</b> of each array operation.', sub: 'Ticks when you match all 7 operations on the “Complexity” slide.' },
    { act: 'fit',   t: 'Decide when an <b>array</b> is the right choice and when a <b>linked list</b> is better.', sub: 'Ticks when you sort all 6 tasks on the “Uses” slide.' }
  ],

  doneText: '🏁 Lesson complete! You have finished every activity on arrays. Well done!',

  /* ---------- activities ---------- */
  activities: {

    warm: {
      type: 'warmup', tag: 'Think', title: 'How do you reach berth 47?',
      gateMsg: 'Find the quickest way to continue',
      q: 'You are standing at the door of coach S4. What is the quickest way to reach berth 47?',
      options: [
        { t: 'Start at berth 1 and read every berth number until you see 47', ok: false,
          why: 'That works, but you would read 46 numbers before you reach your seat. With a heavy bag, nobody wants that.' },
        { t: 'Walk straight to the part of the coach where 47 must be, because the numbers go in order', ok: true,
          why: 'Correct! The berths are numbered in order, so you can work out where 47 is without checking the others. An array works the same way: the index tells the computer exactly where an element is.' },
        { t: 'Ask every passenger in the coach which berth is 47', ok: false,
          why: 'Polite, but slow! You would be asking many people. Because the numbering follows a rule, you can find the berth by yourself.' }
      ]
    },

    idx: {
      type: 'hotspots', tag: 'Explore', title: 'Arrays around you',
      intro: 'Tap each example to see the element, the index and the size in that situation.',
      gateMsg: 'Tap all 6 examples to continue',
      empty: '👆 Tap an example above to see its element, index and size.',
      items: [
        { em: '📊', label: 'Student marks', pills: ['1D', 'School'], title: 'Marks of a class',
          html: '<div class="t-facts"><div><b>element</b><span>The marks of one student.</span></div><div><b>index</b><span>Roll number minus one, so roll number 1 is at index 0.</span></div><div><b>size</b><span>The number of students, for example 60.</span></div></div>' },
        { em: '🖼️', label: 'Digital images', pills: ['2D', 'Phone camera'], title: 'A photo on your phone',
          html: '<div class="t-facts"><div><b>element</b><span>One pixel: a colour value.</span></div><div><b>index</b><span>Two numbers: the row and the column of the pixel.</span></div><div><b>size</b><span>Rows × columns, for example 1080 × 1920.</span></div></div>' },
        { em: '🌡️', label: 'Sensor readings', pills: ['1D', 'Weather'], title: 'Hourly temperature',
          html: '<div class="t-facts"><div><b>element</b><span>The temperature in one hour.</span></div><div><b>index</b><span>The hour of the day, 0 to 23.</span></div><div><b>size</b><span>24 readings for one day.</span></div></div>' },
        { em: '📅', label: 'Timetable', pills: ['2D', 'College'], title: 'A weekly timetable',
          html: '<div class="t-facts"><div><b>element</b><span>The subject in one period.</span></div><div><b>index</b><span>The day (row) and the period (column).</span></div><div><b>size</b><span>6 days × 7 periods = 42 cells.</span></div></div>' },
        { em: '🎵', label: 'Audio buffer', pills: ['1D', 'Music'], title: 'A song on your phone',
          html: '<div class="t-facts"><div><b>element</b><span>One sound sample.</span></div><div><b>index</b><span>The sample number, in the order it is played.</span></div><div><b>size</b><span>About 44,100 samples for every second of music.</span></div></div>' },
        { em: '📈', label: 'Spreadsheet', pills: ['2D', 'Office'], title: 'A sheet of marks or expenses',
          html: '<div class="t-facts"><div><b>element</b><span>The value in one cell.</span></div><div><b>index</b><span>The row number and the column letter.</span></div><div><b>size</b><span>Rows × columns that are used.</span></div></div>' }
      ]
    },

    addr: {
      type: 'predict', tag: 'Predict', title: 'Find the address: guess first, then check',
      intro: 'Use the address formulas from this slide. Work it out on paper, then choose.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: [['# 1D array, LB = 0', 'c'], 'B = 3000,  w = 2', 'LOC(A[5]) = ?'],
          q: 'What is the address of <code>A[5]</code>?', options: ['3005', '3010', '3012'], a: 1,
          out: ['LOC(A[5]) = 3000 + 2 × (5 − 0)', '         = 3010'],
          why: 'Skip 5 elements of 2 bytes each: 10 bytes after the base address.' },
        { prompt: ['A[10 … 30]', 'n = ?'],
          q: 'How many elements does <code>A[10 … 30]</code> hold?', options: ['20', '21', '30'], a: 1,
          out: ['n = UB − LB + 1', '  = 30 − 10 + 1 = 21'],
          why: 'Count both ends: index 10 and index 30 are both inside the array, so add one.' },
        { prompt: [['# the same array: A[10 … 30]', 'c'], 'B = 500,  w = 4', 'LOC(A[15]) = ?'],
          q: 'What is the address of <code>A[15]</code>?', options: ['520', '560', '515'], a: 0,
          out: ['LOC(A[15]) = 500 + 4 × (15 − 10)', '          = 520'],
          why: 'A[15] is the 6th element, so 5 elements come before it: 5 × 4 = 20 bytes.' },
        { prompt: [['# 2D array A[0 … 2][0 … 3]: M = 3 rows, N = 4 columns', 'c'], 'B = 100,  w = 1,  row-major', 'LOC(A[1][2]) = ?'],
          q: 'Row-major: what is the address of <code>A[1][2]</code>?', options: ['105', '106', '107'], a: 1,
          out: ['LOC = 100 + 1 × [(1 − 0) × 4 + (2 − 0)]', '    = 100 + 6 = 106'],
          why: 'Skip one full row of N = 4 elements, then 2 more elements in row 1.' },
        { prompt: [['# the same array, stored column-major', 'c'], 'B = 100,  w = 1,  column-major', 'LOC(A[1][2]) = ?'],
          q: 'Column-major: what is the address of <code>A[1][2]</code>?', options: ['106', '107', '109'], a: 1,
          out: ['LOC = 100 + 1 × [(2 − 0) × 3 + (1 − 0)]', '    = 100 + 7 = 107'],
          why: 'Skip two full columns of M = 3 elements, then 1 more element in column 2.' }
      ]
    },

    shift: {
      type: 'predict', tag: 'Predict', title: 'Trace it: count the shifts',
      intro: 'A static array with capacity 6. For each step, predict the result before you look.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['A = [10, 20, 30, 40]      n = 4,  CAP = 6', 'insert 15 at pos = 1'],
          q: 'How many elements must shift to the right?', options: ['1', '3', '4'], a: 1,
          out: ['shifts = n − pos = 4 − 1 = 3', 'A = [10, 15, 20, 30, 40]   n = 5'],
          why: '20, 30 and 40 all sit at or after position 1, so each moves one place right.' },
        { prompt: [['# the same insertion, done by the algorithm', 'c'], 'j ← n − 1', 'A[j + 1] ← A[j]   # first copy'],
          q: 'Which element is copied first?', options: ['20, the one at pos', '40, the last one', '10, the first one'], a: 1,
          out: ['A[4] ← A[3]   (40 moves first)', 'A[3] ← A[2],  A[2] ← A[1],  then A[1] ← 15'],
          why: 'Shifting starts from the end, so nothing is overwritten before it has been moved.' },
        { prompt: ['A = [10, 15, 20, 30, 40]      n = 5', 'delete pos = 0'],
          q: 'How many elements must shift to the left?', options: ['4', '5', '0'], a: 0,
          out: ['shifts = n − pos − 1 = 5 − 0 − 1 = 4', 'A = [15, 20, 30, 40]   n = 4'],
          why: 'Every element after position 0 moves one place left to close the gap.' },
        { prompt: ['A = [15, 20, 30, 40]      n = 4', 'insert 50 at pos = 4'],
          q: 'What happens?', options: ['0 shifts: 50 goes at the end', '1 shift', 'INVALID POSITION'], a: 0,
          out: ['pos = n is allowed for insertion', 'A = [15, 20, 30, 40, 50]   n = 5   (0 shifts)'],
          why: 'Inserting at pos = n is the same as inserting at the end. Nothing has to move.' },
        { prompt: ['A = [15, 20, 30, 40, 50]      n = 5', 'delete pos = 5'],
          q: 'What happens?', options: ['50 is removed', 'INVALID POSITION', 'UNDERFLOW'], a: 1,
          out: [['INVALID POSITION: the last valid index is n − 1 = 4', 'err'], 'A is unchanged'],
          why: 'For deletion, pos must be less than n. Index 5 holds no element.' }
      ]
    },

    cx: {
      type: 'match', tag: 'Practice', title: 'How fast is it?',
      intro: 'Choose the time complexity of each operation on an array of n elements. You will see straight away if you are right.',
      gateMsg: 'Match all 7 operations to continue',
      options: ['O(1)', 'O(log n)', 'O(n)'], placeholder: 'Choose…',
      doneText: 'All 7 correct! Index access is O(1); anything that visits or shifts many elements is O(n).',
      items: [
        { v: 'Read <code>A[i]</code>', a: 'O(1)',
          why: 'The address is worked out with one formula.', hint: 'Do you need to look at any other element first?' },
        { v: 'Print every element', a: 'O(n)',
          why: 'Each of the n elements is visited once.', hint: 'How many elements must be printed?' },
        { v: 'Insert at the end (space is free)', a: 'O(1)',
          why: 'Nothing has to shift.', hint: 'Which elements move when you add at the end?' },
        { v: 'Insert at the beginning', a: 'O(n)',
          why: 'All n elements shift one place to the right.', hint: 'What happens to everything already in the array?' },
        { v: 'Delete the last element', a: 'O(1)',
          why: 'No element comes after it, so nothing shifts.', hint: 'Is there anything after the last element?' },
        { v: 'Linear search in an unsorted array', a: 'O(n)',
          why: 'In the worst case every element is checked.', hint: 'The value might be at the very end, or missing.' },
        { v: 'Binary search in a sorted array', a: 'O(log n)',
          why: 'Each step throws away half of the remaining elements.', hint: 'Binary search halves the range every time.' }
      ]
    },

    fit: {
      type: 'match', tag: 'Practice', title: 'Array or linked list?',
      intro: 'For each task, choose the structure that suits it better. Think about access by position and about inserting in the middle.',
      gateMsg: 'Sort all 6 tasks to continue',
      options: ['Array', 'Linked list'], placeholder: 'Array or linked list?',
      doneText: 'All 6 correct! Fast access by position means an array; frequent inserts and deletes in the middle mean a linked list.',
      items: [
        { v: 'Marks of 60 students, often looked up by roll number', a: 'Array',
          why: 'Roll number gives the index, so access is O(1).', hint: 'Do you know the position of the item you want?' },
        { v: 'A music playlist where songs are often inserted between other songs', a: 'Linked list',
          why: 'Inserting in the middle only changes links; nothing shifts.', hint: 'What would happen to all the later songs in an array?' },
        { v: 'The pixels of a photo, 1080 × 1920', a: 'Array',
          why: 'A fixed grid, read by row and column: a 2D array.', hint: 'Does the size change, and do you reach pixels by row and column?' },
        { v: 'A waiting list that grows and shrinks all day, size unknown', a: 'Linked list',
          why: 'It grows one node at a time and never needs one big block of memory.', hint: 'Do we know the size in advance?' },
        { v: 'Binary search over a sorted list of PIN codes', a: 'Array',
          why: 'Binary search needs to jump straight to the middle element.', hint: 'Binary search jumps to the middle. Which structure can do that in one step?' },
        { v: 'Hourly temperatures for one day', a: 'Array',
          why: 'Exactly 24 values, reached by the hour number.', hint: 'Is the size fixed? How do you find the reading for 3 pm?' }
      ]
    },

    quiz: {
      type: 'quiz', pass: 7,
      gateMsg: 'Submit the quiz to continue',
      questions: [
        { q: 'An integer array <code>A[0 … 9]</code> has base address 1000 and each integer takes 4 bytes. What is the address of <code>A[7]</code>?', o: ['1024', '1028', '1032', '1007'], a: 1, review: 'arr-s2',
          why: 'LOC(A[7]) = 1000 + 4 × (7 − 0) = 1028. 1024 would be A[6].' },
        { q: 'What is the worst-case time complexity of inserting an element at the beginning of an array holding n elements?', o: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], a: 2, review: 'arr-s4',
          why: 'All n existing elements must shift one position to the right, so the work grows linearly with n.' },
        { q: 'How many elements does the array <code>A[−5 … 10]</code> contain?', o: ['15', '16', '10', '5'], a: 1, review: 'arr-s2',
          why: 'n = UB − LB + 1 = 10 − (−5) + 1 = 16. Don’t forget the +1 for the element at the lower bound.' },
        { q: 'Which of the following is <b>not</b> an advantage of arrays?', o: ['O(1) random access by index', 'Good cache performance', 'Efficient insertion in the middle', 'No extra memory for pointers'], a: 2, review: 'arr-s5',
          why: 'Inserting in the middle requires shifting elements, which costs O(n). That is a disadvantage of arrays.' },
        { q: '<code>A[1 … 3][1 … 4]</code> is stored in row-major order with base address 100 and w = 2. What is the address of <code>A[2][3]</code>?', o: ['110', '112', '114', '106'], a: 1, review: 'arr-s2',
          why: 'N = 4. LOC = 100 + 2 × [(2 − 1) × 4 + (3 − 1)] = 100 + 2 × 6 = 112. (114 is the column-major answer.)' },
        { q: 'While inserting at position pos, in which direction must elements be shifted to avoid losing data?', o: ['From pos toward the last element', 'From the last element toward pos', 'Any direction works', 'From index 0 to the end'], a: 1, review: 'arr-s3',
          why: 'Copy A[n−1] to A[n] first, then A[n−2] to A[n−1], and so on. Starting from pos would overwrite A[pos+1] before it is saved.' },
        { q: 'What happens in Python when you run <code>lst.insert(100, "x")</code> on a list of length 3?', o: ['IndexError is raised', '"x" is appended at the end', '"x" is placed at index 100 with gaps filled by None', 'The list is unchanged'], a: 1, review: 'arr-s5',
          why: '<code>list.insert()</code> clamps out-of-range positions: a position beyond the end simply appends. No error is raised, which is why your own bounds checks matter.' },
        { q: 'How many shifts are needed to delete the element at index k from an array of n elements (0-based)?', o: ['n − k', 'k', 'n − k − 1', 'n − 1'], a: 2, review: 'arr-s3',
          why: 'Elements at indices k+1 … n−1 each move one step left. That is (n − 1) − (k + 1) + 1 = n − k − 1 shifts.' },
        { q: 'A static array has n = CAP. What happens when you try to insert one more element?', o: ['The array grows by itself', 'OVERFLOW is reported', 'The last element is overwritten', 'UNDERFLOW is reported'], a: 1, review: 'arr-s3',
          why: 'A static array cannot grow. When it is full, insertion must stop and report overflow.' },
        { q: 'Which line creates a 3 × 4 grid in which every row is a <b>separate</b> list?', o: ['<code>g = [[0]*4]*3</code>', '<code>g = [[0]*4 for _ in range(3)]</code>', '<code>g = [0]*12</code>', '<code>g = [[0]*3]*4</code>'], a: 1, review: 'arr-s5',
          why: 'The list comprehension builds a new row each time. <code>[[0]*4]*3</code> repeats the same row object three times, so changing one row changes all of them.' }
      ]
    },

    apply: {
      type: 'match', mode: 'check', tag: 'Your turn', title: 'Ms. Kavita’s marks register',
      intro: 'Use the code above. Remember: roll number 1 is stored at index 0.',
      gateMsg: 'Answer every question correctly to finish',
      placeholder: 'Choose…', checkLabel: 'Check my answers',
      doneText: 'Perfect! Index = roll number − 1, appending needs no shifting, and finding the top score is a traversal.',
      items: [
        { v: 'At which index are the marks of roll number 4 stored?', label: 'Index of roll 4',
          options: ['3', '4', '5'], a: '3',
          why: 'Index = roll number − 1 = 3.', hint: 'Roll number 1 is at index 0. Count from there.' },
        { v: 'How many elements shifted when 77 was appended?', label: 'Shifts for append',
          options: ['0', '1', '5'], a: '0',
          why: 'Append adds at the end, so nothing moves.', hint: 'Is there any element after the end?' },
        { v: 'Suppose she had inserted 77 at index 0 instead. How many elements would shift?', label: 'Shifts at the front',
          options: ['0', '1', '5'], a: '5',
          why: 'All 5 existing marks move one place to the right.', hint: 'Every element already in the list is at or after index 0.' },
        { v: 'Which operation does <code>max(marks)</code> perform?', label: 'max()',
          options: ['Traversal', 'Insertion', 'Deletion'], a: 'Traversal',
          why: 'It must look at every element once to find the largest.', hint: 'To be sure of the top score, how many marks must be checked?' },
        { v: 'In a static array starting at address 4000, with 4 bytes per element, where is <code>marks[3]</code>?', label: 'Address of marks[3]',
          options: ['4003', '4012', '4016'], a: '4012',
          why: 'LOC = 4000 + 4 × 3 = 4012.', hint: 'Use LOC = B + w × i.' },
        { v: 'How long does it take to read <code>marks[3]</code>?', label: 'Time to read',
          options: ['O(1)', 'O(log n)', 'O(n)'], a: 'O(1)',
          why: 'The address comes from a formula, so it is one step.', hint: 'Does reading one element depend on how many marks there are?' }
      ]
    }
  },

  /* ---------- teacher explanations ----------
     A sentence is a plain string, or ["sentence", action, action, …].
     Never give away quiz or practice answers here: clues only. */
  explain: {
    'arr-home': [
      ['Hello, and welcome to this lesson on arrays, the very first data structure every programmer must master.', { wt: 'Today: ARRAYS 🧮' }],
      ['Think of the lockers at a railway station cloak room. They stand in one long row, and each locker has a number painted on it.', { w: 'Cloak room lockers: one row, numbered boxes' }],
      ['If the attendant knows your locker number, he walks straight to it. He does not open every locker on the way.', { c: '#arr-home .hero-strip .hot' }, { n: 'go straight to box 2', at: '#arr-home .hero-strip', p: 'below' }],
      'An array is exactly that: a row of boxes, side by side, each with a number called its index.',
      ['In this lesson you will learn what an array is, how the computer finds any element with a simple formula, and how insertion and deletion work.', { b: '#arr-home .ov-grid' }],
      ['There is an address calculator lab on the concepts slide, and an animated visualiser on the operations slide.', { c: '#arr-home .ov[data-go="arr-s3"]' }],
      ['At the end there is a short scored quiz. You need seven out of ten to pass.', { c: '#arr-home .ov[data-go="arr-quiz"]' }],
      'Use the step buttons at the top, or the Back and Next buttons at the bottom, to move between slides.',
      'On every slide, press Listen to hear me explain it, and watch the marks I draw on the screen.',
      'Let us start with a quick warm-up. Press Next.'
    ],

    'arr-warm': [
      ['Here is a small puzzle to warm up your brain.', { wt: 'Warm-up 🧠' }],
      'You are getting into a sleeper coach of an overnight train, with a heavy bag in your hand.',
      ['The berths are numbered from one to seventy two, one after another, in the same order in every coach.', { b: '#arr-warm .mem' }],
      ['Your ticket says berth forty seven.', { c: '#arr-warm .mem .c.hl' }],
      'Now think about what you really do when you get into the coach.',
      'Do you need to read every berth number, or does the numbering already tell you something useful?',
      ['Choose your answer below. This question is not scored, so take your time, and read the feedback for every option you try.', { b: '#arr-warm .t-opts' }]
    ],

    'arr-goals': [
      ['Let us see what you will be able to do by the end of this lesson.', { wt: 'Your goals 🎯' }],
      ['First, you will describe an array: elements of the same type, kept side by side, each reached by its index.', { h: '#arr-goals .t-goal:nth-child(1)' }],
      ['Second, you will calculate the memory address of any element, for one dimensional and two dimensional arrays.', { h: '#arr-goals .t-goal:nth-child(2)' }],
      ['Third, you will trace insertion and deletion, and count how many elements have to shift.', { h: '#arr-goals .t-goal:nth-child(3)' }],
      ['Shifting simply means moving elements one place left or right, like students moving along a bench to make room for one more.', { keep: 1 }, { n: 'shift = move one place\nto make room', at: '#arr-goals .t-goal:nth-child(3)', p: 'tr' }],
      ['Fourth, you will state how fast each operation is, using big O notation.', { h: '#arr-goals .t-goal:nth-child(4)' }],
      ['And fifth, you will decide when an array is the right choice, and when a linked list is better.', { h: '#arr-goals .t-goal:nth-child(5)' }],
      ['Each goal gets a tick when you finish its activity. Let us begin.', { c: '#arr-goals .t-goal:nth-child(1) .t-tick' }, { n: 'gets a tick ✓', at: '#arr-goals .t-goal:nth-child(1) .t-tick', p: 'right' }]
    ],

    'arr-s1': [
      ['Let us start with the definition.', { b: '#arr-s1 .box.def' }],
      ['An array is a linear data structure. The elements stand one after another, in a line.', { h: '#arr-s1 .box.def strong:nth-of-type(2)' }],
      ['All the elements are of the same data type. All integers, or all decimals, but not a mixture.', { h: '#arr-s1 .box.def strong:nth-of-type(3)' }],
      ['And they are stored in contiguous memory. Contiguous means touching each other, with no gaps, like the houses in a row house colony.', { h: '#arr-s1 .box.def strong:nth-of-type(4)' }, { w: 'contiguous = side by side, no gaps' }],
      ['Each element is reached by its position, called the index.', { c: '#arr-s1 .box.def strong:nth-of-type(5)' }],
      ['Why do we need this? Imagine storing the marks of sixty students in sixty separate variables, m one, m two, and so on. You could not even write one loop over them.', { u: '#arr-s1 h3:nth-of-type(1)' }],
      ['With an array, all sixty marks share one name, and a single loop can process every one of them.', { b: '#arr-s1 .mem' }],
      ['Notice that the first index is zero, not one. In Python and in C, counting starts from zero.', { keep: 1 }, { n: 'first index is 0!', at: '#arr-s1 .mem', p: 'right' }],
      ['Arrays are important because any element can be read in one step, using its index. We call this random access.', { h: '#arr-s1 h3:nth-of-type(2) + ul li:nth-child(1)' }],
      ['They are also the building block for stacks, queues, heaps and hash tables, which you will meet later in this course.', { h: '#arr-s1 h3:nth-of-type(2) + ul li:nth-child(2)' }],
      ['Now look at these everyday examples, from student marks to the photos on your phone.', { b: '#arr-s1 .grid3' }],
      ['Below them, tap each example to see what the element, the index and the size are in that situation. Here is the marks list.', { hs: 0 }, { b: '#arr-s1 .t-hs-detail' }],
      'Now tap the other five yourself. For the two dimensional ones, notice that the index needs two numbers.'
    ],

    'arr-s2': [
      ['This slide gives you the words, and the formulas, that examiners love.', { wt: 'Words and formulas 📖' }],
      ['The index is the position number of an element.', { h: '#arr-s2 h3:nth-of-type(1) + .tbl-wrap table tr:nth-child(3)' }],
      ['The lower bound is the smallest valid index, and the upper bound is the largest.', { h: '#arr-s2 h3:nth-of-type(1) + .tbl-wrap table tr:nth-child(4)' }, { h: '#arr-s2 h3:nth-of-type(1) + .tbl-wrap table tr:nth-child(5)' }],
      ['So the number of elements is upper bound minus lower bound, plus one. Never forget that plus one.', { h: '#arr-s2 h3:nth-of-type(1) + .tbl-wrap table tr:nth-child(6)' }, { w: 'n = UB − LB + 1' }],
      ['Here is the heart of arrays: the address formula.', { b: '#arr-s2 .formula' }],
      ['To find element i, start at the base address, then skip i minus lower bound elements, each of size w bytes.', { w: 'address = start + (elements to skip) × (size of each)' }],
      'It is like finding a house in a row of identical plots. If each plot is twenty feet wide, the tenth plot starts one hundred and eighty feet from the first.',
      ['Look at figure two. The base is one thousand, each integer takes four bytes, so index two is at one thousand and eight.', { c: '#arr-s2 .mem .c.hl' }],
      ['The worked example uses a lower bound of five, not zero. Read it slowly.', { b: '#arr-s2 > h4:nth-of-type(1) + p + ul' }],
      ['A two dimensional array must be flattened into one line of memory. There are two ways.', { b: '#arr-s2 h3:nth-of-type(6) + p + .grid2' }],
      ['Row major stores the whole first row, then the second row. Column major stores the whole first column, then the second column.', { w: 'row-major: row by row      column-major: column by column' }],
      ['The tip box tells you how to remember the formulas: to reach row i, you skip complete rows, and each row has N elements.', { b: '#arr-s2 h3:nth-of-type(6) ~ .box.tip' }],
      ['Now try the lab. Switch to the two dimensional tab and press animate, to watch the storage order.', { tab: '#arr-s2 .tab-btn[data-pane="lab-2d"]' }, { c: '#a2-play' }],
      ['Finally, the prediction activity at the bottom. Work each address out on paper first, then choose.', { tab: '#arr-s2 .tab-btn[data-pane="lab-1d"]' }, { b: '#arr-s2 [data-act="addr"] .t-stepper' }]
    ],

    'arr-s3': [
      ['Now the four basic operations: creation, traversal, insertion and deletion.', { wt: 'Four operations 🛠️' }],
      ['Creation reserves one block of memory for the array. A static array must state its capacity up front.', { b: '#arr-s3 pre.pseudo' }],
      ['Traversal means visiting every element exactly once, like a teacher calling every name in the attendance register.', { b: '#arr-s3 h3:nth-of-type(2) ~ pre.pseudo' }],
      'Insertion is more interesting. Look at the insert algorithm.',
      ['Step one checks for overflow. If the array is already full, we stop.', { h: '#arr-s3 h3:nth-of-type(3) ~ pre.pseudo', line: 2 }],
      ['Then a loop moves elements one place to the right, to open a gap at the position we want.', { h: '#arr-s3 h3:nth-of-type(3) ~ pre.pseudo', line: [5, 7] }],
      ['Notice that the loop starts from the end, not from the position.', { b: '#arr-s3 .box.warn' }],
      'Think of a bench where everyone must move one seat to the right. The person at the end moves first. If the person at the left moves first, they sit on someone\'s lap!',
      ['Finally the new item goes into the gap, and n grows by one.', { h: '#arr-s3 h3:nth-of-type(3) ~ pre.pseudo', line: [8, 9] }],
      ['Deletion works the other way round. Save the item, then move every later element one place to the left to close the gap.', { b: '#arr-s3 h3:nth-of-type(4) ~ pre.pseudo' }],
      ['Remember the two error words: overflow when the array is full, and underflow when it is empty.', { b: '#arr-s3 .box.exam' }],
      ['Now play with the visualiser. Type a value and a position, and press insert at pos.', { c: '#v-ins' }],
      ['Watch the shift counter. Try position zero, and then position n, and compare.', { c: '#v-sh' }],
      ['Then try the prediction activity at the bottom. Guess first, then check.', { b: '#arr-s3 [data-act="shift"] .t-stepper' }]
    ],

    'arr-s4': [
      ['How fast are array operations? Let us read the time complexity table.', { wt: 'How fast? ⏱️' }, { b: '#arr-s4 h3:nth-of-type(1) + .tbl-wrap' }],
      ['Reading or updating A of i takes constant time, O of one, because the address comes straight from the formula.', { h: '#arr-s4 h3:nth-of-type(1) + .tbl-wrap table tr:nth-child(2)' }],
      ['Whether the array has ten elements or ten lakh elements, reaching one element takes the same time.', { w: 'Index access → O(1), always' }],
      ['Traversal must visit every element, so it grows with n. That is O of n.', { h: '#arr-s4 h3:nth-of-type(1) + .tbl-wrap table tr:nth-child(3)' }],
      ['Insertion at the end is quick, but insertion at the beginning shifts every element, so it is O of n.', { h: '#arr-s4 h3:nth-of-type(1) + .tbl-wrap table tr:nth-child(4)' }, { h: '#arr-s4 h3:nth-of-type(1) + .tbl-wrap table tr:nth-child(5)' }],
      ['Why is the average insertion also O of n? The tip box shows that, on average, about half the elements shift. Half of n still grows like n.', { b: '#arr-s4 .box.tip' }],
      ['Space is simple. The array itself needs O of n space, and the operations need only a few extra variables.', { u: '#arr-s4 h3:nth-of-type(2)' }],
      ['Now the comparison with a linked list. An array reaches the k th element in one step; a linked list must walk through k nodes.', { h: '#arr-s4 h3:nth-of-type(3) + .tbl-wrap table tr:nth-child(4)' }],
      ['But a linked list wins at the beginning: it only changes a pointer, while the array must shift everything.', { h: '#arr-s4 h3:nth-of-type(3) + .tbl-wrap table tr:nth-child(5)' }],
      ['The last table compares static and dynamic arrays. A Python list is a dynamic array: when it is full, it quietly moves into a bigger block.', { b: '#arr-s4 h3:nth-of-type(4) + .tbl-wrap' }],
      'It is like a family moving to a bigger flat. It takes effort once, but then there is room for many more things.',
      ['Now try the matching activity. For each operation ask: does it touch one element, or does it walk through or shift many?', { b: '#arr-s4 [data-act="cx"] .t-match' }]
    ],

    'arr-s5': [
      ['Arrays are used almost everywhere. Let us look at a few important uses.', { wt: 'Where arrays are used 🌍' }, { b: '#arr-s5 h3:nth-of-type(1) + .grid2' }],
      ['Other data structures, like stacks, queues and heaps, are often built on top of an array.', { h: '#arr-s5 h3:nth-of-type(1) + .grid2 .mini:nth-child(2)' }],
      ['Every image on your phone is a two dimensional array of pixels.', { h: '#arr-s5 h3:nth-of-type(1) + .grid2 .mini:nth-child(4)' }],
      ['And fast searching, like binary search, depends on jumping straight to any index.', { h: '#arr-s5 h3:nth-of-type(1) + .grid2 .mini:nth-child(5)' }],
      ['The biggest advantage is random access in O of one.', { b: '#arr-s5 h3:nth-of-type(2) + .grid2 .mini:nth-child(1)' }],
      ['The biggest disadvantages are the fixed size, and the costly shifting when you insert or delete in the middle.', { b: '#arr-s5 h3:nth-of-type(3) + .grid2 .mini:nth-child(1)' }, { b: '#arr-s5 h3:nth-of-type(3) + .grid2 .mini:nth-child(2)' }],
      ['The edge cases table is gold for exams. Look at this row: inserting at position n is valid, it simply adds at the end.', { h: '#arr-s5 h3:nth-of-type(4) + .tbl-wrap table tr:nth-child(4)' }],
      ['But deleting at position n is invalid, because the last element is at n minus one.', { h: '#arr-s5 h3:nth-of-type(4) + .tbl-wrap table tr:nth-child(6)' }, { w: 'insert: pos ≤ n      delete: pos ≤ n − 1' }],
      ['Now the common mistakes. Read each one carefully, because these are exactly the traps in output questions.', { b: '#arr-s5 .box.warn' }],
      ['Especially this one: in Python, b equals a does not copy the list. Both names point to the same list.', { h: '#arr-s5 .box.warn li:nth-child(7)' }],
      ['Then try the activity at the bottom: array or linked list?', { b: '#arr-s5 [data-act="fit"] .t-match' }],
      'Here is the clue. If you often need an element by its position, think array. If you often insert and delete in the middle, think linked list.'
    ],

    'arr-s6': [
      ['Now let us see arrays in real Python code. There are five programs on this slide.', { wt: 'Arrays in Python 🐍' }, { b: '#arr-s6 .tabs' }],
      ['Program one uses a plain Python list, which is a dynamic array.', { tab: '#arr-s6 .tab-btn[data-pane="c1"]' }, { c: '#arr-s6 .tab-btn[data-pane="c1"]' }],
      ['These lines show three ways to create an array: with values, with zeros, and with a list comprehension.', { h: '#c1 pre', line: [5, 7] }],
      ['Append adds at the end, so nothing has to shift.', { h: '#c1 pre', line: 27 }, { w: 'append → at the end → fast' }],
      ['Insert at zero puts a value at the front, so every element shifts to the right.', { h: '#c1 pre', line: 29 }, { w: 'insert(0, x) → at the front → slow' }],
      ['Remove deletes by value. It removes only the first match it finds.', { h: '#c1 pre', line: 41 }],
      ['Always compare the code with the real output below it, line by line.', { b: '#c1 pre.out' }],
      ['Program two is the one to understand for exams. It builds a fixed size array by hand.', { tab: '#arr-s6 .tab-btn[data-pane="c2"]' }, { b: '#c2 .code-wrap pre' }],
      ['First it checks for overflow, exactly like the algorithm.', { h: '#c2 .code-wrap pre', line: 23 }],
      ['Then this loop shifts elements to the right, starting from the end.', { h: '#c2 .code-wrap pre', line: [28, 31] }],
      ['Program three uses the array module, which stores raw numbers compactly, and program four works out two dimensional addresses.', { tab: '#arr-s6 .tab-btn[data-pane="c4"]' }, { c: '#arr-s6 .tab-btn[data-pane="c4"]' }],
      ['Use the copy button to paste any program into your own editor. Run it, then change it. That is the best way to learn.', { c: '#c4 .copy-btn' }]
    ],

    'arr-s7': [
      ['This slide is for practice, like the exercises at the end of a textbook chapter.', { wt: 'Practice time ✍️' }],
      ['Part A has conceptual questions. Answer each one aloud, or on paper, before you open the answer.', { b: '#arr-s7 > details' }],
      ['Part B has programming exercises. Pick at least two, and write the code yourself.', { b: '#arr-s7 > ol' }],
      ['Part C asks you to predict the output of small programs. These are the classic Python traps.', { b: '#arr-s7 .grid2' }],
      ['In the first one, ask yourself what insert does with a position far beyond the end of the list.', { c: '#arr-s7 .grid2 > div:nth-child(1) pre' }],
      ['In the third one, ask yourself: are the two rows really two different lists?', { c: '#arr-s7 .grid2 > div:nth-child(3) pre' }, { n: 'two rows, or one row twice? 🤔', at: '#arr-s7 .grid2 > div:nth-child(3) pre', p: 'below' }],
      ['Part D is a trace question. Draw a table with the step, the action, and the whole array after that step.', { b: '#arr-s7 h3:nth-of-type(4) + p' }, { w: 'step | action | array after the step' }],
      'Remember which end each shift starts from, for insertion and for deletion.',
      ['Part E shows diagrams. In the matrix, follow the numbers one, two, three, and see which way they run.', { b: '#arr-s7 .mgrid' }],
      ['When you are ready, go to the final quiz with this button, or simply press Next.', { c: '#arr-s7 [data-go="arr-quiz"]' }]
    ],

    'arr-quiz': [
      ['Welcome to the final quiz. There are ten questions, and you need seven correct answers to pass.', { u: '#arr-quiz .t-eyebrow' }],
      ['Before you start, let us quickly revise the main ideas, without giving away any answers.', { wt: 'Quick revision 📝' }],
      ['For the number of elements, remember the plus one.', { w: 'n = UB − LB + 1' }],
      ['For an address, count how many elements come before the one you want, then multiply by the size of each.', { w: 'address = B + w × (elements before it)' }],
      ['For two dimensional arrays, first decide: row major or column major?', { w: 'row-major or column-major? decide first' }],
      ['For insertion and deletion, count how many elements must move, and remember which end the shifting starts from.', { w: 'count the shifts, and the direction' }],
      ['And for Python questions, think about what the list method really does, not what you expect it to do.', { w: 'Python: what does the method REALLY do?' }],
      ['Read every question slowly.', { u: '#arr-quiz .t-q:nth-child(1) .t-q-t' }],
      ['Choose one answer for each question, then press Submit answers at the bottom.', { c: '#arr-quiz .t-quiz-submit' }],
      'After you submit, you will see the correct answer and a short explanation for every question.',
      'If you do not pass the first time, do not worry. Review the slides it suggests, and try again. All the best!'
    ],

    'arr-apply': [
      ['Let us finish with an array you have seen many times: the marks register.', { wt: 'Arrays in a classroom 📒' }],
      ['Ms. Kavita stores the marks of her class in one Python list.', { h: '#arr-apply-code', line: 1 }],
      ['Notice the comment: roll number one is stored at index zero.', { keep: 1 }, { n: 'roll 1 → index 0', at: '#arr-apply-code', p: 'tr' }],
      ['A late admission joins the class, so she appends the new marks at the end of the list.', { h: '#arr-apply-code', line: 2 }],
      ['Then she prints the class size, and the top score.', { h: '#arr-apply-code', line: 3 }, { b: '#arr-apply pre.out' }],
      ['Now answer the questions below. For each one, ask yourself: which index, how many shifts, and how many elements must be looked at?', { b: '#arr-apply .t-match' }],
      'Choose all the answers first, then press Check my answers. If something is wrong, read the hint and try again.',
      ['Finally, read the big idea and the key takeaways. They are a perfect summary for your revision notes.', { b: '#arr-apply .box.exam' }],
      'Well done for finishing this lesson. Next time you count berths on a train, remember: you are using random access!'
    ]
  }
};
