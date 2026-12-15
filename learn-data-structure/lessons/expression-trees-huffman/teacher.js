/* ==========================================================================
   LESSON DATA: Expression Trees & Huffman Coding
   Read by assets/teacher/teacher.js. Contains this lesson's slide list,
   learning goals, activities, final quiz and teacher explanations.
   Format: see assets/teacher/README.md
   ========================================================================== */
(window.IDN_TEACH = window.IDN_TEACH || {}).lesson = {
  root: 'dsa-et',

  /* ---------- slides, in order ---------- */
  slides: [
    { id: 'et-home',  label: 'Home',               badge: '⌂' },
    { id: 'et-warm',  label: 'Warm-up',            badge: '★', task: 'warm' },
    { id: 'et-goals', label: 'Goals',              badge: '🎯' },
    { id: 'et-s1',    label: 'Expression trees' },
    { id: 'et-s2',    label: 'Notations',          task: 'nota' },
    { id: 'et-s3',    label: 'Construction',       task: 'build' },
    { id: 'et-s4',    label: 'Traversal & eval',   task: 'eval' },
    { id: 'et-s5',    label: 'Python (trees)' },
    { id: 'et-s6',    label: 'Uses & cost' },
    { id: 'et-s7',    label: 'Huffman intro' },
    { id: 'et-s8',    label: 'How it works',       task: 'huff' },
    { id: 'et-s9',    label: 'Codes & decoding',   task: 'codes' },
    { id: 'et-s10',   label: 'Python (Huffman)' },
    { id: 'et-s11',   label: 'Greedy & uses' },
    { id: 'et-s12',   label: 'Compare' },
    { id: 'et-s13',   label: 'Practice' },
    { id: 'et-quiz',  label: 'Quiz',               badge: '✓', task: 'quiz' },
    { id: 'et-apply', label: 'Use it',             badge: '→', task: 'apply' }
  ],

  /* ---------- learning goals (tick when the matching activity is done) ---------- */
  goals: [
    { act: 'nota',  t: 'Recognise <b>infix, prefix and postfix</b> notation.', sub: 'Ticks when you sort all 6 expressions on the “Notations” slide.' },
    { act: 'build', t: 'Build an <b>expression tree</b> from postfix or prefix with a stack.', sub: 'Ticks when you make all 5 predictions on the “Construction” slide.' },
    { act: 'eval',  t: 'Traverse an expression tree and <b>evaluate</b> it.', sub: 'Ticks when you make all 5 predictions on the “Traversal & evaluation” slide.' },
    { act: 'huff',  t: 'Build a <b>Huffman tree</b> by merging the two smallest frequencies.', sub: 'Ticks when you make all 5 predictions on the “How it works” slide.' },
    { act: 'codes', t: 'Encode and <b>decode</b> with Huffman codes.', sub: 'Ticks when you make all 5 predictions on the “Codes & decoding” slide.' }
  ],

  doneText: '🏁 Lesson complete! You have finished every activity on expression trees and Huffman coding. Well done!',

  /* ---------- activities ---------- */
  activities: {

    warm: {
      type: 'warmup', tag: 'Think', title: 'Which words get the shortest codes?',
      gateMsg: 'Find the best plan to continue',
      q: 'To send as few characters as possible, which words should get the shortest codes?',
      options: [
        { t: 'The words they use most often, like “ok” and “food”', ok: true,
          why: 'Correct! A short code for a common word saves a little every single time, and that adds up. Huffman coding uses exactly this idea, with bits instead of words.' },
        { t: 'The longest words, like “anniversary”', ok: false,
          why: 'A short code for “anniversary” saves a lot once a year. A short code for “ok” saves a little many times a day, and that adds up to much more.' },
        { t: 'Whichever words come first in the dictionary', ok: false,
          why: 'Alphabetical order has nothing to do with how often a word is sent.' }
      ]
    },

    nota: {
      type: 'match', tag: 'Practice', title: 'Infix, prefix or postfix?',
      intro: 'Look at where the operators sit: between, before or after their operands.',
      gateMsg: 'Sort all 6 expressions to continue',
      options: ['Infix', 'Prefix', 'Postfix'], placeholder: 'Choose…',
      doneText: 'All 6 correct! Starts with an operator: prefix. Ends with an operator: postfix. Otherwise: infix.',
      items: [
        { v: '<code>A B + C *</code>', a: 'Postfix',
          why: 'It ends with an operator.', hint: 'Look at the last token.' },
        { v: '<code>* + A B C</code>', a: 'Prefix',
          why: 'It starts with an operator.', hint: 'Look at the first token.' },
        { v: '<code>(A + B) * C</code>', a: 'Infix',
          why: 'Operators sit between their operands, with brackets.', hint: 'Does it start or end with an operator?' },
        { v: '<code>+ A * B C</code>', a: 'Prefix',
          why: 'It starts with an operator.', hint: 'Look at the first token.' },
        { v: '<code>A B C * +</code>', a: 'Postfix',
          why: 'It ends with an operator.', hint: 'Look at the last token.' },
        { v: '<code>A - B / C</code>', a: 'Infix',
          why: 'Operators are between operands.', hint: 'Where is the minus sign?' }
      ]
    },

    build: {
      type: 'predict', tag: 'Predict', title: 'Build the tree with a stack',
      intro: 'The stack holds whole subtrees. Predict each step before you check.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['postfix:  A B + C *', 'read A, then B'],
          q: 'What is on the stack after reading A and B?', options: ['One tree: + with A and B', 'Two leaves: A and B', 'Nothing yet'], a: 1,
          out: ['A → push leaf A', 'B → push leaf B', 'stack: [A, B]'],
          why: 'Operands are pushed as leaves; nothing is joined yet.' },
        { prompt: [['# stack: [A, B]', 'c'], 'read +'],
          q: 'What is on the stack after reading +?', options: ['One tree: + with left A and right B', 'One tree: + with left B and right A', 'A, B and +'], a: 0,
          out: ['pop B  (right child)', 'pop A  (left child)', 'push (+ A B)  →  stack: [+]'],
          why: 'The first pop becomes the right child, so the order A then B is kept.' },
        { prompt: [['# stack: [(+ A B)]', 'c'], 'read C, then *'],
          q: 'When * is read, what becomes its right child?', options: ['The tree (+ A B)', 'The leaf C', 'Nothing'], a: 1,
          out: ['push C  →  stack: [(+ A B), C]', '* pops C (right), then (+ A B) (left)', 'root = *'],
          why: 'C was pushed last, so it comes off first.' },
        { prompt: ['prefix:  * + A B C', 'scan direction = ?'],
          q: 'To build from prefix, which way do you scan?', options: ['Left to right', 'Right to left'], a: 1,
          out: ['read C, B, A, +, *', 'now the FIRST pop is the LEFT child'],
          why: 'Reading backwards reverses the order, so the left and right pops swap.' },
        { prompt: ['infix:  A + B * C', 'root = ?'],
          q: 'Which operator is at the root of its tree?', options: ['+', '*'], a: 0,
          out: ['* is done first, so it sits lower:  A + (B * C)', 'the operator done LAST is the root  →  +'],
          why: 'The root is the operation performed last.' }
      ]
    },

    eval: {
      type: 'predict', tag: 'Predict', title: 'Traverse and evaluate',
      intro: 'The tree is (A + B) * C: root *, left child (+ A B), right child C.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['tree for (A + B) * C', 'preorder = ?'],
          q: 'What does preorder give?', options: ['* + A B C', 'A B + C *', 'A + B * C'], a: 0,
          out: ['Root, Left, Right  →  * + A B C   (prefix)'],
          why: 'The root comes first, then the whole left subtree, then the right.' },
        { prompt: [['# the same tree', 'c'], 'postorder = ?'],
          q: 'What does postorder give?', options: ['* + A B C', 'A B + C *', 'A B C + *'], a: 1,
          out: ['Left, Right, Root  →  A B + C *   (postfix)'],
          why: 'Each operator comes right after its two operands.' },
        { prompt: [['# the same tree', 'c'], 'inorder, with a bracket around every operator node'],
          q: 'What does inorder with brackets give?', options: ['((A + B) * C)', '(A + (B * C))', 'A + B * C'], a: 0,
          out: ['((A + B) * C)   (infix)'],
          why: 'Without brackets you would get A + B * C, which means something else.' },
        { prompt: ['postfix:  6 2 / 3 4 * +', 'value = ?'],
          q: 'What is its value?', options: ['15', '7', '24'], a: 0,
          out: ['6 / 2 = 3', '3 * 4 = 12', '3 + 12 = 15'],
          why: 'Each operator works on the two values just before it.' },
        { prompt: ['evaluate(node):', '  leaf  → its value', '  else  → evaluate(left), evaluate(right), then apply the operator'],
          q: 'Which traversal does this follow?', options: ['Preorder', 'Inorder', 'Postorder'], a: 2,
          out: ['children first, operator last  →  postorder'],
          why: 'An operator needs both of its results before it can work.' }
      ]
    },

    huff: {
      type: 'predict', tag: 'Predict', title: 'Build a Huffman tree for MISSISSIPPI',
      intro: 'Count, then keep merging the two smallest frequencies. Ties may give a different tree with the same total.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['text = "MISSISSIPPI"', 'frequency of S = ?'],
          q: 'How many times does S appear?', options: ['3', '4', '5'], a: 1,
          out: ['M:1  I:4  S:4  P:2', 'total 11 characters'],
          why: 'M-I-S-S-I-S-S-I-P-P-I: four S, four I, two P, one M.' },
        { prompt: ['queue (smallest first):  M:1  P:2  I:4  S:4'],
          q: 'Which two nodes are merged first?', options: ['M and P', 'I and S', 'M and S'], a: 0,
          out: ['merge M:1 + P:2  →  node 3', 'queue: 3  I:4  S:4'],
          why: 'Always merge the two smallest frequencies.' },
        { prompt: [['# keep merging until one node is left', 'c']],
          q: 'What is the frequency at the root?', options: ['8', '11', '13'], a: 1,
          out: ['3 + 4 = 7', '4 + 7 = 11  →  root'],
          why: 'The root’s frequency is always the total number of characters.' },
        { prompt: [['# M is inside the first merged node, at the bottom', 'c'], 'code length of M = ?'],
          q: 'How many bits does M’s code have?', options: ['1', '2', '3'], a: 2,
          out: ['root → 7 → 3 → M', 'three edges  →  3 bits'],
          why: 'The rarest characters are merged first, so they end up deepest, with the longest codes.' },
        { prompt: ['S, I: one at depth 1, one at depth 2', 'M, P: depth 3', 'total bits = Σ frequency × depth'],
          q: 'How many bits does the encoded text need?', options: ['21', '22', '88'], a: 0,
          out: ['4×1 + 4×2 + 1×3 + 2×3 = 21 bits', 'fixed 8-bit text: 11 × 8 = 88 bits'],
          why: 'Whichever way the tie between I and S is broken, the total is the same.' }
      ]
    },

    codes: {
      type: 'predict', tag: 'Predict', title: 'Encode and decode',
      intro: 'Use the code table from this slide: A = 11, B = 01, D = 00, C = 101, E = 100.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['A=11  B=01  D=00  C=101  E=100', 'decode 0111'],
          q: 'What does 0111 decode to?', options: ['BA', 'AB', 'DA'], a: 0,
          out: ['01 → B', '11 → A', 'BA'],
          why: 'Read bits until you reach a leaf, output it, then start again from the root.' },
        { prompt: [['# the same codes', 'c'], 'encode "BAD"'],
          q: 'What is the bit string for BAD?', options: ['011100', '110100', '010011'], a: 0,
          out: ['B → 01,  A → 11,  D → 00', '011100'],
          why: 'Replace each character by its code and join them.' },
        { prompt: [['# the same codes', 'c'], 'decode 101100'],
          q: 'What does 101100 decode to?', options: ['CE', 'AD', 'BAD'], a: 0,
          out: ['1 → 10 → 101: C', '1 → 10 → 100: E', 'CE'],
          why: 'C and E share the start 10, but because they are leaves the third bit decides.' },
        { prompt: ['codes  {0, 01, 11}'],
          q: 'Is this set of codes prefix-free?', options: ['Yes', 'No: 0 is the start of 01'], a: 1,
          out: [['"011" could be 0 + 11 or 01 + 1…', 'err'], 'not prefix-free  →  ambiguous'],
          why: 'In a prefix-free code, no code is the beginning of another.' },
        { prompt: [['# the same table as before', 'c'], 'bits for "ACE" = ?'],
          q: 'How many bits does ACE need?', options: ['6', '8', '24'], a: 1,
          out: ['A: 2,  C: 3,  E: 3  →  8 bits', 'with 8-bit ASCII: 24 bits'],
          why: 'Add up the code lengths.' }
      ]
    },

    quiz: {
      type: 'quiz', pass: 7,
      gateMsg: 'Submit the quiz to continue',
      questions: [
        { q: 'In an expression tree, where are the operands stored?', o: ['Root only', 'Leaf nodes', 'Internal nodes', 'Every node'], a: 1, review: 'et-s1',
          why: 'Operands (numbers or variables) are the <strong>leaves</strong>. Operators are the internal nodes.' },
        { q: 'Which traversal of an expression tree gives the postfix expression?', o: ['Inorder', 'Preorder', 'Postorder', 'Level order'], a: 2, review: 'et-s4',
          why: 'Postorder (Left, Right, Root) places each operator after its operands: postfix.' },
        { q: 'What is the postfix form of <code>(A + B) * (C - D)</code>?', o: ['* + A B - C D', 'A B + C D - *', 'A + B * C - D', 'A B C D + - *'], a: 1, review: 'et-s2',
          why: 'Operands first, then the operator: <code>A B +</code>, <code>C D -</code>, then <code>*</code>.' },
        { q: 'Which data structure is used to build an expression tree from postfix?', o: ['Queue', 'Stack', 'Heap', 'Hash table'], a: 1, review: 'et-s3',
          why: 'Operands wait on a stack until an operator pops the two most recent subtrees.' },
        { q: 'What is the value of the postfix expression <code>5 3 + 10 2 - *</code>?', o: ['16', '64', '80', '40'], a: 1, review: 'et-s4',
          why: '(5 + 3) × (10 − 2) = 8 × 8 = 64.' },
        { q: 'In Huffman coding, which two nodes are merged at each step?', o: ['The two largest', 'The two with the lowest frequencies', 'Any two', 'The first two characters'], a: 1, review: 'et-s8',
          why: 'The two <strong>smallest</strong> frequencies are merged. That is the greedy choice.' },
        { q: 'What does it mean that Huffman codes are prefix-free?', o: ['All codes have equal length', 'No code is the beginning of another code', 'Codes never start with 0', 'Codes are sorted'], a: 1, review: 'et-s7',
          why: 'No code is a prefix of another, so decoding is unambiguous.' },
        { q: 'What is the time complexity of building a Huffman tree for k distinct characters?', o: ['O(k)', 'O(k log k)', 'O(k²)', 'O(log k)'], a: 1, review: 'et-s11',
          why: 'k − 1 merges, each costing O(log k) heap operations: O(k log k).' },
        { q: 'Which traversal of an expression tree gives the prefix expression?', o: ['Inorder', 'Preorder', 'Postorder', 'Level order'], a: 1, review: 'et-s4',
          why: 'Preorder visits the root, the operator, before its operands.' },
        { q: 'While decoding a Huffman bit string, the next bit is 0. What do you do?', o: ['Move to the left child', 'Move to the right child', 'Output a character', 'Go back to the root'], a: 0, review: 'et-s9',
          why: 'Left edges are 0 and right edges are 1. You output a character only when you reach a leaf.' }
      ]
    },

    apply: {
      type: 'match', mode: 'check', tag: 'Your turn', title: 'The weather alert',
      intro: 'Use the code table and the output above.',
      gateMsg: 'Answer every question correctly to finish',
      placeholder: 'Choose…', checkLabel: 'Check my answers',
      doneText: 'Perfect! Short codes for common characters cut the alert from 72 bits to 21, and prefix-free codes keep decoding unambiguous.',
      items: [
        { v: 'How many bits does one “RAIN” take?', label: 'Bits for RAIN',
          options: ['8', '9', '32'], a: '9',
          why: '2 + 2 + 2 + 3 = 9.', hint: 'Add the lengths of R, A, I and N.' },
        { v: 'How many bits would the whole message take with 8 bits per character?', label: 'Fixed length',
          options: ['21', '64', '72'], a: '72',
          why: '9 characters × 8 bits.', hint: 'Look at the third number printed.' },
        { v: 'What does <code>0110</code> decode to?', label: 'Decode 0110',
          options: ['AI', 'RN', 'N'], a: 'AI',
          why: '01 → A, 10 → I.', hint: 'Read two bits, check the table, and repeat.' },
        { v: 'Are these codes prefix-free?', label: 'Prefix-free?',
          options: ['Yes', 'No'], a: 'Yes',
          why: 'No code is the beginning of another.', hint: 'Check whether any short code starts a longer one.' },
        { v: 'If the space were given the code <code>1</code>, would the codes still be prefix-free?', label: 'Space = 1',
          options: ['Yes', 'No'], a: 'No',
          why: '1 would be the start of 10, 110 and 111.', hint: 'Which codes begin with 1?' },
        { v: 'About how much space does Huffman coding save here?', label: 'Saving',
          options: ['About 29%', 'About 50%', 'About 71%'], a: 'About 71%',
          why: '21 bits instead of 72: 51 bits saved out of 72.', hint: 'Compare 21 with 72.' }
      ]
    }
  },

  /* ---------- teacher explanations ----------
     A sentence is a plain string, or ["sentence", action, action, …].
     Never give away quiz or practice answers here: clues only. */
  explain: {
    'et-home': [
      ['Hello, and welcome to this lesson on two famous applications of binary trees.', { wt: 'Expression trees & Huffman 🌳' }],
      ['The first is the expression tree, which turns a formula into a tree that a computer can evaluate.', { b: '#et-home .hero-types > span:nth-child(1)' }],
      ['The second is Huffman coding, which builds a tree that compresses text without losing a single character.', { b: '#et-home .hero-types > span:nth-child(4)' }],
      ['Part one covers expression trees, part two covers Huffman coding, and part three compares them.', { b: '#et-home .overview' }],
      ['There are two live labs: one builds expression trees, the other builds Huffman codes for any text you type.', { c: '#et-home .ov[data-go="et-s10"]' }],
      ['At the end there is a short scored quiz. You need seven out of ten to pass.', { c: '#et-home .ov[data-go="et-quiz"]' }],
      'On every slide, press Listen to hear me explain it, and watch the marks I draw on the screen.',
      'Let us start with a quick warm-up. Press Next.'
    ],

    'et-warm': [
      ['Here is a small puzzle about sending messages.', { wt: 'Warm-up 🧠' }],
      'Meera’s grandparents live in a village with a very slow internet connection, so every character costs time.',
      ['Some words appear in almost every message; others appear once a year.', { b: '#et-warm .grid2' }],
      'If they agree on short codes for some words, which words should get the shortest codes?',
      ['Choose your answer below. This question is not scored, so take your time, and read the feedback for every option you try.', { b: '#et-warm .t-opts' }]
    ],

    'et-goals': [
      ['Let us see what you will be able to do by the end of this lesson.', { wt: 'Your goals 🎯' }],
      ['First, you will recognise infix, prefix and postfix notation.', { h: '#et-goals .t-goal:nth-child(1)' }],
      ['Second, you will build an expression tree with a stack.', { h: '#et-goals .t-goal:nth-child(2)' }],
      ['Third, you will traverse and evaluate an expression tree.', { h: '#et-goals .t-goal:nth-child(3)' }],
      ['Fourth, you will build a Huffman tree by merging the smallest frequencies.', { h: '#et-goals .t-goal:nth-child(4)' }],
      ['And fifth, you will encode and decode with Huffman codes.', { h: '#et-goals .t-goal:nth-child(5)' }],
      ['Each goal gets a tick when you finish its activity. Let us begin.', { c: '#et-goals .t-goal:nth-child(1) .t-tick' }, { n: 'gets a tick ✓', at: '#et-goals .t-goal:nth-child(1) .t-tick', p: 'right' }]
    ],

    'et-s1': [
      ['An expression tree is a binary tree that represents a formula.', { wt: 'Expression trees 🧮' }, { b: '#et-s1 .box.def' }],
      ['Operands, the numbers and variables, sit in the leaves. Operators sit in the internal nodes.', { b: '#et-s1 .grid2' }],
      ['Here is the tree for A plus B, times C minus D.', { b: '#et-s1 > h3:nth-of-type(2) + p + .diagram' }],
      'Notice that there are no brackets in the tree. The shape itself says what happens first.',
      'It is like a family recipe. You must chop the onions and boil the rice before you mix them; the recipe’s structure fixes the order.',
      ['Why use expression trees? There is no ambiguity, evaluation is easy, and the three traversals give the three notations.', { b: '#et-s1 > h3:nth-of-type(3) + ul' }],
      ['An expression tree is a full binary tree: every node has zero or two children.', { u: '#et-s1 > h3:nth-of-type(4)' }],
      ['This labelled picture names the parts: the root runs last, the leaves are evaluated first.', { b: '#et-s1 > h3:nth-of-type(5) + .diagram' }],
      ['Read the tip: work from the bottom, because the deepest operators run first.', { b: '#et-s1 .box.tip' }],
      ['Compilers, calculators and spreadsheets all use expression trees.', { b: '#et-s1 > h3:nth-of-type(6) + ul' }]
    ],

    'et-s2': [
      ['The same expression can be written in three ways. They differ only in where the operator goes.', { wt: 'Three notations ✍️' }],
      ['Infix puts the operator between its operands. It needs precedence rules and brackets.', { b: '#et-s2 > h3:nth-of-type(1) + p + .tbl-wrap' }],
      ['Prefix puts the operator before its operands, and postfix puts it after.', { u: '#et-s2 > h3:nth-of-type(2)' }, { u: '#et-s2 > h3:nth-of-type(3)' }],
      ['Here is one tree printed in all three notations.', { b: '#et-s2 > h3:nth-of-type(4) + p + .code-wrap + .out-label + pre.out' }],
      ['This table sums it up, including which traversal produces each notation.', { b: '#et-s2 > h3:nth-of-type(4) ~ .tbl-wrap' }],
      'Think of how people give directions. One says turn left at the temple; another says at the temple, turn left. Same journey, different order of words.',
      ['Here is the quick test to identify a notation: look at the first and the last token.', { b: '#et-s2 .box.warn' }, { w: 'starts with operator: prefix · ends with operator: postfix' }],
      ['Now try the activity at the bottom.', { b: '#et-s2 [data-act="nota"] .t-match' }]
    ],

    'et-s3': [
      ['How do we build an expression tree? The easiest start is postfix, with a stack.', { wt: 'Building the tree 🏗️' }],
      ['Read the algorithm. Operands are pushed as leaves. An operator pops two trees and joins them.', { b: '#et-s3 > h3:nth-of-type(1) + .box.def' }],
      ['The first pop becomes the right child, and the second pop the left child.', { w: 'postfix: first pop = RIGHT child' }],
      'It is like stacking tiffin boxes. The box you put on last is the one you lift off first.',
      ['Here is the same dry run, as pictures. Follow the stack step by step.', { b: '#et-s3 .dgrid' }],
      ['From prefix, scan right to left. Now the first pop is the left child.', { b: '#et-s3 > h3:nth-of-type(2) + p' }],
      ['From infix, first convert to postfix with the shunting yard algorithm, then build.', { b: '#et-s3 > h3:nth-of-type(3) + p + .box.def' }],
      ['This output shows how precedence and brackets change the result.', { b: '#et-s3 > h4:nth-of-type(1) + .code-wrap + .out-label + pre.out' }],
      ['Now try the prediction activity at the bottom. Draw the stack on paper.', { b: '#et-s3 [data-act="build"] .t-stepper' }]
    ],

    'et-s4': [
      ['Visiting the nodes of the tree in different orders gives the three notations.', { wt: 'Traverse and evaluate 🚶' }],
      ['The red numbers show the order in which each traversal visits the nodes.', { b: '#et-s4 .dgrid' }],
      ['Inorder gives infix, preorder gives prefix, and postorder gives postfix.', { b: '#et-s4 > p + .dgrid + .tbl-wrap' }, { w: 'in → infix · pre → prefix · post → postfix' }],
      ['Read this warning: plain inorder loses the brackets, so we add them around every operator node.', { b: '#et-s4 .box.warn' }],
      ['Evaluating a tree is simple. A leaf returns its value; an operator evaluates both children, then applies itself.', { b: '#et-s4 > h3:nth-of-type(1) + .box.def' }],
      'It is like a school exam result. The class teacher can only add up the total after every subject teacher has given their marks.',
      ['Here, the red note beside each node is its computed value.', { b: '#et-s4 .diagram' }],
      ['The table shows the same evaluation, step by step.', { b: '#et-s4 > h3:nth-of-type(1) ~ .tbl-wrap' }],
      ['Now try the prediction activity at the bottom.', { b: '#et-s4 [data-act="eval"] .t-stepper' }]
    ],

    'et-s5': [
      ['Now let us see expression trees in Python. The code is split into eight tabs.', { wt: 'Expression trees in Python 🐍' }, { b: '#et-s5 .tabs' }],
      ['Tab one is the node: a value and two links, just like any binary tree node.', { tab: '#et-s5 .tab-btn[data-pane="et-c1"]' }, { b: '#et-c1 .code-wrap' }],
      ['Tab two builds a tree from postfix, using a stack, exactly like the algorithm.', { tab: '#et-s5 .tab-btn[data-pane="et-c2"]' }, { b: '#et-c2 > p' }],
      ['Tab six evaluates the tree with postorder recursion.', { tab: '#et-s5 .tab-btn[data-pane="et-c6"]' }, { b: '#et-c6 > p' }],
      ['Tab seven shows how the code reports invalid input, instead of crashing.', { tab: '#et-s5 .tab-btn[data-pane="et-c7"]' }, { b: '#et-c7 > p' }],
      ['Now try the expression tree lab. Type an expression, choose its notation, and press Build tree.', { tab: '#et-s5 .tab-btn[data-pane="et-c1"]' }, { c: '#et-lab-go' }],
      ['The lab draws the tree, and shows all three notations and the value.', { b: '#et-s5 .lab' }]
    ],

    'et-s6': [
      ['Expression trees are used wherever a computer must understand a formula.', { wt: 'Uses and cost 🌍' }, { b: '#et-s6 .grid3' }],
      'Compilers turn your Python program into a tree before running it. Spreadsheets turn every formula into a tree.',
      ['How fast is it all? Building, converting, traversing and evaluating are all O of n.', { b: '#et-s6 .tbl-wrap' }],
      ['The recursion depth equals the height of the tree. A long chain like one plus two plus three, and so on, is the worst case.', { b: '#et-s6 > .tbl-wrap + p' }],
      'That brings us to the end of part one. Next, part two: Huffman coding.'
    ],

    'et-s7': [
      ['Huffman coding is a lossless compression method. Frequent characters get short codes, rare ones get long codes.', { wt: 'Huffman coding 📦' }, { b: '#et-s7 .box.def' }],
      ['Morse code uses the same idea: the common letter E is a single dot.', { b: '#et-s7 > h3:nth-of-type(1) + p' }],
      ['Normally every character takes eight bits. With smart codes, the same text needs far fewer.', { b: '#et-s7 > h3:nth-of-type(2) + p' }],
      ['Lossless means the original can be rebuilt exactly, every character.', { h: '#et-s7 > h3:nth-of-type(3) + ul li:nth-child(1)' }],
      ['This table explains the key words. Look especially at prefix-free.', { b: '#et-s7 .tbl-wrap' }],
      ['A prefix-free code means no code is the beginning of another, so a string of bits can only be read one way.', { b: '#et-s7 .box.tip' }],
      'It is like phone numbers. If one friend’s number were the start of another friend’s number, the phone would not know when you have finished dialling.'
    ],

    'et-s8': [
      ['Here is how a Huffman tree is built.', { wt: 'Building the Huffman tree 🌲' }, { b: '#et-s8 > h3:nth-of-type(1) + ol' }],
      'Count the frequencies, put every character in a min priority queue, and keep merging the two smallest.',
      ['Each merge makes a parent whose frequency is the sum of its two children.', { h: '#et-s8 > h3:nth-of-type(1) + ol li:nth-child(5)' }],
      ['The worked example uses this text. Here is its frequency table.', { b: '#et-s8 > h4:nth-of-type(1) ~ .tbl-wrap' }],
      ['Watch the queue shrink, step by step, as nodes are merged.', { b: '#et-s8 .dgrid' }],
      'It is like a knockout tournament where the two weakest teams always play first, and their combined team goes back in.',
      ['And here is the final tree. Left edges are zero, right edges are one.', { b: '#et-s8 > h4:nth-of-type(4) + .diagram' }],
      ['Read this note about ties: different choices give different codes, but the same total length.', { b: '#et-s8 .box.warn' }],
      ['Now try the prediction activity at the bottom, with a new word.', { b: '#et-s8 [data-act="huff"] .t-stepper' }]
    ],

    'et-s9': [
      ['Once the tree is built, the codes come from the paths.', { wt: 'Codes, encoding, decoding 🔐' }],
      ['Start at the root. Going left adds a zero, going right adds a one. At a leaf, you have that character’s code.', { b: '#et-s9 > h3:nth-of-type(1) + p' }],
      ['This table shows each code and the total: twenty nine bits.', { b: '#et-s9 > h3:nth-of-type(1) ~ .tbl-wrap' }],
      ['The codes are prefix-free because characters live only on leaves.', { b: '#et-s9 .box.tip' }],
      ['Encoding simply replaces each character by its code.', { b: '#et-s9 > h3:nth-of-type(2) + p' }],
      ['Decoding walks the tree: zero means left, one means right. At a leaf, output the character and go back to the root.', { b: '#et-s9 > h3:nth-of-type(3) + p' }],
      'It is like following directions in a building: left, right, right, and you reach a room. Then you return to the entrance for the next room.',
      ['This walk-through shows the first few characters being decoded.', { b: '#et-s9 > h4:nth-of-type(1) + .tbl-wrap' }],
      ['Now try the prediction activity at the bottom. Use the code table.', { b: '#et-s9 [data-act="codes"] .t-stepper' }]
    ],

    'et-s10': [
      ['Now Huffman coding in Python, piece by piece.', { wt: 'Huffman in Python 🐍' }],
      ['Each node stores a character, a frequency and two children.', { b: '#et-s10 > h3:nth-of-type(1) + p + .code-wrap' }],
      ['Python’s heapq module is a min heap. It gives the two smallest frequencies quickly.', { b: '#et-s10 > h3:nth-of-type(2) + p' }],
      ['Code generation is a short recursive walk, and decoding walks the tree bit by bit.', { b: '#et-s10 > h3:nth-of-type(3) + p' }],
      ['The edge cases matter: an empty text, or a text with only one character.', { b: '#et-s10 > h3:nth-of-type(6) + p' }],
      ['Now try the Huffman lab. Type any text, up to forty characters, and press Build Huffman tree.', { c: '#hf-go' }],
      ['You get the tree, the code table and the encoded bits. You can even decode a bit string with the same tree.', { b: '#et-s10 .lab' }]
    ],

    'et-s11': [
      ['Huffman coding is a greedy algorithm: at every step it takes the choice that looks best right now, and never undoes it.', { wt: 'Greedy, uses, cost 🏃' }, { b: '#et-s11 .box.def' }],
      ['Its choice is to merge the two smallest frequencies. The rarest characters end up deepest, with the longest codes.', { b: '#et-s11 > .box.def + p' }],
      ['Merging the largest instead gives a much longer encoding, as this output shows.', { b: '#et-s11 > p + .code-wrap + .out-label + pre.out' }],
      ['Why is the greedy choice always safe? The exchange argument proves it.', { b: '#et-s11 > h4:nth-of-type(1) + ul' }],
      ['Huffman coding is used inside ZIP, PNG, JPEG and MP3, usually as one step of a bigger method.', { b: '#et-s11 .grid3' }],
      ['The complexity table: building the tree costs O of k log k, for k different characters.', { b: '#et-s11 > h3:nth-of-type(3) + p + .tbl-wrap' }],
      ['And finally, the advantages and disadvantages.', { b: '#et-s11 > h3:nth-of-type(4) + .tbl-wrap' }]
    ],

    'et-s12': [
      ['Let us compare the two trees side by side.', { wt: 'Compare and avoid mistakes ⚖️' }, { b: '#et-s12 > h3:nth-of-type(1) + .tbl-wrap' }],
      'Both are full binary trees built from the bottom up. One is built from the structure of a formula; the other from frequencies.',
      ['Now nine common mistakes, each with wrong and right code. The second one costs the most marks: swapping left and right operands.', { b: '#et-s12 > h3:nth-of-type(2) + .op + .op' }],
      ['In Huffman’s algorithm, always merge the two smallest. Merging the largest gives a longer code.', { b: '#et-s12 > h3:nth-of-type(2) + .op + .op + .op + .op + .op + .op' }],
      ['Finally, fifteen interview questions. Try to answer each one aloud before you open it.', { b: '#et-s12 > h3:nth-of-type(3)' }],
      'If you can answer all fifteen, you are ready for any viva or interview on this topic.'
    ],

    'et-s13': [
      ['This slide is for practice, like the exercises at the end of a textbook chapter.', { wt: 'Practice time ✍️' }],
      ['There are ten problems, from beginner to advanced. Try each one before you open the solutions.', { b: '#et-s13 > h3:nth-of-type(1) + p' }],
      ['Each problem shows an example input and the expected output, with a hint if you get stuck.', { b: '#et-s13 .exer' }],
      ['The solutions are below. Open them only after you have tried.', { u: '#et-s13 > h3:nth-of-type(2)' }],
      ['The frequently asked questions are a quick revision.', { u: '#et-s13 > h3:nth-of-type(3)' }],
      ['Read the key takeaways. They are a perfect summary of the whole lesson.', { b: '#et-s13 .box.tip' }],
      ['When you are ready, go to the final quiz with this button, or simply press Next.', { c: '#et-s13 [data-go="et-quiz"]' }]
    ],

    'et-quiz': [
      ['Welcome to the final quiz. There are ten questions, and you need seven correct answers to pass.', { u: '#et-quiz .t-eyebrow' }],
      ['Before you start, let us quickly revise the main ideas, without giving away any answers.', { wt: 'Quick revision 📝' }],
      ['In an expression tree, operands are leaves and operators are internal nodes.', { w: 'operands = leaves' }],
      ['Each traversal gives one notation.', { w: 'pre → prefix · in → infix · post → postfix' }],
      ['In Huffman coding, always merge the two smallest frequencies.', { w: 'merge the two SMALLEST' }],
      ['And when decoding, zero means left and one means right.', { w: '0 = left · 1 = right' }],
      ['Read every question slowly.', { u: '#et-quiz .t-q:nth-child(1) .t-q-t' }],
      ['Choose one answer for each question, then press Submit answers at the bottom.', { c: '#et-quiz .t-quiz-submit' }],
      'After you submit, you will see the correct answer and a short explanation for every question.',
      'If you do not pass the first time, do not worry. Review the slides it suggests, and try again. All the best!'
    ],

    'et-apply': [
      ['Let us finish at a weather station that sends alerts to farmers.', { wt: 'Huffman in the field 🌧️' }],
      ['A Huffman tree, built from old alerts, gave these codes. Common characters got two bits; rarer ones three.', { h: '#et-apply-code', line: 1 }],
      ['The message is rain, rain.', { h: '#et-apply-code', line: 2 }],
      ['Each character is replaced by its code, and the bits are joined.', { h: '#et-apply-code', line: 3 }, { n: 'compare 21 with 72!', at: '#et-apply-code', p: 'tr' }],
      ['The output shows the bits, their count, and the count with eight bits per character.', { b: '#et-apply pre.out' }],
      ['Now answer the questions below. Keep the code table in front of you.', { b: '#et-apply .t-match' }],
      'Choose all the answers first, then press Check my answers. If something is wrong, read the hint and try again.',
      ['Finally, read the big idea and the key takeaways. They are a perfect summary for your revision notes.', { b: '#et-apply .box.exam' }],
      'Well done for finishing this lesson, and Module three. Next time you unzip a file, remember: a Huffman tree is working inside!'
    ]
  }
};
