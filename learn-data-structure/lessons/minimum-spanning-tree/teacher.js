/* ==========================================================================
   LESSON DATA: Minimum Spanning Trees
   Read by assets/teacher/teacher.js. Contains this lesson's slide list,
   learning goals, activities, final quiz and teacher explanations.
   Format: see assets/teacher/README.md
   ========================================================================== */
(window.IDN_TEACH = window.IDN_TEACH || {}).lesson = {
  root: 'dsa-ms',

  /* ---------- slides, in order ---------- */
  slides: [
    { id: 'ms-home',  label: 'Home',            badge: '⌂' },
    { id: 'ms-warm',  label: 'Warm-up',         badge: '★', task: 'warm' },
    { id: 'ms-goals', label: 'Goals',           badge: '🎯' },
    { id: 'ms-s1',    label: 'What is it',      task: 'tree' },
    { id: 'ms-s2',    label: 'Concepts & lab',  task: 'rules' },
    { id: 'ms-s3',    label: 'Prim & Kruskal',  task: 'kru' },
    { id: 'ms-s4',    label: 'Complexity' },
    { id: 'ms-s5',    label: 'Prim vs Kruskal', task: 'pick' },
    { id: 'ms-s6',    label: 'Special cases',   task: 'case' },
    { id: 'ms-s7',    label: 'Python' },
    { id: 'ms-s8',    label: 'Practice' },
    { id: 'ms-quiz',  label: 'Quiz',            badge: '✓', task: 'quiz' },
    { id: 'ms-apply', label: 'Use it',          badge: '→', task: 'apply' }
  ],

  /* ---------- learning goals (tick when the matching activity is done) ---------- */
  goals: [
    { act: 'tree',  t: 'Describe a <b>spanning tree</b> and a <b>minimum spanning tree</b>.', sub: 'Ticks when you make all 5 predictions on the “What is it” slide.' },
    { act: 'rules', t: 'Explain the <b>cut property</b> and the <b>cycle property</b>.', sub: 'Ticks when you sort all 6 statements on the “Concepts & lab” slide.' },
    { act: 'kru',   t: 'Trace <b>Kruskal’s</b> and <b>Prim’s</b> algorithms by hand.', sub: 'Ticks when you make all 5 predictions on the “Prim & Kruskal” slide.' },
    { act: 'pick',  t: 'Tell <b>Prim’s</b> and <b>Kruskal’s</b> apart, and choose one.', sub: 'Ticks when you sort all 6 statements on the “Prim vs Kruskal” slide.' },
    { act: 'case',  t: 'Handle the <b>special cases</b>: ties, negative weights, directed and disconnected graphs.', sub: 'Ticks when you sort all 6 cases on the “Special cases” slide.' }
  ],

  doneText: '🏁 Lesson complete! You have finished every activity on minimum spanning trees. Well done!',

  /* ---------- activities ---------- */
  activities: {

    warm: {
      type: 'warmup', tag: 'Think', title: 'How should the pipes be laid?',
      gateMsg: 'Find the best plan to continue',
      q: 'Which plan should the panchayat choose?',
      options: [
        { t: 'Lay a pipe directly between every pair of villages', ok: false,
          why: 'That connects everyone, but it pays for many pipes that are never needed. Water can already flow through the other villages.' },
        { t: 'Connect every village using the cheapest set of pipes, with no loops', ok: true,
          why: 'Correct! Every village is reached, and no rupee is wasted on a second route. That cheapest loop-free network is a minimum spanning tree.' },
        { t: 'Connect only the two biggest villages', ok: false,
          why: 'Cheap, but two villages would get no water at all. Every village must be connected.' }
      ]
    },

    tree: {
      type: 'predict', tag: 'Predict', title: 'Spanning tree facts',
      intro: 'Use the definitions and properties on this slide.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['a connected graph with V = 6 vertices'],
          q: 'How many edges does any spanning tree of it have?', options: ['5', '6', '15'], a: 0,
          out: ['V − 1 = 6 − 1 = 5 edges'],
          why: 'A tree on V vertices always has V − 1 edges.' },
        { prompt: ['a spanning tree', 'add one more edge of the graph'],
          q: 'What happens?', options: ['Nothing', 'Exactly one cycle appears', 'The tree splits'], a: 1,
          out: ['the new edge joins two vertices that were already connected  →  one cycle'],
          why: 'A tree already has a path between every pair.' },
        { prompt: ['a spanning tree', 'remove one of its edges'],
          q: 'What happens?', options: ['A cycle appears', 'It splits into two parts', 'Nothing'], a: 1,
          out: ['every edge of a tree is a bridge  →  two parts'],
          why: 'A tree has no spare edges.' },
        { prompt: ['complete graph K4 (4 vertices, every pair joined)', 'Cayley: n^(n − 2) spanning trees'],
          q: 'How many spanning trees does K4 have?', options: ['4', '12', '16'], a: 2,
          out: ['4^(4 − 2) = 4² = 16'],
          why: 'The number grows explosively, which is why we never try them all.' },
        { prompt: ['every edge weight is different'],
          q: 'How many different MSTs can the graph have?', options: ['Exactly one', 'Possibly several'], a: 0,
          out: ['distinct weights  →  the MST is unique'],
          why: 'Ties are the only way to get several MSTs.' }
      ]
    },

    rules: {
      type: 'match', tag: 'Practice', title: 'Cut property or cycle property?',
      intro: 'Each statement belongs to one of the two rules behind every MST algorithm.',
      gateMsg: 'Sort all 6 statements to continue',
      options: ['Cut property', 'Cycle property'], placeholder: 'Choose…',
      doneText: 'All 6 correct! The cut property says which edges are safe to add; the cycle property says which edges are safe to throw away.',
      items: [
        { v: 'The lightest edge crossing a cut belongs to some MST', a: 'Cut property',
          why: 'That is the cut property itself.', hint: 'Which rule talks about crossing edges?' },
        { v: 'The heaviest edge on a cycle is not in any MST', a: 'Cycle property',
          why: 'Removing it keeps everything connected and costs less.', hint: 'Which rule talks about cycles?' },
        { v: 'Prim’s algorithm relies on it: S is the tree built so far', a: 'Cut property',
          why: 'Prim’s always adds the lightest edge leaving its tree.', hint: 'Prim’s splits vertices into “in the tree” and “not yet”.' },
        { v: 'Kruskal’s rejects an edge that would close a loop', a: 'Cycle property',
          why: 'That edge is the heaviest on the loop it would make.', hint: 'Why is a loop-closing edge safe to skip?' },
        { v: 'It splits the vertices into two groups, S and V − S', a: 'Cut property',
          why: 'That split is called a cut.', hint: 'What is a cut?' },
        { v: 'Removing the costliest road from a ring road keeps every town connected', a: 'Cycle property',
          why: 'The rest of the ring still connects everyone.', hint: 'A ring road is a cycle.' }
      ]
    },

    kru: {
      type: 'predict', tag: 'Predict', title: 'Trace Kruskal’s and Prim’s',
      intro: 'Edges: A–B 4, A–C 1, B–C 2, B–D 5, C–D 8, D–E 3.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['Kruskal’s: sort the edges by weight'],
          q: 'Which edge is accepted first?', options: ['A–B', 'A–C', 'D–E'], a: 1,
          out: ['sorted: A–C 1, B–C 2, D–E 3, A–B 4, B–D 5, C–D 8', 'accept A–C'],
          why: 'Kruskal’s always starts with the lightest edge.' },
        { prompt: ['accepted so far: A–C, B–C, D–E', 'next edge: A–B (4)'],
          q: 'What happens to A–B?', options: ['Accepted', 'Rejected: A and B are already in the same tree'], a: 1,
          out: ['A–C–B already connects A and B  →  A–B would close a cycle'],
          why: 'Union–Find sees that A and B have the same root.' },
        { prompt: [['# keep going until V − 1 = 4 edges', 'c']],
          q: 'What is the total weight of the MST?', options: ['10', '11', '14'], a: 1,
          out: ['A–C 1 + B–C 2 + D–E 3 + B–D 5 = 11'],
          why: 'B–D joins the two trees {A, B, C} and {D, E}.' },
        { prompt: ['Prim’s from A: the tree is {A}', 'then A–C (1) is added'],
          q: 'Which edge does Prim’s add next?', options: ['D–E (3)', 'B–C (2)', 'A–B (4)'], a: 1,
          out: ['edges leaving {A, C}: B–C 2, A–B 4, C–D 8  →  B–C'],
          why: 'Prim’s may only use edges that touch its tree; D–E is not one of them yet.' },
        { prompt: [['# Kruskal’s again', 'c']],
          q: 'How many edges does Kruskal’s look at before it has 4?', options: ['4', '5', '6'], a: 1,
          out: ['A–C ✔, B–C ✔, D–E ✔, A–B ✘, B–D ✔  →  5 examined', 'C–D is never needed'],
          why: 'It stops as soon as V − 1 edges are accepted.' }
      ]
    },

    pick: {
      type: 'match', tag: 'Practice', title: 'Prim’s or Kruskal’s?',
      intro: 'Each statement describes one of the two algorithms.',
      gateMsg: 'Sort all 6 statements to continue',
      options: ['Prim’s', 'Kruskal’s'], placeholder: 'Choose…',
      doneText: 'All 6 correct! Prim’s grows one tree like a plant; Kruskal’s is a kit of sorted edges joined without loops.',
      items: [
        { v: 'Grows one tree outward from a start vertex', a: 'Prim’s',
          why: 'Its partial result is always a single tree.', hint: 'Which one needs a start vertex?' },
        { v: 'Sorts all the edges first', a: 'Kruskal’s',
          why: 'It examines edges from lightest to heaviest.', hint: 'Which one looks at the whole edge list?' },
        { v: 'Needs Union–Find to detect cycles', a: 'Kruskal’s',
          why: 'Its edges can come from anywhere in the graph.', hint: 'Which one can pick an edge between two existing trees?' },
        { v: 'Best for dense graphs, using an adjacency matrix', a: 'Prim’s',
          why: 'The O(V²) array version needs no sorting.', hint: 'Which one has an O(V²) version?' },
        { v: 'Naturally gives a spanning forest for a disconnected graph', a: 'Kruskal’s',
          why: 'It simply never joins the separate parts.', hint: 'Which one does not start from a single vertex?' },
        { v: 'Looks almost the same as Dijkstra’s algorithm', a: 'Prim’s',
          why: 'Both grow a set from a start vertex with a priority queue.', hint: 'Which one uses a priority queue of keys?' }
      ]
    },

    case: {
      type: 'match', tag: 'Practice', title: 'What happens in each case?',
      intro: 'Choose what Prim’s and Kruskal’s do in each situation.',
      gateMsg: 'Sort all 6 cases to continue',
      options: ['Works fine', 'Several MSTs possible', 'Spanning forest only', 'Not applicable'], placeholder: 'Choose…',
      doneText: 'All 6 correct! Negative and zero weights are fine, ties give several MSTs, and directed graphs need a different algorithm.',
      items: [
        { v: 'Some edges have negative weights', a: 'Works fine',
          why: 'Only the order of the weights matters.', hint: 'Do the algorithms ever add weights along a path?' },
        { v: 'A square whose four edges all weigh 1', a: 'Several MSTs possible',
          why: 'Any 3 of the 4 edges form an MST: there are 4.', hint: 'Are the weights distinct?' },
        { v: 'The graph is directed', a: 'Not applicable',
          why: 'MSTs are defined for undirected graphs.', hint: 'Which kind of graph do these algorithms need?' },
        { v: 'Kruskal’s on a graph made of two separate parts', a: 'Spanning forest only',
          why: 'No spanning tree exists; you get one tree per part.', hint: 'Can one tree span two parts with no edge between them?' },
        { v: 'One edge has weight 0', a: 'Works fine',
          why: 'Zero is just a very cheap edge.', hint: 'Is 0 a problem for sorting?' },
        { v: 'Many edges share the same weight', a: 'Several MSTs possible',
          why: 'Tie-breaking decides which one you get; all have the same total.', hint: 'When is the MST guaranteed to be unique?' }
      ]
    },

    quiz: {
      type: 'quiz', pass: 7,
      gateMsg: 'Submit the quiz to continue',
      questions: [
        { q: 'A spanning tree of a connected graph with V vertices has how many edges?', o: ['V', 'V − 1', 'V + 1', 'E − V'], a: 1, review: 'ms-s1',
          why: 'A tree on V vertices always has exactly V − 1 edges.' },
        { q: 'Which data structure does Kruskal’s algorithm use to detect cycles efficiently?', o: ['Stack', 'Min-heap', 'Disjoint Set Union (Union–Find)', 'Hash table of visited vertices'], a: 2, review: 'ms-s3',
          why: 'Union–Find tells whether both ends of an edge are already in the same tree. “Visited” marks are not enough.' },
        { q: 'What is the time complexity of Prim’s algorithm using a binary heap and adjacency list?', o: ['O(V²)', 'O(E log V)', 'O(V³)', 'O(E + V)'], a: 1, review: 'ms-s4',
          why: 'Each heap operation costs O(log V), and there are O(E) of them.' },
        { q: 'For a very dense graph (E ≈ V²), which implementation is usually preferred?', o: ['Kruskal’s with sorting', 'Prim’s with adjacency matrix and array (O(V²))', 'Bellman–Ford', 'DFS'], a: 1, review: 'ms-s4',
          why: 'With E ≈ V², O(V²) beats O(E log E) = O(V² log V).' },
        { q: 'Prim’s and Kruskal’s algorithms both follow which design technique?', o: ['Divide and conquer', 'Dynamic programming', 'Greedy method', 'Backtracking'], a: 2, review: 'ms-s5',
          why: 'Both always take the cheapest safe edge and never undo a choice.' },
        { q: 'Can Prim’s and Kruskal’s algorithms handle negative edge weights?', o: ['No, neither can', 'Only Prim’s', 'Only Kruskal’s', 'Yes, both can'], a: 3, review: 'ms-s6',
          why: 'Only the order of the weights matters, never their sum along a path.' },
        { q: 'If all edge weights in a connected graph are distinct, then the MST is…', o: ['Unique', 'Not guaranteed to exist', 'Always a path', 'Different for Prim’s and Kruskal’s'], a: 0, review: 'ms-s2',
          why: 'Distinct weights leave no ties, so there is exactly one MST.' },
        { q: 'Which statement is TRUE while the algorithms are running?', o: ['Kruskal’s partial result is always connected', 'Prim’s partial result is always a single tree; Kruskal’s may be a forest', 'Both always keep a forest of many trees', 'Prim’s must sort all edges first'], a: 1, review: 'ms-s5',
          why: 'Prim’s grows one tree; Kruskal’s merges a forest of small trees.' },
        { q: 'In which order does Kruskal’s algorithm examine the edges?', o: ['Decreasing weight', 'Increasing weight', 'The order they were given', 'Breadth first'], a: 1, review: 'ms-s3',
          why: 'It sorts the edges and starts with the lightest.' },
        { q: 'In Prim’s algorithm, key[v] stores:', o: ['The distance from the start vertex', 'The number of neighbours of v', 'The weight of the cheapest edge joining v to the tree so far', 'The rank of v in Union–Find'], a: 2, review: 'ms-s3',
          why: 'Unlike Dijkstra’s dist[v], it is the weight of one edge, not a whole path.' }
      ]
    },

    apply: {
      type: 'match', mode: 'check', tag: 'Your turn', title: 'The campus fibre network',
      intro: 'Use the code and its output. Draw the five buildings and the cables on paper.',
      gateMsg: 'Answer every question correctly to finish',
      placeholder: 'Choose…', checkLabel: 'Check my answers',
      doneText: 'Perfect! Sorted edges plus Union–Find give the cheapest network, with exactly V − 1 cables and no loops.',
      items: [
        { v: 'Which algorithm does this code use?', label: 'Algorithm',
          options: ['Prim’s', 'Kruskal’s'], a: 'Kruskal’s',
          why: 'It sorts the edges and uses Union–Find.', hint: 'Look at sorted(edges) and find().' },
        { v: 'What is the total cost of the network?', label: 'Total cost',
          options: ['10', '12', '15'], a: '12',
          why: '1 + 2 + 3 + 6.', hint: 'Look at the output.' },
        { v: 'How many cables are laid?', label: 'Cables',
          options: ['4', '5', '7'], a: '4',
          why: '5 buildings need V − 1 = 4 cables.', hint: 'Count the chosen pairs.' },
        { v: 'Which is the first cable to be rejected?', label: 'First rejected',
          options: ['Library–Admin (4)', 'Admin–Lab (5)', 'Hostel–Canteen (7)'], a: 'Library–Admin (4)',
          why: 'Library and Admin are already joined through Hostel.', hint: 'Which is the first edge whose two ends share a root?' },
        { v: 'Why is it rejected?', label: 'Reason',
          options: ['It would form a cycle', 'It is too expensive', 'It connects a building twice to the Canteen'], a: 'It would form a cycle',
          why: 'Its ends are already in the same tree.', hint: 'What does ru == rv mean?' },
        { v: 'Is this MST the only one possible?', label: 'Unique?',
          options: ['Yes', 'No'], a: 'Yes',
          why: 'All the costs are different, so there are no ties.', hint: 'When is the MST unique?' }
      ]
    }
  },

  /* ---------- teacher explanations ----------
     A sentence is a plain string, or ["sentence", action, action, …].
     Never give away quiz or practice answers here: clues only. */
  explain: {
    'ms-home': [
      ['Hello, and welcome to this lesson on minimum spanning trees.', { wt: 'Today: MINIMUM SPANNING TREES 🌲' }],
      'Shortest-path algorithms care about getting from one place to another. Here the question is different: how do we connect every place, as cheaply as possible?',
      ['The answer is a minimum spanning tree, and two classic greedy algorithms find it: Prim’s and Kruskal’s.', { w: 'connect everything · cheapest · no cycles' }],
      ['In this lesson you will build graphs in a lab, and watch both algorithms in a visualiser.', { b: '#ms-home .ov-grid' }],
      ['The comparison slide shows when to use which, a very common exam question.', { c: '#ms-home .ov[data-go="ms-s5"]' }],
      ['At the end there is a short scored quiz. You need seven out of ten to pass.', { c: '#ms-home .ov[data-go="ms-quiz"]' }],
      'On every slide, press Listen to hear me explain it, and watch the marks I draw on the screen.',
      'Let us start with a quick warm-up. Press Next.'
    ],

    'ms-warm': [
      ['Here is a small puzzle from a village panchayat.', { wt: 'Warm-up 🧠' }],
      'Four villages need water from one new tank. Pipes can only run along certain paths, each with its own cost.',
      ['Every village must be connected, and the budget is small.', { b: '#ms-warm .grid2' }],
      'Water flows on through other villages, so a village does not need its own pipe to the tank.',
      ['Choose your answer below. This question is not scored, so take your time, and read the feedback for every option you try.', { b: '#ms-warm .t-opts' }]
    ],

    'ms-goals': [
      ['Let us see what you will be able to do by the end of this lesson.', { wt: 'Your goals 🎯' }],
      ['First, you will describe a spanning tree and a minimum spanning tree.', { h: '#ms-goals .t-goal:nth-child(1)' }],
      ['Spanning means reaching every vertex, like a cable network that reaches every building.', { keep: 1 }, { n: 'spanning = reaches every vertex', at: '#ms-goals .t-goal:nth-child(1)', p: 'tr' }],
      ['Second, you will explain the two rules behind every MST algorithm.', { h: '#ms-goals .t-goal:nth-child(2)' }],
      ['Third, you will trace Prim’s and Kruskal’s algorithms by hand.', { h: '#ms-goals .t-goal:nth-child(3)' }],
      ['Fourth and fifth, you will choose between them, and handle the special cases.', { h: '#ms-goals .t-goal:nth-child(4)' }, { h: '#ms-goals .t-goal:nth-child(5)' }],
      ['Each goal gets a tick when you finish its activity. Let us begin.', { c: '#ms-goals .t-goal:nth-child(1) .t-tick' }, { n: 'gets a tick ✓', at: '#ms-goals .t-goal:nth-child(1) .t-tick', p: 'right' }]
    ],

    'ms-s1': [
      ['A company must connect six office buildings with fibre cable, as cheaply as possible.', { wt: 'What is an MST? 🌲' }, { u: '#ms-s1 > .sec-head ~ p' }],
      ['Read the definitions. A spanning tree includes every vertex, has no cycle, and has exactly V minus one edges.', { b: '#ms-s1 .ms-def' }],
      ['A minimum spanning tree is the spanning tree with the smallest total weight.', { w: 'MST = cheapest spanning tree' }],
      ['This small graph has eight different spanning trees. Here are three of them.', { b: '#ms-s1 .ms-minis' }],
      'The first one weighs the least, so it is the minimum spanning tree.',
      ['Why not just try every spanning tree? Because there are far too many: a hundred million already for ten vertices.', { b: '#ms-s1 > h3:nth-of-type(2) + p' }],
      ['MSTs are used for laying cables and pipes, for clustering data, and for designing circuits.', { b: '#ms-s1 .ms-grid' }],
      'Think of an electricity board connecting new villages: every village needs power, but no line should be wasted.',
      ['Now try the prediction activity at the bottom.', { b: '#ms-s1 [data-act="tree"] .t-stepper' }]
    ],

    'ms-s2': [
      ['First, the key words.', { wt: 'Core concepts 📖' }, { b: '#ms-s2 > h3:nth-of-type(1) + .ms-tbl-wrap' }],
      ['A cut splits the vertices into two groups, and a crossing edge has one end in each group.', { h: '#ms-s2 > h3:nth-of-type(1) + .ms-tbl-wrap tr:nth-child(5)' }, { h: '#ms-s2 > h3:nth-of-type(1) + .ms-tbl-wrap tr:nth-child(6)' }],
      ['A greedy algorithm takes the choice that looks best right now, and never undoes it.', { h: '#ms-s2 > h3:nth-of-type(1) + .ms-tbl-wrap tr:nth-child(8)' }],
      ['These properties of spanning trees are worth remembering.', { b: '#ms-s2 > h3:nth-of-type(2) + ul' }],
      ['Now the two rules behind every MST algorithm. The cut property: the lightest edge crossing any cut is safe to add.', { b: '#ms-s2 .ms-def' }],
      ['The cycle property: the heaviest edge on a cycle can always be left out.', { b: '#ms-s2 .ms-warn' }],
      'Think of a ring road around a town. If you must close one stretch to save money, close the most expensive one. Everyone can still drive round the other way.',
      ['Try the lab. Load a preset, and tick Highlight the MST.', { c: '#ms-lab-preset' }, { c: '#ms-lab-showmst' }],
      ['Then try the activity at the bottom.', { b: '#ms-s2 [data-act="rules"] .t-match' }]
    ],

    'ms-s3': [
      ['Both algorithms are greedy, but they look at edges in different ways.', { wt: 'Prim’s and Kruskal’s ⚙️' }, { b: '#ms-s3 > p + .ms-vs' }],
      ['Prim’s grows one tree from a start vertex. Each step adds the cheapest edge from the tree to a new vertex.', { b: '#ms-s3 > h3:nth-of-type(1) ~ .ms-pseudo' }],
      ['Here is the worked example graph.', { b: '#ms-ex-graph' }],
      ['This table shows the keys after each step. Notice that Prim’s takes the edge of weight seven before the edge of weight one, because it can only use edges touching its tree.', { b: '#ms-ex-graph + p + p + .ms-tbl-wrap' }],
      ['Kruskal’s sorts all the edges, then adds each one unless it would close a cycle.', { b: '#ms-s3 > h3:nth-of-type(2) ~ .ms-pseudo' }],
      ['To check for a cycle quickly, Kruskal’s uses a Disjoint Set Union, also called Union–Find.', { b: '#ms-s3 > h4:nth-of-type(6) + p + ul' }],
      'It is like knowing which family each person belongs to. If two people already have the same head of family, joining them again would make a loop.',
      ['Here is Kruskal’s on the same graph. The weights are distinct, so it finds the same tree as Prim’s.', { b: '#ms-s3 > h4:nth-of-type(7) + p + .ms-tbl-wrap' }],
      ['Now try the visualiser. Choose an algorithm, and press Step.', { c: '#ms-viz-algo' }, { c: '#ms-viz-step' }],
      ['Then try the prediction activity at the bottom.', { b: '#ms-s3 [data-act="kru"] .t-stepper' }]
    ],

    'ms-s4': [
      ['How fast are they? Prim’s depends on how it finds the smallest key.', { wt: 'Complexity ⏱️' }, { b: '#ms-s4 > h3:nth-of-type(1) + p + .ms-tbl-wrap' }],
      ['With a matrix and a plain array, Prim’s takes O of V squared, which suits dense graphs.', { h: '#ms-s4 > h3:nth-of-type(1) + p + .ms-tbl-wrap tr:nth-child(2)' }],
      ['With an adjacency list and a binary heap, it takes O of E log V, which suits sparse graphs.', { h: '#ms-s4 > h3:nth-of-type(1) + p + .ms-tbl-wrap tr:nth-child(3)' }],
      ['For Kruskal’s, sorting the edges is the main cost.', { b: '#ms-s4 .ms-formula' }],
      ['This table gives the best, average and worst cases.', { b: '#ms-s4 > h3:nth-of-type(3) + .ms-tbl-wrap' }],
      ['Prim’s looks almost the same as Dijkstra’s. The only difference is the value stored for each vertex.', { b: '#ms-s4 > h3:nth-of-type(4) + p + .ms-tbl-wrap' }],
      'Prim’s stores the weight of one edge. Dijkstra stores the length of a whole path.'
    ],

    'ms-s5': [
      ['Here is the point-by-point comparison: a favourite exam question.', { wt: 'Prim’s vs Kruskal’s ⚖️' }, { b: '#ms-s5 > h3:nth-of-type(1) + .ms-tbl-wrap' }],
      ['Prim’s is vertex-based and needs a start vertex. Kruskal’s is edge-based.', { h: '#ms-s5 > h3:nth-of-type(1) + .ms-tbl-wrap tr:nth-child(2)' }],
      ['Prim’s never needs a cycle check; Kruskal’s checks every edge with Union–Find.', { h: '#ms-s5 > h3:nth-of-type(1) + .ms-tbl-wrap tr:nth-child(7)' }],
      ['Prim’s suits dense graphs; Kruskal’s suits sparse graphs.', { h: '#ms-s5 > h3:nth-of-type(1) + .ms-tbl-wrap tr:nth-child(11)' }],
      ['On the worked example, they pick the same five edges, in a different order.', { b: '#ms-s5 > h3:nth-of-type(3) + p + .ms-vs' }],
      ['Use this tool: change the number of vertices and the density, and see which method needs fewer steps.', { c: '#ms-ch-v' }, { b: '#ms-ch-bars' }],
      ['And here is a memory trick: Prim’s is a plant, Kruskal’s is a kit.', { b: '#ms-s5 .ms-tip' }],
      ['Now try the activity at the bottom.', { b: '#ms-s5 [data-act="pick"] .t-match' }]
    ],

    'ms-s6': [
      ['Some special cases.', { wt: 'Special cases ⚠️' }, { b: '#ms-s6 > h3:nth-of-type(1) + .ms-tbl-wrap' }],
      ['A disconnected graph has no spanning tree. Kruskal’s gives a spanning forest instead.', { h: '#ms-s6 > h3:nth-of-type(1) + .ms-tbl-wrap tr:nth-child(2)' }],
      ['Negative and zero weights are perfectly fine, unlike in Dijkstra.', { h: '#ms-s6 > h3:nth-of-type(1) + .ms-tbl-wrap tr:nth-child(4)' }],
      ['Directed graphs need a different algorithm altogether.', { h: '#ms-s6 > h3:nth-of-type(1) + .ms-tbl-wrap tr:nth-child(5)' }],
      ['Now the mistakes. The first one is very common: using visited marks instead of Union–Find in Kruskal’s.', { b: '#ms-s6 > h3:nth-of-type(3) + .ms-box' }],
      'Two people can both be invited to a wedding, yet belong to different families. Visited is not the same as connected.',
      ['And remember: an MST is not a shortest-path tree. This triangle shows the difference.', { b: '#ms-s6 > h3:nth-of-type(4) + .ms-two' }],
      ['Read the exam points before the quiz.', { b: '#ms-s6 .ms-exam' }],
      ['Then try the activity at the bottom.', { b: '#ms-s6 [data-act="case"] .t-match' }]
    ],

    'ms-s7': [
      ['Now the algorithms in Python. There are four programs.', { wt: 'MST in Python 🐍' }, { b: '#ms-s7 .ms-tabs' }],
      ['Program one is Prim’s with a min-heap.', { b: '#ms-p1 .ms-code pre' }],
      ['The heap always gives the cheapest edge leaving the tree. Stale entries, for vertices already in the tree, are skipped.', { h: '#ms-p1 .ms-code pre', line: [14, 18] }],
      ['New edges from the added vertex are pushed onto the heap.', { h: '#ms-p1 .ms-code pre', line: [23, 24] }],
      ['Program three is Kruskal’s, with path compression and union by rank.', { tab: '#ms-s7 .ms-tab[data-pane="ms-p3"]' }, { c: '#ms-s7 .ms-tab[data-pane="ms-p3"]' }],
      ['Program four runs both on the same graph, and builds a spanning forest for a disconnected graph.', { tab: '#ms-s7 .ms-tab[data-pane="ms-p4"]' }, { c: '#ms-s7 .ms-tab[data-pane="ms-p4"]' }],
      ['Use the copy button to paste a program into your own editor, and run it.', { tab: '#ms-s7 .ms-tab[data-pane="ms-p1"]' }, { c: '#ms-p1 .ms-copy' }]
    ],

    'ms-s8': [
      ['This slide is for practice. Try each question yourself before you open the answer.', { wt: 'Practice ✍️' }],
      ['The conceptual questions are favourites in exams. Answer them aloud.', { b: '#ms-s8 > details' }],
      ['In the trace question, write the sorted edge list first, then mark each edge accepted or rejected.', { b: '#ms-trace-graph' }],
      ['In the output question, remember that Python sorts tuples by their first element.', { b: '#ms-s8 > h3:nth-of-type(3) + .ms-code' }],
      ['In the diagram question, check each subgraph: all vertices, V minus one edges, and no cycle.', { b: '#ms-s8 .ms-minis' }],
      ['When you are ready, go to the final quiz with this button, or simply press Next.', { c: '#ms-s8 [data-go="ms-quiz"]' }]
    ],

    'ms-quiz': [
      ['Welcome to the final quiz. There are ten questions, and you need seven correct answers to pass.', { u: '#ms-quiz .t-eyebrow' }],
      ['Before you start, let us quickly revise the main ideas, without giving away any answers.', { wt: 'Quick revision 📝' }],
      ['A spanning tree has V minus one edges and no cycle.', { w: 'V − 1 edges · no cycle' }],
      ['Prim’s grows one tree with a priority queue; Kruskal’s sorts edges and uses Union–Find.', { w: 'Prim’s = plant · Kruskal’s = kit' }],
      ['Both are greedy, both are always optimal, and both allow negative weights.', { w: 'greedy · optimal · negatives OK' }],
      ['Read every question slowly.', { u: '#ms-quiz .t-q:nth-child(1) .t-q-t' }],
      ['Choose one answer for each question, then press Submit answers at the bottom.', { c: '#ms-quiz .t-quiz-submit' }],
      'After you submit, you will see the correct answer and a short explanation for every question.',
      'If you do not pass the first time, do not worry. Review the slides it suggests, and try again. All the best!'
    ],

    'ms-apply': [
      ['Let us finish on your own campus, laying fibre cable between buildings.', { wt: 'Kruskal’s on campus 🏫' }],
      ['Each possible cable route has a cost.', { h: '#ms-apply-code', line: [1, 3] }],
      ['The find function follows parent links to the root of each building’s tree.', { h: '#ms-apply-code', line: [5, 9] }],
      ['The loop takes the cheapest cable first, and lays it only if its two ends are in different trees.', { h: '#ms-apply-code', line: [11, 15] }, { n: 'different roots → no cycle', at: '#ms-apply-code', p: 'tr' }],
      ['The output lists the cables chosen and the total cost.', { b: '#ms-apply pre.out' }],
      ['Now answer the questions below. Sort the cables on paper and trace the loop.', { b: '#ms-apply .t-match' }],
      'Choose all the answers first, then press Check my answers. If something is wrong, read the hint and try again.',
      ['Finally, read the big idea and the key takeaways. They are a perfect summary for your revision notes.', { b: '#ms-apply .box.exam' }],
      'Well done for finishing this lesson. Next time you see power lines strung between villages, think: is that a minimum spanning tree?'
    ]
  }
};
