/* ==========================================================================
   LESSON DATA: AVL Trees
   Read by assets/teacher/teacher.js. Contains this lesson's slide list,
   learning goals, activities, final quiz and teacher explanations.
   Format: see assets/teacher/README.md
   ========================================================================== */
(window.IDN_TEACH = window.IDN_TEACH || {}).lesson = {
  root: 'dsa-av',

  /* ---------- slides, in order ---------- */
  slides: [
    { id: 'av-home',  label: 'Home',           badge: '⌂' },
    { id: 'av-warm',  label: 'Warm-up',        badge: '★', task: 'warm' },
    { id: 'av-goals', label: 'Goals',          badge: '🎯' },
    { id: 'av-s1',    label: 'The problem',    task: 'prob' },
    { id: 'av-s2',    label: 'Balance factor', task: 'bf' },
    { id: 'av-s3',    label: 'BST vs AVL',     task: 'vs' },
    { id: 'av-s4',    label: 'Rotations',      task: 'rot' },
    { id: 'av-s5',    label: 'Height proof',   task: 'ht' },
    { id: 'av-s6',    label: 'Complexity',     task: 'cx' },
    { id: 'av-s7',    label: 'Python' },
    { id: 'av-quiz',  label: 'Quiz',           badge: '✓', task: 'quiz' },
    { id: 'av-apply', label: 'Use it',         badge: '→', task: 'apply' }
  ],

  /* ---------- learning goals (tick when the matching activity is done) ---------- */
  goals: [
    { act: 'prob', t: 'Explain why a plain <b>BST can become slow</b>.', sub: 'Ticks when you make all 5 predictions on “The problem” slide.' },
    { act: 'bf',   t: 'Calculate a node’s <b>balance factor</b> and spot a violation.', sub: 'Ticks when you make all 5 predictions on the “Balance factor” slide.' },
    { act: 'vs',   t: 'Compare a <b>plain BST</b> with an <b>AVL tree</b>.', sub: 'Ticks when you sort all 6 statements on the “BST vs AVL” slide.' },
    { act: 'rot',  t: 'Name the <b>rotation case</b> (LL, RR, LR, RL) and its fix.', sub: 'Ticks when you match all 6 situations on the “Rotations” slide.' },
    { act: 'ht',   t: 'Explain why the height stays <b>O(log n)</b>.', sub: 'Ticks when you make all 5 predictions on the “Height proof” slide.' },
    { act: 'cx',   t: 'State the <b>time complexity</b> of AVL operations.', sub: 'Ticks when you match all 6 operations on the “Complexity” slide.' }
  ],

  doneText: '🏁 Lesson complete! You have finished every activity on AVL trees. Well done!',

  /* ---------- activities ---------- */
  activities: {

    warm: {
      type: 'warmup', tag: 'Think', title: 'How should the app fix this?',
      gateMsg: 'Find the best fix to continue',
      q: 'Searching Ravi’s contacts has become slow. What should a good contacts app do?',
      options: [
        { t: 'Nothing: keep adding every new name to the right, as before', ok: false,
          why: 'Then the line only gets longer, and every search gets slower as Ravi adds friends.' },
        { t: 'Quietly rearrange a few names whenever one side gets too tall, so the tree stays bushy', ok: true,
          why: 'Correct! A small repair after each change keeps the tree short, so every search stays fast. That is exactly what an AVL tree does with rotations.' },
        { t: 'Ask Ravi to delete old contacts', ok: false,
          why: 'That might help a little, but the shape problem would come back with the next sorted list.' }
      ]
    },

    prob: {
      type: 'predict', tag: 'Predict', title: 'Watch a BST go wrong',
      intro: 'Use the BST lab on this slide to check your answers.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['empty BST', 'insert 10, 20, 30, 40, 50'],
          q: 'What shape do you get?', options: ['A balanced tree', 'A chain going right', 'A chain going left'], a: 1,
          out: ['10 → 20 → 30 → 40 → 50   (each key goes right)'],
          why: 'Every key is bigger than all the keys before it.' },
        { prompt: [['# the same chain', 'c'], 'search 50'],
          q: 'How many keys are compared?', options: ['1', '3', '5'], a: 2,
          out: ['10, 20, 30, 40, 50  →  5 comparisons'],
          why: 'In a chain you have to walk past every node.' },
        { prompt: [['# a chain of n keys', 'c'], 'worst-case search'],
          q: 'What is the worst-case time?', options: ['O(1)', 'O(log n)', 'O(n)'], a: 2,
          out: ['height ≈ n  →  O(n)'],
          why: 'Search time depends on the height, and a chain is as tall as it can be.' },
        { prompt: ['empty BST', 'insert 4, 2, 6, 1, 3, 5, 7'],
          q: 'What shape do you get now?', options: ['A chain', 'A balanced tree of height 2 (edges)', 'A tree of height 6'], a: 1,
          out: ['        4', '      /   \\', '     2     6', '    / \\   / \\', '   1   3 5   7'],
          why: 'The same seven keys in a different order give a perfect tree.' },
        { prompt: ['a plain BST after many inserts and deletes'],
          q: 'What repairs its shape?', options: ['It repairs itself after every operation', 'Nothing: it stays as it is', 'An inorder traversal'], a: 1,
          out: ['plain BST: no self-correction', 'AVL tree: rotations after insert and delete'],
          why: 'This missing repair step is exactly what AVL trees add.' }
      ]
    },

    bf: {
      type: 'predict', tag: 'Predict', title: 'Balance factors',
      intro: 'BF = height(left) − height(right). The heights are given in each step.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['height(left) = 3', 'height(right) = 2'],
          q: 'What is the balance factor?', options: ['+1', '−1', '+5'], a: 0,
          out: ['BF = 3 − 2 = +1   (left-heavy by one: allowed)'],
          why: 'Subtract right from left.' },
        { prompt: ['height(left) = 1', 'height(right) = 3'],
          q: 'What is the balance factor, and is it allowed?', options: ['+2, allowed', '−2, not allowed', '−2, allowed'], a: 1,
          out: [['BF = 1 − 3 = −2  →  violation (right side too tall)', 'err']],
          why: 'AVL allows only −1, 0 and +1.' },
        { prompt: ['a leaf: both subtrees are empty'],
          q: 'What is the balance factor of a leaf?', options: ['0', '1', '−1'], a: 0,
          out: ['both sides have the same height  →  BF = 0'],
          why: 'Whatever counting rule you use, two empty subtrees have equal heights.' },
        { prompt: ['node 20 with a left child 10 (a leaf)', 'and no right child'],
          q: 'What is the balance factor of node 20?', options: ['0', '+1', '+2'], a: 1,
          out: ['left subtree: one node,  right subtree: empty', 'BF = +1'],
          why: 'The left side is taller by exactly one.' },
        { prompt: ['the root has BF = 0', 'one node deep inside has BF = −2'],
          q: 'Is this an AVL tree?', options: ['Yes, the root is balanced', 'No, every node must be balanced'], a: 1,
          out: [['one violation anywhere  →  not an AVL tree', 'err']],
          why: 'The AVL rule applies to every node, not only to the root.' }
      ]
    },

    vs: {
      type: 'match', tag: 'Practice', title: 'Plain BST or AVL tree?',
      intro: 'Each statement is true for one of the two trees only.',
      gateMsg: 'Sort all 6 statements to continue',
      options: ['Plain BST', 'AVL tree'], placeholder: 'Choose…',
      doneText: 'All 6 correct! The AVL tree pays a little extra work on every update to guarantee a short tree.',
      items: [
        { v: 'Its height stays about log n, whatever order the keys arrive in', a: 'AVL tree',
          why: 'Rotations keep it balanced.', hint: 'Which tree repairs itself?' },
        { v: 'Sorted input turns it into a chain', a: 'Plain BST',
          why: 'Nothing rebalances it.', hint: 'Remember “Sorted 1 to 7” in the lab.' },
        { v: 'Stores a height (or balance factor) in every node', a: 'AVL tree',
          why: 'It needs heights to compute balance factors in O(1).', hint: 'Which tree needs to know heights?' },
        { v: 'Uses rotations after insert and delete', a: 'AVL tree',
          why: 'Rotations are how it repairs a violation.', hint: 'Which tree changes shape after an update?' },
        { v: 'An insert never moves existing nodes', a: 'Plain BST',
          why: 'The new key is just attached as a leaf.', hint: 'Which tree simply hangs the new node at the bottom?' },
        { v: 'Its worst-case search is O(n)', a: 'Plain BST',
          why: 'Its worst case is a chain.', hint: 'Which tree can become a chain?' }
      ]
    },

    rot: {
      type: 'match', tag: 'Practice', title: 'Which rotation case?',
      intro: 'Each situation leads to one of the four cases. Use the case table on this slide.',
      gateMsg: 'Match all 6 situations to continue',
      options: ['LL', 'RR', 'LR', 'RL'], placeholder: 'Choose…',
      doneText: 'All 6 correct! The two letters say where the new key went: Left or Right, then Left or Right.',
      items: [
        { v: 'Insert 30, 20, 10 into an empty AVL tree', a: 'LL',
          why: '10 goes into the left subtree of 30’s left child.', hint: 'Follow 10: left of 30, then left of 20.' },
        { v: 'Insert 10, 20, 30 into an empty AVL tree', a: 'RR',
          why: 'Right of 10, then right of 20.', hint: 'Follow 30 down from the root.' },
        { v: 'Insert 30, 10, 20 into an empty AVL tree', a: 'LR',
          why: 'Left of 30, then right of 10.', hint: 'Follow 20 down from the root.' },
        { v: 'Insert 10, 30, 20 into an empty AVL tree', a: 'RL',
          why: 'Right of 10, then left of 30.', hint: 'Follow 20 down from the root.' },
        { v: 'Node BF = +2, and its left child has BF = −1', a: 'LR',
          why: 'Left-heavy at the node, right-heavy at the child.', hint: '+2 means the left side; −1 means the child leans right.' },
        { v: 'Fixed with one single left rotation', a: 'RR',
          why: 'The right side is too tall in a straight line.', hint: 'Which case needs only a left rotation?' }
      ]
    },

    ht: {
      type: 'predict', tag: 'Predict', title: 'The sparsest AVL tree',
      intro: 'N(h) is the fewest nodes in an AVL tree of height h (heights count nodes here, as in the calculator): N(1) = 1, N(2) = 2, and N(h) = N(h − 1) + N(h − 2) + 1.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['N(1) = 1,  N(2) = 2', 'N(3) = N(2) + N(1) + 1'],
          q: 'What is N(3)?', options: ['3', '4', '5'], a: 1,
          out: ['N(3) = 2 + 1 + 1 = 4'],
          why: 'The root, plus the sparsest subtrees of heights 2 and 1.' },
        { prompt: ['N(4) = N(3) + N(2) + 1'],
          q: 'What is N(4)?', options: ['6', '7', '8'], a: 1,
          out: ['N(4) = 4 + 2 + 1 = 7'],
          why: 'Keep adding the two previous values, plus one for the root.' },
        { prompt: ['N(5) = N(4) + N(3) + 1'],
          q: 'What is N(5)?', options: ['11', '12', '15'], a: 1,
          out: ['N(5) = 7 + 4 + 1 = 12'],
          why: 'The values 1, 2, 4, 7, 12, … grow like the Fibonacci numbers.' },
        { prompt: ['you have only 7 keys'],
          q: 'What is the tallest an AVL tree of 7 keys can be?', options: ['3', '4', '7'], a: 1,
          out: ['N(4) = 7 ≤ 7 < N(5) = 12', 'max height = 4 (nodes)'],
          why: 'Height 5 would need at least 12 keys.' },
        { prompt: ['N(h) grows roughly like 1.6^h'],
          q: 'So the height of an AVL tree with n keys is:', options: ['O(n)', 'O(log n)', 'O(√n)'], a: 1,
          out: ['n ≥ N(h) ≈ 1.6^h  →  h ≤ about 1.44 log2 n'],
          why: 'When the node count grows exponentially with the height, the height grows logarithmically with the node count.' }
      ]
    },

    cx: {
      type: 'match', tag: 'Practice', title: 'How fast is it?',
      intro: 'n is the number of keys. Choose the time complexity.',
      gateMsg: 'Match all 6 operations to continue',
      options: ['O(1)', 'O(log n)', 'O(n)'], placeholder: 'Choose…',
      doneText: 'All 6 correct! Because the height is O(log n), every path is short; only traversal visits all n nodes.',
      items: [
        { v: 'AVL tree: search', a: 'O(log n)',
          why: 'The height is O(log n).', hint: 'Search follows one path from the root.' },
        { v: 'Plain BST: worst-case search', a: 'O(n)',
          why: 'Its worst case is a chain.', hint: 'How tall can a plain BST get?' },
        { v: 'AVL tree: insert, including rebalancing', a: 'O(log n)',
          why: 'Walk down, insert, walk back up fixing heights.', hint: 'How long is the path?' },
        { v: 'One rotation', a: 'O(1)',
          why: 'A rotation changes a few pointers.', hint: 'Does a rotation depend on the size of the tree?' },
        { v: 'Inorder traversal', a: 'O(n)',
          why: 'It visits every node once.', hint: 'How many nodes are printed?' },
        { v: 'Computing a balance factor from stored heights', a: 'O(1)',
          why: 'It is one subtraction.', hint: 'Each node already knows its height.' }
      ]
    },

    quiz: {
      type: 'quiz', pass: 7,
      gateMsg: 'Submit the quiz to continue',
      questions: [
        { q: 'What is the balance factor of a node?', o: ['height(left) − height(right)', 'height(right) − height(left) always', 'number of left nodes − right nodes', 'depth of the node'], a: 0, review: 'av-s2',
          why: 'BF = left subtree height minus right subtree height. AVL needs it to be −1, 0 or +1.' },
        { q: 'You insert 10, 20, 30 into an empty AVL tree. What happens?', o: ['LL case, right rotation', 'RR case, left rotation, 20 becomes root', 'LR case, double rotation', 'Nothing, it is already balanced'], a: 1, review: 'av-s4',
          why: 'Each key goes right, so 10 gets BF −2. A single left rotation makes 20 the root.' },
        { q: 'You insert 30, 10, 20 into an empty AVL tree. Which case is it?', o: ['LL', 'RR', 'LR', 'RL'], a: 2, review: 'av-s4',
          why: '20 lands in the right subtree of 30’s left child: Left-Right. Rotate left on 10, then right on 30.' },
        { q: 'What is the fewest nodes in an AVL tree of height 4?', o: ['5', '7', '8', '15'], a: 1, review: 'av-s5',
          why: 'N(4) = N(3) + N(2) + 1 = 4 + 2 + 1 = 7.' },
        { q: 'How many rotations (single or double counts as one fix) can one insertion need?', o: ['At most one fix', 'Up to log n fixes', 'Exactly two', 'As many as the height'], a: 0, review: 'av-s4',
          why: 'After the first repair the subtree returns to its old height, so no ancestor stays unbalanced.' },
        { q: 'Which is a real drawback of a plain BST?', o: ['It cannot be traversed inorder', 'Sorted insertions give a chain with O(n) search', 'It stores heights', 'It needs rotations'], a: 1, review: 'av-s1',
          why: 'Nothing rebalances a BST, so ordered input degrades it into a linked list.' },
        { q: 'Why do Java TreeMap and C++ map prefer Red-Black trees over AVL?', o: ['They search faster', 'They use less memory per node and need fewer rotations on updates', 'They are not BSTs', 'They never rebalance'], a: 1, review: 'av-s6',
          why: 'Red-Black trees limit rebalancing work (at most 2 rotations on insert, 3 on delete). AVL has shallower height but costlier updates.' },
        { q: 'After deleting a node from an AVL tree, how many rotations might be needed?', o: ['Never any', 'Exactly one', 'Up to O(log n)', 'O(n)'], a: 2, review: 'av-s4',
          why: 'A fix can shorten a subtree and unbalance an ancestor, so the repair may continue up the path.' },
        { q: 'A node’s left subtree has height 2 and its right subtree has height 4. Its balance factor is:', o: ['+2', '−2', '0', '+6'], a: 1, review: 'av-s2',
          why: 'BF = 2 − 4 = −2: the right side is too tall, so this node must be rebalanced.' },
        { q: 'How long does a single rotation take?', o: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], a: 0, review: 'av-s4',
          why: 'A rotation only re-links a few pointers, whatever the size of the tree.' }
      ]
    },

    apply: {
      type: 'match', mode: 'check', tag: 'Your turn', title: 'Fix the booking index',
      intro: 'Use the code and its output. The tree is 40 with left child 20, and 20 has left child 10.',
      gateMsg: 'Answer every question correctly to finish',
      placeholder: 'Choose…', checkLabel: 'Check my answers',
      doneText: 'Perfect! Three keys in a straight line to the left is the LL case, and one right rotation makes the middle key the root.',
      items: [
        { v: 'Is the root (40) balanced?', label: 'Root balanced?',
          options: ['Yes', 'No'], a: 'No',
          why: 'Its BF is 2, outside −1 … +1.', hint: 'Look at the first number printed.' },
        { v: 'Which case is this?', label: 'Case',
          options: ['LL', 'RR', 'LR', 'RL'], a: 'LL',
          why: '10 went into the left subtree of 40’s left child.', hint: 'Follow 10 down from the root: left, then …?' },
        { v: 'Which rotation fixes it?', label: 'Fix',
          options: ['One right rotation at 40', 'One left rotation at 40', 'A left rotation, then a right rotation'], a: 'One right rotation at 40',
          why: 'LL needs a single right rotation.', hint: 'Look at the case table on the Rotations slide.' },
        { v: 'Which key becomes the new root?', label: 'New root',
          options: ['10', '20', '40'], a: '20',
          why: 'The middle value of the three becomes the subtree root.', hint: 'Remember the memory trick on the Rotations slide.' },
        { v: 'What is the balance factor of the new root?', label: 'New BF',
          options: ['0', '+1', '−1'], a: '0',
          why: '10 on the left and 40 on the right: equal heights.', hint: 'Draw the tree after the rotation.' },
        { v: 'After the rotation, what is the height of the tree, counting nodes?', label: 'New height',
          options: ['2', '3'], a: '2',
          why: 'Root 20 with two leaf children.', hint: 'Count the nodes on the longest path.' }
      ]
    }
  },

  /* ---------- teacher explanations ----------
     A sentence is a plain string, or ["sentence", action, action, …].
     Never give away quiz or practice answers here: clues only. */
  explain: {
    'av-home': [
      ['Hello, and welcome to this lesson on AVL trees.', { wt: 'Today: AVL TREES ⚖️' }],
      'A binary search tree is fast only when it is balanced. But a plain binary search tree never checks its own shape.',
      ['An AVL tree is a binary search tree that repairs itself after every insert and delete, so it always stays short and fast.', { w: 'a BST that balances itself' }],
      ['In this lesson you will see the problem, learn the balance factor, compare a plain tree with an AVL tree, and step through the four rotations.', { b: '#av-home .ov-grid' }],
      ['The BST versus AVL lab lets you insert the same keys into both trees and watch the difference.', { c: '#av-home .ov[data-go="av-s3"]' }],
      ['At the end there is a short scored quiz. You need seven out of ten to pass.', { c: '#av-home .ov[data-go="av-quiz"]' }],
      'On every slide, press Listen to hear me explain it, and watch the marks I draw on the screen.',
      'Let us start with a quick warm-up. Press Next.'
    ],

    'av-warm': [
      ['Here is a small puzzle about a contacts app.', { wt: 'Warm-up 🧠' }],
      ['Ravi copied five hundred contacts into a new app, and they arrived in alphabetical order.', { b: '#av-warm .grid2 .mini:nth-child(1)' }],
      ['Each new name was bigger than all the others, so the app’s tree became one long line.', { b: '#av-warm .grid2 .mini:nth-child(2)' }],
      'Now searching is slow. What would you do if you were the app’s programmer?',
      ['Choose your answer below. This question is not scored, so take your time, and read the feedback for every option you try.', { b: '#av-warm .t-opts' }]
    ],

    'av-goals': [
      ['Let us see what you will be able to do by the end of this lesson.', { wt: 'Your goals 🎯' }],
      ['First, you will explain why a plain binary search tree can become slow.', { h: '#av-goals .t-goal:nth-child(1)' }],
      ['Second, you will calculate a balance factor and spot a violation.', { h: '#av-goals .t-goal:nth-child(2)' }],
      ['Third, you will compare a plain tree with an AVL tree.', { h: '#av-goals .t-goal:nth-child(3)' }],
      ['Fourth, you will name the four rotation cases and their fixes.', { h: '#av-goals .t-goal:nth-child(4)' }],
      ['A rotation is like turning a see-saw: one side goes up, the other comes down, but nobody falls off.', { keep: 1 }, { n: 'rotation = re-link a few pointers', at: '#av-goals .t-goal:nth-child(4)', p: 'tr' }],
      ['Fifth, you will explain why the height stays small, and sixth, you will state how fast each operation is.', { h: '#av-goals .t-goal:nth-child(5)' }, { h: '#av-goals .t-goal:nth-child(6)' }],
      ['Each goal gets a tick when you finish its activity. Let us begin.', { c: '#av-goals .t-goal:nth-child(1) .t-tick' }, { n: 'gets a tick ✓', at: '#av-goals .t-goal:nth-child(1) .t-tick', p: 'right' }]
    ],

    'av-s1': [
      ['A binary search tree searches in O of log n time, but only when it is balanced.', { wt: 'The problem 😟' }, { u: '#av-s1 > p.sub' }],
      ['These cards list the drawbacks. The first is the biggest: sorted input makes a chain.', { b: '#av-s1 .g3 .card:nth-child(1)' }],
      ['The shape depends entirely on the order in which keys arrive, and you cannot control that order.', { b: '#av-s1 .g3 .card:nth-child(2)' }],
      ['And nothing ever repairs the tree.', { b: '#av-s1 .g3 .card:nth-child(3)' }],
      'Think of a library shelf where new books are always placed at the right end. After a while, finding a book means walking the whole length of the room.',
      ['Try it yourself in this lab. Press Load class example to see a healthy tree.', { c: '#bpre' }],
      ['Then press Insert one to six in order, and watch the tree turn into a chain.', { c: '#bskew' }],
      ['The table shows the price: every operation drops from O of log n to O of n.', { b: '#s4 table' }],
      ['The answer is a tree that keeps itself balanced. That is the AVL tree.', { b: '#av-s1 .note' }],
      ['Now try the prediction activity at the bottom.', { b: '#av-s1 [data-act="prob"] .t-stepper' }]
    ],

    'av-s2': [
      ['Everything in an AVL tree depends on one number, the balance factor.', { wt: 'Balance factor ⚖️' }],
      ['The balance factor of a node is the height of its left subtree minus the height of its right subtree.', { b: '#av-s2 .f' }, { w: 'BF = height(left) − height(right)' }],
      ['The AVL rule: every node must have a balance factor of minus one, zero or plus one.', { h: '#av-s2 ul.n > li:nth-child(1)' }],
      'Think of a weighing scale at a vegetable shop. A small tilt is fine, but if it tips too far, the shopkeeper must fix it.',
      ['If any node reaches plus two or minus two, the tree is unbalanced and must be repaired.', { h: '#av-s2 ul.n > li:nth-child(4)' }],
      ['To find the problem, walk up from the node you changed, and stop at the first unbalanced ancestor.', { h: '#av-s2 ul.n > li:nth-child(5)' }],
      ['Each node stores its height, so its balance factor is just one subtraction.', { h: '#av-s2 ul.n > li:nth-child(6)' }],
      ['Heights can be counted in edges or in nodes. Use this little lab to see both.', { b: '#htb' }],
      ['Click any node, and switch between counting edges and counting nodes. Notice that the balance factor comes out the same either way.', { b: '#htb .a-grid' }],
      ['Now try the prediction activity at the bottom. The heights are given, so just subtract carefully.', { b: '#av-s2 [data-act="bf"] .t-stepper' }]
    ],

    'av-s3': [
      ['This lab puts the same keys into two trees side by side: a plain binary search tree, and an AVL tree.', { wt: 'BST vs AVL 🥊' }],
      ['Start with these presets.', { b: '#pre' }],
      ['The plain tree is on the left.', { b: '#sb' }],
      ['The AVL tree is on the right.', { b: '#sa' }],
      ['Node colours show the balance factor: green for zero, yellow for one, and red for a violation.', { u: '#av-s3 > p.sub' }],
      ['Load sorted one to seven. The plain tree becomes a tall chain, while the AVL tree stays short.', { h: '#av-s3 ul.n li:nth-child(1)' }],
      'It is like two queues at a bank. One counter makes everyone stand in a single line; the other opens more counters as soon as the line gets long.',
      ['You can also type your own keys, then insert or delete them.', { c: '#kv' }],
      ['Try the deletion demo too: the AVL tree rotates, while the plain tree stays lopsided.', { h: '#av-s3 ul.n li:nth-child(2)' }],
      ['Then try the activity at the bottom: plain tree or AVL tree?', { b: '#av-s3 [data-act="vs"] .t-match' }]
    ],

    'av-s4': [
      ['When a node becomes unbalanced, the AVL tree fixes it with a rotation.', { wt: 'Four rotations 🔄' }],
      ['A rotation re-links just a few pointers, in constant time, and it never breaks the search tree order.', { u: '#av-s4 > p.sub' }],
      ['Choose a case with these buttons.', { b: '#rcs' }],
      ['Then press Next to step through the rotation.', { c: '#rn' }, { b: '#rsv' }],
      ['The table names the four cases by where the new key went: left left, right right, left right and right left.', { b: '#av-s4 .wrap' }],
      ['Left left needs one right rotation, and right right needs one left rotation.', { h: '#av-s4 .wrap tr:nth-child(2)' }, { h: '#av-s4 .wrap tr:nth-child(3)' }],
      ['The mixed cases need two rotations: first on the child, then on the node.', { h: '#av-s4 .wrap tr:nth-child(4)' }, { h: '#av-s4 .wrap tr:nth-child(5)' }],
      ['Here is a memory trick: in every case, the middle value of the three nodes becomes the new top.', { h: '#av-s4 ul.n li:nth-child(1)' }, { w: 'middle value goes on top' }],
      'It is like three friends of different heights standing for a photo: the middle one goes in the centre.',
      ['Notice the difference: an insertion needs at most one fix, but a deletion may need fixes all the way up.', { h: '#av-s4 ul.n li:nth-child(3)' }],
      ['Then try the activity at the bottom. Follow the last key down from the root to find each case.', { b: '#av-s4 [data-act="rot"] .t-match' }]
    ],

    'av-s5': [
      ['Why is an AVL tree always short? This slide gives the argument.', { wt: 'Why O(log n)? 📐' }],
      ['Press Next step to reveal the proof one line at a time.', { c: '#dn' }, { b: '#dbox' }],
      'The idea is to build the sparsest AVL tree possible: the one with the fewest nodes for its height.',
      'Its two subtrees must also be sparsest trees, of heights one apart. So the counts add up like the Fibonacci numbers.',
      ['Use this slider to see the sparsest tree of each height.', { c: '#hs' }],
      ['And type a number of keys here, to see the tallest AVL tree they can make.', { c: '#nn' }, { b: '#nout' }],
      'Because the node count grows exponentially with the height, the height grows only like the logarithm of the number of nodes.',
      ['Now try the prediction activity at the bottom. Use the formula given at the top.', { b: '#av-s5 [data-act="ht"] .t-stepper' }]
    ],

    'av-s6': [
      ['How fast is an AVL tree? Let us read the tables.', { wt: 'Complexity ⏱️' }],
      ['Search, insert and delete are always O of log n in an AVL tree. A plain tree can drop to O of n.', { b: '#av-s6 > .wrap' }],
      ['This table compares three trees: a plain tree, an AVL tree, and a Red-Black tree.', { b: '#av-s6 > .wrap + .wrap' }],
      'The AVL tree is the shortest, so lookups are the fastest. But it does more rotations when data changes.',
      ['That is why libraries like Java’s TreeMap use Red-Black trees instead.', { h: '#av-s6 ul.n li:nth-child(1)' }],
      ['Databases on disk use B-trees, which are wide and shallow.', { h: '#av-s6 ul.n li:nth-child(3)' }],
      ['AVL trees are best when reads greatly outnumber writes, like a dictionary that is looked up all day.', { h: '#av-s6 ul.n li:nth-child(4)' }],
      ['Now try the matching activity at the bottom.', { b: '#av-s6 [data-act="cx"] .t-match' }]
    ],

    'av-s7': [
      ['Here is a complete AVL tree in Python.', { wt: 'AVL in Python 🐍' }],
      ['Each node stores its key, its two children and its height.', { h: '#code', line: [1, 3] }],
      ['These three helper functions give the height, the balance factor, and update a node’s height.', { h: '#code', line: [5, 7] }],
      ['The two rotations re-link three pointers and update two heights.', { h: '#code', line: [9, 19] }],
      ['Rebalance checks the balance factor and chooses the right case.', { h: '#code', line: [21, 32] }],
      ['Insert and delete are normal search tree operations, followed by rebalance on the way back up.', { h: '#code', line: [34, 39] }, { h: '#av-s7 ul.n li:nth-child(1)' }],
      ['Use the copy button to paste the program into your own editor, and try the presets from the lab.', { c: '#cp' }]
    ],

    'av-quiz': [
      ['Welcome to the final quiz. There are ten questions, and you need seven correct answers to pass.', { u: '#av-quiz .t-eyebrow' }],
      ['Before you start, let us quickly revise the main ideas, without giving away any answers.', { wt: 'Quick revision 📝' }],
      ['The balance factor is left height minus right height.', { w: 'BF = left − right' }],
      ['Every node must stay between minus one and plus one.', { w: '−1 ≤ BF ≤ +1 at EVERY node' }],
      ['To find the case, follow the new key down from the unbalanced node: two steps, left or right.', { w: 'LL · RR · LR · RL' }],
      ['And remember the difference between insertion and deletion repairs.', { w: 'insert: one fix · delete: maybe more' }],
      ['Read every question slowly.', { u: '#av-quiz .t-q:nth-child(1) .t-q-t' }],
      ['Choose one answer for each question, then press Submit answers at the bottom.', { c: '#av-quiz .t-quiz-submit' }],
      'After you submit, you will see the correct answer and a short explanation for every question.',
      'If you do not pass the first time, do not worry. Review the slides it suggests, and try again. All the best!'
    ],

    'av-apply': [
      ['Let us finish inside a ticket-booking server.', { wt: 'AVL in a booking server 🎫' }],
      ['These two functions compute a height, counting nodes, and a balance factor.', { h: '#av-apply-code', line: [1, 5] }],
      ['Three booking numbers arrived in the order forty, twenty, ten, and made this tree.', { h: '#av-apply-code', line: [7, 8] }, { n: 'draw it! ✏️', at: '#av-apply-code', p: 'tr' }],
      ['The output shows the balance factor of the root, and of its left child.', { h: '#av-apply-code', line: 9 }, { b: '#av-apply pre.out' }],
      ['Now answer the questions below. Draw the tree, decide the case, and then draw it again after the fix.', { b: '#av-apply .t-match' }],
      'Choose all the answers first, then press Check my answers. If something is wrong, read the hint and try again.',
      ['Finally, read the big idea and the key takeaways. They are a perfect summary for your revision notes.', { b: '#av-apply .box.exam' }],
      'Well done for finishing this lesson. Next time an app searches your contacts in a flash, remember: a balanced tree is working behind it!'
    ]
  }
};
