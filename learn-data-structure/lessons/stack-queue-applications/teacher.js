/* ==========================================================================
   LESSON DATA: Applications of Stacks and Queues
   Read by assets/teacher/teacher.js. Contains this lesson's slide list,
   learning goals, activities, final quiz and teacher explanations.
   Format: see assets/teacher/README.md
   ========================================================================== */
(window.IDN_TEACH = window.IDN_TEACH || {}).lesson = {
  root: 'dsa-ap',

  /* ---------- slides, in order ---------- */
  slides: [
    { id: 'ap-home',  label: 'Home',              badge: '⌂' },
    { id: 'ap-warm',  label: 'Warm-up',           badge: '★', task: 'warm' },
    { id: 'ap-goals', label: 'Goals',             badge: '🎯' },
    { id: 'ap-s1',    label: 'What is it',        task: 'pick' },
    { id: 'ap-s2',    label: 'Concepts & lab',    task: 'conv' },
    { id: 'ap-s3',    label: 'Visualisers',       task: 'sim' },
    { id: 'ap-s4',    label: 'Complexity',        task: 'cx' },
    { id: 'ap-s5',    label: 'Uses, pros & cons', task: 'edge' },
    { id: 'ap-s6',    label: 'Python' },
    { id: 'ap-s7',    label: 'Practice' },
    { id: 'ap-quiz',  label: 'Quiz',              badge: '✓', task: 'quiz' },
    { id: 'ap-apply', label: 'Use it',            badge: '→', task: 'apply' }
  ],

  /* ---------- learning goals (tick when the matching activity is done) ---------- */
  goals: [
    { act: 'pick', t: 'Decide whether a task needs a <b>stack</b> (latest first) or a <b>queue</b> (oldest first).', sub: 'Ticks when you sort all 6 tasks on the “What is it” slide.' },
    { act: 'conv', t: 'Write expressions in <b>infix</b>, <b>prefix</b> and <b>postfix</b>, using precedence and associativity.', sub: 'Ticks when you make all 5 predictions on the “Concepts & lab” slide.' },
    { act: 'sim',  t: 'Trace <b>expression evaluation</b>, <b>undo / redo</b> and <b>job scheduling</b> step by step.', sub: 'Ticks when you make all 5 predictions on the “Visualisers” slide.' },
    { act: 'cx',   t: 'State the <b>time complexity</b> of each algorithm.', sub: 'Ticks when you match all 6 algorithms on the “Complexity” slide.' },
    { act: 'edge', t: 'Handle the <b>special cases</b>: invalid expressions, empty stacks and an idle processor.', sub: 'Ticks when you sort all 6 situations on the “Uses” slide.' }
  ],

  doneText: '🏁 Lesson complete! You have finished every activity on the applications of stacks and queues. Well done!',

  /* ---------- activities ---------- */
  activities: {

    warm: {
      type: 'warmup', tag: 'Think', title: 'Plates and guests',
      gateMsg: 'Find the right pair to continue',
      q: 'Which statement describes the buffet correctly?',
      options: [
        { t: 'The plate washed last is taken first, and the guest who came first is served first', ok: true,
          why: 'Correct! The plate pile works like a stack: last in, first out. The buffet line works like a queue: first in, first out. In this lesson you will see how software uses both.' },
        { t: 'Both work the same way: first in, first out', ok: false,
          why: 'Look at the plates again. Nobody pulls a plate from the bottom of the pile.' },
        { t: 'Both work the same way: last in, first out', ok: false,
          why: 'Imagine a guest who has just arrived pushing to the front of the line. That would start a fight at the wedding!' }
      ]
    },

    pick: {
      type: 'match', tag: 'Practice', title: 'Stack or queue?',
      intro: 'For each task, ask: must the latest item be handled first, or the oldest?',
      gateMsg: 'Sort all 6 tasks to continue',
      options: ['Stack', 'Queue'], placeholder: 'Stack or queue?',
      doneText: 'All 6 correct! Latest first means a stack; oldest first means a queue.',
      items: [
        { v: 'Ctrl+Z in a drawing app', a: 'Stack',
          why: 'Undo reverses your most recent stroke first.', hint: 'Which stroke disappears when you press Ctrl+Z once?' },
        { v: 'Food orders in a restaurant kitchen, cooked in the order they arrive', a: 'Queue',
          why: 'The oldest order is cooked first.', hint: 'Whose food should come out first?' },
        { v: 'Checking the brackets in <code>(a + [b * c])</code>', a: 'Stack',
          why: 'The bracket opened last must close first.', hint: 'Which bracket must close first: the outer one or the inner one?' },
        { v: 'Print requests sent to one office printer', a: 'Queue',
          why: 'Documents print in the order they were sent.', hint: 'Would it be fair if the newest document always printed first?' },
        { v: 'The back button in a browser', a: 'Stack',
          why: 'Back takes you to the page you visited most recently.', hint: 'Which page do you see when you press back once?' },
        { v: 'Students waiting for the college bus', a: 'Queue',
          why: 'The first student in line boards first.', hint: 'Who gets on the bus first?' }
      ]
    },

    conv: {
      type: 'predict', tag: 'Predict', title: 'Notations: guess first, then check',
      intro: 'Use the precedence table and the hand method from this slide. Work it out on paper, then choose.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['infix:  A + B * C', 'postfix = ?'],
          q: 'What is the postfix form?', options: ['A B + C *', 'A B C * +', '+ A * B C'], a: 1,
          out: ['* comes first:  (A + (B * C))', 'postfix:  A B C * +'],
          why: '* has higher precedence than +, so B * C is a unit. Each operator goes after its two operands.' },
        { prompt: ['infix:  (A + B) * C', 'prefix = ?'],
          q: 'What is the prefix form?', options: ['* + A B C', '+ * A B C', 'A B + C *'], a: 0,
          out: ['brackets first:  ((A + B) * C)', 'prefix:  * + A B C'],
          why: 'In prefix, each operator comes just before its two operands. The * is applied last, so it comes first.' },
        { prompt: ['2 ^ 3 ^ 2', 'value = ?'],
          q: 'What is the value?', options: ['64', '512', '36'], a: 1,
          out: ['^ is right-associative:  2 ^ (3 ^ 2)', '= 2 ^ 9 = 512'],
          why: 'For ^, the right-hand pair is worked out first.' },
        { prompt: ['8 / 4 / 2', 'value = ?'],
          q: 'What is the value?', options: ['1', '4', '0.5'], a: 0,
          out: ['/ is left-associative:  (8 / 4) / 2', '= 2 / 2 = 1'],
          why: 'Operators of equal precedence that are left-associative work from left to right.' },
        { prompt: ['job J5:  arrival = 2,  burst = 3,  finish = 9', 'TAT = finish − arrival,   WT = TAT − burst'],
          q: 'What is the waiting time of J5?', options: ['4', '7', '6'], a: 0,
          out: ['TAT = 9 − 2 = 7', 'WT  = 7 − 3 = 4'],
          why: 'J5 spent 7 units in the system, 3 of them running, so it waited for 4.' }
      ]
    },

    sim: {
      type: 'predict', tag: 'Predict', title: 'Trace the three applications',
      intro: 'One question each on expressions, undo / redo and scheduling. Predict before you check.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['evaluate postfix:  9 3 − 2 *'],
          q: 'What is the result?', options: ['12', '−12', '3'], a: 0,
          out: ['−:  B = 3, A = 9  →  9 − 3 = 6', '*:  B = 2, A = 6  →  6 * 2 = 12'],
          why: 'The first value popped is the right operand. So the − computes 9 − 3, not 3 − 9.' },
        { prompt: ['infix → postfix:  A * B + C', 'stack: [*]    output: A B', 'next token: +'],
          q: 'What happens when + arrives?', options: ['Push + on top of *', 'Pop * to the output, then push +', 'Ignore +'], a: 1,
          out: ['prec(*) > prec(+):  pop *  →  output A B *', 'push +  →  stack [+]', 'final postfix:  A B * C +'],
          why: 'An operator with higher precedence on the stack must be output before a lower one is pushed.' },
        { prompt: ['type "A",  type "B",  undo'],
          q: 'What is on the redo stack now?', options: ['+B', '+A', 'Nothing'], a: 0,
          out: ['undo stack: [+A]', 'redo stack: [+B]', 'document: A'],
          why: 'Undo moves the most recent action from the undo stack to the redo stack.' },
        { prompt: [['# continuing from the last step', 'c'], 'type "C"'],
          q: 'What is on the redo stack now?', options: ['+B', 'Nothing', '+C'], a: 1,
          out: ['undo stack: [+A, +C]', 'redo stack: [ ]   (cleared)', 'document: A C'],
          why: 'A new action clears the redo stack. The old future no longer fits the document.' },
        { prompt: ['FCFS', 'J1:  arrival 0, burst 4', 'J2:  arrival 1, burst 3'],
          q: 'When does J2 finish?', options: ['7', '4', '5'], a: 0,
          out: ['J1 runs 0 – 4', 'J2 runs 4 – 7   (finish = 7)'],
          why: 'FCFS runs J1 to completion first. J2 waits until time 4, then needs 3 units.' }
      ]
    },

    cx: {
      type: 'match', tag: 'Practice', title: 'How fast is it?',
      intro: 'n is the number of tokens or jobs. Choose the time complexity of each algorithm.',
      gateMsg: 'Match all 6 algorithms to continue',
      options: ['O(1)', 'O(n)', 'O(n log n)'], placeholder: 'Choose…',
      doneText: 'All 6 correct! One scan over the tokens is O(n), one push or pop is O(1), and sorting jobs costs O(n log n).',
      items: [
        { v: 'Infix → postfix for n tokens', a: 'O(n)',
          why: 'Each token is pushed and popped at most once.', hint: 'How many times is each token handled?' },
        { v: 'Evaluate a postfix expression', a: 'O(n)',
          why: 'One left-to-right scan with a stack.', hint: 'How many scans over the expression are needed?' },
        { v: 'Evaluate a prefix expression', a: 'O(n)',
          why: 'One right-to-left scan with a stack.', hint: 'Is the scan direction a cost?' },
        { v: 'One undo', a: 'O(1)',
          why: 'One pop from the undo stack and one push onto the redo stack.', hint: 'How many stack operations does undo do?' },
        { v: 'One redo', a: 'O(1)',
          why: 'One pop and one push, the other way round.', hint: 'Redo is the mirror image of undo.' },
        { v: 'FCFS for n jobs, including sorting them by arrival', a: 'O(n log n)',
          why: 'Sorting costs O(n log n); after that each job is enqueued and dequeued once.', hint: 'Which step costs more than one pass?' }
      ]
    },

    edge: {
      type: 'match', tag: 'Practice', title: 'Special cases',
      intro: 'Choose the correct response to each situation.',
      gateMsg: 'Sort all 6 situations to continue',
      options: ['Invalid expression', 'Division by zero error', 'Nothing to undo', 'CPU stays idle'], placeholder: 'Choose…',
      doneText: 'All 6 correct! Good programs check their input and report problems, instead of crashing or giving a wrong answer.',
      items: [
        { v: 'Convert <code>(A + B</code> to postfix', a: 'Invalid expression',
          why: 'A "(" is left on the stack at the end: the brackets do not match.', hint: 'Count the opening and closing brackets.' },
        { v: 'Evaluate the postfix <code>5 +</code>', a: 'Invalid expression',
          why: 'The + needs two operands, but the stack has only one.', hint: 'How many values does + need?' },
        { v: 'Evaluate the postfix <code>6 0 /</code>', a: 'Division by zero error',
          why: 'The program must report an error instead of pushing a result.', hint: 'What is 6 divided by 0?' },
        { v: 'Press undo when the undo stack is empty', a: 'Nothing to undo',
          why: 'There is no action to reverse; the document is unchanged.', hint: 'Is there anything to pop?' },
        { v: 'FCFS: no job has arrived yet at time 0', a: 'CPU stays idle',
          why: 'The CPU waits for the first arrival. The Gantt chart shows an idle block.', hint: 'Can the CPU run a job that is not there yet?' },
        { v: 'Evaluate the postfix <code>5 6 7 +</code>', a: 'Invalid expression',
          why: 'Two values are left on the stack at the end. Exactly one must remain.', hint: 'How many values are left when the scan ends?' }
      ]
    },

    quiz: {
      type: 'quiz', pass: 7,
      gateMsg: 'Submit the quiz to continue',
      questions: [
        { q: 'What is the postfix form of (A + B) * C?', o: ['A B C + *', 'A B + C *', '+ A B * C', 'A + B C *'], a: 1, review: 'ap-s2',
          why: 'The bracket makes A + B a unit: “A B +”. Then multiply by C: “A B + C *”.' },
        { q: 'Which data structure is used to convert an infix expression to postfix?', o: ['Queue', 'Stack', 'Linked list only', 'Binary search tree'], a: 1, review: 'ap-s3',
          why: 'Operators wait on a stack until an operator of lower precedence or a closing bracket releases them.' },
        { q: 'What is the value of the postfix expression 5 3 2 * + ?', o: ['16', '11', '13', '30'], a: 1, review: 'ap-s3',
          why: '3 * 2 = 6, then 5 + 6 = 11.' },
        { q: 'While evaluating a postfix expression, an operator is found. The first value popped is:', o: ['The left operand', 'The right operand', 'The result', 'Always the larger value'], a: 1, review: 'ap-s3',
          why: 'The right operand was pushed last, so it comes off first. For 8 2 −, pop 2 (B), then 8 (A): 8 − 2 = 6.' },
        { q: 'What is the postfix form of a ^ b ^ c?', o: ['a b ^ c ^', 'a b c ^ ^', '^ ^ a b c', 'a ^ b c ^'], a: 1, review: 'ap-s2',
          why: '^ is right-associative: a ^ (b ^ c), so b c ^ is computed first.' },
        { q: 'An undo/redo feature is typically implemented with:', o: ['One queue', 'Two stacks', 'One circular queue', 'A binary tree'], a: 1, review: 'ap-s3',
          why: 'Undo pops from the undo stack and pushes onto the redo stack; redo does the reverse.' },
        { q: 'What happens to the redo stack when the user performs a new action?', o: ['It is unchanged', 'It is cleared', 'The new action is pushed onto it', 'It is reversed'], a: 1, review: 'ap-s3',
          why: 'The undone actions no longer fit the changed document, so they are discarded.' },
        { q: 'Which scheduling policy can suffer from the convoy effect?', o: ['Round robin', 'First Come, First Served', 'Both equally', 'Neither'], a: 1, review: 'ap-s4',
          why: 'In FCFS a long job at the front makes every short job behind it wait until it completes.' },
        { q: 'Which of these is a prefix expression?', o: ['A B +', '+ A B', 'A + B', '(A B) +'], a: 1, review: 'ap-s2',
          why: 'In prefix (Polish) notation the operator comes before its operands.' },
        { q: 'Round robin with q = 2: job J1 needs 5 units in total. What happens to J1 after its first turn?', o: ['It finishes', 'It goes to the rear of the queue with 3 units left', 'It stays at the front and runs again', 'It is removed from the queue'], a: 1, review: 'ap-s3',
          why: 'J1 runs for one quantum (2 units). It still needs 3, so it joins the rear and waits for its next turn.' }
      ]
    },

    apply: {
      type: 'match', mode: 'check', tag: 'Your turn', title: 'The canteen bill',
      intro: 'Use the code above. Trace the stack token by token on paper.',
      gateMsg: 'Answer every question correctly to finish',
      placeholder: 'Choose…', checkLabel: 'Check my answers',
      doneText: 'Perfect! The bill is a postfix expression worked out with a stack, while the kitchen and the undo button need a queue and a stack.',
      items: [
        { v: 'How many values are on the stack just before the final <code>+</code> is read?', label: 'Values before +',
          options: ['1', '2', '3'], a: '2',
          why: '80 and 45 are waiting: the two products.', hint: 'Each * leaves one value on the stack.' },
        { v: 'When <code>+</code> is read, which value is popped first?', label: 'Popped first',
          options: ['80', '45'], a: '45',
          why: '45 was pushed last, so it comes off first, as b.', hint: 'Which product was pushed last?' },
        { v: 'What would the program print for <code>"5 10 * 2 20 * +"</code>?', label: 'Another bill',
          options: ['90', '70', '1040'], a: '90',
          why: '5 × 10 = 50, 2 × 20 = 40, and 50 + 40 = 90.', hint: 'Work out each product, then add.' },
        { v: 'Which structure does this program use?', label: 'Structure used',
          options: ['Stack', 'Queue'], a: 'Stack',
          why: 'append pushes and pop takes from the same end.', hint: 'Which end does list.pop() with no index use?' },
        { v: 'Bills are sent to the kitchen, and food must be cooked in the order it was billed. Which structure should the kitchen use?', label: 'Kitchen orders',
          options: ['Stack', 'Queue'], a: 'Queue',
          why: 'The oldest order is served first.', hint: 'Should the newest order jump ahead?' },
        { v: 'The cashier presses Undo after adding a wrong item. Which structure holds the past actions?', label: 'Undo',
          options: ['Stack', 'Queue'], a: 'Stack',
          why: 'Undo reverses the most recent action first.', hint: 'Which action does undo cancel?' }
      ]
    }
  },

  /* ---------- teacher explanations ----------
     A sentence is a plain string, or ["sentence", action, action, …].
     Never give away quiz or practice answers here: clues only. */
  explain: {
    'ap-home': [
      ['Hello, and welcome to this lesson on the applications of stacks and queues.', { wt: 'Today: STACKS & QUEUES AT WORK ⚙️' }],
      'You already know how a stack and a queue work. Now let us see what real software does with them.',
      ['Here are the three big applications in this lesson.', { b: '#ap-home .hero-apps' }],
      ['A calculator uses a stack to work out an expression with the right precedence.', { c: '#ap-home .hero-apps > div:nth-child(1)' }],
      ['An editor uses two stacks for undo and redo.', { c: '#ap-home .hero-apps > div:nth-child(2)' }],
      ['And an operating system uses a queue to give every job a fair turn.', { c: '#ap-home .hero-apps > div:nth-child(3)' }],
      ['Each one has an interactive simulator on the visualisers slide.', { c: '#ap-home .ov[data-go="ap-s3"]' }],
      ['At the end there is a short scored quiz. You need seven out of ten to pass.', { c: '#ap-home .ov[data-go="ap-quiz"]' }],
      'On every slide, press Listen to hear me explain it, and watch the marks I draw on the screen.',
      'Let us start with a quick warm-up. Press Next.'
    ],

    'ap-warm': [
      ['Here is a small puzzle from a wedding buffet.', { wt: 'Warm-up 🧠' }],
      ['The caterer keeps a pile of clean plates. New plates go on top, and guests take plates from the top.', { b: '#ap-warm .grid2 .mini:nth-child(1)' }],
      ['The guests wait in a line at the counter, and are served at the front.', { b: '#ap-warm .grid2 .mini:nth-child(2)' }],
      'Think about which plate leaves the pile first, and which guest leaves the line first.',
      ['Choose your answer below. This question is not scored, so take your time, and read the feedback for every option you try.', { b: '#ap-warm .t-opts' }]
    ],

    'ap-goals': [
      ['Let us see what you will be able to do by the end of this lesson.', { wt: 'Your goals 🎯' }],
      ['First, you will decide whether a task needs a stack or a queue.', { h: '#ap-goals .t-goal:nth-child(1)' }],
      ['Second, you will write expressions in three notations: infix, prefix and postfix.', { h: '#ap-goals .t-goal:nth-child(2)' }],
      ['Infix is the way you write sums in school: the operator sits between the numbers, like three plus four.', { keep: 1 }, { n: 'infix: 3 + 4\npostfix: 3 4 +', at: '#ap-goals .t-goal:nth-child(2)', p: 'tr' }],
      ['Third, you will trace expression evaluation, undo and redo, and job scheduling, step by step.', { h: '#ap-goals .t-goal:nth-child(3)' }],
      ['Fourth, you will state how fast each algorithm is.', { h: '#ap-goals .t-goal:nth-child(4)' }],
      ['And fifth, you will handle the special cases, like a bracket that is never closed.', { h: '#ap-goals .t-goal:nth-child(5)' }],
      ['Each goal gets a tick when you finish its activity. Let us begin.', { c: '#ap-goals .t-goal:nth-child(1) .t-tick' }, { n: 'gets a tick ✓', at: '#ap-goals .t-goal:nth-child(1) .t-tick', p: 'right' }]
    ],

    'ap-s1': [
      ['Stacks and queues are simple, but a huge part of everyday software is built on them.', { wt: 'Latest first, or oldest first? 🤔' }],
      ['The choice comes down to one question. Must the latest item be handled first? Then use a stack.', { b: '#ap-s1 .grid2 .mini:nth-child(1)' }],
      ['Must the oldest item be handled first? Then use a queue.', { b: '#ap-s1 .grid2 .mini:nth-child(2)' }],
      'Think of a pile of exam papers on a teacher’s desk, and the line at the fee counter. The pile is a stack; the line is a queue.',
      ['This table shows the three applications in this lesson, and why each one uses its structure.', { b: '#ap-s1 h3:nth-of-type(1) + .tbl-wrap' }],
      ['Expression evaluation uses a stack, because the most recent operand is the next one used.', { h: '#ap-s1 h3:nth-of-type(1) + .tbl-wrap tr:nth-child(2)' }],
      ['Undo and redo use two stacks, because the most recent change is reversed first.', { h: '#ap-s1 h3:nth-of-type(1) + .tbl-wrap tr:nth-child(3)' }],
      ['Job scheduling uses a queue, because jobs should be served fairly, in order of arrival.', { h: '#ap-s1 h3:nth-of-type(1) + .tbl-wrap tr:nth-child(4)' }],
      ['You meet these every day: in calculator apps, spreadsheets, Ctrl Z, and the printer in your college lab.', { b: '#ap-s1 h3:nth-of-type(2) + .grid3' }],
      ['Now try the activity below. For each task, ask the one question: latest first, or oldest first?', { b: '#ap-s1 [data-act="pick"] .t-match' }]
    ],

    'ap-s2': [
      ['This slide has three parts: expression notations, the undo model, and scheduling terms.', { wt: 'Three sets of ideas 📖' }],
      ['An expression can be written in three ways, depending on where the operator goes.', { b: '#ap-s2 h3:nth-of-type(1) + p + .tbl-wrap' }],
      ['Infix puts the operator between the operands. Prefix puts it before them, and postfix puts it after them.', { w: 'infix: A + B    prefix: + A B    postfix: A B +' }],
      ['Computers prefer postfix. It needs no brackets and no precedence rules, and one scan with a stack is enough.', { b: '#ap-s2 .box.def' }],
      ['Precedence decides which operator goes first. The power sign is highest, then multiply and divide, then add and subtract.', { b: '#ap-s2 h4:nth-of-type(1) + .tbl-wrap' }],
      ['Associativity breaks a tie between equal operators. Notice that power works from right to left.', { h: '#ap-s2 h4:nth-of-type(1) + .tbl-wrap tr:nth-child(2)' }],
      ['To check your answers by hand, put brackets around every operation first, then move each operator.', { b: '#ap-s2 h4:nth-of-type(2) + ol' }],
      ['Part B is the undo model. Every change is saved as an action, on an undo stack.', { b: '#ap-s2 h3:nth-of-type(2) + ul' }],
      ['Part C gives the scheduling words. Burst time is the time a job needs on the processor.', { h: '#ap-s2 h3:nth-of-type(3) + .tbl-wrap tr:nth-child(4)' }],
      ['Turnaround time is finish minus arrival, and waiting time is turnaround minus burst.', { h: '#ap-s2 h3:nth-of-type(3) + .tbl-wrap tr:nth-child(6)' }, { h: '#ap-s2 h3:nth-of-type(3) + .tbl-wrap tr:nth-child(7)' }, { w: 'TAT = finish − arrival      WT = TAT − burst' }],
      'Think of a patient at a clinic. The turnaround is from walking in to walking out. The waiting is the part not spent with the doctor.',
      ['Now try the notation translator. Type any infix expression, or press try another example.', { c: '#nt-ex' }],
      ['Then the prediction activity at the bottom. Work each one out on paper first.', { b: '#ap-s2 [data-act="conv"] .t-stepper' }]
    ],

    'ap-s3': [
      ['Now the algorithms, each with its own simulator. Start with expression evaluation.', { wt: 'Three algorithms 🛠️' }, { b: '#ap-s3 .tabs' }],
      ['To convert infix to postfix, operands go straight to the output.', { h: '#ap-t-exp > .op:nth-child(1) pre.pseudo', line: 4 }],
      ['Operators wait on a stack. Before a new operator is pushed, stronger operators on the stack are popped to the output.', { h: '#ap-t-exp > .op:nth-child(1) pre.pseudo', line: [10, 12] }],
      ['To evaluate postfix, push the numbers. When an operator comes, pop two values, and remember: the first one popped is the right operand.', { h: '#ap-t-exp > .op:nth-child(2) pre.pseudo', line: [6, 7] }],
      'It is like a tiffin box with two stacked containers. The one you packed last comes out first.',
      ['Try the expression visualiser. Press run, and watch the stack grow and shrink.', { c: '#ev-run' }],
      ['Now the undo and redo tab. Undo pops from the undo stack, reverses the action, and pushes it on the redo stack.', { tab: '#ap-s3 .tab-btn[data-pane="ap-t-undo"]' }, { b: '#ap-t-undo pre.pseudo:nth-of-type(2)' }],
      ['And a brand new action empties the redo stack.', { h: '#ap-t-undo pre.pseudo:nth-of-type(1)', line: 4 }],
      ['Try it in the tiny editor. Type some words, undo, redo, and then type a new word.', { c: '#ur-type' }],
      ['Finally, job scheduling. First come, first served runs each job to the end, in order of arrival.', { tab: '#ap-s3 .tab-btn[data-pane="ap-t-sch"]' }, { b: '#ap-t-sch > .op:nth-child(1) pre.pseudo' }],
      ['Round robin gives each job one short slice of time. An unfinished job goes to the back of the queue.', { b: '#ap-t-sch > .op:nth-child(2) pre.pseudo' }],
      ['In the scheduling simulator, press compare, to see both policies on the same jobs.', { c: '#js-cmp' }],
      ['Then try the prediction activity at the bottom. Guess first, then check.', { tab: '#ap-s3 .tab-btn[data-pane="ap-t-exp"]' }, { b: '#ap-s3 [data-act="sim"] .t-stepper' }]
    ],

    'ap-s4': [
      ['How fast are these algorithms? Let us read the table.', { wt: 'How fast? ⏱️' }, { b: '#ap-s4 h3:nth-of-type(1) + .tbl-wrap' }],
      ['Converting and evaluating an expression both take one scan, so they grow with the number of tokens.', { h: '#ap-s4 h3:nth-of-type(1) + .tbl-wrap tr:nth-child(2)' }, { h: '#ap-s4 h3:nth-of-type(1) + .tbl-wrap tr:nth-child(3)' }],
      ['Undo and redo are just one pop and one push.', { h: '#ap-s4 h3:nth-of-type(1) + .tbl-wrap tr:nth-child(4)' }],
      ['Scheduling first sorts the jobs by arrival time, and sorting costs a little more than one pass.', { h: '#ap-s4 h3:nth-of-type(1) + .tbl-wrap tr:nth-child(5)' }],
      ['Now compare the three notations. Infix is easiest for people, but postfix is easiest for computers.', { b: '#ap-s4 h3:nth-of-type(2) + .tbl-wrap' }],
      ['This table compares the two scheduling policies.', { b: '#ap-s4 h3:nth-of-type(3) + .tbl-wrap' }],
      ['Look at the convoy effect: in first come, first served, one long job makes everyone behind it wait.', { h: '#ap-s4 h3:nth-of-type(3) + .tbl-wrap tr:nth-child(5)' }],
      'It is like one person at the bank counter with fifty cheques to deposit. Everyone with a single cheque waits behind them.',
      ['The last table sums up the whole lesson: stacks reverse and undo, queues keep things fair.', { b: '#ap-s4 h3:nth-of-type(4) + .tbl-wrap' }],
      ['Now try the matching activity. For each algorithm ask: is it one scan, one push and pop, or does it need sorting?', { b: '#ap-s4 [data-act="cx"] .t-match' }]
    ],

    'ap-s5': [
      ['Stacks and queues have many more uses. Here they are at a glance.', { wt: 'More uses 🌍' }, { b: '#ap-s5 h3:nth-of-type(1) + .grid2' }],
      ['Stacks power function calls, bracket matching, the browser back button, and backtracking in puzzles like Sudoku.', { h: '#ap-s5 h3:nth-of-type(1) + .grid2 .mini:nth-child(1)' }],
      ['Queues power printers, keyboard buffers, network routers and video streaming.', { h: '#ap-s5 h3:nth-of-type(1) + .grid2 .mini:nth-child(2)' }],
      ['A big advantage: postfix is evaluated in one quick scan, with no brackets to worry about.', { b: '#ap-s5 h3:nth-of-type(2) + .grid2 .mini:nth-child(1)' }],
      ['A big limitation: two stacks can only undo in strict reverse order.', { b: '#ap-s5 h3:nth-of-type(3) + .grid2 .mini:nth-child(4)' }],
      ['The special cases table is important. A good program reports a problem instead of giving a wrong answer.', { b: '#ap-s5 h3:nth-of-type(4) + .tbl-wrap' }],
      ['For example, a bracket that is opened but never closed is an invalid expression.', { h: '#ap-s5 h3:nth-of-type(4) + .tbl-wrap tr:nth-child(2)' }],
      ['Now the common mistakes. The first one, popping operands in the wrong order, is the most common of all.', { b: '#ap-s5 .box.warn' }, { h: '#ap-s5 .box.warn li:nth-child(1)' }],
      ['And this one: waiting time is not simply finish minus burst, unless the job arrived at time zero.', { h: '#ap-s5 .box.warn li:nth-child(8)' }],
      ['Then try the activity at the bottom. For each situation, decide what the program must say.', { b: '#ap-s5 [data-act="edge"] .t-match' }],
      'Here is the clue: count how many values are on the stack, and ask whether anything is left over or missing.'
    ],

    'ap-s6': [
      ['Now let us see these applications in real Python code. There are four programs on this slide.', { wt: 'Applications in Python 🐍' }, { b: '#ap-s6 .tabs' }],
      ['Program one converts infix to postfix, and then evaluates the postfix.', { tab: '#ap-s6 .tab-btn[data-pane="ap-c1"]' }, { c: '#ap-s6 .tab-btn[data-pane="ap-c1"]' }],
      ['This loop is the heart of the conversion. It pops stronger operators before pushing the new one.', { h: '#ap-c1 .code-wrap pre', line: [38, 40] }],
      ['And here, in the evaluation, b is popped before a. That is the right operand first.', { h: '#ap-c1 .code-wrap pre', line: [65, 66] }],
      ['Compare the code with the real output below it.', { b: '#ap-c1 pre.out' }],
      ['Program two does the same for prefix notation.', { tab: '#ap-s6 .tab-btn[data-pane="ap-c2"]' }, { c: '#ap-s6 .tab-btn[data-pane="ap-c2"]' }],
      ['Program three is a tiny editor with undo and redo. Notice that every new action clears the redo stack.', { tab: '#ap-s6 .tab-btn[data-pane="ap-c3"]' }, { h: '#ap-c3 .code-wrap pre', line: [33, 36] }],
      ['Program four schedules jobs with collections dot deque, using both policies.', { tab: '#ap-s6 .tab-btn[data-pane="ap-c4"]' }, { c: '#ap-s6 .tab-btn[data-pane="ap-c4"]' }],
      ['Use the copy button to paste any program into your own editor. Run it, then change it. That is the best way to learn.', { c: '#ap-c4 .copy-btn' }]
    ],

    'ap-s7': [
      ['This slide is for practice, like the exercises at the end of a textbook chapter.', { wt: 'Practice time ✍️' }],
      ['Part A has conceptual questions. Answer each one aloud, or on paper, before you open the answer.', { b: '#ap-s7 > details' }],
      ['Part B has programming exercises. Pick at least two, and write the code yourself.', { b: '#ap-s7 > ol' }],
      ['Part C asks you to predict the output of small programs.', { b: '#ap-s7 .grid2' }],
      ['In the second one, remember which operand is popped first.', { c: '#ap-s7 .grid2 > div:nth-child(2) pre' }, { n: 'right operand first! ✏️', at: '#ap-s7 .grid2 > div:nth-child(2) pre', p: 'below' }],
      ['Part D has two trace questions. Draw a table with the symbol, the action, the stack and the output.', { b: '#ap-s7 h3:nth-of-type(4) + p' }, { w: 'symbol | action | stack | output' }],
      'Examiners give marks for the table, so always draw it, even if you can find the answer in your head.',
      ['Part E asks: stack or queue? Use the one question from the first slide.', { b: '#ap-s7 h3:nth-of-type(5) + p + .tbl-wrap' }],
      ['When you are ready, go to the final quiz with this button, or simply press Next.', { c: '#ap-s7 [data-go="ap-quiz"]' }]
    ],

    'ap-quiz': [
      ['Welcome to the final quiz. There are ten questions, and you need seven correct answers to pass.', { u: '#ap-quiz .t-eyebrow' }],
      ['Before you start, let us quickly revise the main ideas, without giving away any answers.', { wt: 'Quick revision 📝' }],
      ['For notations, put brackets around every operation first, then move the operators.', { w: 'bracket everything, then move the operators' }],
      ['Remember the order of precedence, and that power works from right to left.', { w: '^  then  * / %  then  + −' }],
      ['When you evaluate postfix, the first value popped is the right operand.', { w: 'postfix: pop B, then A' }],
      ['For undo and redo, think about what a new action does to the redo stack.', { w: 'undo / redo = two stacks' }],
      ['Read every question slowly.', { u: '#ap-quiz .t-q:nth-child(1) .t-q-t' }],
      ['Choose one answer for each question, then press Submit answers at the bottom.', { c: '#ap-quiz .t-quiz-submit' }],
      'After you submit, you will see the correct answer and a short explanation for every question.',
      'If you do not pass the first time, do not worry. Review the slides it suggests, and try again. All the best!'
    ],

    'ap-apply': [
      ['Let us finish at the college canteen, with a bill that is worked out using a stack.', { wt: 'Stacks at the canteen 🧾' }],
      ['The bill is written in postfix: two times forty, plus three times fifteen.', { h: '#ap-apply-code', line: 1 }],
      ['Numbers are pushed onto the stack.', { h: '#ap-apply-code', line: [4, 5] }],
      ['When an operator arrives, two values are popped. Notice which one is popped first.', { h: '#ap-apply-code', line: [6, 8] }, { n: 'b first, then a', at: '#ap-apply-code', p: 'tr' }],
      ['At the end, one value is left on the stack: the total.', { h: '#ap-apply-code', line: 9 }, { b: '#ap-apply pre.out' }],
      ['Now answer the questions below. Draw the stack after every token. It makes every question easy.', { b: '#ap-apply .t-match' }],
      'Choose all the answers first, then press Check my answers. If something is wrong, read the hint and try again.',
      ['Finally, read the big idea and the key takeaways. They are a perfect summary for your revision notes.', { b: '#ap-apply .box.exam' }],
      'Well done for finishing this lesson, and this module. Next time you press undo, remember: you are popping a stack!'
    ]
  }
};
