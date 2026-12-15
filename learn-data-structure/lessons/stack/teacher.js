/* ==========================================================================
   LESSON DATA: Stack
   Read by assets/teacher/teacher.js. Contains this lesson's slide list,
   learning goals, activities, final quiz and teacher explanations.
   Format: see assets/teacher/README.md
   ========================================================================== */
(window.IDN_TEACH = window.IDN_TEACH || {}).lesson = {
  root: 'dsa-st',

  /* ---------- slides, in order ---------- */
  slides: [
    { id: 'st-home',  label: 'Home',            badge: '⌂' },
    { id: 'st-warm',  label: 'Warm-up',         badge: '★', task: 'warm' },
    { id: 'st-goals', label: 'Goals',           badge: '🎯' },
    { id: 'st-s1',    label: 'What is it',      task: 'lifo' },
    { id: 'st-s2',    label: 'Concepts & lab',  task: 'repr' },
    { id: 'st-s3',    label: 'Visualiser',      task: 'trace' },
    { id: 'st-s4',    label: 'Complexity',      task: 'cx' },
    { id: 'st-s5',    label: 'Uses, pros & cons', task: 'uses' },
    { id: 'st-s6',    label: 'Python' },
    { id: 'st-s7',    label: 'Practice' },
    { id: 'st-quiz',  label: 'Quiz',            badge: '✓', task: 'quiz' },
    { id: 'st-apply', label: 'Use it',          badge: '→', task: 'apply' }
  ],

  /* ---------- learning goals (tick when the matching activity is done) ---------- */
  goals: [
    { act: 'lifo',  t: 'Explain <b>last in, first out</b> using everyday examples.', sub: 'Ticks when you explore all 6 examples on the “What is it” slide.' },
    { act: 'repr',  t: 'Compare the <b>array (list)</b> and <b>linked list</b> ways of building a stack.', sub: 'Ticks when you open all 4 cards on the “Concepts & lab” slide.' },
    { act: 'trace', t: 'Trace <b>push, pop and peek</b> step by step, including overflow.', sub: 'Ticks when you make all 5 predictions on the “Visualiser” slide.' },
    { act: 'cx',    t: 'State the <b>time complexity</b> of each stack operation.', sub: 'Ticks when you match all 6 operations on the “Complexity” slide.' },
    { act: 'uses',  t: 'Decide when a problem needs a <b>stack</b> and when it needs a <b>queue</b>.', sub: 'Ticks when you sort all 7 tasks on the “Uses” slide.' }
  ],

  doneText: '🏁 Lesson complete! You have finished every activity on stacks. Well done!',

  /* ---------- activities ---------- */
  activities: {

    warm: {
      type: 'warmup', tag: 'Think', title: 'Which plate goes first?',
      gateMsg: 'Find the right plate to continue',
      q: 'A guest walks up to the counter. Which plate will the guest pick up?',
      options: [
        { t: 'Plate 1, the first one that was washed', ok: false,
          why: 'Plate 1 is at the very bottom. To reach it, the guest would first have to lift three plates. Nobody does that at a buffet.' },
        { t: 'Plate 4, the one on top', ok: true,
          why: 'Correct! The guest takes the plate on top, which is the one placed <b>last</b>. Last in, first out: that is exactly how a stack works.' },
        { t: 'Any plate from the middle of the pile', ok: false,
          why: 'Pulling a plate from the middle is slow and risky: the plates above it could fall. In a pile, only the top plate is easy to reach.' }
      ]
    },

    lifo: {
      type: 'hotspots', tag: 'Explore', title: 'LIFO in real life',
      intro: 'Tap each example to see what push, pop and top mean in that situation.',
      gateMsg: 'Tap all 6 examples to continue',
      empty: '👆 Tap an example above to see its push, pop and top.',
      items: [
        { em: '🍽️', label: 'Pile of plates', pills: ['LIFO', 'Canteen'], title: 'The canteen plate pile',
          html: '<div class="t-facts"><div><b>push</b><span>A washed plate is placed on top of the pile.</span></div><div><b>pop</b><span>A student takes the plate from the top.</span></div><div><b>top</b><span>The plate that was placed most recently.</span></div></div>' },
        { em: '↩️', label: 'Undo (Ctrl+Z)', pills: ['LIFO', 'Editors'], title: 'Undo in a text editor',
          html: '<div class="t-facts"><div><b>push</b><span>Every change you make is saved on the undo stack.</span></div><div><b>pop</b><span>Ctrl+Z takes the latest change off the stack and reverses it.</span></div><div><b>top</b><span>Your most recent change.</span></div></div>' },
        { em: '🌐', label: 'Browser Back', pills: ['LIFO', 'Web'], title: 'The browser Back button',
          html: '<div class="t-facts"><div><b>push</b><span>Opening a new page adds it to the history stack.</span></div><div><b>pop</b><span>Pressing Back removes the latest page.</span></div><div><b>top</b><span>The page you are looking at right now.</span></div></div>' },
        { em: '📚', label: 'Stack of books', pills: ['LIFO', 'Library'], title: 'A stack of books on a desk',
          html: '<div class="t-facts"><div><b>push</b><span>Placing a book on the pile.</span></div><div><b>pop</b><span>Lifting the book from the top.</span></div><div><b>top</b><span>The book that was placed last. To reach the bottom book, every book above it must go first.</span></div></div>' },
        { em: '💍', label: 'Bangles', pills: ['LIFO', 'Everyday'], title: 'Bangles on a wrist',
          html: '<div class="t-facts"><div><b>push</b><span>Sliding one more bangle on over the hand.</span></div><div><b>pop</b><span>Taking a bangle off over the hand.</span></div><div><b>top</b><span>The bangle that was put on last, nearest to the hand.</span></div></div>' },
        { em: '🧮', label: 'Calculator', pills: ['LIFO', 'Software'], title: 'Evaluating an expression',
          html: '<div class="t-facts"><div><b>push</b><span>Each number is pushed onto an operand stack.</span></div><div><b>pop</b><span>An operator pops the two latest numbers, works out the answer and pushes the result.</span></div><div><b>top</b><span>The latest number or result.</span></div></div>' }
      ]
    },

    repr: {
      type: 'accordion', tag: 'Compare', title: 'Array or linked list? Four key questions',
      intro: 'Open each card to compare the two ways of building the same stack.',
      gateMsg: 'Open all 4 cards to continue',
      cards: [
        { ico: 'top', title: 'Where is the top?', sub: 'index or pointer',
          html: '<div class="t-two"><div class="t-box"><b>Array / list</b><code>top</code> is an <b>index</b> into <code>S[0 … MAX−1]</code>.</div><div class="t-box alt"><b>Linked list</b><code>top</code> is a <b>pointer</b> to the first node.</div></div>' },
        { ico: '∅', title: 'When is the stack empty?', sub: 'the starting value of top',
          html: '<div class="t-two"><div class="t-box"><b>Array / list</b><code>top = −1</code>. The first push makes it 0.</div><div class="t-box alt"><b>Linked list</b><code>top = NULL</code>: there are no nodes at all.</div></div>' },
        { ico: 'MAX', title: 'When is it full?', sub: 'overflow',
          html: '<div class="t-two"><div class="t-box"><b>Array / list</b><code>top = MAX − 1</code>. The next push is an <b>OVERFLOW</b>. (A Python list grows by itself, so it never overflows.)</div><div class="t-box alt"><b>Linked list</b>Only when memory runs out and <code>GETNODE()</code> returns NULL.</div></div>' },
        { ico: '⇅', title: 'Where do push and pop happen?', sub: 'both are O(1)',
          html: '<div class="t-two"><div class="t-box"><b>Array / list</b>At index <code>top</code>. In Python: <code>append()</code> and <code>pop()</code> at the <b>end</b> of the list.</div><div class="t-box alt"><b>Linked list</b>At the <b>head</b>: push = insert at beginning, pop = delete at beginning.</div></div>' }
      ]
    },

    trace: {
      type: 'predict', tag: 'Predict', title: 'Trace it: guess first, then check',
      intro: 'An array stack with MAX = 3. For each step, predict the result before you look.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: [['# MAX = 3, the stack is empty', 'c'], 'top = -1', 'push(7)'],
          q: 'What is the value of <code>top</code> now?', options: ['-1', '0', '1'], a: 1,
          out: ['top = 0', 'stack (bottom → top): 7'],
          why: 'PUSH first moves top up from −1 to 0, then stores 7 in <code>S[0]</code>.' },
        { prompt: ['stack (bottom → top): 7      top = 0', 'push(14)'],
          q: 'What is the value of <code>top</code> now?', options: ['0', '1', '2'], a: 1,
          out: ['top = 1', 'stack (bottom → top): 7, 14'],
          why: 'top moves up by one again, and 14 is stored in <code>S[1]</code>.' },
        { prompt: ['stack (bottom → top): 7, 14      top = 1', 'pop()'],
          q: 'Which value does <code>pop()</code> return?', options: ['7', '14', 'None'], a: 1,
          out: ['returns 14', 'top = 0'],
          why: 'Pop removes the top element. 14 went in last, so it comes out first (LIFO).' },
        { prompt: ['stack (bottom → top): 7      top = 0', 'peek()'],
          q: 'What does <code>peek()</code> give, and what happens to <code>top</code>?', options: ['7, top stays 0', '7, top becomes -1', 'None, top stays 0'], a: 0,
          out: ['returns 7', 'top = 0  (unchanged)'],
          why: 'Peek only reads <code>S[top]</code>. It never changes top.' },
        { prompt: [['# MAX = 3', 'c'], 'stack (bottom → top): 7, 21, 28      top = 2', 'push(35)'],
          q: 'What happens?', options: ['35 is stored in S[3]', 'OVERFLOW', 'UNDERFLOW'], a: 1,
          out: [['OVERFLOW: the stack is full', 'err'], 'top = 2  (unchanged)'],
          why: 'top = 2 = MAX − 1, so there is no free cell. PUSH reports overflow and changes nothing.' }
      ]
    },

    cx: {
      type: 'match', tag: 'Practice', title: 'How fast is it?',
      intro: 'Choose the time complexity of each operation. You will see straight away if you are right.',
      gateMsg: 'Match all 6 operations to continue',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], placeholder: 'Choose…',
      doneText: 'All 6 correct! Work that touches only the top is O(1); work that visits every item is O(n).',
      items: [
        { v: '<code>push</code> on an array stack', a: 'O(1)',
          why: 'Only the top changes: one check, one increment, one store.', hint: 'Does push depend on how many items are already in the stack?' },
        { v: '<code>pop</code> on a linked-list stack', a: 'O(1)',
          why: 'Only the head node is unlinked.', hint: 'Pop works at the head of the list. Do we need to walk through the list?' },
        { v: '<code>peek</code>', a: 'O(1)',
          why: 'The top is read directly.', hint: 'We already know where the top is.' },
        { v: '<code>display</code> all elements', a: 'O(n)',
          why: 'Every one of the n elements is visited once.', hint: 'How many elements have to be printed?' },
        { v: 'Search the stack for a value', a: 'O(n)',
          why: 'In the worst case every element is checked.', hint: 'The value might be at the very bottom.' },
        { v: '<code>insert(0, x)</code> on a Python list used as a stack', a: 'O(n)',
          why: 'Every existing element shifts one place to the right.', hint: 'What happens to the other elements when you insert at the front?' }
      ]
    },

    uses: {
      type: 'match', tag: 'Practice', title: 'Stack or queue?',
      intro: 'Some everyday tasks need a stack and some need a queue. Choose one for each task.',
      gateMsg: 'Sort all 7 tasks to continue',
      options: ['Stack', 'Queue'], placeholder: 'Stack or queue?',
      doneText: 'All 7 correct! Newest first means a stack; oldest first means a queue.',
      items: [
        { v: 'Undo in a text editor', a: 'Stack',
          why: 'The latest change is undone first.', hint: 'Which change does Undo reverse first: the oldest or the newest?' },
        { v: 'People waiting at a railway ticket counter', a: 'Queue',
          why: 'The person who came first is served first.', hint: 'Who gets served first at a ticket window?' },
        { v: 'The browser Back button', a: 'Stack',
          why: 'Back returns to the page you opened most recently.', hint: 'Back takes you to the latest page, not the first one.' },
        { v: 'Checking balanced brackets <code>{ [ ( ) ] }</code>', a: 'Stack',
          why: 'The bracket opened last must be closed first.', hint: 'Which bracket must be closed first?' },
        { v: 'A bank token system (token 1 is called first)', a: 'Queue',
          why: 'Tokens are called in the order they were given.', hint: 'Are tokens called in the order they were given, or in reverse?' },
        { v: 'Function calls and recursion', a: 'Stack',
          why: 'The function called last finishes first.', hint: 'When A calls B, which one finishes first?' },
        { v: 'Converting 13 to binary by reading the remainders in reverse', a: 'Stack',
          why: 'Remainders are pushed, then popped in reverse order.', hint: 'The remainders are read in the reverse of the order they were made.' }
      ]
    },

    quiz: {
      type: 'quiz', pass: 7,
      gateMsg: 'Submit the quiz to continue',
      questions: [
        { q: 'A stack works on which principle?', o: ['FIFO', 'LIFO', 'Random access', 'Priority order'], a: 1, review: 'st-s1',
          why: 'Last In, First Out: the most recently pushed element is the first to be popped.' },
        { q: 'An array stack has MAX = 5 and <code>top = 4</code> (0-based). What happens on <code>push(9)</code>?', o: ['9 is stored in <code>S[5]</code>', '9 replaces <code>S[4]</code>', 'OVERFLOW is reported', 'UNDERFLOW is reported'], a: 2, review: 'st-s3',
          why: '<code>top = MAX − 1 = 4</code> means the stack is full, so PUSH reports overflow and changes nothing.' },
        { q: 'In a 0-based array implementation, what is the value of <code>top</code> for an empty stack?', o: ['0', '−1', 'MAX', 'NULL'], a: 1, review: 'st-s2',
          why: '<code>top = −1</code> means no element is stored; the first push makes top 0.' },
        { q: 'In a linked list implementation of a stack, push corresponds to:', o: ['Insert at the end', 'Insert at the beginning', 'Insert after the middle node', 'Delete at the beginning'], a: 1, review: 'st-s2',
          why: 'The head of the list is the top, because insertion and deletion there are O(1).' },
        { q: 'What is the time complexity of push and pop in both the array and the linked list implementations?', o: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], a: 0, review: 'st-s4',
          why: 'Both operations only touch the top: a fixed number of steps, whatever n is.' },
        { q: '<code>push(1)</code>, <code>push(2)</code>, <code>pop()</code>, <code>push(3)</code>, <code>pop()</code>, <code>pop()</code>: in what order are values popped?', o: ['1, 2, 3', '2, 3, 1', '3, 2, 1', '2, 1, 3'], a: 1, review: 'st-s3',
          why: 'The first pop() removes 2; then 3 is pushed and popped; finally 1 is popped.' },
        { q: 'Which of these is <b>not</b> a typical application of a stack?', o: ['Checking balanced parentheses', 'Undo in a text editor', 'Printer job scheduling on a first-come, first-served basis', 'Evaluating postfix expressions'], a: 2, review: 'st-s5',
          why: 'First-come, first-served is FIFO: that is a queue, not a stack.' },
        { q: 'When a Python list is used as a stack, why should push and pop use <code>append()</code> and <code>pop()</code> instead of <code>insert(0, x)</code> and <code>pop(0)</code>?', o: ['<code>insert(0, x)</code> breaks LIFO order', '<code>append()</code> and <code>pop()</code> at the end are O(1), while working at the front is O(n)', '<code>pop(0)</code> is not allowed on lists', '<code>append()</code> uses less memory per element'], a: 1, review: 'st-s6',
          why: 'Working at the front shifts every element. Both versions are LIFO, but the end of the list gives O(1) operations.' },
        { q: 'An array stack (MAX = 4) holds 5, 15, 25 with <code>top = 2</code>. After <code>pop()</code> and then <code>push(35)</code>, what is <code>top</code>?', o: ['1', '2', '3', '−1'], a: 1, review: 'st-s3',
          why: '<code>pop()</code> moves top from 2 down to 1; <code>push(35)</code> moves it back up to 2 and stores 35 in <code>S[2]</code>.' },
        { q: 'You push 1, 2, 3 in that order, and you may pop at any time in between. Which pop order is <b>impossible</b>?', o: ['3 2 1', '1 2 3', '3 1 2', '2 3 1'], a: 2, review: 'st-s7',
          why: 'To pop 3 first, both 1 and 2 must still be inside, with 2 above 1, so 2 must come out before 1. “3 1 2” breaks that rule.' }
      ]
    },

    apply: {
      type: 'match', mode: 'check', tag: 'Your turn', title: 'Meera’s undo button',
      intro: 'Meera is typing her assignment in a notes app. The app pushes every action onto an undo stack.',
      gateMsg: 'Answer every question correctly to finish',
      html: '<ol class="steps-list"><li>typed “Data”</li><li>typed “ Structures”</li><li>made the title bold</li><li>inserted a table</li></ol>',
      placeholder: 'Choose…', checkLabel: 'Check my answers',
      doneText: 'Perfect! Undo is a pop, the tooltip is a peek, and every new action is a push. That is a stack at work.',
      items: [
        { v: 'She presses Undo once. Which action is reversed?', label: 'First undo',
          options: ['typed “Data”', 'typed “ Structures”', 'made the title bold', 'inserted a table'], a: 'inserted a table',
          why: 'The table was the last action pushed, so it is the first one popped.', hint: 'Undo always works on the most recent action.' },
        { v: 'She presses Undo again. Which action is reversed now?', label: 'Second undo',
          options: ['typed “Data”', 'typed “ Structures”', 'made the title bold', 'inserted a table'], a: 'made the title bold',
          why: 'With the table gone, the bold action is on top.', hint: 'The table has already been undone. What is on top now?' },
        { v: 'Which action is at the bottom of the undo stack?', label: 'Bottom of the stack',
          options: ['typed “Data”', 'typed “ Structures”', 'made the title bold', 'inserted a table'], a: 'typed “Data”',
          why: 'The first action pushed sits at the bottom.', hint: 'The bottom holds the action that went in first.' },
        { v: 'Which stack operation does pressing Undo perform?', label: 'Undo operation',
          options: ['push', 'pop', 'peek'], a: 'pop',
          why: 'Undo takes the latest action off the stack and reverses it.', hint: 'Undo removes the action from the stack.' },
        { v: 'The Undo button shows the tip “Undo: inserted a table” without undoing anything. Which operation is that?', label: 'Tooltip operation',
          options: ['push', 'pop', 'peek'], a: 'peek',
          why: 'It reads the top without removing it.', hint: 'It looks at the top but does not remove it.' },
        { v: 'Meera types a new word. What happens to the undo stack?', label: 'New action',
          options: ['push', 'pop', 'peek'], a: 'push',
          why: 'Every new action is added on top of the stack.', hint: 'A new action has to be remembered.' }
      ]
    }
  },

  /* ---------- teacher explanations ----------
     A sentence is a plain string, or ["sentence", action, action, …].
     Never give away quiz or practice answers here: clues only. */
  explain: {
    'st-home': [
      ['Hello, and welcome to this lesson on the stack, one of the most useful data structures in computer science.', { wt: 'Today: the STACK 📚' }],
      ['Before any definitions, picture a tall pile of steel plates in a hostel mess.', { w: 'Hostel mess: a pile of plates 🍽️' }],
      ['The cook puts each washed plate on the top of the pile, and every student also takes a plate from the top.', { c: '#st-home .hero-stack .hot' }, { n: 'the top plate', at: '#st-home .hero-stack', p: 'below' }],
      ['Nobody pulls a plate out from the middle. Everything happens at one end, called the top.', { w: 'Everything happens at ONE end: the TOP' }],
      'A stack in a program works in exactly the same way.',
      ['In this lesson you will see what a stack is, how to build it with a Python list and with a linked list, and where it is used in real software.', { b: '#st-home .ov-grid' }],
      ['There is an interactive visualiser on the algorithms slide, where you can watch every step of push and pop.', { c: '#st-home .ov[data-go="st-s3"]' }],
      ['And at the end there is a short scored quiz. You need seven out of ten to pass.', { c: '#st-home .ov[data-go="st-quiz"]' }],
      'Use the step buttons at the top, or the Back and Next buttons at the bottom, to move between slides.',
      'On every slide, press Listen to hear me explain it, and watch the marks I draw on the screen.',
      'Let us start with a quick warm-up. Press Next.'
    ],

    'st-warm': [
      ['Here is a small puzzle to warm up your brain.', { wt: 'Warm-up 🧠' }],
      ['Picture a wedding lunch. The caterers keep the clean plates in one pile on the counter.', { b: '#st-warm .pile' }],
      'A helper keeps washing plates, and places each one on the top of the pile.',
      ['Plate one was washed first, so it sits at the very bottom.', { c: '#st-warm .pile li:last-child' }],
      ['Plate four was washed last, so it sits right at the top.', { c: '#st-warm .pile li:first-child' }],
      'Now a guest walks up to take a plate.',
      'Think about a real person standing at that counter. Which plate is the easiest to pick up?',
      ['Choose your answer below. This question is not scored, so take your time, and read the feedback for every option you try.', { b: '#st-warm .t-opts' }]
    ],

    'st-goals': [
      ['Let us see what you will be able to do by the end of this lesson.', { wt: 'Your goals 🎯' }],
      ['First, you will explain the idea of last in, first out, using everyday examples like plates and the undo button.', { h: '#st-goals .t-goal:nth-child(1)' }],
      ['Second, you will compare the two ways of building a stack: with an array or Python list, and with a linked list.', { h: '#st-goals .t-goal:nth-child(2)' }],
      ['Third, you will trace push, pop and peek step by step, including the error cases.', { h: '#st-goals .t-goal:nth-child(3)' }],
      ['Do not worry about these words yet. Push means put on top, pop means take from the top, and peek means just look at the top.', { keep: 1 }, { n: 'push = put on top\npop = take from top\npeek = just look', at: '#st-goals .t-goal:nth-child(3)', p: 'tr' }],
      ['Fourth, you will learn how fast each operation is, using big O notation.', { h: '#st-goals .t-goal:nth-child(4)' }],
      ['And fifth, you will decide when a real problem needs a stack, and when it needs a queue instead.', { h: '#st-goals .t-goal:nth-child(5)' }],
      ['Each goal gets a tick when you finish its activity. Let us begin.', { c: '#st-goals .t-goal:nth-child(1) .t-tick' }, { n: 'gets a tick ✓', at: '#st-goals .t-goal:nth-child(1) .t-tick', p: 'right' }]
    ],

    'st-s1': [
      ['Let us start with the definition.', { b: '#st-s1 .box.def' }],
      ['A stack is a linear data structure. Linear means the items are kept one after another, in a line.', { h: '#st-s1 .box.def strong:nth-of-type(2)' }],
      ['The special rule is this: you can add or remove items only at one end, called the top.', { c: '#st-s1 .box.def strong:nth-of-type(4)' }],
      ['So the item that went in last is the first one to come out. We call this last in, first out, or L I F O.', { h: '#st-s1 .box.def strong:nth-of-type(5)' }, { wt: 'LIFO = Last In, First Out' }],
      ['Look at the picture. The values ten, twenty, thirty and forty were pushed in that order.', { b: '#st-fig1' }],
      ['Forty went in last, so it sits on top, and it will be the first to come out.', { keep: 1 }, { n: '40 came in last → leaves first', at: '#st-fig1', p: 'tr' }],
      ['Think of railway coaches pushed into a dead-end siding. The coach that goes in last must come out first.', { w: 'Dead-end siding: last coach in → first coach out 🚃' }],
      ['Why do programs need this? Because many problems must remember things and come back to them in reverse order.', { u: '#st-s1 h3:nth-of-type(1)' }],
      ['When function A calls function B, the computer must finish B before it can go back to A.', { h: '#st-s1 h3:nth-of-type(1) + p + ul li:nth-child(1)' }],
      ['When you press control Z in a document, the latest change is undone first.', { h: '#st-s1 h3:nth-of-type(1) + p + ul li:nth-child(2)' }],
      ['Every running program uses a stack like this, called the call stack.', { h: '#st-s1 h3:nth-of-type(2) + ul li:nth-child(1)' }],
      ['And the main stack operations take constant time, written O of one. They do not slow down as the stack grows.', { h: '#st-s1 h3:nth-of-type(2) + ul li:nth-child(3)' }],
      ['Now look at the everyday examples, like bangles on a wrist and the browser back button.', { b: '#st-s1 .grid3' }],
      ['Below them, you can tap each example to see what push, pop and top mean in that situation. Here is the pile of plates.', { hs: 0 }, { b: '#st-s1 .t-hs-detail' }],
      'Now tap the other five yourself. Try to explain each one in your own words before you read the details.'
    ],

    'st-s2': [
      ['This slide gives you the words we use when we talk about stacks.', { wt: 'Stack vocabulary 📖' }],
      ['The top is the end where everything happens.', { h: '#st-s2 .tbl-wrap table tr:nth-child(2)' }],
      ['Push puts an item on the top, and pop removes the item from the top.', { h: '#st-s2 .tbl-wrap table tr:nth-child(3)' }, { h: '#st-s2 .tbl-wrap table tr:nth-child(4)' }],
      ['Peek only looks at the top item. It does not remove it. Like checking which plate is on top without picking it up.', { h: '#st-s2 .tbl-wrap table tr:nth-child(5)' }, { w: 'peek = look, do not take 👀' }],
      ['There are two error words to remember.', { w: 'Two errors to remember:' }],
      ['Overflow means you tried to push onto a stack that is already full. Like trying to squeeze one more passenger into a full auto rickshaw.', { h: '#st-s2 .tbl-wrap table tr:nth-child(8)' }, { w: 'Overflow → push on a FULL stack 🛺' }],
      ['Underflow means you tried to pop from an empty stack. Like reaching for a biscuit in an empty jar.', { h: '#st-s2 .tbl-wrap table tr:nth-child(9)' }, { w: 'Underflow → pop from an EMPTY stack 🫙' }],
      ['Next, a stack is an abstract data type. That means we describe what it does, not how it is built.', { u: '#st-s2 h3:nth-of-type(2)' }],
      'Think of a television remote. You know what each button does, but you do not need to know the circuits inside.',
      ['There are two ways to build a stack. The first uses an array, or a Python list, with a variable called top that stores an index.', { b: '#st-s2 h3:nth-of-type(3) + p + ul' }],
      ['The second uses a linked list, where top is a pointer to the first node.', { b: '#st-s2 h3:nth-of-type(4) + p + ul' }],
      ['Here is an interesting question. Why does the linked list use its beginning as the top, and not its end? This tip box gives the reason.', { b: '#st-s2 .box.tip' }],
      ['Now try the lab. Push and pop a few values, and watch both drawings change side by side.', { c: '#sb-push' }],
      ['Notice that the array has a fixed number of cells, while the linked list only creates nodes when it needs them.', { b: '#sb-arr' }, { b: '#sb-ll' }],
      ['Finally, the four cards at the bottom compare the two versions on the most important points. The first card asks: where is the top?', { acc: 0 }, { b: '#st-s2 [data-act="repr"] .t-acc' }],
      'Open the other three cards yourself, and say the answer for both versions before you read it.'
    ],

    'st-s3': [
      ['Now let us read the actual algorithms, step by step.', { wt: 'Algorithms 🛠️' }],
      ['There are two tabs: one for the array version, and one for the linked list version.', { b: '#st-s3 .tabs' }],
      ['Look at the push algorithm for the array.', { tab: '#st-s3 .tab-btn[data-pane="st-op-arr"]' }, { b: '#st-op-arr .op:nth-child(1) pre' }],
      ['Step one checks for overflow. If top is already equal to MAX minus one, there is no room, so we stop.', { h: '#st-op-arr .op:nth-child(1) pre', line: 2 }],
      ['Step two moves top up by one.', { h: '#st-op-arr .op:nth-child(1) pre', line: 3 }],
      ['Step three stores the item in that new top cell.', { h: '#st-op-arr .op:nth-child(1) pre', line: 4 }],
      ['The order matters. Think of an usher in a cinema hall: first move to the next empty seat, then seat the guest. Otherwise the guest lands on someone else\'s lap!', { w: 'PUSH: first top + 1, then store' }],
      ['Pop works the other way round. First check for underflow, then read the top item, then move top down.', { b: '#st-op-arr .op:nth-child(2) pre' }, { w: 'POP: first read, then top − 1' }],
      ['Interesting point: pop does not erase the value. The cell is simply treated as free, and the next push writes over it.', { h: '#st-op-arr .op:nth-child(2) p' }],
      ['Now switch to the linked list tab.', { tab: '#st-s3 .tab-btn[data-pane="st-op-ll"]' }, { c: '#st-s3 .tab-btn[data-pane="st-op-ll"]' }],
      ['Push here creates a new node, links it to the old top, and then moves top to the new node.', { b: '#st-op-ll .op:nth-child(1) pre' }],
      ['Steps four and five must happen in this order. If you move top first, you lose the link to the rest of the stack!', { h: '#st-op-ll .op:nth-child(1) pre', line: [5, 6] }],
      ['Let me switch back to the array tab, and show you the visualiser.', { tab: '#st-s3 .tab-btn[data-pane="st-op-arr"]' }, { b: '#st-s3 .lab' }],
      ['Choose array or linked list here, type a value, and press push or pop.', { c: '#sv-impl' }],
      ['Watch the pseudocode. The line that is running lights up, and the log below it explains each step.', { b: '#sv-pc' }],
      ['Tick step mode if you want to move one step at a time, like a slow motion replay in cricket.', { c: '#st-s3 .chk' }],
      ['Finally, try the prediction activity at the bottom. Guess first, then check. Guessing first helps you remember.', { b: '#st-s3 [data-act="trace"] .t-stepper' }]
    ],

    'st-s4': [
      ['How fast are stack operations? Let us look at the time complexity table.', { wt: 'How fast? ⏱️' }, { b: '#st-s4 .tbl-wrap' }],
      ['Push, pop and peek only touch the top. They never look at the other items.', { h: '#st-s4 .tbl-wrap table tr:nth-child(2)' }, { h: '#st-s4 .tbl-wrap table tr:nth-child(3)' }, { h: '#st-s4 .tbl-wrap table tr:nth-child(4)' }],
      ['So they take the same time whether the stack holds ten items or ten lakh items. We call this constant time, written O of one.', { w: 'Only the top is touched → O(1)' }],
      'Think of taking the top plate from a pile. It takes the same effort whether the pile has five plates or fifty.',
      ['Display is different. It must visit every element, so its time grows with n. We write this as O of n.', { h: '#st-s4 .tbl-wrap table tr:nth-child(6)' }, { w: 'Visit all n items → O(n)' }],
      ['It is like a teacher reading out every name in the attendance register. More students means more time.', { keep: 1 }, { n: 'more items → more time', at: '#st-s4 .tbl-wrap table tr:nth-child(6)', p: 'below' }],
      ['Notice the star next to the Python list push. Sometimes the list runs out of space and copies everything into a bigger block.', { c: '#st-s4 .tbl-wrap table tr:nth-child(2) td:nth-child(3)' }],
      ['This happens rarely, so on average push is still O of one. We call this amortised O of one.', { u: '#st-s4 .tbl-wrap + p' }],
      ['Now look at space. An array stack reserves all MAX cells up front, even if it holds only a few items.', { h: '#st-s4 h3:nth-of-type(2) + ul li:nth-child(1)' }],
      ['A linked stack uses memory only for the items it holds, but each node also needs a pointer.', { h: '#st-s4 h3:nth-of-type(2) + ul li:nth-child(2)' }],
      ['The comparison table puts the two versions side by side. Read the rows on overflow and on unused memory carefully.', { b: '#st-s4 h3:nth-of-type(3) + .tbl-wrap' }],
      ['At the bottom is a quick preview of the queue, which works first in, first out.', { b: '#st-s4 h3:nth-of-type(4) + .tbl-wrap' }],
      ['Now try the matching activity. For each operation, ask yourself one question: does it touch only the top, or does it walk through every item?', { b: '#st-s4 [data-act="cx"] .t-match' }]
    ],

    'st-s5': [
      ['Stacks are everywhere in computing. Let us look at the main uses.', { wt: 'Where stacks are used 🌍' }, { b: '#st-s5 .grid2' }],
      ['Function calls: every time a function is called, its details are pushed on the call stack, and popped when it returns.', { h: '#st-s5 .grid2 .mini:nth-child(1)' }],
      ['If a function keeps calling itself forever, the call stack fills up. That is the famous stack overflow error.', { keep: 1 }, { n: 'endless recursion → stack overflow 💥', at: '#st-s5 .grid2 .mini:nth-child(1)', p: 'below' }],
      ['Bracket checking: when a compiler reads your code, it pushes every opening bracket, and pops when it sees a closing one.', { h: '#st-s5 .grid2 .mini:nth-child(2)' }],
      ['Undo, redo and the browser back button all remember your latest action on a stack.', { h: '#st-s5 .grid2 .mini:nth-child(5)' }, { h: '#st-s5 .grid2 .mini:nth-child(6)' }],
      ['And to reverse a word, push every letter, then pop them all. They come out backwards.', { h: '#st-s5 .grid2 .mini:nth-child(7)' }],
      ['Now a small activity. Some everyday tasks need a stack, and some need a queue.', { b: '#st-s5 [data-act="uses"] .t-match' }],
      ['Here is the clue. If the newest item must be handled first, think stack. If the oldest item must be handled first, think queue.', { w: 'newest first → STACK      oldest first → QUEUE' }],
      ['Below that is the application lab. Choose a mode, such as balanced brackets, and press Run.', { c: '#ap-mode' }],
      ['Watch the stack grow and shrink as each symbol is read. The trace table records every step.', { b: '#ap-stack' }],
      ['Then read the advantages and the disadvantages. The biggest disadvantage is that you cannot reach the middle directly.', { b: '#st-s5 h3:nth-of-type(3) + .grid2 .mini:nth-child(1)' }],
      ['Finally, the common mistakes box. Examiners love these, so read it carefully.', { b: '#st-s5 .box.warn' }],
      ['Especially the first one: in push, move top first, and only then store the item.', { h: '#st-s5 .box.warn li:nth-child(1)' }]
    ],

    'st-s6': [
      ['Now let us turn the idea into real Python code. There are four programs on this slide.', { wt: 'Stack in Python 🐍' }, { b: '#st-s6 .tabs' }],
      ['Program one uses a plain Python list.', { tab: '#st-s6 .tab-btn[data-pane="st-c1"]' }, { c: '#st-s6 .tab-btn[data-pane="st-c1"]' }],
      ['The end of the list is the top. So push is simply append.', { h: '#st-c1 pre', line: 12 }, { w: 'push  →  append( )' }],
      ['And pop is the list\'s own pop method, which removes the last item.', { h: '#st-c1 pre', line: 17 }, { w: 'pop  →  pop( )' }],
      ['Peek reads the item at index minus one, which means the last item, without removing it.', { h: '#st-c1 pre', line: 22 }, { w: 'peek  →  items[-1]' }],
      ['Notice that pop first checks whether the stack is empty. Without this check, an empty list would raise an index error.', { h: '#st-c1 pre', line: [15, 16] }],
      ['Below the code is the real output. Always compare the code with the output, line by line.', { b: '#st-c1 pre.out' }],
      ['Program two follows the textbook algorithm exactly, with a fixed size and a top index.', { tab: '#st-s6 .tab-btn[data-pane="st-c2"]' }, { b: '#st-c2 .code-wrap pre' }],
      ['Here, top starts at minus one, which means the stack is empty.', { h: '#st-c2 .code-wrap pre', line: 9 }],
      ['In push, top moves up first, and then the item is stored, just like in the algorithm.', { h: '#st-c2 .code-wrap pre', line: [21, 22] }],
      ['Program three builds the stack with a linked list. Push creates a node and makes it the new top.', { tab: '#st-s6 .tab-btn[data-pane="st-c3"]' }, { b: '#st-c3 .code-wrap pre' }],
      ['These two lines are the heart of it: the new node points to the old top, and then top points to the new node.', { h: '#st-c3 .code-wrap pre', line: [21, 22] }],
      ['Program four shows the applications: bracket checking, reversing a string, decimal to binary, and postfix evaluation.', { tab: '#st-s6 .tab-btn[data-pane="st-c4"]' }, { c: '#st-s6 .tab-btn[data-pane="st-c4"]' }],
      ['Use the copy button to paste any program into your own editor. Run it, then change it. That is the best way to learn.', { c: '#st-c4 .copy-btn' }]
    ],

    'st-s7': [
      ['This slide is for practice, like the exercises at the end of a textbook chapter.', { wt: 'Practice time ✍️' }],
      ['Part A has conceptual questions. Answer each one aloud, or on paper, before you open the answer.', { b: '#st-s7 > details' }],
      ['Part B has programming exercises. Pick at least two, and write the code yourself.', { b: '#st-s7 > ol' }],
      ['Part C asks you to predict the output of small programs. Trace the stack on paper, step by step.', { b: '#st-s7 .grid2' }],
      'Here is a tip for all of them. After every append or pop, write down the whole list, so you never lose track.',
      ['In the fourth one, ask yourself: does t equals s make a new copy of the list, or not?', { c: '#st-s7 .grid2 > div:nth-child(4) pre' }, { n: 'a copy, or the same list? 🤔', at: '#st-s7 .grid2 > div:nth-child(4) pre', p: 'below' }],
      ['Part D is a trace question. Draw a table with three columns: the operation, the value of top, and the stack contents.', { b: '#st-s7 h3:nth-of-type(4) + p' }, { w: 'operation | top | stack (bottom → top)' }],
      'Watch out for the push that comes when the stack is already full.',
      ['Part E shows a diagram. Check the value of top, and ask yourself: is there any free cell left?', { b: '#st-s7 .fig' }],
      ['When you are ready, go to the final quiz with this button, or simply press Next.', { c: '#st-s7 [data-go="st-quiz"]' }]
    ],

    'st-quiz': [
      ['Welcome to the final quiz. There are ten questions, and you need seven correct answers to pass.', { u: '#st-quiz .t-eyebrow' }],
      ['Before you start, let us quickly revise the main ideas, without giving away any answers.', { wt: 'Quick revision 📝' }],
      ['A stack works at one end only: the top.', { w: 'Everything happens at the TOP' }],
      ['For an array stack, remember the two boundary values of top: one for empty, and one for full.', { w: 'Array: know top for EMPTY and for FULL' }],
      ['For a linked stack, remember which end of the list acts as the top, and why.', { w: 'Linked list: which end is the top?' }],
      ['When you trace pushes and pops, write the stack after every single step.', { w: 'Trace: write the stack after EVERY step' }],
      ['And when a question talks about first come, first served, stop and think: is that a stack at all?', { w: 'First come, first served → a stack? 🤔' }],
      ['Read every question slowly.', { u: '#st-quiz .t-q:nth-child(1) .t-q-t' }],
      ['Choose one answer for each question, then press Submit answers at the bottom.', { c: '#st-quiz .t-quiz-submit' }],
      'After you submit, you will see the correct answer and a short explanation for every question.',
      'If you do not pass the first time, do not worry. Review the slides it suggests, and try again. All the best!'
    ],

    'st-apply': [
      ['Let us finish by finding a stack inside your own phone.', { wt: 'Stacks in your phone 📱' }],
      ['You are booking a train ticket. You open the home page, then search trains, then the train list, then seat selection.', { b: '#st-apply-code' }],
      ['Every new page is pushed onto the browser\'s history stack.', { h: '#st-apply-code', line: [2, 5] }],
      ['When you press Back, the browser pops the latest page, which is seat selection.', { h: '#st-apply-code', line: 6 }],
      ['Then it peeks at the new top, to know which page to show.', { h: '#st-apply-code', line: 7 }, { b: '#st-apply pre.out' }],
      ['Now it is your turn. Meera is typing her assignment in a notes app, and the app keeps an undo stack.', { u: '#st-apply [data-act="apply"] .t-act-intro' }],
      ['Read her four actions in order. The first action went in first, so where do you think it sits in the stack?', { b: '#st-apply [data-act="apply"] .t-match-body' }],
      'For each question, ask yourself: does this add to the stack, remove from the top, or only look at the top?',
      ['Choose your answers, then press Check my answers. If a row turns red, read its hint and try again.', { c: '#st-apply [data-act="apply"] .t-btn' }],
      ['Remember the big idea of this lesson.', { b: '#st-apply .box.exam' }],
      ['Whenever the latest thing must be handled first, reach for a stack.', { h: '#st-apply .box.exam p' }],
      'Well done for completing this lesson on stacks. Next, you will meet its cousin, the queue.'
    ]
  }
};
