/* ==========================================================================
   LESSON DATA: Linked Lists
   Read by assets/teacher/teacher.js. Contains this lesson's slide list,
   learning goals, activities, final quiz and teacher explanations.
   Format: see assets/teacher/README.md
   ========================================================================== */
(window.IDN_TEACH = window.IDN_TEACH || {}).lesson = {
  root: 'dsa-ll',

  /* ---------- slides, in order ---------- */
  slides: [
    { id: 'll-home',  label: 'Home',              badge: '⌂' },
    { id: 'll-warm',  label: 'Warm-up',           badge: '★', task: 'warm' },
    { id: 'll-goals', label: 'Goals',             badge: '🎯' },
    { id: 'll-s1',    label: 'What is it',        task: 'kinds' },
    { id: 'll-s2',    label: 'Concepts & lab',    task: 'ptr' },
    { id: 'll-s3',    label: 'Visualiser',        task: 'relink' },
    { id: 'll-s4',    label: 'Complexity',        task: 'cx' },
    { id: 'll-s5',    label: 'Uses, pros & cons', task: 'edge' },
    { id: 'll-s6',    label: 'Python' },
    { id: 'll-s7',    label: 'Practice' },
    { id: 'll-quiz',  label: 'Quiz',              badge: '✓', task: 'quiz' },
    { id: 'll-apply', label: 'Use it',            badge: '→', task: 'apply' }
  ],

  /* ---------- learning goals (tick when the matching activity is done) ---------- */
  goals: [
    { act: 'kinds',  t: 'Describe a linked list as <b>nodes</b> joined by <b>links</b>, and spot linked lists in everyday life.', sub: 'Ticks when you explore all 6 examples on the “What is it” slide.' },
    { act: 'ptr',    t: 'Follow <b>pointers</b> through memory, and tell singly, doubly and circular nodes apart.', sub: 'Ticks when you make all 5 predictions on the “Concepts & lab” slide.' },
    { act: 'relink', t: 'Trace <b>insertion and deletion</b> and re-link nodes in the <b>safe order</b>.', sub: 'Ticks when you make all 5 predictions on the “Visualiser” slide.' },
    { act: 'cx',     t: 'State the <b>time complexity</b> of each linked list operation.', sub: 'Ticks when you match all 7 operations on the “Complexity” slide.' },
    { act: 'edge',   t: 'Handle the <b>special cases</b>: empty list, one node, first and last positions.', sub: 'Ticks when you sort all 6 situations on the “Uses” slide.' }
  ],

  doneText: '🏁 Lesson complete! You have finished every activity on linked lists. Well done!',

  /* ---------- activities ---------- */
  activities: {

    warm: {
      type: 'warmup', tag: 'Think', title: 'How do you add the pantry car?',
      gateMsg: 'Find the easiest way to continue',
      q: 'The pantry car must go between S2 and S3. What is the least work for the railway staff?',
      options: [
        { t: 'Push S3, S4 and every coach after them one place back along the track, then put the pantry car in the gap', ok: false,
          why: 'That moves many heavy coaches for no reason. The coaches are not fixed to places on the track; they are only coupled to each other.' },
        { t: 'Uncouple S2 from S3, couple S2 to the pantry car, and couple the pantry car to S3', ok: true,
          why: 'Correct! Only two couplings change, however long the train is. A linked list inserts a node the same way: it changes a couple of links, and nothing else moves.' },
        { t: 'Build a fresh train from scratch, with the coaches in the new order', ok: false,
          why: 'That would work, but it is far more effort than needed. Think about what really joins one coach to the next.' }
      ]
    },

    kinds: {
      type: 'hotspots', tag: 'Explore', title: 'Linked lists around you',
      intro: 'Tap each example to see what the node is, what the link is, and which type of list it is.',
      gateMsg: 'Tap all 6 examples to continue',
      empty: '👆 Tap an example above to see its node, its link and its type.',
      items: [
        { em: '🚂', label: 'Train coaches', pills: ['Singly', 'Railways'], title: 'A train',
          html: '<div class="t-facts"><div><b>node</b><span>One coach, with its passengers as the data.</span></div><div><b>link</b><span>The coupling to the coach behind it.</span></div><div><b>type</b><span>Singly: the engine pulls forward, coach by coach.</span></div></div>' },
        { em: '🌐', label: 'Browser history', pills: ['Doubly', 'Phone'], title: 'Back and forward in a browser',
          html: '<div class="t-facts"><div><b>node</b><span>One web page you visited.</span></div><div><b>links</b><span>The page before it and the page after it.</span></div><div><b>type</b><span>Doubly: you can move back and forward.</span></div></div>' },
        { em: '🔁', label: 'Playlist on repeat', pills: ['Circular', 'Music'], title: 'A playlist on repeat',
          html: '<div class="t-facts"><div><b>node</b><span>One song.</span></div><div><b>link</b><span>The next song to play.</span></div><div><b>type</b><span>Circular: after the last song, the first one plays again.</span></div></div>' },
        { em: '↩️', label: 'Undo / redo', pills: ['Doubly', 'Editor'], title: 'Undo and redo in an editor',
          html: '<div class="t-facts"><div><b>node</b><span>One saved state of your document.</span></div><div><b>links</b><span>The state before and the state after.</span></div><div><b>type</b><span>Doubly: undo walks back, redo walks forward.</span></div></div>' },
        { em: '🖼️', label: 'Photo gallery', pills: ['Doubly', 'Phone'], title: 'Swiping through photos',
          html: '<div class="t-facts"><div><b>node</b><span>One photo.</span></div><div><b>links</b><span>The previous photo and the next photo.</span></div><div><b>type</b><span>Doubly: you can swipe either way.</span></div></div>' },
        { em: '⏱️', label: 'Round robin', pills: ['Circular', 'Computer'], title: 'Taking turns on the processor',
          html: '<div class="t-facts"><div><b>node</b><span>One running program.</span></div><div><b>link</b><span>The program that gets the next turn.</span></div><div><b>type</b><span>Circular: after the last program, the first one gets a turn again.</span></div></div>' }
      ]
    },

    ptr: {
      type: 'predict', tag: 'Predict', title: 'Follow the pointers: guess first, then check',
      intro: 'Nodes live at scattered addresses. Use the links to answer each question.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['head = 3000', 'node at 3000:  data 10,  next 1200', 'node at 1200:  data 20,  next 2400', 'node at 2400:  data 30,  next NULL'],
          q: 'What is <code>head.next.data</code>?', options: ['10', '20', '30'], a: 1,
          out: ['head       → node at 3000', 'head.next  → node at 1200,  data 20'],
          why: 'head is the first node. Its next field holds 1200, and the node at 1200 stores 20.' },
        { prompt: [['# the same list', 'c'], 'temp ← head', 'repeat until temp.data = 30:  temp ← temp.next'],
          q: 'How many times does <code>temp</code> move?', options: ['1', '2', '3'], a: 1,
          out: ['3000 → 1200   (move 1)', '1200 → 2400   (move 2):  data 30'],
          why: 'To reach the third node you follow two links. There is no shortcut, because a linked list has no index.' },
        { prompt: [['# a list with no nodes at all', 'c'], 'head = ?'],
          q: 'What does <code>head</code> hold in an empty list?', options: ['0', 'NULL', 'The address of the first free block'], a: 1,
          out: ['head = NULL   (the list is empty)'],
          why: 'NULL means “points to nothing”. An empty list has no first node to point to.' },
        { prompt: [['# a doubly linked list node', 'c'], '[ prev | data | next ]'],
          q: 'How many link fields does each node have?', options: ['1', '2', '3'], a: 1,
          out: ['prev → the node before', 'next → the node after'],
          why: 'A doubly linked list node has two links, so you can walk both ways. The data field is not a link.' },
        { prompt: [['# a circular list', 'c'], 'head → 10 → 20 → 30', '30.next = ?'],
          q: 'In a circular list, what does the last node’s <code>next</code> hold?', options: ['NULL', 'The address of 10, the first node', 'The address of 20'], a: 1,
          out: ['30.next → 10   (back to head)', 'there is no NULL in a circular list'],
          why: 'The last node points back to the first one. That is what closes the circle.' }
      ]
    },

    relink: {
      type: 'predict', tag: 'Predict', title: 'Trace it: re-link the nodes',
      intro: 'Positions start at 1. For each step, predict before you check.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['SLL:  10 → 20 → 30 → 40 → NULL', 'insert 25 at pos = 3'],
          q: 'At which node must <code>temp</code> stop?', options: ['20, at position 2', '30, at position 3', '10, the head'], a: 0,
          out: ['temp stops at pos − 1 = 2:  node 20', 'pos − 2 = 1 move from head'],
          why: 'You must stop at the node before the gap, because that node’s next field has to change.' },
        { prompt: [['# the same insertion', 'c'], 'A:  temp.next ← newNode', 'B:  newNode.next ← temp.next'],
          q: 'Which statement must run first?', options: ['A', 'B'], a: 1,
          out: ['B: 25.next ← 30   (hold on to the rest first)', 'A: 20.next ← 25', '10 → 20 → 25 → 30 → 40 → NULL'],
          why: 'Link the new node to the rest of the list first. If 20.next changes first, nobody remembers where 30 is.' },
        { prompt: ['DLL:  10 ⇄ 20 ⇄ 30 ⇄ 40', 'insert 25 at pos = 3'],
          q: 'How many link fields change?', options: ['2', '3', '4'], a: 2,
          out: ['25.next ← 30,   25.prev ← 20', '30.prev ← 25,   20.next ← 25'],
          why: 'Both directions must stay correct: two links of the new node and one link of each neighbour.' },
        { prompt: ['SLL:  10 → 20 → 30 → 40 → NULL', 'delete at end'],
          q: 'At which node must <code>temp</code> stop?', options: ['40, the last node', '30, the second-last node', '10, the head'], a: 1,
          out: ['temp = 30   (30.next.next = NULL)', '30.next ← NULL;  FREE(40)'],
          why: 'The second-last node becomes the new last node, so its next must be set to NULL. A singly list cannot step back from 40.' },
        { prompt: ['CLL:  10 → 20 → 30 → (back to 10)', 'delete at beginning'],
          q: 'Besides moving head to 20, which link must change?', options: ['30.next must point to 20', '20.next must become NULL', 'No other link'], a: 0,
          out: ['head ← 20', '30.next ← 20   (the circle stays closed)', 'FREE(10)'],
          why: 'The last node pointed to the old first node. It must now point to the new first node.' }
      ]
    },

    cx: {
      type: 'match', tag: 'Practice', title: 'How fast is it?',
      intro: 'Only a head pointer is kept, unless the row says otherwise. Choose the time complexity for a list of n nodes.',
      gateMsg: 'Match all 7 operations to continue',
      options: ['O(1)', 'O(n)'], placeholder: 'Choose…',
      doneText: 'All 7 correct! Changing links near head is O(1); anything that must walk to the end, or search, is O(n).',
      items: [
        { v: 'Singly: insert at the beginning', a: 'O(1)',
          why: 'The new node points to the old head, and head moves. No walking.', hint: 'Do you need to visit any node other than the first?' },
        { v: 'Singly: insert at the end', a: 'O(n)',
          why: 'You must walk from head to the last node first.', hint: 'Where is the last node, and how do you get there?' },
        { v: 'Doubly: delete a node, given a pointer to it', a: 'O(1)',
          why: 'prev gives the neighbour straight away, so two links change.', hint: 'Can the node reach its own neighbour without a walk?' },
        { v: 'Singly: delete a node, given a pointer to it', a: 'O(n)',
          why: 'You must walk from head to find the node before it.', hint: 'Who changes their next field, and how do you find them?' },
        { v: 'Circular: insert at the beginning', a: 'O(n)',
          why: 'The last node must point to the new first node, so you walk to the last node.', hint: 'Which other node points to the first node?' },
        { v: 'Search for a key', a: 'O(n)',
          why: 'In the worst case every node is compared.', hint: 'Can you jump to the middle of a linked list?' },
        { v: 'Insert at the end, when a tail pointer is kept', a: 'O(1)',
          why: 'tail already points to the last node.', hint: 'Do you still need to walk?' }
      ]
    },

    edge: {
      type: 'match', tag: 'Practice', title: 'Special cases',
      intro: 'A singly linked list holds n nodes. Choose what the algorithm must do in each situation.',
      gateMsg: 'Sort all 6 situations to continue',
      options: ['UNDERFLOW', 'INVALID POSITION', 'Use insert at beginning', 'Same as insert at end', 'Set head = NULL'], placeholder: 'Choose…',
      doneText: 'All 6 correct! Check for an empty list and a bad position first, and treat the first and last positions with care.',
      items: [
        { v: 'Delete from a list where head = NULL', a: 'UNDERFLOW',
          why: 'There is nothing to delete.', hint: 'What do we call deleting from an empty structure?' },
        { v: 'Insert at position 1', a: 'Use insert at beginning',
          why: 'The new node becomes the first node, so head changes.', hint: 'Which pointer has to change when the first node changes?' },
        { v: 'Insert at position n + 1', a: 'Same as insert at end',
          why: 'Position n + 1 is just after the last node.', hint: 'Where is the position right after the last node?' },
        { v: 'Delete at position 0', a: 'INVALID POSITION',
          why: 'Positions start at 1.', hint: 'What is the smallest valid position?' },
        { v: 'Delete the only node in the list', a: 'Set head = NULL',
          why: 'After the deletion, the list is empty.', hint: 'What does head hold in an empty list?' },
        { v: 'Insert at position n + 3', a: 'INVALID POSITION',
          why: 'For insertion, the largest valid position is n + 1.', hint: 'Can there be a gap after the last node?' }
      ]
    },

    quiz: {
      type: 'quiz', pass: 7,
      gateMsg: 'Submit the quiz to continue',
      questions: [
        { q: 'A singly linked list keeps only a head pointer. What is the time complexity of inserting a node at the end?', o: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], a: 2, review: 'll-s4',
          why: 'You must walk from head to the last node, following n − 1 links, before attaching the new node.' },
        { q: 'In a doubly linked list, a pointer p to a node (not the first or last) is given. Deleting that node takes:', o: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], a: 0, review: 'll-s4',
          why: 'p.prev gives the predecessor directly, so p.prev.next ← p.next and p.next.prev ← p.prev complete the deletion in constant time.' },
        { q: 'In a circular singly linked list, what does the last node’s next field contain?', o: ['NULL', 'Its own address', 'The address of the first node', 'The address of the second-last node'], a: 2, review: 'll-s2',
          why: 'That link is what makes the list circular: after the last node, traversal continues from head.' },
        { q: 'To insert newNode after the node pointed to by temp in an SLL, which order of statements is correct?', o: ['temp.next ← newNode; newNode.next ← temp.next', 'newNode.next ← temp.next; temp.next ← newNode', 'newNode.next ← temp; temp.next ← newNode', 'temp ← newNode; newNode.next ← NULL'], a: 1, review: 'll-s3',
          why: 'Link the new node to the rest of the list first. The other order makes newNode point to itself and loses the remaining nodes.' },
        { q: 'How many link fields change when a node is inserted between two existing nodes of a doubly linked list?', o: ['1', '2', '3', '4'], a: 3, review: 'll-s3',
          why: 'newNode.next, newNode.prev, successor.prev and predecessor.next: four links.' },
        { q: 'When should the traversal loop of a circular linked list stop?', o: ['When temp becomes NULL', 'When temp returns to head', 'After exactly n − 1 steps without checking', 'When temp.next becomes NULL'], a: 1, review: 'll-s3',
          why: 'There is no NULL in a circular list. A do-while loop processes head first and stops when temp comes back to head.' },
        { q: 'Which of the following is NOT an advantage of linked lists over arrays?', o: ['Dynamic size', 'O(1) insertion at the beginning', 'Random access to the k-th element', 'No need for contiguous memory'], a: 2, review: 'll-s5',
          why: 'Linked lists only allow sequential access: reaching the k-th node takes O(k). Random access is an advantage of arrays.' },
        { q: 'Which application is the most natural fit for a circular linked list?', o: ['Round-robin CPU scheduling', 'Binary search on sorted data', 'Browser back button only', 'Storing a fixed-size lookup table'], a: 0, review: 'll-s5',
          why: 'Round-robin gives each process a turn and then starts again from the first: exactly the endless cycle a circular list provides.' },
        { q: 'What does each node of a singly linked list store?', o: ['Only its data', 'Its data and the address of the next node', 'Its data and its index', 'The addresses of all the other nodes'], a: 1, review: 'll-s2',
          why: 'A node is [data | next]: the value, plus a link to the following node. There is no index in a linked list.' },
        { q: 'In the list 5 → 15 → 25 → NULL, temp starts at head and runs <code>temp ← temp.next</code> twice. What is <code>temp.data</code>?', o: ['5', '15', '25', 'NULL'], a: 2, review: 'll-s2',
          why: 'Each step follows one link: 5 → 15, then 15 → 25.' }
      ]
    },

    apply: {
      type: 'match', mode: 'check', tag: 'Your turn', title: 'Priya’s playlist',
      intro: 'Use the code above. Each song is a node, and <code>next</code> is the link to the song that plays after it.',
      gateMsg: 'Answer every question correctly to finish',
      placeholder: 'Choose…', checkLabel: 'Check my answers',
      doneText: 'Perfect! A playlist on repeat is a circular linked list, and adding a song means changing two links in the safe order.',
      items: [
        { v: 'Which type of linked list is this playlist?', label: 'Type of list',
          options: ['Singly', 'Doubly', 'Circular'], a: 'Circular',
          why: 'c.next is a, so the last song links back to the first.', hint: 'Look at what the last song points to.' },
        { v: 'What does <code>c.next</code> point to?', label: 'c.next',
          options: ['None', 'a, the first song', 'b'], a: 'a, the first song',
          why: 'The line a.next, b.next, c.next = b, c, a sets it.', hint: 'Read the third value in that line.' },
        { v: 'If the loop ran <code>range(7)</code>, how many times would “Morning raga” be printed?', label: 'Times printed',
          options: ['2', '3', '7'], a: '3',
          why: 'The songs go a, b, c, a, b, c, a: song a plays at turns 1, 4 and 7.', hint: 'Write out seven turns, three songs at a time.' },
        { v: 'Priya adds song d between b and c. Which line must run first?', label: 'First line',
          options: ['b.next = d', 'd.next = c'], a: 'd.next = c',
          why: 'Link the new song to the rest first, then make b point to it.', hint: 'If b.next changes first, who still remembers c?' },
        { v: 'How many links change for that insertion?', label: 'Links changed',
          options: ['1', '2', '3'], a: '2',
          why: 'd.next and b.next. No other song is touched.', hint: 'Count the arrows that change, not the songs.' },
        { v: 'To go back to the previous song in one step, which type of list would she need?', label: 'One step back',
          options: ['Singly', 'Doubly', 'Circular'], a: 'Doubly',
          why: 'A prev link points to the song before.', hint: 'Which node has a link to the node before it?' }
      ]
    }
  },

  /* ---------- teacher explanations ----------
     A sentence is a plain string, or ["sentence", action, action, …].
     Never give away quiz or practice answers here: clues only. */
  explain: {
    'll-home': [
      ['Hello, and welcome to this lesson on linked lists.', { wt: 'Today: LINKED LISTS 🔗' }],
      ['Think of a treasure hunt at a birthday party. Each clue tells you where the next clue is hidden.', { w: 'Each clue says where the next clue is' }],
      ['The clues can be anywhere in the house. What keeps them in order is that each one points to the next.', { b: '#ll-home .hero-chain' }],
      ['A linked list works the same way. Each box, called a node, holds a value and the address of the next node.', { c: '#ll-home .hc-n.hot' }, { n: 'data + link to the next', at: '#ll-home .hero-chain', p: 'below' }],
      'You only need to know where the first node is. We call that the head.',
      ['In this lesson you will learn three kinds of linked list: singly, doubly and circular.', { b: '#ll-home .ov-grid' }],
      ['You will insert and delete nodes, and watch every link change in an animated visualiser.', { c: '#ll-home .ov[data-go="ll-s3"]' }],
      ['At the end there is a short scored quiz. You need seven out of ten to pass.', { c: '#ll-home .ov[data-go="ll-quiz"]' }],
      'On every slide, press Listen to hear me explain it, and watch the marks I draw on the screen.',
      'Let us start with a quick warm-up. Press Next.'
    ],

    'll-warm': [
      ['Here is a small puzzle about trains.', { wt: 'Warm-up 🧠' }],
      ['An express train stands at the platform. The coaches are joined one to the next by couplings.', { b: '#ll-warm .lfig' }],
      'Each coach only knows one thing: which coach is coupled behind it.',
      'Now the railway wants to add a pantry car in the middle of the train.',
      'Think about it. Do the coaches have fixed places on the track, or are they simply joined to each other?',
      ['Choose your answer below. This question is not scored, so take your time, and read the feedback for every option you try.', { b: '#ll-warm .t-opts' }]
    ],

    'll-goals': [
      ['Let us see what you will be able to do by the end of this lesson.', { wt: 'Your goals 🎯' }],
      ['First, you will describe a linked list as nodes joined by links, and spot linked lists in everyday life.', { h: '#ll-goals .t-goal:nth-child(1)' }],
      ['Second, you will follow pointers through memory, and tell singly, doubly and circular nodes apart.', { h: '#ll-goals .t-goal:nth-child(2)' }],
      ['A pointer is simply an address. It tells you where to find something, like a house number written on a slip of paper.', { keep: 1 }, { n: 'pointer = an address', at: '#ll-goals .t-goal:nth-child(2)', p: 'tr' }],
      ['Third, you will trace insertion and deletion, and change the links in the safe order.', { h: '#ll-goals .t-goal:nth-child(3)' }],
      ['Fourth, you will state how fast each operation is.', { h: '#ll-goals .t-goal:nth-child(4)' }],
      ['And fifth, you will handle the special cases, like an empty list or a list with just one node.', { h: '#ll-goals .t-goal:nth-child(5)' }],
      ['Each goal gets a tick when you finish its activity. Let us begin.', { c: '#ll-goals .t-goal:nth-child(1) .t-tick' }, { n: 'gets a tick ✓', at: '#ll-goals .t-goal:nth-child(1) .t-tick', p: 'right' }]
    ],

    'll-s1': [
      ['Let us start with the definition.', { b: '#ll-s1 .box.def' }],
      'A linked list is a linear data structure made of nodes. Each node stores some data, and a link to the next node.',
      ['The order comes from the links, not from where the nodes sit in memory.', { w: 'order comes from the links, not the positions' }],
      ['Look at figure one. Each box has a data part and a next part, and the arrows show the links.', { b: '#ll-s1 .lfig' }],
      ['The numbers under the nodes are memory addresses. Notice that they are not in order. The nodes are scattered.', { keep: 1 }, { n: 'addresses are scattered!', at: '#ll-s1 .lfig', p: 'below' }],
      'The last node points to NULL, which means nothing. That is how we know the list has ended.',
      ['Why do we need linked lists? The table shows three weaknesses of arrays.', { b: '#ll-s1 h3:nth-of-type(1) + p + .tbl-wrap' }],
      ['An array has a fixed size, but a linked list grows one node at a time.', { h: '#ll-s1 h3:nth-of-type(1) + p + .tbl-wrap tr:nth-child(2)' }],
      ['An array must shift elements to insert in the middle. A linked list only changes a few links.', { h: '#ll-s1 h3:nth-of-type(1) + p + .tbl-wrap tr:nth-child(3)' }],
      ['And an array needs one big block of memory. Linked list nodes can live anywhere.', { h: '#ll-s1 h3:nth-of-type(1) + p + .tbl-wrap tr:nth-child(4)' }],
      ['Linked lists are also the building blocks for stacks, queues, graphs and hash tables.', { u: '#ll-s1 h3:nth-of-type(2)' }],
      ['Now look at these everyday examples, from train coaches to your phone’s photo gallery.', { b: '#ll-s1 .grid3' }],
      ['Below them, tap each example to see the node, the link and the type of list. Here is the train.', { hs: 0 }, { b: '#ll-s1 .t-hs-detail' }],
      'Now tap the other five yourself. Notice which ones need to move both ways, and which ones go round and round.'
    ],

    'll-s2': [
      ['This slide gives you the words and the pictures that you need for the rest of the lesson.', { wt: 'Words and pictures 📖' }],
      ['A node is the building block. It has a data field and one or more link fields.', { h: '#ll-s2 h3:nth-of-type(1) + .tbl-wrap tr:nth-child(2)' }],
      ['Head holds the address of the first node. If you lose the head, you lose the whole list.', { h: '#ll-s2 h3:nth-of-type(1) + .tbl-wrap tr:nth-child(6)' }, { w: 'lose head = lose the list!' }],
      'It is like losing the first clue of the treasure hunt. The other clues still exist, but nobody can find them.',
      ['Now the three node structures, side by side, with their Python classes.', { b: '#ll-s2 .struct' }],
      ['A singly linked list moves only forward. The last node points to NULL.', { b: '#ll-s2 h4:nth-of-type(1) + p + .lfig' }],
      ['A doubly linked list has two links in each node, so you can walk forward and backward. The blue arrows are the prev links.', { b: '#ll-s2 h4:nth-of-type(2) + p + .lfig' }],
      ['A circular list is a singly list whose last node points back to the first.', { b: '#ll-s2 h4:nth-of-type(3) + p + .lfig' }],
      ['How do nodes live in memory? Each node is created on its own, whenever it is needed, from free memory.', { u: '#ll-s2 h3:nth-of-type(4)' }],
      'Think of guests at a wedding who sit wherever there is a free chair. Each guest only remembers who comes next in the family photo line.',
      ['The exam note shows another way to store a list, in two arrays called info and link.', { b: '#ll-s2 .box.exam' }],
      ['Now try the memory lab. Press re-allocate memory to place the nodes in new random blocks.', { c: '#ml-shuffle' }],
      ['Then press follow the pointers, and watch the arrows jump from address to address.', { c: '#ml-follow' }],
      ['Finally, the prediction activity at the bottom. Follow each link carefully, then choose.', { b: '#ll-s2 [data-act="ptr"] .t-stepper' }]
    ],

    'll-s3': [
      ['Every operation on a linked list is two things: move a pointer to the right place, then change a few links.', { wt: 'Move, then re-link 🔧' }],
      ['First, read the golden rule of re-linking. It is the most important idea on this slide.', { b: '#ll-s3 .box.warn' }],
      'When you insert, connect the new node to the rest of the list first. Only then make the previous node point to it.',
      'It is like changing a rope bridge. You tie the new plank to the far side before you untie the old knot, or you fall into the river.',
      ['These tabs hold the algorithms for the three kinds of list. Let us look at the singly list.', { b: '#ll-s3 .tabs' }],
      ['To insert at the beginning, the new node points to the old first node, and then head moves to the new node.', { b: '#ll-op-sll > .op:nth-child(5) pre.pseudo' }],
      ['To insert at a position, temp walks to the node just before that position.', { h: '#ll-op-sll > .op:nth-child(7) pre.pseudo', line: 6 }],
      ['Then come the two link changes, in the safe order.', { h: '#ll-op-sll > .op:nth-child(7) pre.pseudo', line: [7, 8] }],
      ['To delete at the end, a singly list must stop at the second-last node, because it cannot step backwards.', { h: '#ll-op-sll > .op:nth-child(10) pre.pseudo', line: [5, 6] }],
      ['In a doubly list, every change in the forward direction has a matching prev link to fix.', { tab: '#ll-s3 .tab-btn[data-pane="ll-op-dll"]' }, { b: '#ll-op-dll > .box.tip' }],
      ['In a circular list there is no NULL. Loops stop when the pointer comes back to head.', { tab: '#ll-s3 .tab-btn[data-pane="ll-op-cll"]' }, { b: '#ll-op-cll > .box.tip' }],
      ['Now open the visualiser. Choose a list type, type a value and a position, and press insert at position.', { tab: '#ll-s3 .tab-btn[data-pane="ll-op-sll"]' }, { c: '#ll-s3 .btn[data-op="insPos"]' }],
      ['Watch the red arrows. They show exactly which links changed, and the counters below keep score.', { b: '#ll-s3 .ll-stage' }],
      ['Then try the prediction activity at the bottom. Guess first, then check.', { b: '#ll-s3 [data-act="relink"] .t-stepper' }]
    ],

    'll-s4': [
      ['How fast are linked list operations? Let us read the time complexity table.', { wt: 'How fast? ⏱️' }, { b: '#ll-s4 h3:nth-of-type(1) + .tbl-wrap' }],
      ['Reaching the k th node means following k minus one links. There is no shortcut, unlike an array index.', { h: '#ll-s4 h3:nth-of-type(1) + .tbl-wrap tr:nth-child(2)' }],
      ['Insert at the beginning is constant time for singly and doubly lists, because only head and one link change.', { h: '#ll-s4 h3:nth-of-type(1) + .tbl-wrap tr:nth-child(5)' }],
      'But notice the circular column. The last node points to the first, so it must be updated too.',
      ['Anything that needs the last node must walk the whole list, unless the program keeps a tail pointer.', { h: '#ll-s4 h3:nth-of-type(1) + .tbl-wrap tr:nth-child(6)' }],
      ['This row is a favourite in exams: deleting a node when you already have a pointer to it.', { h: '#ll-s4 h3:nth-of-type(1) + .tbl-wrap tr:nth-child(11)' }],
      'Ask yourself: who needs to change their next field, and can you reach them without walking from the head?',
      ['The tip box shows what a tail pointer changes. Read it slowly.', { b: '#ll-s4 .box.tip' }],
      ['For space, each node pays for one or two extra pointers on top of its data.', { u: '#ll-s4 h3:nth-of-type(2)' }],
      ['Now compare arrays and linked lists. An array wins at reaching any position; a linked list wins at the beginning.', { b: '#ll-s4 h3:nth-of-type(3) + .tbl-wrap' }],
      ['The last table compares the three types of linked list.', { b: '#ll-s4 h3:nth-of-type(4) + .tbl-wrap' }],
      ['Now try the matching activity. For each operation ask: do I need to walk, or only change links near the head?', { b: '#ll-s4 [data-act="cx"] .t-match' }]
    ],

    'll-s5': [
      ['Linked lists are used in many places. Let us look at a few.', { wt: 'Where linked lists are used 🌍' }, { b: '#ll-s5 h3:nth-of-type(1) + .grid2' }],
      ['Stacks and queues are often built from linked lists, so they never run out of space.', { h: '#ll-s5 h3:nth-of-type(1) + .grid2 .mini:nth-child(1)' }],
      ['Graphs keep a linked list of neighbours for every vertex. You will meet these in module four.', { h: '#ll-s5 h3:nth-of-type(1) + .grid2 .mini:nth-child(4)' }],
      ['Browser history and undo need to move both ways, so they use doubly linked lists.', { h: '#ll-s5 h3:nth-of-type(1) + .grid2 .mini:nth-child(7)' }],
      ['The biggest advantages are dynamic size and fast insertion once you are at the right place.', { b: '#ll-s5 h3:nth-of-type(2) + .grid2 .mini:nth-child(1)' }, { b: '#ll-s5 h3:nth-of-type(2) + .grid2 .mini:nth-child(2)' }],
      ['The biggest disadvantage is that there is no random access. To reach a node, you must walk.', { b: '#ll-s5 h3:nth-of-type(3) + .grid2 .mini:nth-child(1)' }],
      'It is like finding a friend’s seat in a long queue at a temple. You cannot jump to the fiftieth person; you count them one by one.',
      ['The special cases table is very useful for exams. Read each situation and what the algorithm must do.', { b: '#ll-s5 h3:nth-of-type(4) + .tbl-wrap' }],
      ['Look at this one: deleting the only node must leave the list empty.', { h: '#ll-s5 h3:nth-of-type(4) + .tbl-wrap tr:nth-child(3)' }],
      ['Now the common mistakes. The first one, the wrong order of re-linking, costs students the most marks.', { b: '#ll-s5 .box.warn' }],
      ['And a circular list never reaches NULL, so a loop that waits for NULL runs forever.', { h: '#ll-s5 .box.warn li:nth-child(5)' }],
      ['Then try the activity at the bottom. For each situation, decide what the algorithm must do.', { b: '#ll-s5 [data-act="edge"] .t-match' }],
      'Here is the clue: first ask, is the list empty? Then ask, is the position valid? Then ask, does head change?'
    ],

    'll-s6': [
      ['Now let us see linked lists in real Python code. There are four programs on this slide.', { wt: 'Linked lists in Python 🐍' }, { b: '#ll-s6 .tabs' }],
      ['Program one is a complete singly linked list.', { tab: '#ll-s6 .tab-btn[data-pane="ll-c1"]' }, { c: '#ll-s6 .tab-btn[data-pane="ll-c1"]' }],
      ['The node class has just two attributes. In Python, next equals None plays the role of NULL.', { h: '#ll-c1 .code-wrap pre', line: [6, 8] }],
      ['Insert at position follows the algorithm exactly. Find the lines where the new node is linked in the safe order.', { h: '#ll-c1 .code-wrap pre', line: [58, 70] }],
      ['Always compare the code with the real output below it, line by line.', { b: '#ll-c1 pre.out' }],
      'Notice that Python has no free statement. When nothing points to a node any more, Python cleans it up by itself.',
      ['Program two is a doubly linked list. Its output ends with a backward walk, which proves that every prev link is still correct.', { tab: '#ll-s6 .tab-btn[data-pane="ll-c2"]' }, { b: '#ll-c2 pre.out' }],
      ['Program three is a circular list. Python has no do while loop, so the code uses while true with a break.', { tab: '#ll-s6 .tab-btn[data-pane="ll-c3"]' }, { h: '#ll-c3 .code-wrap pre', line: [26, 30] }],
      ['Program four shows three classic applications: reversing a list, finding the middle node, and adding two polynomials.', { tab: '#ll-s6 .tab-btn[data-pane="ll-c4"]' }, { b: '#ll-c4 > p' }],
      ['Use the copy button to paste any program into your own editor. Run it, then change it. That is the best way to learn.', { c: '#ll-c4 .copy-btn' }]
    ],

    'll-s7': [
      ['This slide is for practice, like the exercises at the end of a textbook chapter.', { wt: 'Practice time ✍️' }],
      ['Part A has conceptual questions. Answer each one aloud, or on paper, before you open the answer.', { b: '#ll-s7 > details' }],
      ['Part B has programming exercises. Pick at least two, and write the code yourself.', { b: '#ll-s7 > ol' }],
      ['Part C asks you to predict the output of small programs. Draw the boxes and arrows on paper first.', { b: '#ll-s7 .grid2' }],
      ['In the last one, ask yourself what the new node points to after the two lines run.', { c: '#ll-s7 .grid2 > div:nth-child(4) pre' }, { n: 'draw the arrows! ✏️', at: '#ll-s7 .grid2 > div:nth-child(4) pre', p: 'below' }],
      ['Part D is a trace question. Draw a table with the step, the action and where temp is.', { b: '#ll-s7 h3:nth-of-type(4) + p' }, { w: 'step | action | where is temp?' }],
      'Remember where temp must stop for an insertion, and where it must stop for a deletion at the end.',
      ['Part E shows diagrams. For each list, look at the last node and count the links in each node.', { b: '#ll-s7 h3:nth-of-type(5) + p' }],
      ['When you are ready, go to the final quiz with this button, or simply press Next.', { c: '#ll-s7 [data-go="ll-quiz"]' }]
    ],

    'll-quiz': [
      ['Welcome to the final quiz. There are ten questions, and you need seven correct answers to pass.', { u: '#ll-quiz .t-eyebrow' }],
      ['Before you start, let us quickly revise the main ideas, without giving away any answers.', { wt: 'Quick revision 📝' }],
      ['For speed, ask: do I need to walk to the end, or only change links near the head?', { w: 'walk the list = O(n)    links near head = O(1)' }],
      ['For re-linking, remember the golden rule: hold on to the rest of the list first.', { w: 'new node → rest of the list FIRST' }],
      ['For a doubly list, count the links in both directions.', { w: 'doubly: fix next AND prev' }],
      ['For a circular list, remember that there is no NULL at the end.', { w: 'circular: stop when you are back at head' }],
      ['Read every question slowly.', { u: '#ll-quiz .t-q:nth-child(1) .t-q-t' }],
      ['Choose one answer for each question, then press Submit answers at the bottom.', { c: '#ll-quiz .t-quiz-submit' }],
      'After you submit, you will see the correct answer and a short explanation for every question.',
      'If you do not pass the first time, do not worry. Review the slides it suggests, and try again. All the best!'
    ],

    'll-apply': [
      ['Let us finish with a linked list you use on every long drive: a playlist on repeat.', { wt: 'A playlist on repeat 🎵' }],
      ['Each song is a node. It stores its name, and a link to the next song.', { h: '#ll-apply-code', line: [1, 2] }],
      ['Three songs are created here.', { h: '#ll-apply-code', line: 4 }],
      ['This line links them. Look carefully at what the last song points to.', { h: '#ll-apply-code', line: 5 }, { n: 'where does c point? 🤔', at: '#ll-apply-code', p: 'tr' }],
      ['Then the loop plays four songs, following the links.', { h: '#ll-apply-code', line: [6, 9] }, { b: '#ll-apply pre.out' }],
      ['Now answer the questions below. Draw the songs as boxes and the links as arrows. It makes every question easy.', { b: '#ll-apply .t-match' }],
      'Choose all the answers first, then press Check my answers. If something is wrong, read the hint and try again.',
      ['Finally, read the big idea and the key takeaways. They are a perfect summary for your revision notes.', { b: '#ll-apply .box.exam' }],
      'Well done for finishing this lesson. Next time your playlist starts again from the top, remember: that is a circular linked list!'
    ]
  }
};
