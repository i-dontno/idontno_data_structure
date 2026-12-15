/* ==========================================================================
   LESSON DATA: Binary Trees
   Read by assets/teacher/teacher.js. Contains this lesson's slide list,
   learning goals, activities, final quiz and teacher explanations.
   Format: see assets/teacher/README.md
   ========================================================================== */
(window.IDN_TEACH = window.IDN_TEACH || {}).lesson = {
  root: 'dsa-bt',

  /* ---------- slides, in order ---------- */
  slides: [
    { id: 'bt-home',  label: 'Home',        badge: '⌂' },
    { id: 'bt-warm',  label: 'Warm-up',     badge: '★', task: 'warm' },
    { id: 'bt-goals', label: 'Goals',       badge: '🎯' },
    { id: 'bt-s1',    label: 'What is it',  task: 'basics' },
    { id: 'bt-s2',    label: 'Classifier',  task: 'cls' },
    { id: 'bt-s3',    label: 'Formula lab', task: 'calc' },
    { id: 'bt-s4',    label: 'Proofs',      task: 'proof' },
    { id: 'bt-s5',    label: 'Cheat sheet', task: 'traps' },
    { id: 'bt-quiz',  label: 'Quiz',        badge: '✓', task: 'quiz' },
    { id: 'bt-apply', label: 'Use it',      badge: '→', task: 'apply' }
  ],

  /* ---------- learning goals (tick when the matching activity is done) ---------- */
  goals: [
    { act: 'basics', t: 'Count <b>edges, levels and nodes per level</b> in a binary tree.', sub: 'Ticks when you make all 5 predictions on the “What is it” slide.' },
    { act: 'cls',    t: 'Classify a tree as <b>full, complete, perfect</b> or none of these.', sub: 'Ticks when you classify all 6 trees on the “Classifier” slide.' },
    { act: 'calc',   t: 'Use the formulas for the <b>most and fewest nodes</b> and the <b>height</b>.', sub: 'Ticks when you make all 5 predictions on the “Formula lab” slide.' },
    { act: 'proof',  t: 'Explain <b>where the formulas come from</b>.', sub: 'Ticks when you open all 4 cards on the “Proofs” slide.' },
    { act: 'traps',  t: 'Avoid the common <b>exam traps</b>.', sub: 'Ticks when you judge all 6 statements on the “Cheat sheet” slide.' }
  ],

  doneText: '🏁 Lesson complete! You have finished every activity on binary trees. Well done!',

  /* ---------- activities ---------- */
  activities: {

    warm: {
      type: 'warmup', tag: 'Think', title: 'How many matches?',
      gateMsg: 'Find the answer to continue',
      q: 'How many matches are played in total before the champion is known?',
      options: [
        { t: '8 matches, one for each team', ok: false,
          why: 'Count the rounds: 4 matches, then 2, then the final. Every match sends exactly one team home.' },
        { t: '7 matches', ok: true,
          why: 'Correct! 4 + 2 + 1 = 7. Every match knocks out one team, and 7 teams must go home. Drawn as a tree, the 8 teams are the leaves and the 7 matches are the internal nodes of a binary tree.' },
        { t: '4 matches, because the teams play in pairs', ok: false,
          why: 'That is only the first round. The winners keep playing until one is left.' }
      ]
    },

    basics: {
      type: 'predict', tag: 'Predict', title: 'Count it: guess first, then check',
      intro: 'Height counts edges, and the root is at level 0, as on this slide.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['a binary tree with n = 12 nodes', 'edges = ?'],
          q: 'How many edges does it have?', options: ['11', '12', '24'], a: 0,
          out: ['edges = n − 1 = 11'],
          why: 'Every node except the root hangs from exactly one edge.' },
        { prompt: ['maximum nodes at level i = 2^i', 'level 3 = ?'],
          q: 'At most how many nodes can level 3 hold?', options: ['6', '8', '16'], a: 1,
          out: ['level 0: 1,  level 1: 2,  level 2: 4,  level 3: 8'],
          why: 'The maximum doubles at every level.' },
        { prompt: ['a tree with only the root', 'height = ?'],
          q: 'What is its height?', options: ['0', '1', '−1'], a: 0,
          out: ['height = edges on the longest root-to-leaf path = 0'],
          why: 'There are no edges at all, so the height in edges is zero.' },
        { prompt: ['a tree of height h = 4', 'levels = ?'],
          q: 'How many levels does it have?', options: ['4', '5', '8'], a: 1,
          out: ['levels 0, 1, 2, 3, 4  →  h + 1 = 5'],
          why: 'Counting starts at level 0, so there is one more level than the height.' },
        { prompt: ['a node with no children'],
          q: 'What is this node called?', options: ['A root', 'A leaf', 'An internal node'], a: 1,
          out: ['no children  →  leaf'],
          why: 'Leaves are the nodes at the ends of the branches.' }
      ]
    },

    cls: {
      type: 'match', tag: 'Practice', title: 'Classify the tree',
      intro: 'Each tree is given by its level-order positions (the children of k are 2k and 2k + 1). Build it in the lab if you like, then choose.',
      gateMsg: 'Classify all 6 trees to continue',
      options: ['Perfect', 'Full and complete', 'Full only', 'Complete only', 'Neither'], placeholder: 'Choose…',
      doneText: 'All 6 correct! Full checks the children of each node; complete checks for gaps in positions 1 … N.',
      items: [
        { v: 'Positions 1, 2, 3', a: 'Perfect',
          why: 'Root with two leaf children: nothing is missing.', hint: 'Are all leaves on the same level?' },
        { v: 'Positions 1, 2, 3, 4, 5', a: 'Full and complete',
          why: 'Node 2 has both children, node 3 has none, and there are no gaps. Leaves are on two levels, so it is not perfect.', hint: 'Check every node’s children, then look for gaps.' },
        { v: 'Positions 1, 2, 3, 4', a: 'Complete only',
          why: 'No gaps, but node 2 has only one child.', hint: 'How many children does position 2 have?' },
        { v: 'Positions 1, 2, 3, 6, 7', a: 'Full only',
          why: 'Every node has 0 or 2 children, but positions 4 and 5 are missing.', hint: 'Are positions 1 … 5 all filled?' },
        { v: 'Positions 1, 2, 4', a: 'Neither',
          why: 'The root has one child, and position 3 is missing.', hint: 'Look at the root’s children.' },
        { v: 'Positions 1 to 7', a: 'Perfect',
          why: 'Three full levels.', hint: 'How many nodes does a perfect tree of height 2 have?' }
      ]
    },

    calc: {
      type: 'predict', tag: 'Predict', title: 'Use the formulas',
      intro: 'Height h counts edges. Work each one out, then check with the Formula lab.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['any binary tree, h = 3', 'max nodes = 2^(h+1) − 1'],
          q: 'At most how many nodes can it have?', options: ['8', '15', '16'], a: 1,
          out: ['2^4 − 1 = 15', '= 1 + 2 + 4 + 8'],
          why: 'Every level holds its maximum.' },
        { prompt: ['general binary tree, h = 3', 'min nodes = ?'],
          q: 'What is the fewest nodes it can have?', options: ['3', '4', '7'], a: 1,
          out: ['a chain: h + 1 = 4 nodes'],
          why: 'One node per level is enough to reach height 3.' },
        { prompt: ['full binary tree, h = 3', 'min nodes = 2h + 1'],
          q: 'What is the fewest nodes a full tree of height 3 can have?', options: ['4', '7', '8'], a: 1,
          out: ['2 × 3 + 1 = 7', 'a spine of 4 nodes, with a leaf hanging off each of the top 3'],
          why: 'Every internal node needs two children, so each level of the spine adds a leaf.' },
        { prompt: ['complete binary tree, h = 3', 'min nodes = 2^h'],
          q: 'What is the fewest nodes a complete tree of height 3 can have?', options: ['7', '8', '15'], a: 1,
          out: ['levels 0–2 full: 7 nodes', 'plus one node at level 3: 8 = 2^3'],
          why: 'All levels above the last must be full.' },
        { prompt: ['N = 20 nodes', 'min height = ⌊log2 N⌋'],
          q: 'What is the smallest possible height?', options: ['4', '5', '19'], a: 0,
          out: ['2^4 = 16 ≤ 20 < 32 = 2^5', '⌊log2 20⌋ = 4'],
          why: 'Height 3 holds at most 15 nodes, which is not enough for 20.' }
      ]
    },

    proof: {
      type: 'accordion', tag: 'Explore', title: 'Four ideas behind the formulas',
      intro: 'Open each card. Then try to reproduce the proof in the stepper above without looking.',
      gateMsg: 'Open all 4 cards to continue',
      cards: [
        { ico: '✖️', title: 'Doubling', sub: 'Why level i holds at most 2^i nodes',
          html: '<p>Each node has at most two children, so each level can hold at most twice as many nodes as the level above: 1, 2, 4, 8, … That gives 2<sup>i</sup> at level i.</p>' },
        { ico: '➕', title: 'Adding the levels', sub: 'Why the maximum is 2^(h+1) − 1',
          html: '<p>Add the maximum of every level: 1 + 2 + 4 + … + 2<sup>h</sup>. This is a geometric series, and its sum is one less than the next power of two: 2<sup>h+1</sup> − 1.</p>' },
        { ico: '🌿', title: 'Leaves in a full tree', sub: 'Why a full tree has an odd number of nodes',
          html: '<p>In a full tree every internal node has exactly two children, so leaves = internal nodes + 1. The total is internal + (internal + 1) = 2 × internal + 1: always odd.</p>' },
        { ico: '📏', title: 'Height from N', sub: 'Why the shortest tree has height ⌊log2 N⌋',
          html: '<p>A tree of height h holds at most 2<sup>h+1</sup> − 1 nodes. To fit N nodes we need 2<sup>h+1</sup> − 1 ≥ N, which gives h ≥ log<sub>2</sub>(N + 1) − 1. Rounding up gives ⌊log<sub>2</sub> N⌋.</p>' }
      ]
    },

    traps: {
      type: 'match', tag: 'Practice', title: 'True or false?',
      intro: 'These are the classic exam traps. Decide for each statement.',
      gateMsg: 'Judge all 6 statements to continue',
      options: ['True', 'False'], placeholder: 'True or false?',
      doneText: 'All 6 correct! You will not fall into these traps in the exam.',
      items: [
        { v: 'A full binary tree can have 10 nodes', a: 'False',
          why: 'A full tree always has an odd number of nodes.', hint: 'Count: 2 × internal + 1.' },
        { v: 'A complete binary tree with N nodes has only one possible height', a: 'True',
          why: 'Its height is ⌊log2 N⌋, fixed by N alone.', hint: 'Can a complete tree be stretched into a chain?' },
        { v: 'Every perfect tree is full', a: 'True',
          why: 'Every internal node of a perfect tree has two children.', hint: 'Does a perfect tree have any node with one child?' },
        { v: 'A tree that is full and complete is always perfect', a: 'False',
          why: 'Positions 1 to 5 give a full and complete tree whose leaves are on two levels.', hint: 'Try positions 1, 2, 3, 4, 5 in the classifier.' },
        { v: 'Level 4 can hold at most 16 nodes', a: 'True',
          why: '2^4 = 16.', hint: 'Use 2^i.' },
        { v: 'A perfect binary tree can have exactly 10 nodes', a: 'False',
          why: 'Perfect trees have 1, 3, 7, 15, … nodes.', hint: 'Is 10 + 1 a power of 2?' }
      ]
    },

    quiz: {
      type: 'quiz', pass: 7,
      gateMsg: 'Submit the quiz to continue',
      questions: [
        { q: 'What is the maximum number of nodes at level 5 of a binary tree?', o: ['16', '32', '31', '63'], a: 1, review: 'bt-s1',
          why: 'Level i holds at most 2^i nodes, so 2^5 = 32.' },
        { q: 'Minimum nodes in a full binary tree of height 4?', o: ['5', '8', '9', '16'], a: 2, review: 'bt-s3',
          why: '2h + 1 = 9: a spine of 5 nodes plus 4 leaves hanging off it.' },
        { q: 'Minimum nodes in a complete binary tree of height 4?', o: ['9', '15', '16', '31'], a: 2, review: 'bt-s3',
          why: 'Levels 0 to 3 are full (15 nodes) plus one node at level 4, so 2^4 = 16.' },
        { q: 'A complete binary tree has 10 nodes. Its height is:', o: ['2', '3', '4', 'Can be 3 or 9'], a: 1, review: 'bt-s5',
          why: 'h = floor(log2 10) = 3. Complete trees have exactly one possible height.' },
        { q: 'Can a perfect binary tree have exactly 10 nodes?', o: ['Yes, height 3', 'Yes, height 2', 'No, N + 1 = 11 is not a power of 2', 'Yes, if it is full'], a: 2, review: 'bt-s5',
          why: 'Perfect trees have 2^(h+1) − 1 nodes: 1, 3, 7, 15, …' },
        { q: 'Which statement is true?', o: ['Full and complete together always mean perfect', 'A full tree can have an even number of nodes', 'Every perfect tree is full and complete', 'Every complete tree is full'], a: 2, review: 'bt-s2',
          why: 'A 5-node tree with positions 1 to 5 is full and complete but not perfect.' },
        { q: 'A binary tree has 12 nodes. How many edges does it have?', o: ['11', '12', '13', '24'], a: 0, review: 'bt-s1',
          why: 'Every node except the root has one edge up to its parent: 12 − 1 = 11.' },
        { q: 'What is the maximum number of nodes in a binary tree of height 3?', o: ['8', '15', '16', '7'], a: 1, review: 'bt-s3',
          why: '2^(3+1) − 1 = 15.' },
        { q: 'With level-order numbering from 1, the children of position 5 are:', o: ['6 and 7', '10 and 11', '9 and 10', '11 and 12'], a: 1, review: 'bt-s2',
          why: 'The children of position k are 2k and 2k + 1.' },
        { q: 'What is the minimum height of a binary tree with 15 nodes?', o: ['3', '4', '14', '7'], a: 0, review: 'bt-s5',
          why: '⌊log2 15⌋ = 3: a perfect tree of height 3 holds exactly 15 nodes.' }
      ]
    },

    apply: {
      type: 'match', mode: 'check', tag: 'Your turn', title: 'The tournament bracket',
      intro: 'Think of the bracket as a binary tree: the final is the root, and the 16 teams are the leaves.',
      gateMsg: 'Answer every question correctly to finish',
      placeholder: 'Choose…', checkLabel: 'Check my answers',
      doneText: 'Perfect! A knockout bracket for 2^k teams is a perfect binary tree, and every formula of this lesson applies to it.',
      items: [
        { v: 'Which type of binary tree is a 16-team bracket?', label: 'Type',
          options: ['Full only', 'Complete only', 'Perfect'], a: 'Perfect',
          why: 'Every match has two players, and every team starts in the first round.', hint: 'Are all leaves on the same level?' },
        { v: 'What is the height of the tree, in edges?', label: 'Height',
          options: ['4', '5', '16'], a: '4',
          why: 'The program counted 4 rounds: one level per round.', hint: 'Look at the output.' },
        { v: 'How many internal nodes (matches) are there?', label: 'Matches',
          options: ['8', '15', '16'], a: '15',
          why: 'Every match sends one team home, and 15 teams must go home.', hint: 'In a full tree, internal = leaves − 1.' },
        { v: 'How many nodes does the whole tree have?', label: 'All nodes',
          options: ['16', '31', '32'], a: '31',
          why: '16 leaves + 15 matches = 31 = 2^5 − 1.', hint: 'Use 2^(h+1) − 1.' },
        { v: 'How many matches are played in the quarter-finals (level 2)?', label: 'Quarter-finals',
          options: ['2', '4', '8'], a: '4',
          why: 'Level 2 holds 2^2 = 4 nodes.', hint: 'The final is level 0, the semi-finals are level 1.' },
        { v: 'With 13 teams, can the bracket still be a perfect tree?', label: '13 teams',
          options: ['Yes', 'No'], a: 'No',
          why: 'A perfect tree needs a power of 2 leaves, so some teams get a bye.', hint: 'Is 13 a power of 2?' }
      ]
    }
  },

  /* ---------- teacher explanations ----------
     A sentence is a plain string, or ["sentence", action, action, …].
     Never give away quiz or practice answers here: clues only. */
  explain: {
    'bt-home': [
      ['Hello, and welcome to this lesson on binary trees.', { wt: 'Today: BINARY TREES 🌳' }],
      'In a binary tree, every node has at most two children. That one rule makes binary trees easy to count and easy to store.',
      ['In this lesson you will build trees in a classifier, use a formula calculator, and reveal proofs one step at a time.', { b: '#bt-home .ov-grid' }],
      ['The cheat sheet at the end collects every formula you need for the exam.', { c: '#bt-home .ov[data-go="bt-s5"]' }],
      ['At the end there is a short scored quiz. You need seven out of ten to pass.', { c: '#bt-home .ov[data-go="bt-quiz"]' }],
      'On every slide, press Listen to hear me explain it, and watch the marks I draw on the screen.',
      'Let us start with a quick warm-up. Press Next.'
    ],

    'bt-warm': [
      ['Here is a small puzzle from the sports ground.', { wt: 'Warm-up 🧠' }],
      ['Eight college teams play a knockout tournament. Teams play in pairs, and only the winner moves on.', { b: '#bt-warm .grid2' }],
      'Think about what happens in each match: one team stays, one team goes home.',
      'How many matches does it take until only the champion is left?',
      ['Choose your answer below. This question is not scored, so take your time, and read the feedback for every option you try.', { b: '#bt-warm .t-opts' }]
    ],

    'bt-goals': [
      ['Let us see what you will be able to do by the end of this lesson.', { wt: 'Your goals 🎯' }],
      ['First, you will count edges, levels and nodes per level.', { h: '#bt-goals .t-goal:nth-child(1)' }],
      ['Second, you will classify a tree as full, complete, perfect, or none of these.', { h: '#bt-goals .t-goal:nth-child(2)' }],
      ['Third, you will use the formulas for the most and fewest nodes, and for the height.', { h: '#bt-goals .t-goal:nth-child(3)' }],
      ['Fourth, you will explain where those formulas come from, so you never have to memorise them blindly.', { h: '#bt-goals .t-goal:nth-child(4)' }],
      ['And fifth, you will avoid the classic exam traps.', { h: '#bt-goals .t-goal:nth-child(5)' }],
      ['Each goal gets a tick when you finish its activity. Let us begin.', { c: '#bt-goals .t-goal:nth-child(1) .t-tick' }, { n: 'gets a tick ✓', at: '#bt-goals .t-goal:nth-child(1) .t-tick', p: 'right' }]
    ],

    'bt-s1': [
      ['A binary tree is a tree in which every node has at most two children: a left child and a right child.', { wt: 'What is a binary tree? 🌲' }, { u: '#bt-s1 > p.sub' }],
      ['A node may have zero, one or two children. A node with no children is a leaf, and the top node is the root.', { h: '#bt-s1 ul.n li:nth-child(1)' }],
      ['A tree with n nodes always has n minus one edges.', { h: '#bt-s1 ul.n li:nth-child(2)' }, { w: 'edges = n − 1' }],
      ['Read the conventions carefully. In this lesson the root is at level zero, and height counts edges.', { h: '#bt-s1 ul.n li:nth-child(3)' }],
      'Some textbooks count levels instead of edges. Always check which one your exam paper uses.',
      ['Level i can hold at most two to the power i nodes, because the maximum doubles at each level.', { h: '#bt-s1 ul.n li:nth-child(4)' }, { w: 'level i: at most 2^i nodes' }],
      'Think of a family where every couple has exactly two children. Each generation is twice as big as the one before.',
      ['Here are the three special types: full, complete and perfect.', { b: '#bt-s1 .a-grid' }],
      ['Now try the prediction activity at the bottom.', { b: '#bt-s1 [data-act="basics"] .t-stepper' }]
    ],

    'bt-s2': [
      ['This is a classifier lab. You build a tree, and the page tells you what type it is.', { wt: 'Build and classify 🔬' }],
      ['Tap a dashed plus to add a node, and tap a node to remove it and everything below it.', { b: '#bsv' }],
      ['Or start from one of these ready-made trees.', { b: '#pre' }],
      ['The panel on the right updates instantly: full, complete, perfect, or not.', { b: '#cls' }],
      ['The numbers on the nodes are level-order positions. The children of position k are two k and two k plus one.', { u: '#bt-s2 .legend' }, { w: 'children of k: 2k and 2k + 1' }],
      'It is like seat numbers in a cinema hall: they tell you exactly where everyone sits, row by row.',
      ['This box shows how full each level is, compared with its maximum.', { b: '#lvl' }],
      ['Here is a neat trick: a tree is complete exactly when its positions are one, two, three, up to N, with no gaps.', { h: '#bt-s2 ul.n li:nth-child(1)' }],
      ['Then try the activity below. Build each tree in the lab if you like, and choose its type.', { b: '#bt-s2 [data-act="cls"] .t-match' }]
    ],

    'bt-s3': [
      ['This calculator answers two kinds of questions about binary trees.', { wt: 'Formula lab 🧮' }],
      ['First choose a tree type.', { b: '#ctype' }],
      ['Then choose what you know: the height, or the number of nodes.', { b: '#cmode' }],
      ['Type a value here, and read the answer below.', { c: '#cv' }, { b: '#cres' }],
      ['This button switches between counting height in edges and counting levels.', { c: '#cconv' }],
      ['For small trees, the page also draws the tree with the fewest nodes and the tree with the most nodes.', { b: '#cdraw' }],
      ['The maximum comes from adding one, two, four, and so on, up to the last level.', { h: '#bt-s3 ul.n li:nth-child(1)' }],
      ['The minimum depends on the type. A general tree can be a chain; a full tree needs a spine with leaves hanging off it.', { h: '#bt-s3 ul.n li:nth-child(2)' }],
      ['Now try the prediction activity at the bottom. Work each answer out, then check it in the calculator.', { b: '#bt-s3 [data-act="calc"] .t-stepper' }]
    ],

    'bt-s4': [
      ['Formulas are easier to remember when you know where they come from.', { wt: 'Where formulas come from 💡' }],
      ['Pick a result with these buttons.', { b: '#dtop' }],
      ['Then press Next step to reveal the proof one line at a time. Try to guess each line before you click.', { c: '#dnext' }, { b: '#dbox' }],
      'It is like solving a sum in your maths notebook: every line follows from the one before.',
      ['If you get stuck, press Show all.', { c: '#dall' }],
      ['Below, the activity gives you the four key ideas in plain words. Open every card.', { b: '#bt-s4 [data-act="proof"]' }],
      'Then close the cards, and try to explain each formula to a friend. If you can explain it, you understand it.'
    ],

    'bt-s5': [
      ['This is your cheat sheet. Every formula from the lesson, in two tables.', { wt: 'Cheat sheet 📋' }],
      ['The first table starts from the height, and gives the most and fewest nodes for each type.', { b: '#bt-s5 > p.sub + .wrap' }],
      ['The second table starts from the number of nodes, and gives the smallest and largest possible height.', { b: '#bt-s5 > p.sub + .wrap + .wrap' }],
      ['Notice that a complete tree has only one possible height for a given N.', { w: 'complete: height fixed by N' }],
      ['Now read the exam traps. These lines decide marks every year.', { h: '#bt-s5 ul.n li:nth-child(1)' }],
      ['Open the Python box to see a small program that tests the three types.', { c: '#bt-s5 details summary' }],
      ['Then try the activity below: true or false?', { b: '#bt-s5 [data-act="traps"] .t-match' }]
    ],

    'bt-quiz': [
      ['Welcome to the final quiz. There are ten questions, and you need seven correct answers to pass.', { u: '#bt-quiz .t-eyebrow' }],
      ['Before you start, let us quickly revise the main ideas, without giving away any answers.', { wt: 'Quick revision 📝' }],
      ['Level i holds at most two to the power i nodes.', { w: 'level i: 2^i' }],
      ['A tree of height h holds at most two to the power h plus one, minus one, nodes.', { w: 'most nodes: 2^(h+1) − 1' }],
      ['For the fewest nodes, first ask which type the tree is.', { w: 'fewest: depends on the type' }],
      ['And remember the children of position k.', { w: 'children of k: 2k and 2k + 1' }],
      ['Read every question slowly.', { u: '#bt-quiz .t-q:nth-child(1) .t-q-t' }],
      ['Choose one answer for each question, then press Submit answers at the bottom.', { c: '#bt-quiz .t-quiz-submit' }],
      'After you submit, you will see the correct answer and a short explanation for every question.',
      'If you do not pass the first time, do not worry. Review the slides it suggests, and try again. All the best!'
    ],

    'bt-apply': [
      ['Let us finish on the sports ground, with a tournament bracket.', { wt: 'A bracket is a tree 🏆' }],
      'Draw the bracket upside down. The final is the root, the semi-finals are below it, and every team is a leaf.',
      ['The program halves the number of teams after each round, and counts the rounds.', { h: '#bt-apply-code', line: [3, 5] }],
      ['It prints the number of rounds and the number of matches.', { b: '#bt-apply pre.out' }, { n: 'rounds = height', at: '#bt-apply-code', p: 'tr' }],
      ['Now answer the questions below. For each one, decide which formula from this lesson applies.', { b: '#bt-apply .t-match' }],
      'Choose all the answers first, then press Check my answers. If something is wrong, read the hint and try again.',
      ['Finally, read the big idea and the key takeaways. They are a perfect summary for your revision notes.', { b: '#bt-apply .box.exam' }],
      'Well done for finishing this lesson. Next time you watch a knockout tournament, count the matches: it is a binary tree!'
    ]
  }
};
