/* ==========================================================================
   LESSON DATA: Trees
   Read by assets/teacher/teacher.js. Contains this lesson's slide list,
   learning goals, activities, final quiz and teacher explanations.
   Format: see assets/teacher/README.md
   ========================================================================== */
(window.IDN_TEACH = window.IDN_TEACH || {}).lesson = {
  root: 'dsa-tr',

  /* ---------- slides, in order ---------- */
  slides: [
    { id: 'tr-home',  label: 'Home',       badge: '⌂' },
    { id: 'tr-warm',  label: 'Warm-up',    badge: '★', task: 'warm' },
    { id: 'tr-goals', label: 'Goals',      badge: '🎯' },
    { id: 'tr-s1',    label: 'Terms',      task: 'terms' },
    { id: 'tr-s2',    label: 'Tree types', task: 'kinds' },
    { id: 'tr-s3',    label: 'Traversals', task: 'trav' },
    { id: 'tr-s4',    label: 'BST lab',    task: 'bst' },
    { id: 'tr-quiz',  label: 'Quiz',       badge: '✓', task: 'quiz' },
    { id: 'tr-apply', label: 'Use it',     badge: '→', task: 'apply' }
  ],

  /* ---------- learning goals (tick when the matching activity is done) ---------- */
  goals: [
    { act: 'terms', t: 'Use the tree words correctly: <b>root, leaf, level, height, degree, ancestor</b>.', sub: 'Ticks when you make all 5 predictions on the “Terms” slide.' },
    { act: 'kinds', t: 'Tell <b>full</b>, <b>complete</b> and <b>perfect</b> binary trees apart.', sub: 'Ticks when you sort all 6 statements on the “Tree types” slide.' },
    { act: 'trav',  t: 'Write the <b>preorder, inorder, postorder</b> and <b>level-order</b> sequence of a tree.', sub: 'Ticks when you make all 5 predictions on the “Traversals” slide.' },
    { act: 'bst',   t: 'Insert into and search a <b>binary search tree</b>, and explain why skew makes it slow.', sub: 'Ticks when you make all 5 predictions on the “BST lab” slide.' }
  ],

  doneText: '🏁 Lesson complete! You have finished every activity on trees. Well done!',

  /* ---------- activities ---------- */
  activities: {

    warm: {
      type: 'warmup', tag: 'Think', title: 'How many ways to reach Images?',
      gateMsg: 'Find the answer to continue',
      q: 'Starting at Internal storage, in how many different ways can you open the folder Images?',
      options: [
        { t: 'Exactly one way: Internal storage → WhatsApp → Media → Images', ok: true,
          why: 'Correct! Every folder sits inside exactly one parent folder, so there is only one path down to it. That is the key property of a tree: exactly one path between any two nodes.' },
        { t: 'Two ways, because Images could also be reached from DCIM', ok: false,
          why: 'Look again: DCIM has no folder inside it called Media or Images. A folder lives inside only one parent.' },
        { t: 'It depends on how many photos are inside Images', ok: false,
          why: 'The number of photos changes what is inside the folder, not the path to it.' }
      ]
    },

    terms: {
      type: 'predict', tag: 'Predict', title: 'A college as a tree: guess first, then check',
      intro: 'The Principal is the root. Use the words from this slide. Count levels from 0 at the root.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['Principal', '├── HOD Computer  ── teachers A, B, C', '└── HOD Mechanical ── teacher D', 'nodes N = 7'],
          q: 'How many edges does this tree have?', options: ['6', '7', '8'], a: 0,
          out: ['edges = N − 1 = 7 − 1 = 6'],
          why: 'Every node except the root has exactly one edge going up to its parent.' },
        { prompt: [['# the same tree', 'c'], 'Principal at level 0'],
          q: 'What is the height of the tree?', options: ['1', '2', '3'], a: 1,
          out: ['Principal: level 0', 'HODs: level 1', 'teachers: level 2  →  height = 2'],
          why: 'Height is the depth of the deepest node: the teachers are two edges below the root.' },
        { prompt: [['# the same tree', 'c'], 'degree of a node = number of children'],
          q: 'What is the degree of the tree?', options: ['2', '3', '4'], a: 1,
          out: ['Principal: 2,  HOD Computer: 3,  HOD Mechanical: 1', 'degree of the tree = largest = 3'],
          why: 'The degree of a tree is the largest degree of any node. HOD Computer has three children.' },
        { prompt: [['# the same tree', 'c'], 'leaf = a node with no children'],
          q: 'How many leaves are there?', options: ['3', '4', '5'], a: 1,
          out: ['leaves: A, B, C, D  →  4'],
          why: 'All four teachers have no children. The HODs and the Principal do.' },
        { prompt: [['# the same tree', 'c'], 'ancestors of teacher B = ?'],
          q: 'Who are the ancestors of teacher B?', options: ['HOD Computer only', 'HOD Computer and the Principal', 'Teachers A and C'], a: 1,
          out: ['B → HOD Computer → Principal', 'A and C are B’s siblings'],
          why: 'Ancestors are every node on the path up to the root, not only the parent.' }
      ]
    },

    kinds: {
      type: 'match', tag: 'Practice', title: 'Full, complete or perfect?',
      intro: 'Each statement describes exactly one of the three types. Choose it.',
      gateMsg: 'Sort all 6 statements to continue',
      options: ['Full', 'Complete', 'Perfect'], placeholder: 'Choose…',
      doneText: 'All 6 correct! Full is about children (0 or 2), complete is about filling order, and perfect is both, with every leaf on one level.',
      items: [
        { v: 'No node has exactly one child', a: 'Full',
          why: 'Every node has 0 or 2 children.', hint: 'Which type is defined only by the number of children?' },
        { v: 'Every level is full except maybe the last, which is filled from left to right', a: 'Complete',
          why: 'That is the definition of a complete tree.', hint: 'Which type talks about the order in which levels are filled?' },
        { v: 'Every internal node has 2 children and all the leaves are on the same level', a: 'Perfect',
          why: 'Nothing is missing anywhere.', hint: 'Which type has no gaps at all?' },
        { v: 'Has exactly 2<sup>h+1</sup> − 1 nodes for height h', a: 'Perfect',
          why: 'Every level holds its maximum, 1 + 2 + 4 + …', hint: 'Only one type always holds the maximum number of nodes.' },
        { v: 'Fits in an array with no gaps, like a heap', a: 'Complete',
          why: 'Its nodes take positions 1, 2, 3, … N with no holes.', hint: 'Which type fills positions left to right without skipping any?' },
        { v: 'Can have leaves on different levels, as long as no node has one child', a: 'Full',
          why: 'Full says nothing about levels.', hint: 'Which definition does not mention levels at all?' }
      ]
    },

    trav: {
      type: 'predict', tag: 'Predict', title: 'Traverse this tree',
      intro: 'Write each sequence on paper before you choose.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['      A', '     / \\', '    B   C', '   / \\   \\', '  D   E   F', 'preorder = ?'],
          q: 'What is the preorder sequence?', options: ['A B D E C F', 'D B E A C F', 'D E B F C A'], a: 0,
          out: ['Root, Left, Right', 'A → (B D E) → (C F)'],
          why: 'Visit the root first, then the whole left subtree, then the right subtree.' },
        { prompt: [['# the same tree', 'c'], 'inorder = ?'],
          q: 'What is the inorder sequence?', options: ['A B C D E F', 'D B E A C F', 'D E B A F C'], a: 1,
          out: ['Left, Root, Right', '(D B E) → A → (C F)'],
          why: 'C has no left child, so C comes before its right child F.' },
        { prompt: [['# the same tree', 'c'], 'postorder = ?'],
          q: 'What is the postorder sequence?', options: ['D E B F C A', 'D E F B C A', 'A C F B E D'], a: 0,
          out: ['Left, Right, Root', '(D E B) → (F C) → A'],
          why: 'The root comes last. Each subtree is finished completely before its parent.' },
        { prompt: [['# the same tree', 'c'], 'level order = ?'],
          q: 'What is the level-order sequence?', options: ['A B C D E F', 'A B D E C F', 'D E F B C A'], a: 0,
          out: ['level 0: A', 'level 1: B C', 'level 2: D E F'],
          why: 'Level order reads the tree row by row, using a queue.' },
        { prompt: ['you want to delete every node of a tree', 'each node must be freed after its children'],
          q: 'Which traversal suits this job?', options: ['Preorder', 'Inorder', 'Postorder'], a: 2,
          out: ['postorder visits the children first and the parent last'],
          why: 'If you freed the parent first, you would lose the links to its children.' }
      ]
    },

    bst: {
      type: 'predict', tag: 'Predict', title: 'Grow a binary search tree',
      intro: 'Smaller keys go left, larger keys go right. Predict each step.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['insert in order: 50, 30, 70, 20, 40'],
          q: 'Where does 40 end up?', options: ['Left child of 30', 'Right child of 30', 'Left child of 70'], a: 1,
          out: ['40 < 50: go left to 30', '40 > 30: go right  →  right child of 30'],
          why: 'Compare with each node on the way down, starting at the root.' },
        { prompt: [['# the same tree: 50 / 30, 70 / 20, 40', 'c'], 'search 65'],
          q: 'Which keys are compared before the search fails?', options: ['50, 30', '50, 70', '50, 70, 40'], a: 1,
          out: ['65 > 50: go right to 70', '65 < 70: go left  →  empty: not found'],
          why: 'A search follows one path only. 30 and 40 are on the other side, so they are never looked at.' },
        { prompt: [['# the same tree', 'c'], 'inorder = ?'],
          q: 'What does an inorder traversal print?', options: ['50 30 20 40 70', '20 30 40 50 70', '20 40 30 70 50'], a: 1,
          out: ['20 30 40 50 70   (sorted)'],
          why: 'Left, root, right in a BST always gives the keys in increasing order.' },
        { prompt: ['empty BST', 'insert 1, 2, 3, 4, 5 in this order'],
          q: 'What shape do you get?', options: ['A balanced tree of height 2', 'A chain going right, height 4', 'A chain going left, height 4'], a: 1,
          out: ['1 → 2 → 3 → 4 → 5   (every key goes right)', 'height = 4 edges'],
          why: 'Each new key is bigger than everything before it, so it always goes right.' },
        { prompt: [['# that chain of n nodes', 'c'], 'search for the largest key'],
          q: 'How long does the search take?', options: ['O(1)', 'O(log n)', 'O(n)'], a: 2,
          out: ['every node is compared once  →  O(n)'],
          why: 'A skewed tree is really a linked list. This is why balanced trees, like AVL trees, exist.' }
      ]
    },

    quiz: {
      type: 'quiz', pass: 7,
      gateMsg: 'Submit the quiz to continue',
      questions: [
        { q: 'A tree has 20 nodes. How many edges does it have?', o: ['19', '20', '21', 'Depends on shape'], a: 0, review: 'tr-s1',
          why: 'N nodes always give N − 1 edges.' },
        { q: 'Which traversal prints the keys of a BST in sorted order?', o: ['Preorder', 'Inorder', 'Postorder', 'Level order'], a: 1, review: 'tr-s3',
          why: 'Left, Root, Right visits keys in ascending order.' },
        { q: 'A full binary tree has 7 internal nodes. How many leaves?', o: ['7', '6', '8', '15'], a: 2, review: 'tr-s2',
          why: 'Leaves = internal + 1 = 8, total nodes 2n + 1 = 15.' },
        { q: 'Postorder of a tree with root 1, children 2 and 3, and 2 has children 4 and 5:', o: ['4 5 2 3 1', '1 2 4 5 3', '4 2 5 1 3', '1 2 3 4 5'], a: 0, review: 'tr-s3',
          why: 'Left subtree (4 5 2), right subtree (3), then root 1.' },
        { q: 'You insert 10, 20, 30, 40 into an empty BST. The result is:', o: ['Perfect tree', 'Balanced tree', 'Right-skewed chain, height 3', 'Left-skewed chain'], a: 2, review: 'tr-s4',
          why: 'Each key is larger than all before it, so it always goes right.' },
        { q: 'Which statement is true?', o: ['Every complete tree is perfect', 'Every perfect tree is complete', 'Complete means all leaves on one level', 'A BST only compares a node with its parent'], a: 1, review: 'tr-s2',
          why: 'Perfect trees have no gaps, so they are complete. The reverse is false.' },
        { q: 'At which level is the root of a tree?', o: ['0', '1', '−1', 'It depends on the height'], a: 0, review: 'tr-s1',
          why: 'Levels count edges from the root, so the root itself is at level 0.' },
        { q: 'Which traversal uses a queue?', o: ['Preorder', 'Inorder', 'Postorder', 'Level order'], a: 3, review: 'tr-s3',
          why: 'Level order visits the tree row by row: each node’s children join the back of a queue.' },
        { q: 'In a binary search tree, where is the smallest key?', o: ['At the root', 'At the leftmost node', 'At the rightmost node', 'At any leaf'], a: 1, review: 'tr-s4',
          why: 'Smaller keys always go left, so keep going left until there is no left child.' },
        { q: 'What is the degree of a leaf node?', o: ['0', '1', '2', 'Equal to its level'], a: 0, review: 'tr-s1',
          why: 'Degree is the number of children, and a leaf has none.' }
      ]
    },

    apply: {
      type: 'match', mode: 'check', tag: 'Your turn', title: 'The library catalogue',
      intro: 'Use the code above. Draw the tree on paper as the six numbers are inserted.',
      gateMsg: 'Answer every question correctly to finish',
      placeholder: 'Choose…', checkLabel: 'Check my answers',
      doneText: 'Perfect! The first key becomes the root, every search follows one path, and inorder gives the sorted stock register.',
      items: [
        { v: 'Which accession number is at the root?', label: 'Root',
          options: ['150', '512', '860'], a: '512',
          why: 'The first key inserted becomes the root.', hint: 'Which number was inserted first?' },
        { v: 'Where is 410?', label: 'Position of 410',
          options: ['Right child of 305', 'Left child of 720', 'Left child of 305'], a: 'Right child of 305',
          why: '410 < 512 goes left to 305; 410 > 305 goes right.', hint: 'Start at 512 and compare.' },
        { v: 'What is the height of the tree, in edges?', label: 'Height',
          options: ['2', '3', '5'], a: '2',
          why: '512 → 305 → 150 is the longest path: two edges.', hint: 'Find the deepest node and count the edges up to 512.' },
        { v: 'How many keys are compared to find 860?', label: 'Comparisons for 860',
          options: ['2', '3', '6'], a: '3',
          why: '512, then 720, then 860.', hint: 'Follow the path from the root to 860.' },
        { v: 'Which traversal printed the sorted list?', label: 'Traversal',
          options: ['Preorder', 'Inorder', 'Postorder'], a: 'Inorder',
          why: 'The inorder function visits left, root, right.', hint: 'Look at the order inside the inorder function.' },
        { v: 'If the books had been inserted in sorted order, what would the tree look like?', label: 'Sorted input',
          options: ['The same tree', 'A chain going right', 'A perfect tree'], a: 'A chain going right',
          why: 'Every new number would be bigger than all before it.', hint: 'Remember the “Insert 1 to 6” button in the lab.' }
      ]
    }
  },

  /* ---------- teacher explanations ----------
     A sentence is a plain string, or ["sentence", action, action, …].
     Never give away quiz or practice answers here: clues only. */
  explain: {
    'tr-home': [
      ['Hello, and welcome to this lesson on trees, our first non-linear data structure.', { wt: 'Today: TREES 🌳' }],
      'So far, every structure we met was a line: an array, a linked list, a stack, a queue.',
      ['Real data often branches instead. A family tree, the folders on your laptop, the organisation chart of your college.', { w: 'data that branches' }],
      ['In this lesson you will learn the words used for trees, the kinds of binary tree, the four ways to walk through a tree, and the binary search tree.', { b: '#tr-home .ov-grid' }],
      ['Every slide has a lab. You can click nodes, step through traversals, and even break a tree on purpose.', { c: '#tr-home .ov[data-go="tr-s4"]' }],
      ['At the end there is a short scored quiz. You need seven out of ten to pass.', { c: '#tr-home .ov[data-go="tr-quiz"]' }],
      'On every slide, press Listen to hear me explain it, and watch the marks I draw on the screen.',
      'Let us start with a quick warm-up. Press Next.'
    ],

    'tr-warm': [
      ['Here is a small puzzle from your own phone.', { wt: 'Warm-up 🧠' }],
      ['This is how the Files app arranges folders inside folders.', { b: '#tr-warm-fig' }],
      'Internal storage is at the top. Inside it are DCIM, Downloads and WhatsApp, and inside WhatsApp there are more folders.',
      'Now think about the folder called Images. How do you get to it from the top?',
      ['Choose your answer below. This question is not scored, so take your time, and read the feedback for every option you try.', { b: '#tr-warm .t-opts' }]
    ],

    'tr-goals': [
      ['Let us see what you will be able to do by the end of this lesson.', { wt: 'Your goals 🎯' }],
      ['First, you will use the tree words correctly: root, leaf, level, height, degree and ancestor.', { h: '#tr-goals .t-goal:nth-child(1)' }],
      ['Second, you will tell full, complete and perfect binary trees apart.', { h: '#tr-goals .t-goal:nth-child(2)' }],
      ['Third, you will write the four traversal orders of any tree.', { h: '#tr-goals .t-goal:nth-child(3)' }],
      ['A traversal simply means visiting every node once, like a teacher taking attendance in every classroom of a building.', { keep: 1 }, { n: 'traversal = visit every node once', at: '#tr-goals .t-goal:nth-child(3)', p: 'tr' }],
      ['And fourth, you will grow and search a binary search tree, and see why a lopsided tree is slow.', { h: '#tr-goals .t-goal:nth-child(4)' }],
      ['Each goal gets a tick when you finish its activity. Let us begin.', { c: '#tr-goals .t-goal:nth-child(1) .t-tick' }, { n: 'gets a tick ✓', at: '#tr-goals .t-goal:nth-child(1) .t-tick', p: 'right' }]
    ],

    'tr-s1': [
      ['A tree is made of nodes joined by edges, and there is exactly one path between any two nodes.', { wt: 'Words for trees 📖' }, { u: '#tr-s1 > p.sub' }],
      ['Here is a tree you can play with. Click any node to inspect it.', { b: '#lab' }],
      ['The panel on the right tells you its level, its height, its parent and its children.', { b: '#labinfo' }],
      ['The colours show its family. Yellow is the node you chose, green are its ancestors, and blue are its descendants.', { u: '#tr-s1 .legend' }],
      'Think of your own family tree. Your grandparents are your ancestors, and your children and grandchildren would be your descendants.',
      ['Now the rules. A tree with N nodes always has N minus one edges.', { h: '#tr-s1 ul.n li:nth-child(1)' }, { w: 'edges = N − 1' }],
      ['The level of a node counts edges from the root, and the root is at level zero. The height of the tree is the level of its deepest node.', { h: '#tr-s1 ul.n li:nth-child(2)' }],
      ['The degree of a node is how many children it has. A leaf has degree zero.', { h: '#tr-s1 ul.n li:nth-child(3)' }],
      ['Trees are everywhere: in file systems, web pages, and database indexes.', { h: '#tr-s1 ul.n li:nth-child(5)' }],
      ['Open this box to see how a general tree node looks in Python: a value, and a list of children.', { c: '#tr-s1 details summary' }],
      ['Now try the prediction activity at the bottom. Draw the college tree on paper first.', { b: '#tr-s1 [data-act="terms"] .t-stepper' }]
    ],

    'tr-s2': [
      ['A binary tree is a tree in which every node has at most two children: a left child and a right child.', { wt: 'Binary tree types 🌲' }, { u: '#tr-s2 > p.sub' }],
      ['Pick a type with these buttons, and the tree and its rules change.', { b: '#tabs' }],
      ['The panel on the right explains the rule for the type you picked.', { b: '#typeinfo' }],
      'A full tree is about children: every node has zero or two, never just one.',
      'A complete tree is about order: levels are filled from top to bottom, and the last level from left to right, like filling seats in a cinema hall row by row.',
      'A perfect tree has no gaps at all. Every level is completely filled.',
      ['Now drag this slider to change the height of a perfect tree, and watch the number of nodes.', { c: '#hs' }],
      ['Notice how the count roughly doubles each time you add a level.', { b: '#hout' }],
      ['Read this note carefully. It is a favourite trap in exams.', { h: '#tr-s2 p.legend' }],
      ['Then try the activity below. For each statement, ask: is it about children, about filling order, or about both?', { b: '#tr-s2 [data-act="kinds"] .t-match' }]
    ],

    'tr-s3': [
      ['Traversal means visiting every node exactly once. There are two big families.', { wt: 'Walking through a tree 🚶' }, { u: '#tr-s3 > p.sub' }],
      'Depth first goes as deep as possible before coming back. Breadth first goes level by level.',
      ['Choose a traversal with these buttons.', { b: '#tmodes' }],
      ['Then press Step, again and again, and watch the order in which the nodes light up.', { c: '#tstep' }],
      ['Or press Play to watch the whole walk.', { c: '#tplay' }],
      ['The table sums up the four orders. Preorder visits the root first.', { h: '#tr-s3 table tr:nth-child(2)' }],
      ['Inorder visits the root in the middle, between its left and right subtrees.', { h: '#tr-s3 table tr:nth-child(3)' }],
      ['Postorder visits the root last, after both subtrees.', { h: '#tr-s3 table tr:nth-child(4)' }],
      ['And level order reads the tree row by row, like reading lines on a page.', { h: '#tr-s3 table tr:nth-child(5)' }],
      ['Here is a trick: the words pre, in and post tell you when the root is visited.', { w: 'pre = root first · in = root middle · post = root last' }],
      ['Now try the prediction activity at the bottom. Write each sequence before you choose.', { b: '#tr-s3 [data-act="trav"] .t-stepper' }]
    ],

    'tr-s4': [
      ['A binary search tree adds one rule to a binary tree.', { wt: 'Binary search tree 🔍' }],
      ['For every node, all keys on its left are smaller, and all keys on its right are larger.', { h: '#tr-s4 > p.sub' }],
      'It is like a dictionary. You open it in the middle, and decide whether your word is in the first half or the second half.',
      ['Try the lab. Type a number and press Insert, and watch it walk down to its place.', { c: '#bins' }],
      ['Press Load class example to get a nicely balanced tree.', { c: '#bpre' }],
      ['Now press Insert one to six in order, and see what happens to the shape.', { c: '#bskew' }],
      ['The tree leans completely to one side. It has become a linked list.', { h: '#tr-s4 ul.n li:nth-child(1)' }],
      ['That is why the table shows two columns: fast when balanced, slow when skewed.', { b: '#tr-s4 table' }],
      ['The fix is a self-balancing tree, which uses rotations. You will learn the AVL tree in a later lesson.', { h: '#tr-s4 ul.n li:nth-child(3)' }],
      ['Open the Python box to see insert and search. Both follow one path from the root.', { c: '#tr-s4 details summary' }],
      ['Then try the prediction activity at the bottom. Draw the tree as you go.', { b: '#tr-s4 [data-act="bst"] .t-stepper' }]
    ],

    'tr-quiz': [
      ['Welcome to the final quiz. There are ten questions, and you need seven correct answers to pass.', { u: '#tr-quiz .t-eyebrow' }],
      ['Before you start, let us quickly revise the main ideas, without giving away any answers.', { wt: 'Quick revision 📝' }],
      ['Levels start at zero at the root, and N nodes have N minus one edges.', { w: 'root = level 0 · edges = N − 1' }],
      ['For tree types, ask: is it about children, about filling order, or both?', { w: 'full · complete · perfect' }],
      ['For traversals, ask where the root goes: first, in the middle, or last?', { w: 'pre · in · post' }],
      ['For a binary search tree, follow one path: left if smaller, right if larger.', { w: 'BST: smaller left, larger right' }],
      ['Read every question slowly.', { u: '#tr-quiz .t-q:nth-child(1) .t-q-t' }],
      ['Choose one answer for each question, then press Submit answers at the bottom.', { c: '#tr-quiz .t-quiz-submit' }],
      'After you submit, you will see the correct answer and a short explanation for every question.',
      'If you do not pass the first time, do not worry. Review the slides it suggests, and try again. All the best!'
    ],

    'tr-apply': [
      ['Let us finish in the college library.', { wt: 'Trees in a library 📚' }],
      ['The librarian’s program stores accession numbers in a binary search tree.', { h: '#tr-apply-code', line: [4, 8] }],
      ['The inorder function visits the left subtree, then the node, then the right subtree.', { h: '#tr-apply-code', line: [10, 11] }],
      ['Six books are inserted in this order.', { h: '#tr-apply-code', line: [13, 15] }, { n: 'draw the tree! ✏️', at: '#tr-apply-code', p: 'tr' }],
      ['And the output is the stock register, already sorted.', { b: '#tr-apply pre.out' }],
      ['Now answer the questions below. Draw the tree on paper as the books arrive, and every question becomes easy.', { b: '#tr-apply .t-match' }],
      'Choose all the answers first, then press Check my answers. If something is wrong, read the hint and try again.',
      ['Finally, read the big idea and the key takeaways. They are a perfect summary for your revision notes.', { b: '#tr-apply .box.exam' }],
      'Well done for finishing this lesson. Next time you open a folder inside a folder, remember: you are walking down a tree!'
    ]
  }
};
