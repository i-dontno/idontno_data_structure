/* ==========================================================================
   LESSON DATA: Queue
   Read by assets/teacher/teacher.js. Contains this lesson's slide list,
   learning goals, activities, final quiz and teacher explanations.
   Format: see assets/teacher/README.md
   ========================================================================== */
(window.IDN_TEACH = window.IDN_TEACH || {}).lesson = {
  root: 'dsa-qu',

  /* ---------- slides, in order ---------- */
  slides: [
    { id: 'qu-home',  label: 'Home',              badge: '⌂' },
    { id: 'qu-warm',  label: 'Warm-up',           badge: '★', task: 'warm' },
    { id: 'qu-goals', label: 'Goals',             badge: '🎯' },
    { id: 'qu-s1',    label: 'What is it',        task: 'spot' },
    { id: 'qu-s2',    label: 'Concepts & lab',    task: 'types' },
    { id: 'qu-s3',    label: 'Visualiser',        task: 'trace' },
    { id: 'qu-s4',    label: 'Complexity',        task: 'cx' },
    { id: 'qu-s5',    label: 'Uses, pros & cons', task: 'use' },
    { id: 'qu-s6',    label: 'Python' },
    { id: 'qu-s7',    label: 'Practice' },
    { id: 'qu-quiz',  label: 'Quiz',              badge: '✓', task: 'quiz' },
    { id: 'qu-apply', label: 'Use it',            badge: '→', task: 'apply' }
  ],

  /* ---------- learning goals (tick when the matching activity is done) ---------- */
  goals: [
    { act: 'spot',  t: 'Explain the <b>FIFO</b> rule and find queues in everyday life.', sub: 'Ticks when you explore all 6 examples on the “What is it” slide.' },
    { act: 'types', t: 'Tell a <b>simple queue</b>, a <b>circular queue</b> and a <b>deque</b> apart.', sub: 'Ticks when you sort all 6 statements on the “Concepts & lab” slide.' },
    { act: 'trace', t: 'Trace <b>front</b> and <b>rear</b> through enqueue and dequeue, including the wrap-around.', sub: 'Ticks when you make all 5 predictions on the “Visualiser” slide.' },
    { act: 'cx',    t: 'State the <b>time complexity</b> of queue operations, in arrays and in Python.', sub: 'Ticks when you match all 7 operations on the “Complexity” slide.' },
    { act: 'use',   t: 'Choose between a <b>circular queue</b> and a <b>deque</b> for a real task.', sub: 'Ticks when you sort all 6 tasks on the “Uses” slide.' }
  ],

  doneText: '🏁 Lesson complete! You have finished every activity on queues. Well done!',

  /* ---------- activities ---------- */
  activities: {

    warm: {
      type: 'warmup', tag: 'Think', title: 'Which auto takes the passenger?',
      gateMsg: 'Find the fair answer to continue',
      q: 'A new auto, A5, has just joined the line, and a passenger has bought a slip. Which auto should take the passenger?',
      options: [
        { t: 'A5, because it has just arrived and is closest to the ticket window', ok: false,
          why: 'The drivers of A1 to A4 would be very upset! If the newest auto always went first, the first auto could wait all day.' },
        { t: 'A1, because it has been waiting the longest', ok: true,
          why: 'Correct! The first auto to arrive is the first to leave. This rule is called First In, First Out, and it is exactly how a queue works.' },
        { t: 'Any auto: pick one at random', ok: false,
          why: 'That is not fair either: an auto could be unlucky again and again. A line exists so that everyone is served in order.' }
      ]
    },

    spot: {
      type: 'hotspots', tag: 'Explore', title: 'Queues around you',
      intro: 'Tap each example to see what waits in the queue, and where the front and the rear are.',
      gateMsg: 'Tap all 6 examples to continue',
      empty: '👆 Tap an example above to see its front, its rear and what waits in it.',
      items: [
        { em: '🏦', label: 'Bank token', pills: ['FIFO', 'Bank'], title: 'Tokens at a bank',
          html: '<div class="t-facts"><div><b>waiting</b><span>Customers holding token numbers.</span></div><div><b>front</b><span>The token shown on the display: served now.</span></div><div><b>rear</b><span>The newest token printed.</span></div></div>' },
        { em: '🖨️', label: 'Printer', pills: ['FIFO', 'Office'], title: 'The office printer',
          html: '<div class="t-facts"><div><b>waiting</b><span>Documents sent to the printer.</span></div><div><b>front</b><span>The document being printed now.</span></div><div><b>rear</b><span>The document sent most recently.</span></div></div>' },
        { em: '📞', label: 'Call centre', pills: ['FIFO', 'Phone'], title: '“Your call is in a queue”',
          html: '<div class="t-facts"><div><b>waiting</b><span>Callers on hold.</span></div><div><b>front</b><span>The caller who has waited longest: answered next.</span></div><div><b>rear</b><span>The caller who has just dialled in.</span></div></div>' },
        { em: '🚦', label: 'Traffic signal', pills: ['FIFO', 'Road'], title: 'Cars at a red light',
          html: '<div class="t-facts"><div><b>waiting</b><span>Cars stopped at the signal.</span></div><div><b>front</b><span>The car at the stop line: it moves first on green.</span></div><div><b>rear</b><span>The car that has just stopped at the back.</span></div></div>' },
        { em: '⏱️', label: 'CPU scheduling', pills: ['Circular', 'Computer'], title: 'Programs taking turns',
          html: '<div class="t-facts"><div><b>waiting</b><span>Programs ready to run.</span></div><div><b>front</b><span>The program that runs next, for a short time slice.</span></div><div><b>rear</b><span>Where an unfinished program goes back to wait.</span></div></div>' },
        { em: '⌨️', label: 'Keyboard buffer', pills: ['Circular', 'Computer'], title: 'Keys you type',
          html: '<div class="t-facts"><div><b>waiting</b><span>Keys pressed but not yet handled.</span></div><div><b>front</b><span>The oldest key: handled next.</span></div><div><b>rear</b><span>The key you pressed just now.</span></div></div>' }
      ]
    },

    types: {
      type: 'match', tag: 'Practice', title: 'Which kind of queue?',
      intro: 'Each statement is true for one kind of queue only. Choose it.',
      gateMsg: 'Sort all 6 statements to continue',
      options: ['Simple queue', 'Circular queue', 'Deque'], placeholder: 'Choose…',
      doneText: 'All 6 correct! A simple queue wastes freed cells, a circular queue reuses them, and a deque works at both ends.',
      items: [
        { v: 'Can report OVERFLOW while cells at the front are free', a: 'Simple queue',
          why: 'Its full test only looks at rear = MAX − 1. This is false overflow.', hint: 'Which queue never reuses the cells it has freed?' },
        { v: 'rear goes from index MAX − 1 back to index 0', a: 'Circular queue',
          why: 'rear ← (rear + 1) mod MAX wraps around.', hint: 'Which queue joins its last cell to its first?' },
        { v: 'Insertion and deletion are allowed at both ends', a: 'Deque',
          why: 'Deque means double-ended queue.', hint: 'Which name says “double-ended”?' },
        { v: 'Full when rear = MAX − 1', a: 'Simple queue',
          why: 'rear only moves forward, so it stops at the last index.', hint: 'Which queue’s rear never wraps around?' },
        { v: 'Can behave like a stack if you use only one end', a: 'Deque',
          why: 'Insert and delete at the same end: that is LIFO.', hint: 'Which queue lets you insert and delete at the same end?' },
        { v: 'Has input-restricted and output-restricted forms', a: 'Deque',
          why: 'Each form limits one of its two ends.', hint: 'Only a queue that uses both ends can restrict one of them.' }
      ]
    },

    trace: {
      type: 'predict', tag: 'Predict', title: 'Trace front and rear',
      intro: 'Arrays start at index 0, and an empty queue has front = rear = −1. Predict before you check.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['circular queue, MAX = 5', 'front = −1,  rear = −1   (empty)', 'enqueue(10)'],
          q: 'What are front and rear now?', options: ['front = 0, rear = 0', 'front = −1, rear = 0', 'front = 0, rear = 1'], a: 0,
          out: ['front = −1, so front ← 0', 'rear ← (−1 + 1) mod 5 = 0', 'Q[0] = 10'],
          why: 'The first enqueue must also set front to 0. Otherwise the queue would still look empty.' },
        { prompt: ['circular queue, MAX = 5', 'front = 2,  rear = 4', 'enqueue(60)'],
          q: 'Where does 60 go?', options: ['Index 5', 'Index 0', 'OVERFLOW'], a: 1,
          out: ['(4 + 1) mod 5 = 0,  and 0 ≠ front (2)', 'rear ← 0,  Q[0] = 60'],
          why: 'rear wraps around to index 0, which was freed earlier by a dequeue.' },
        { prompt: ['circular queue, MAX = 5', 'front = 2,  rear = 1', 'enqueue(70)'],
          q: 'What happens?', options: ['rear becomes 2', 'OVERFLOW', 'front becomes 3'], a: 1,
          out: [['(1 + 1) mod 5 = 2 = front  →  OVERFLOW', 'err'], 'the queue is unchanged'],
          why: 'The cell after rear is the front, so every cell is in use.' },
        { prompt: ['circular queue, MAX = 5', 'front = 3,  rear = 3', 'dequeue()'],
          q: 'What are front and rear after the dequeue?', options: ['front = 4, rear = 3', 'front = −1, rear = −1', 'UNDERFLOW'], a: 1,
          out: ['front = rear: this was the only element', 'front ← −1,  rear ← −1   (empty again)'],
          why: 'When the last element leaves, both indices are reset, so the queue is clearly empty.' },
        { prompt: ['deque, MAX = 6', 'front = 1,  rear = 0', 'delete_rear()'],
          q: 'Where does rear move?', options: ['Index −1', 'Index 5', 'Index 1'], a: 1,
          out: ['rear ← (0 − 1 + 6) mod 6 = 5'],
          why: 'rear steps backwards. Adding MAX before mod keeps the index between 0 and MAX − 1.' }
      ]
    },

    cx: {
      type: 'match', tag: 'Practice', title: 'How fast is it?',
      intro: 'Choose the time complexity of each operation on a queue of n elements.',
      gateMsg: 'Match all 7 operations to continue',
      options: ['O(1)', 'O(n)'], placeholder: 'Choose…',
      doneText: 'All 7 correct! Working at the ends is O(1); anything that visits or shifts every element is O(n).',
      items: [
        { v: 'Enqueue into a circular queue', a: 'O(1)',
          why: 'One mod calculation and one write.', hint: 'Does any other element move?' },
        { v: 'Dequeue from a circular queue', a: 'O(1)',
          why: 'Only front moves.', hint: 'Do the other elements shift forward?' },
        { v: 'Python: <code>list.pop(0)</code>', a: 'O(n)',
          why: 'Every remaining element shifts one place left.', hint: 'What happens to the rest of a Python list when the first item goes?' },
        { v: 'Python: <code>deque.popleft()</code>', a: 'O(1)',
          why: 'A deque is built to remove from the left quickly.', hint: 'Why does collections.deque exist at all?' },
        { v: 'Display every element', a: 'O(n)',
          why: 'Each element is visited once.', hint: 'How many elements must be printed?' },
        { v: 'Search for a value in the queue', a: 'O(n)',
          why: 'In the worst case you scan from front to rear.', hint: 'Can you jump to the middle of a queue?' },
        { v: 'Deque: insert at the front', a: 'O(1)',
          why: 'front steps back with a mod calculation.', hint: 'Does anything shift?' }
      ]
    },

    use: {
      type: 'match', tag: 'Practice', title: 'Circular queue or deque?',
      intro: 'For each task, choose the kind of queue that fits it best.',
      gateMsg: 'Sort all 6 tasks to continue',
      options: ['Circular queue', 'Deque'], placeholder: 'Choose…',
      doneText: 'All 6 correct! A fixed block that keeps cycling means a circular queue; work at both ends means a deque.',
      items: [
        { v: 'Round-robin CPU scheduling', a: 'Circular queue',
          why: 'Programs take turns, and an unfinished one goes to the back, again and again.', hint: 'Programs only join at the back and leave from the front.' },
        { v: 'Checking whether “madam” is a palindrome', a: 'Deque',
          why: 'You remove one letter from each end and compare.', hint: 'Which ends do you take letters from?' },
        { v: 'A fixed-size audio buffer in a music app', a: 'Circular queue',
          why: 'The same block of memory is reused as the song streams in.', hint: 'Data enters at one end and is played from the other, in a fixed block.' },
        { v: 'Keep only the last 10 actions of an undo history', a: 'Deque',
          why: 'New actions go in at one end, and the oldest is dropped from the other end.', hint: 'Undo takes the newest action, but the oldest one falls off. How many ends is that?' },
        { v: 'The maximum of every window of 3 numbers in a list', a: 'Deque',
          why: 'The sliding window adds at the back and removes from both ends.', hint: 'The window drops old numbers at one end and weak numbers at the other.' },
        { v: 'A keyboard buffer that reuses a small fixed block', a: 'Circular queue',
          why: 'Keys enter at the rear and are handled from the front, in a fixed block.', hint: 'Keys are always handled in the order they were pressed.' }
      ]
    },

    quiz: {
      type: 'quiz', pass: 7,
      gateMsg: 'Submit the quiz to continue',
      questions: [
        { q: 'A queue follows which principle?', o: ['LIFO', 'FIFO', 'Random order', 'Priority order'], a: 1, review: 'qu-s1',
          why: 'First In, First Out: elements leave in the order they arrived.' },
        { q: 'A simple (linear) queue has MAX = 5, front = 3 and rear = 4. What happens on enqueue?', o: ['Item goes to index 0', 'OVERFLOW, although cells 0–2 are free', 'Item replaces Q[3]', 'UNDERFLOW'], a: 1, review: 'qu-s2',
          why: 'The simple queue tests rear = MAX − 1, so it reports overflow even though the front cells are empty: false overflow.' },
        { q: 'What is the “full” condition of a circular queue (0-based array, front = −1 when empty)?', o: ['rear = MAX − 1', 'front = rear', '(rear + 1) mod MAX = front', 'front = 0'], a: 2, review: 'qu-s3',
          why: 'The queue is full when the next position after rear (going round the circle) is the front.' },
        { q: 'In a circular queue with MAX = 8, rear = 7 and front = 3, where does the next element go?', o: ['Index 8', 'Index 0', 'Index 3', 'Overflow occurs'], a: 1, review: 'qu-s3',
          why: 'rear ← (7 + 1) mod 8 = 0, and 0 ≠ front (3), so index 0 is free.' },
        { q: 'A deque that allows insertion at only one end but deletion at both ends is called:', o: ['Output-restricted deque', 'Input-restricted deque', 'Priority queue', 'Circular queue'], a: 1, review: 'qu-s2',
          why: 'Input (insertion) is restricted to one end; output (deletion) happens at both ends.' },
        { q: 'Which algorithm uses a queue to visit graph vertices level by level?', o: ['Depth-First Search', 'Breadth-First Search', 'Binary search', 'Quick sort'], a: 1, review: 'qu-s5',
          why: 'BFS enqueues the neighbours of each vertex and processes them in FIFO order, level by level.' },
        { q: 'Why is collections.deque preferred over a Python list for a queue?', o: ['A list cannot store duplicates', 'deque.popleft() is O(1); list.pop(0) is O(n)', 'deque sorts elements automatically', 'A list cannot grow'], a: 1, review: 'qu-s4',
          why: 'Removing from the front of a list shifts every remaining element.' },
        { q: 'A circular queue has MAX = 10, front = 7, rear = 2. How many elements does it contain?', o: ['5', '6', '4', '9'], a: 1, review: 'qu-s3',
          why: 'It has wrapped (rear < front): MAX − front + rear + 1 = 10 − 7 + 2 + 1 = 6 (indices 7, 8, 9, 0, 1, 2).' },
        { q: 'Starting with an empty queue: enqueue 5, enqueue 8, dequeue, enqueue 3. Which element is at the front now?', o: ['5', '8', '3', 'The queue is empty'], a: 1, review: 'qu-s1',
          why: '5 leaves first, because it arrived first. 8 is now the oldest element, so it is at the front; 3 is at the rear.' },
        { q: 'A deque is stored in a circular array with MAX = 6 and front = 0. Where does insert_front put the new element?', o: ['Index −1', 'Index 5', 'Index 1', 'Nowhere: overflow'], a: 1, review: 'qu-s3',
          why: 'front ← (0 − 1 + 6) mod 6 = 5. Stepping back from index 0 wraps around to the last cell.' }
      ]
    },

    apply: {
      type: 'match', mode: 'check', tag: 'Your turn', title: 'The clinic token system',
      intro: 'Use the code above. <code>append</code> adds at the rear and <code>popleft</code> removes from the front.',
      gateMsg: 'Answer every question correctly to finish',
      placeholder: 'Choose…', checkLabel: 'Check my answers',
      doneText: 'Perfect! Patients join at the rear, the doctor calls from the front, and collections.deque does both in O(1).',
      items: [
        { v: 'Who did the doctor call first?', label: 'Called first',
          options: ['Asha', 'Meena', 'Imran'], a: 'Asha',
          why: 'Asha took the first token.', hint: 'Who joined the queue first?' },
        { v: 'Who will the doctor call next?', label: 'Called next',
          options: ['Ravi', 'Meena', 'Imran'], a: 'Ravi',
          why: 'Ravi is now at the front.', hint: 'Look at the first name in the printed list.' },
        { v: 'Where did Imran join the queue?', label: 'Imran joined at',
          options: ['The front', 'The rear'], a: 'The rear',
          why: 'append adds at the rear.', hint: 'Which end does append use?' },
        { v: 'Which principle does the clinic follow?', label: 'Principle',
          options: ['FIFO', 'LIFO'], a: 'FIFO',
          why: 'The first patient in is the first patient called.', hint: 'Is the newest patient called first?' },
        { v: 'How long does <code>popleft()</code> take?', label: 'Time for popleft',
          options: ['O(1)', 'O(n)'], a: 'O(1)',
          why: 'A deque removes from the left without shifting anything.', hint: 'Compare it with list.pop(0) on the Complexity slide.' },
        { v: 'The clinic switches to a fixed array of 5 token slots that reuses freed slots. Which kind of queue is that?', label: 'Fixed slots',
          options: ['Simple queue', 'Circular queue', 'Deque'], a: 'Circular queue',
          why: 'Reusing freed slots in a fixed array is what a circular queue does.', hint: 'Which queue avoids false overflow?' }
      ]
    }
  },

  /* ---------- teacher explanations ----------
     A sentence is a plain string, or ["sentence", action, action, …].
     Never give away quiz or practice answers here: clues only. */
  explain: {
    'qu-home': [
      ['Hello, and welcome to this lesson on queues.', { wt: 'Today: QUEUES 🎟️' }],
      ['You stand in queues every day: at the railway ticket window, at the bank, at the canteen counter.', { w: 'first come, first served' }],
      ['Look at this queue. Numbers join at one end, and leave from the other.', { b: '#qu-home .hero-q .cells' }],
      ['Ten arrived first, so ten will leave first.', { c: '#qu-home .hero-q .cells b.f' }, { n: 'first in, first out', at: '#qu-home .hero-q', p: 'below' }],
      ['In this lesson you will learn three kinds of queue: the simple queue, the circular queue and the double-ended queue.', { b: '#qu-home .ov-grid' }],
      ['There is a lab that shows why the circular queue was invented, and an animated visualiser for every operation.', { c: '#qu-home .ov[data-go="qu-s3"]' }],
      ['At the end there is a short scored quiz. You need seven out of ten to pass.', { c: '#qu-home .ov[data-go="qu-quiz"]' }],
      'On every slide, press Listen to hear me explain it, and watch the marks I draw on the screen.',
      'Let us start with a quick warm-up. Press Next.'
    ],

    'qu-warm': [
      ['Here is a small puzzle from outside a railway station.', { wt: 'Warm-up 🧠' }],
      ['At the prepaid auto stand, the autos wait in a line.', { b: '#qu-warm .fig' }],
      'New autos join the line at the back. The auto at the front takes the next passenger.',
      'Now a new auto arrives, and a passenger buys a slip at the same moment.',
      'Think about what is fair to the drivers who have been waiting.',
      ['Choose your answer below. This question is not scored, so take your time, and read the feedback for every option you try.', { b: '#qu-warm .t-opts' }]
    ],

    'qu-goals': [
      ['Let us see what you will be able to do by the end of this lesson.', { wt: 'Your goals 🎯' }],
      ['First, you will explain the first in, first out rule, and find queues in everyday life.', { h: '#qu-goals .t-goal:nth-child(1)' }],
      ['Second, you will tell the three kinds of queue apart.', { h: '#qu-goals .t-goal:nth-child(2)' }],
      ['Third, you will trace front and rear, including the moment rear wraps around to the beginning.', { h: '#qu-goals .t-goal:nth-child(3)' }],
      ['Front is where elements leave, and rear is where they join, just like the two ends of a bus queue.', { keep: 1 }, { n: 'front = leave\nrear = join', at: '#qu-goals .t-goal:nth-child(3)', p: 'tr' }],
      ['Fourth, you will state how fast each queue operation is, in an array and in Python.', { h: '#qu-goals .t-goal:nth-child(4)' }],
      ['And fifth, you will choose the right kind of queue for a real task.', { h: '#qu-goals .t-goal:nth-child(5)' }],
      ['Each goal gets a tick when you finish its activity. Let us begin.', { c: '#qu-goals .t-goal:nth-child(1) .t-tick' }, { n: 'gets a tick ✓', at: '#qu-goals .t-goal:nth-child(1) .t-tick', p: 'right' }]
    ],

    'qu-s1': [
      ['Let us start with the definition.', { b: '#qu-s1 .box.def' }],
      'A queue is a linear data structure. Elements are inserted at one end, called the rear, and removed from the other end, called the front.',
      ['The element that comes in first goes out first. We call this first in, first out, or FIFO.', { w: 'FIFO = First In, First Out' }],
      'Think of a ticket counter. Newcomers join at the back, and the person at the front is served first. Nobody jumps the line.',
      ['Look at figure one. Enqueue adds at the rear, and dequeue removes from the front.', { b: '#qu-s1 .fig' }],
      ['Why do we need queues? Whenever many requests compete for one resource, they must wait their turn.', { u: '#qu-s1 h3:nth-of-type(1)' }],
      'Twenty students send their files to one printer. The printer must print them in the order they arrived.',
      ['Queues are also at the heart of operating systems and of graph searching, which you will meet later.', { b: '#qu-s1 h3:nth-of-type(2) + ul' }],
      ['And when done right, adding and removing both take constant time.', { h: '#qu-s1 h3:nth-of-type(2) + ul li:nth-child(4)' }],
      ['Now look at these everyday examples.', { b: '#qu-s1 .grid3' }],
      ['Below them, tap each example to see what waits in the queue, and where its front and rear are. Here is the bank.', { hs: 0 }, { b: '#qu-s1 .t-hs-detail' }],
      'Now tap the other five yourself. Notice that two of them keep going round and round.'
    ],

    'qu-s2': [
      ['This slide gives you the words, and the three kinds of queue.', { wt: 'Words and types 📖' }],
      ['Front is the index of the first element, the next one to leave.', { h: '#qu-s2 h3:nth-of-type(1) + .tbl-wrap tr:nth-child(2)' }],
      ['Rear is the index of the last element, where the newest one was added.', { h: '#qu-s2 h3:nth-of-type(1) + .tbl-wrap tr:nth-child(3)' }],
      ['Overflow means adding to a full queue, and underflow means removing from an empty one.', { h: '#qu-s2 h3:nth-of-type(1) + .tbl-wrap tr:nth-child(7)' }, { h: '#qu-s2 h3:nth-of-type(1) + .tbl-wrap tr:nth-child(8)' }],
      ['In an array, an empty queue has front and rear both equal to minus one.', { b: '#qu-s2 h3:nth-of-type(3) + p' }, { w: 'empty: front = rear = −1' }],
      ['Now the simple queue. Its rear only moves forward. Look at this picture.', { b: '#qu-s2 h4:nth-of-type(1) + p + .fig' }],
      ['Rear is at the last cell, so the queue says it is full. But cells zero and one are empty! This is called false overflow.', { keep: 1 }, { n: 'free cells, yet “full”! 😮', at: '#qu-s2 h4:nth-of-type(1) + p + .fig', p: 'below' }],
      'It is like a cinema hall that refuses new viewers because the last seat is taken, while the front rows are empty.',
      ['The circular queue fixes this. After the last cell, rear goes back to cell zero.', { b: '#qu-s2 h4:nth-of-type(2) + p + .fig' }],
      ['The deque allows adding and removing at both ends.', { u: '#qu-s2 h4:nth-of-type(3)' }],
      ['Now try the lab. Press show false overflow, and compare the two queues side by side.', { c: '#wc-demo' }],
      ['Then the activity at the bottom: for each statement, decide which kind of queue it describes.', { b: '#qu-s2 [data-act="types"] .t-match' }]
    ],

    'qu-s3': [
      ['Now the algorithms. Every queue operation simply moves front or rear, and nothing ever shifts.', { wt: 'Move front and rear ➡️' }],
      ['Here is enqueue for the simple queue. First, check for overflow.', { h: '#qu-op-sq > .op:nth-child(1) pre.pseudo', line: 2 }],
      ['If the queue was empty, front must also move to zero. Students often forget this line.', { h: '#qu-op-sq > .op:nth-child(1) pre.pseudo', line: 3 }],
      ['Then rear moves forward, and the item is stored there.', { h: '#qu-op-sq > .op:nth-child(1) pre.pseudo', line: [4, 5] }],
      ['Dequeue takes the item at the front. If it was the only element, both front and rear go back to minus one.', { b: '#qu-op-sq > .op:nth-child(2) pre.pseudo' }],
      ['Now open the circular queue tab.', { tab: '#qu-s3 .tab-btn[data-pane="qu-op-cq"]' }, { c: '#qu-s3 .tab-btn[data-pane="qu-op-cq"]' }],
      ['The full test changes. The queue is full when the cell after rear is the front.', { h: '#qu-op-cq > .op:nth-child(1) pre.pseudo', line: 2 }],
      ['And rear moves with mod. Mod gives the remainder, so after the last index, rear comes back to zero.', { h: '#qu-op-cq > .op:nth-child(1) pre.pseudo', line: 4 }, { w: 'rear ← (rear + 1) mod MAX' }],
      'It is like the hours on a clock. After twelve comes one again, not thirteen.',
      ['The exam box shows how to count the elements, even when the queue has wrapped around.', { b: '#qu-op-cq > .box.exam' }],
      ['In a deque, the front can also step backwards. Adding MAX before mod keeps the index from going negative.', { tab: '#qu-s3 .tab-btn[data-pane="qu-op-dq"]' }, { b: '#qu-op-dq > p' }],
      ['Now play with the visualiser. Choose a queue type, then fill it, dequeue twice, and try to enqueue again.', { tab: '#qu-s3 .tab-btn[data-pane="qu-op-sq"]' }, { c: '#qv-type' }],
      ['Then try the prediction activity at the bottom. Work out front and rear on paper first.', { b: '#qu-s3 [data-act="trace"] .t-stepper' }]
    ],

    'qu-s4': [
      ['How fast are queue operations? Let us read the table.', { wt: 'How fast? ⏱️' }, { b: '#qu-s4 h3:nth-of-type(1) + .tbl-wrap' }],
      ['Enqueue and dequeue are constant time in every kind of queue, because only front or rear moves.', { h: '#qu-s4 h3:nth-of-type(1) + .tbl-wrap tr:nth-child(2)' }, { h: '#qu-s4 h3:nth-of-type(1) + .tbl-wrap tr:nth-child(3)' }],
      ['Inserting at the front and deleting at the rear are only allowed in a deque.', { h: '#qu-s4 h3:nth-of-type(1) + .tbl-wrap tr:nth-child(4)' }],
      ['Displaying or searching must visit the elements one by one, so that grows with n.', { h: '#qu-s4 h3:nth-of-type(1) + .tbl-wrap tr:nth-child(7)' }],
      ['Now an important Python pitfall. Read this box carefully.', { b: '#qu-s4 .box.warn' }],
      'Removing the first item of a Python list makes every other item move one place forward, like everyone in a bus queue taking one step.',
      ['Python’s collections module has a deque that is built for both ends.', { w: 'Python queue → collections.deque' }],
      ['For space, an array queue reserves MAX cells. A circular queue reuses them; a simple queue may waste them.', { u: '#qu-s4 h3:nth-of-type(2)' }],
      ['This table compares the three kinds of queue. Look closely at the full condition of each.', { b: '#qu-s4 h3:nth-of-type(3) + .tbl-wrap' }],
      ['And the last table compares a stack with a queue. A stack uses one end, a queue uses two.', { b: '#qu-s4 h3:nth-of-type(4) + .tbl-wrap' }],
      ['Now try the matching activity. For each operation ask: does anything have to shift or be visited one by one?', { b: '#qu-s4 [data-act="cx"] .t-match' }]
    ],

    'qu-s5': [
      ['Queues are everywhere in computing. Let us look at a few uses.', { wt: 'Where queues are used 🌍' }, { b: '#qu-s5 h3:nth-of-type(1) + .grid2' }],
      ['Your computer runs many programs by giving each one a short turn, in a circular queue.', { h: '#qu-s5 h3:nth-of-type(1) + .grid2 .mini:nth-child(1)' }],
      ['Breadth first search visits a graph level by level, using a queue. You will meet it in module four.', { h: '#qu-s5 h3:nth-of-type(1) + .grid2 .mini:nth-child(3)' }],
      ['A video player keeps the next few seconds of video ready in a circular buffer.', { h: '#qu-s5 h3:nth-of-type(1) + .grid2 .mini:nth-child(8)' }],
      ['Now try the application lab. Press run, and watch processes take turns on the processor.', { c: '#rr-run' }],
      ['The Gantt chart shows who ran, and when.', { b: '#rr-gantt' }],
      ['You can also switch to the palindrome checker, which uses a deque.', { c: '#ap-mode button[data-m="pal"]' }],
      ['The biggest advantage of a queue is fairness: it serves in order of arrival.', { b: '#qu-s5 h3:nth-of-type(2) + .grid2 .mini:nth-child(1)' }],
      ['The biggest drawback of the simple queue is false overflow.', { b: '#qu-s5 h3:nth-of-type(3) + .grid2 .mini:nth-child(1)' }],
      ['The special cases table is gold for exams. Look at this row: dequeuing the only element must reset both indices.', { h: '#qu-s5 h3:nth-of-type(4) + .tbl-wrap tr:nth-child(3)' }],
      ['And in the common mistakes, notice the one about displaying a queue that has wrapped around.', { h: '#qu-s5 .box.warn li:nth-child(5)' }],
      ['Then try the activity at the bottom: circular queue or deque?', { b: '#qu-s5 [data-act="use"] .t-match' }],
      'Here is the clue. If items always join at one end and leave from the other, in a fixed block, think circular queue. If both ends are busy, think deque.'
    ],

    'qu-s6': [
      ['Now let us see queues in real Python code. There are five programs on this slide.', { wt: 'Queues in Python 🐍' }, { b: '#qu-s6 .tabs' }],
      ['Program one is a simple queue in a fixed array. Its last line of output shows false overflow.', { tab: '#qu-s6 .tab-btn[data-pane="qu-c1"]' }, { b: '#qu-c1 pre.out' }],
      ['Program two is a circular queue. Find the enqueue method and look for the mod.', { tab: '#qu-s6 .tab-btn[data-pane="qu-c2"]' }, { h: '#qu-c2 .code-wrap pre', line: [24, 33] }],
      ['Read the note below it. The order in the array is not the same as the order in the queue.', { b: '#qu-c2 .box.tip' }],
      ['Program three is a deque in a circular array.', { tab: '#qu-s6 .tab-btn[data-pane="qu-c3"]' }, { c: '#qu-s6 .tab-btn[data-pane="qu-c3"]' }],
      ['Program four shows the way real Python programmers make a queue, with collections dot deque.', { tab: '#qu-s6 .tab-btn[data-pane="qu-c4"]' }, { h: '#qu-c4 .code-wrap pre', line: [6, 11] }],
      'Append adds at the rear, popleft removes from the front, and both are constant time.',
      ['Program five uses queues for round robin scheduling, a palindrome check, and a game called hot potato.', { tab: '#qu-s6 .tab-btn[data-pane="qu-c5"]' }, { b: '#qu-c5 > p' }],
      ['Use the copy button to paste any program into your own editor. Run it, then change it. That is the best way to learn.', { c: '#qu-c5 .copy-btn' }]
    ],

    'qu-s7': [
      ['This slide is for practice, like the exercises at the end of a textbook chapter.', { wt: 'Practice time ✍️' }],
      ['Part A has conceptual questions. Answer each one aloud, or on paper, before you open the answer.', { b: '#qu-s7 > details' }],
      ['Part B has programming exercises. Pick at least two, and write the code yourself.', { b: '#qu-s7 > ol' }],
      ['Part C asks you to predict the output of small programs.', { b: '#qu-s7 .grid2' }],
      ['In the last one, ask yourself: which end does pop take from, when you give it no index?', { c: '#qu-s7 .grid2 > div:nth-child(4) pre' }, { n: 'which end? 🤔', at: '#qu-s7 .grid2 > div:nth-child(4) pre', p: 'below' }],
      ['Part D is a trace question. Draw a table with the operation, front, rear and the whole array.', { b: '#qu-s7 h3:nth-of-type(4) + p' }, { w: 'operation | front | rear | array' }],
      'Before every enqueue, check the full condition first. Before every dequeue, check for empty.',
      ['Part E shows a circular queue. Find front and rear, then count the cells between them, going round the circle.', { b: '#qu-s7 .fig' }],
      ['When you are ready, go to the final quiz with this button, or simply press Next.', { c: '#qu-s7 [data-go="qu-quiz"]' }]
    ],

    'qu-quiz': [
      ['Welcome to the final quiz. There are ten questions, and you need seven correct answers to pass.', { u: '#qu-quiz .t-eyebrow' }],
      ['Before you start, let us quickly revise the main ideas, without giving away any answers.', { wt: 'Quick revision 📝' }],
      ['Remember the rule: in at the rear, out at the front.', { w: 'rear = join      front = leave' }],
      ['For a simple queue, think about where rear stops.', { w: 'simple queue: rear never comes back' }],
      ['For a circular queue, use mod to move around the circle, and check the cell after rear.', { w: 'circular: (index + 1) mod MAX' }],
      ['When counting elements, first ask whether the queue has wrapped around.', { w: 'count: has it wrapped?' }],
      ['Read every question slowly.', { u: '#qu-quiz .t-q:nth-child(1) .t-q-t' }],
      ['Choose one answer for each question, then press Submit answers at the bottom.', { c: '#qu-quiz .t-quiz-submit' }],
      'After you submit, you will see the correct answer and a short explanation for every question.',
      'If you do not pass the first time, do not worry. Review the slides it suggests, and try again. All the best!'
    ],

    'qu-apply': [
      ['Let us finish with a queue you have surely stood in: the token queue at a clinic.', { wt: 'Queues at a clinic 🏥' }],
      ['The reception software keeps the waiting patients in a deque.', { h: '#qu-apply-code', line: [1, 2] }],
      ['Three patients take tokens, one after another.', { h: '#qu-apply-code', line: [3, 4] }],
      ['Then the doctor calls the next patient.', { h: '#qu-apply-code', line: 5 }, { n: 'who leaves first? 🤔', at: '#qu-apply-code', p: 'tr' }],
      ['A new patient takes a token, and the program prints who is still waiting.', { h: '#qu-apply-code', line: [6, 7] }, { b: '#qu-apply pre.out' }],
      ['Now answer the questions below. For each one, ask yourself: which end does this happen at?', { b: '#qu-apply .t-match' }],
      'Choose all the answers first, then press Check my answers. If something is wrong, read the hint and try again.',
      ['Finally, read the big idea and the key takeaways. They are a perfect summary for your revision notes.', { b: '#qu-apply .box.exam' }],
      'Well done for finishing this lesson. Next time you wait for your token, remember: you are in a queue, first in, first out!'
    ]
  }
};
