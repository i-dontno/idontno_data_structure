/* ==========================================================================
   LESSON DATA: Floyd–Warshall
   Read by assets/teacher/teacher.js. Contains this lesson's slide list,
   learning goals, activities, final quiz and teacher explanations.
   Format: see assets/teacher/README.md
   ========================================================================== */
(window.IDN_TEACH = window.IDN_TEACH || {}).lesson = {
  root: 'dsa-fw',

  /* ---------- slides, in order ---------- */
  slides: [
    { id: 'fw-home',  label: 'Home',           badge: '⌂' },
    { id: 'fw-warm',  label: 'Warm-up',        badge: '★', task: 'warm' },
    { id: 'fw-goals', label: 'Goals',          badge: '🎯' },
    { id: 'fw-s1',    label: 'What is it',     task: 'kinds' },
    { id: 'fw-s2',    label: 'Concepts & lab', task: 'rec' },
    { id: 'fw-s3',    label: 'Visualiser',     task: 'phase' },
    { id: 'fw-s4',    label: 'Complexity',     task: 'cx' },
    { id: 'fw-s5',    label: 'Special cases',  task: 'mist' },
    { id: 'fw-s6',    label: 'Python' },
    { id: 'fw-s7',    label: 'Practice' },
    { id: 'fw-quiz',  label: 'Quiz',           badge: '✓', task: 'quiz' },
    { id: 'fw-apply', label: 'Use it',         badge: '→', task: 'apply' }
  ],

  /* ---------- learning goals (tick when the matching activity is done) ---------- */
  goals: [
    { act: 'kinds', t: 'Tell the four <b>shortest-path problems</b> apart.', sub: 'Ticks when you match all 6 tasks on the “What is it” slide.' },
    { act: 'rec',   t: 'Apply the <b>recurrence</b> D<sub>k</sub>[i][j] = min(…).', sub: 'Ticks when you make all 5 predictions on the “Concepts & lab” slide.' },
    { act: 'phase', t: 'Trace the algorithm <b>phase by phase</b> on a matrix.', sub: 'Ticks when you make all 5 predictions on the “Visualiser” slide.' },
    { act: 'cx',    t: 'State its <b>time and space</b>, and compare it with Dijkstra and Bellman–Ford.', sub: 'Ticks when you match all 6 rows on the “Complexity” slide.' },
    { act: 'mist',  t: 'Avoid the <b>common mistakes</b> and spot a negative cycle.', sub: 'Ticks when you judge all 6 statements on the “Special cases” slide.' }
  ],

  doneText: '🏁 Lesson complete! You have finished every activity on Floyd–Warshall. Well done!',

  /* ---------- activities ---------- */
  activities: {

    warm: {
      type: 'warmup', tag: 'Think', title: 'What goes in the chart?',
      gateMsg: 'Find the right entry to continue',
      q: 'Which distance should the chart show for A → B?',
      options: [
        { t: '7 km, because that is the direct road', ok: false,
          why: 'A traveller who follows the chart would drive 4 km more than needed. A distance chart should show the shortest way, not just the direct road.' },
        { t: '3 km, because going through other towns is shorter', ok: true,
          why: 'Correct! The shortest route may pass through other towns. Floyd–Warshall checks, for every pair, whether going through another town on the way makes the trip shorter.' },
        { t: 'Leave it blank: there is no direct answer', ok: false,
          why: 'There are routes, so the chart must show the best one.' }
      ]
    },

    kinds: {
      type: 'match', tag: 'Practice', title: 'Which shortest-path problem?',
      intro: 'Decide how many sources and destinations each task needs.',
      gateMsg: 'Match all 6 tasks to continue',
      options: ['Single-source', 'Single-destination', 'Single-pair', 'All-pairs'], placeholder: 'Choose…',
      doneText: 'All 6 correct! Floyd–Warshall solves the all-pairs problem: every row and every column of the chart.',
      items: [
        { v: 'The distance chart between every pair of cities in a road atlas', a: 'All-pairs',
          why: 'Every pair needs an entry.', hint: 'How many starting points does the chart have?' },
        { v: 'The quickest way from your home to your college', a: 'Single-pair',
          why: 'One start and one end.', hint: 'How many starts and ends?' },
        { v: 'How far the fire station is from every house in town', a: 'Single-source',
          why: 'One start, every destination.', hint: 'Where does every trip start?' },
        { v: 'How far every village is from the one district hospital', a: 'Single-destination',
          why: 'Every start, one fixed end.', hint: 'Where does every trip end?' },
        { v: 'Choose the hospital site so that the farthest town is as close as possible', a: 'All-pairs',
          why: 'You need the distance between every possible site and every town.', hint: 'Must you compare every town with every other?' },
        { v: 'Delivery routes from one warehouse to all its shops', a: 'Single-source',
          why: 'One start, many destinations.', hint: 'How many warehouses?' }
      ]
    },

    rec: {
      type: 'predict', tag: 'Predict', title: 'Use the recurrence',
      intro: 'D(k)[i][j] = min( D(k−1)[i][j], D(k−1)[i][k] + D(k−1)[k][j] ).',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['D(0) from the weight matrix W', 'there is no edge i → j  (i ≠ j)'],
          q: 'What is D(0)[i][j]?', options: ['0', '∞', '−1'], a: 1,
          out: ['no direct edge  →  ∞  (“no path known yet”)'],
          why: 'D(0) allows no intermediate vertices, so only direct edges count.' },
        { prompt: ['D(0)[i][i]  (from a vertex to itself)'],
          q: 'What is it?', options: ['0', '∞', 'The degree'], a: 0,
          out: ['distance from a vertex to itself = 0'],
          why: 'Staying where you are costs nothing.' },
        { prompt: ['D[i][j] = 10,  D[i][k] = 4,  D[k][j] = 8'],
          q: 'What is D[i][j] after phase k?', options: ['10', '12', '4'], a: 0,
          out: ['4 + 8 = 12, which is not < 10  →  keep 10'],
          why: 'Going through k is longer here, so nothing changes.' },
        { prompt: ['D[i][j] = ∞,  D[i][k] = 2,  D[k][j] = 5'],
          q: 'What is D[i][j] after phase k?', options: ['∞', '7', '5'], a: 1,
          out: ['2 + 5 = 7 < ∞  →  D[i][j] = 7'],
          why: 'Vertex k connects i to j for the first time.' },
        { prompt: ['D(k)[i][j]'],
          q: 'Which vertices may a path use as stops on the way?', options: ['Only vertex k', 'Vertices 1, 2, …, k', 'Any vertex'], a: 1,
          out: ['D(k): intermediate vertices from {1, …, k}', 'D(n): any vertex  →  the true shortest distances'],
          why: 'Each phase adds one more vertex that may be used as a stop.' }
      ]
    },

    phase: {
      type: 'predict', tag: 'Predict', title: 'Trace the worked example',
      intro: 'Edges: A→B 7, A→D 1, B→A −1, C→A 3, C→B 1, D→C 1. Follow section 3.4, or the visualiser.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['phase k = A', 'B → D:  D[B][A] + D[A][D] = −1 + 1'],
          q: 'What is D[B][D] after phase A?', options: ['∞', '0', '1'], a: 1,
          out: ['−1 + 1 = 0 < ∞  →  D[B][D] = 0'],
          why: 'The negative edge B → A makes the trip through A free.' },
        { prompt: ['phase k = B', 'C → A:  D[C][B] + D[B][A] = 1 + (−1)'],
          q: 'What is D[C][A] after phase B?', options: ['3', '0', '2'], a: 1,
          out: ['1 + (−1) = 0 < 3  →  D[C][A] = 0'],
          why: 'Going through B beats the direct road of 3.' },
        { prompt: ['phase k = C', 'D → A:  D[D][C] + D[C][A] = 1 + 0'],
          q: 'What is D[D][A] after phase C?', options: ['∞', '1', '2'], a: 1,
          out: ['1 + 0 = 1 < ∞  →  D[D][A] = 1'],
          why: 'D could not reach A before; now it can, through C.' },
        { prompt: ['phase k = D', 'A → B:  D[A][D] + D[D][B] = 1 + 2'],
          q: 'What is the final D[A][B]?', options: ['7', '3', '2'], a: 1,
          out: ['1 + 2 = 3 < 7  →  D[A][B] = 3', 'route: A → D → C → B'],
          why: 'The direct road of 7 loses to the three cheap roads.' },
        { prompt: ['final matrix: every diagonal entry is 0'],
          q: 'Is there a negative cycle?', options: ['Yes', 'No'], a: 1,
          out: ['negative cycle  ⇔  some D[v][v] < 0', 'all diagonal entries are 0  →  no negative cycle'],
          why: 'A negative edge alone is not a negative cycle.' }
      ]
    },

    cx: {
      type: 'match', tag: 'Practice', title: 'How fast, how big?',
      intro: 'V is the number of vertices and E the number of edges.',
      gateMsg: 'Match all 6 rows to continue',
      options: ['Θ(V³)', 'Θ(V²)', 'O((V + E) log V)', 'O(V² · E)'], placeholder: 'Choose…',
      doneText: 'All 6 correct! Three loops give V³ time whatever the edges, and one matrix gives V² space.',
      items: [
        { v: 'Floyd–Warshall: time', a: 'Θ(V³)',
          why: 'Three nested loops of V each.', hint: 'Count the loops.' },
        { v: 'Floyd–Warshall: space for the distance matrix', a: 'Θ(V²)',
          why: 'One V × V matrix, updated in place.', hint: 'How big is the matrix?' },
        { v: 'Dijkstra from one source, with a binary heap', a: 'O((V + E) log V)',
          why: 'Each heap operation costs log V.', hint: 'Remember the Dijkstra lesson.' },
        { v: 'Bellman–Ford run from every vertex', a: 'O(V² · E)',
          why: 'V runs of O(V · E) each.', hint: 'Look at the comparison table.' },
        { v: 'Floyd–Warshall on a very sparse graph', a: 'Θ(V³)',
          why: 'The loops do not care how many edges there are.', hint: 'Does E appear in its time?' },
        { v: 'The extra “next” matrix for rebuilding paths', a: 'Θ(V²)',
          why: 'Another V × V table.', hint: 'Same shape as the distance matrix.' }
      ]
    },

    mist: {
      type: 'match', tag: 'Practice', title: 'Correct or mistake?',
      intro: 'Decide whether each statement is correct or a common mistake.',
      gateMsg: 'Judge all 6 statements to continue',
      options: ['Correct', 'Mistake'], placeholder: 'Correct or mistake?',
      doneText: 'All 6 correct! Loop order, a true infinity, a zero diagonal and a diagonal check are the four things to remember.',
      items: [
        { v: 'Put the k loop innermost: for i, for j, for k', a: 'Mistake',
          why: 'k must be outermost, or cells are fixed before the paths they need are ready.', hint: 'Which loop must finish a whole phase first?' },
        { v: 'In Python, use float("inf") for “no edge”', a: 'Correct',
          why: 'inf plus any number is still inf.', hint: 'What goes wrong with 9999 and a negative edge?' },
        { v: 'Start with the diagonal set to ∞', a: 'Mistake',
          why: 'The diagonal must start at 0.', hint: 'How far is a vertex from itself?' },
        { v: 'When i → j improves through k, set next[i][j] = next[i][k]', a: 'Correct',
          why: 'The first step towards j is now the first step towards k.', hint: 'Which way do you head first?' },
        { v: 'Trust the distances even if a diagonal entry is negative', a: 'Mistake',
          why: 'A negative diagonal means a negative cycle: the distances are meaningless.', hint: 'What does a negative diagonal entry tell you?' },
        { v: 'Update only when the new value is strictly smaller', a: 'Correct',
          why: 'Equal values are not an improvement.', hint: 'Should a tie change anything?' }
      ]
    },

    quiz: {
      type: 'quiz', pass: 7,
      gateMsg: 'Submit the quiz to continue',
      questions: [
        { q: 'Which algorithm design technique does Floyd–Warshall use?', o: ['Greedy method', 'Divide and conquer', 'Dynamic programming', 'Backtracking'], a: 2, review: 'fw-s2',
          why: 'It builds D<sup>(k)</sup> from the stored table D<sup>(k−1)</sup>: overlapping subproblems with optimal substructure, i.e. dynamic programming. (Dijkstra is the greedy one.)' },
        { q: 'What is the time complexity of Floyd–Warshall on a graph with V vertices and E edges?', o: ['O(E log V)', 'Θ(V²)', 'Θ(V³)', 'O(V · E)'], a: 2, review: 'fw-s4',
          why: 'Three nested loops of V iterations each, with O(1) work inside: Θ(V³), independent of E, in the best, average and worst case.' },
        { q: 'Which loop must be the outermost loop?', o: ['The source loop i', 'The destination loop j', 'The intermediate-vertex loop k', 'Any order works'], a: 2, review: 'fw-s5',
          why: 'All pairs must be updated for k before moving to k + 1. With k innermost, our worked example gives D[A][B] = 7 instead of 3.' },
        { q: 'Floyd–Warshall gives correct shortest distances for graphs with…', o: ['Only positive weights', 'Negative edges but no negative cycles', 'Negative cycles', 'Only unweighted edges'], a: 1, review: 'fw-s5',
          why: 'Negative edges are fine. With a negative cycle, shortest paths are undefined; the algorithm can only detect the cycle.' },
        { q: 'During phase k, D[i][j] = 9, D[i][k] = 3 and D[k][j] = 4. What is D[i][j] after this step?', o: ['9', '7', '12', '3'], a: 1, review: 'fw-s3',
          why: 'min(9, 3 + 4) = min(9, 7) = 7. Going through k is shorter, so the cell is updated.' },
        { q: 'In a graph with no negative cycle, which entries of D cannot change during phase k?', o: ['Only the diagonal', 'Row k and column k', 'The first row and first column', 'All entries above the diagonal'], a: 1, review: 'fw-s3',
          why: 'D[i][k] = min(D[i][k], D[i][k] + D[k][k]) and D[k][k] = 0, so row k and column k stay the same. That is why one matrix (in-place update) is enough.' },
        { q: 'After running Floyd–Warshall, how do you detect a negative cycle?', o: ['Some D[i][j] is still ∞', 'Some diagonal entry D[v][v] < 0', 'The matrix is not symmetric', 'The k loop ran more than n times'], a: 1, review: 'fw-s5',
          why: 'A vertex on a negative cycle can return to itself with negative total cost, so its diagonal entry becomes negative.' },
        { q: 'Warshall’s algorithm for transitive closure replaces (min, +) with…', o: ['(max, ×)', '(OR, AND)', '(AND, OR)', '(min, ×)'], a: 1, review: 'fw-s5',
          why: 'R[i][j] = R[i][j] OR (R[i][k] AND R[k][j]). It answers “is there any path?” instead of “how long is the shortest path?”.' },
        { q: 'For a graph with 4 vertices, how many matrices D(0) … D(n) do you write when tracing by hand?', o: ['4', '5', '8', '16'], a: 1, review: 'fw-s3',
          why: 'D(0) for the direct edges, then one more matrix for each of the 4 vertices.' },
        { q: 'If vertex j cannot be reached from i, what is D[i][j] at the end?', o: ['0', '−1', '∞', 'The largest edge weight'], a: 2, review: 'fw-s5',
          why: 'It stays ∞. That is correct output for an unreachable pair, not an error.' }
      ]
    },

    apply: {
      type: 'match', mode: 'check', tag: 'Your turn', title: 'The district distance chart',
      intro: 'Use the code and its output. Rows and columns are Akola, Basim, Chikhli, in that order.',
      gateMsg: 'Answer every question correctly to finish',
      placeholder: 'Choose…', checkLabel: 'Check my answers',
      doneText: 'Perfect! Every cell now holds the shortest distance, found by letting each town act as a stop on the way.',
      items: [
        { v: 'What is the shortest distance from Akola to Chikhli?', label: 'Akola → Chikhli',
          options: ['11', '6', '4'], a: '6',
          why: 'Akola → Basim → Chikhli = 4 + 2.', hint: 'Row 1, column 3 of the output.' },
        { v: 'Through which town does that route go?', label: 'Stop on the way',
          options: ['Basim', 'Chikhli', 'No stop: it is direct'], a: 'Basim',
          why: '4 + 2 = 6 beats the direct 11.', hint: 'Which phase improved this cell?' },
        { v: 'What is the shortest distance from Chikhli to Basim?', label: 'Chikhli → Basim',
          options: ['∞', '7', '4'], a: '7',
          why: 'There is no direct road; Chikhli → Akola → Basim = 3 + 4.', hint: 'Row 3, column 2 of the output.' },
        { v: 'Basim → Akola was 6. Why is it 5 at the end?', label: 'Basim → Akola',
          options: ['Basim → Chikhli → Akola costs 2 + 3', 'The road was shortened', 'It is a typing mistake'], a: 'Basim → Chikhli → Akola costs 2 + 3',
          why: 'Phase Chikhli found the cheaper route.', hint: 'Look for a route through the third town.' },
        { v: 'Is there a negative cycle?', label: 'Negative cycle?',
          options: ['Yes', 'No'], a: 'No',
          why: 'Every diagonal entry is still 0.', hint: 'Look at the diagonal.' },
        { v: 'How does the running time grow if there are V towns?', label: 'Time',
          options: ['Θ(V)', 'Θ(V²)', 'Θ(V³)'], a: 'Θ(V³)',
          why: 'Three nested loops over V towns.', hint: 'Count the loops.' }
      ]
    }
  },

  /* ---------- teacher explanations ----------
     A sentence is a plain string, or ["sentence", action, action, …].
     Never give away quiz or practice answers here: clues only. */
  explain: {
    'fw-home': [
      ['Hello, and welcome to this lesson on the Floyd–Warshall algorithm.', { wt: 'Today: FLOYD–WARSHALL 🧮' }],
      'Dijkstra finds the cheapest routes from one starting point. But what if you need the distance between every pair of places?',
      ['Floyd–Warshall fills a whole distance table with just three nested loops, and it even works with some negative weights.', { w: 'all pairs · three loops · negative edges OK' }],
      ['In this lesson you will build a graph from a matrix in a lab, and watch the algorithm fill the table step by step.', { b: '#fw-home .ov-grid' }],
      ['The visualiser even has a predict mode, where you decide each update before it happens.', { c: '#fw-home .ov[data-go="fw-s3"]' }],
      ['At the end there is a short scored quiz. You need seven out of ten to pass.', { c: '#fw-home .ov[data-go="fw-quiz"]' }],
      'On every slide, press Listen to hear me explain it, and watch the marks I draw on the screen.',
      'Let us start with a quick warm-up. Press Next.'
    ],

    'fw-warm': [
      ['Here is a small puzzle about a distance chart.', { wt: 'Warm-up 🧠' }],
      'Road atlases print a chart with the distance between every pair of towns.',
      ['For towns A and B, there is a direct road, and there is a route through two other towns.', { b: '#fw-warm .grid2' }],
      'Which number would you print, so that a traveller is never misled?',
      ['Choose your answer below. This question is not scored, so take your time, and read the feedback for every option you try.', { b: '#fw-warm .t-opts' }]
    ],

    'fw-goals': [
      ['Let us see what you will be able to do by the end of this lesson.', { wt: 'Your goals 🎯' }],
      ['First, you will tell the four shortest-path problems apart.', { h: '#fw-goals .t-goal:nth-child(1)' }],
      ['Second, you will apply the recurrence that drives the algorithm.', { h: '#fw-goals .t-goal:nth-child(2)' }],
      ['A recurrence is a rule that builds each answer from earlier answers, like each step of a staircase resting on the one below.', { keep: 1 }, { n: 'recurrence = build on earlier answers', at: '#fw-goals .t-goal:nth-child(2)', p: 'tr' }],
      ['Third, you will trace the algorithm phase by phase.', { h: '#fw-goals .t-goal:nth-child(3)' }],
      ['Fourth and fifth, you will state its cost, and avoid its common mistakes.', { h: '#fw-goals .t-goal:nth-child(4)' }, { h: '#fw-goals .t-goal:nth-child(5)' }],
      ['Each goal gets a tick when you finish its activity. Let us begin.', { c: '#fw-goals .t-goal:nth-child(1) .t-tick' }, { n: 'gets a tick ✓', at: '#fw-goals .t-goal:nth-child(1) .t-tick', p: 'right' }]
    ],

    'fw-s1': [
      ['The shortest path problem asks for the quickest way from one place to another.', { wt: 'Shortest paths 🗺️' }],
      ['Read the definitions. The weight of a path is the sum of its edge weights, and if there is no path, the distance is infinity.', { b: '#fw-s1 .fw-def' }],
      ['There are four versions of the problem.', { b: '#fw-s1 > h3:nth-of-type(1) + .fw-grid' }],
      ['Single-source is what Dijkstra solves. All-pairs, every pair of vertices, is what Floyd–Warshall solves.', { c: '#fw-s1 .fw-card.hl' }],
      ['Why would anyone need all pairs? Look at these uses: road atlases, routers, and choosing where to build a hospital.', { b: '#fw-s1 > h3:nth-of-type(2) + p + .fw-grid' }],
      'Think of the fare chart at a railway station, with every station down the side and along the top. That is an all-pairs table.',
      ['Here is the example graph used all through this lesson. The direct road from A to B costs seven, but a longer route costs only three.', { b: '#fw-intro-graph' }],
      ['Notice the red edge with a negative weight. Dijkstra cannot handle it, but Floyd–Warshall can.', { u: '#fw-s1 > h3:nth-of-type(3) + p' }],
      ['Now try the activity at the bottom.', { b: '#fw-s1 [data-act="kinds"] .t-match' }]
    ],

    'fw-s2': [
      ['First, some key words.', { wt: 'Core concepts 📖' }, { b: '#fw-s2 > h3:nth-of-type(1) + .fw-tbl-wrap' }],
      ['An intermediate vertex is any stop on a path, other than the start and the end.', { h: '#fw-s2 > h3:nth-of-type(1) + .fw-tbl-wrap tr:nth-child(2)' }],
      ['A negative cycle is a loop whose total weight is below zero. Going round it again and again makes paths cheaper without limit.', { h: '#fw-s2 > h3:nth-of-type(1) + .fw-tbl-wrap tr:nth-child(7)' }],
      ['Now the key idea: allow one more vertex at a time as a stop on the way.', { b: '#fw-s2 .fw-def' }],
      ['When vertex k is added, the best path from i to j either does not use k, or it goes from i to k and then from k to j.', { b: '#fw-s2 > h3:nth-of-type(2) ~ .fw-two' }],
      ['That gives the famous recurrence. Learn it by heart.', { b: '#fw-s2 .fw-formula' }, { w: 'D(k)[i][j] = min(old, via k)' }],
      'It is like asking, for each new junction that opens: does using this junction make any trip shorter?',
      ['Floyd–Warshall works on an adjacency matrix: rows are “from”, columns are “to”.', { b: '#fw-s2 > h3:nth-of-type(4) + p + .fw-two' }],
      ['Try the lab. Choose a preset, or type weights into the matrix, and watch the graph redraw.', { c: '#fw-lab-preset' }, { b: '#fw-lab-graph' }],
      ['Now try the prediction activity at the bottom.', { b: '#fw-s2 [data-act="rec"] .t-stepper' }]
    ],

    'fw-s3': [
      ['Here are the steps of the algorithm.', { wt: 'The algorithm ⚙️' }, { b: '#fw-s3 > h3:nth-of-type(1) + ol' }],
      ['Start with the weight matrix. Then, for each pivot k, check every pair: is going through k shorter?', { h: '#fw-s3 > h3:nth-of-type(1) + ol li:nth-child(3)' }],
      ['The pseudocode is only three nested loops. The k loop must be on the outside.', { b: '#fw-s3 .fw-pseudo' }],
      ['Why is one matrix enough? Because in phase k, row k and column k never change.', { b: '#fw-s3 > .fw-pseudo + .fw-box' }],
      ['To print the actual route, keep a second matrix called next.', { b: '#fw-s3 > h3:nth-of-type(3) + p + ul' }],
      ['Now the worked example. The orange row and column belong to the pivot, and yellow cells were just improved.', { b: '#fw-s3 .fw-mats' }],
      ['Here is the exam shortcut for filling each matrix quickly by hand.', { b: '#fw-s3 .fw-mats + p + .fw-box' }],
      ['Now try the visualiser. Press Step to watch each comparison, or turn on predict mode and decide yourself.', { c: '#fw-viz-step' }, { c: '#fw-viz-predict' }],
      ['Then try the prediction activity at the bottom.', { b: '#fw-s3 [data-act="phase"] .t-stepper' }]
    ],

    'fw-s4': [
      ['How fast is Floyd–Warshall? Three loops of n, so n cubed.', { wt: 'Complexity ⏱️' }, { b: '#fw-s4 .fw-formula' }],
      ['It is the same in the best, average and worst case: the loops always run completely.', { b: '#fw-s4 .fw-formula + ul' }],
      ['The time does not depend on the number of edges, so it suits dense graphs.', { u: '#fw-s4 .fw-formula + ul + p' }],
      ['Space is n squared, for one matrix updated in place.', { b: '#fw-s4 > h3:nth-of-type(2) + ul' }],
      ['This table compares it with Dijkstra, Bellman–Ford and BFS for the all-pairs problem.', { b: '#fw-s4 > h3:nth-of-type(3) + .fw-tbl-wrap' }],
      ['And this one compares Floyd–Warshall with Dijkstra directly.', { b: '#fw-s4 > h3:nth-of-type(4) + .fw-tbl-wrap' }],
      ['Why not just use Dijkstra with a negative edge? This small example shows how Dijkstra finalises a vertex too early.', { b: '#fw-dij-graph' }],
      'Floyd–Warshall never declares a value final early. It keeps improving every cell until the very end.',
      ['Now try the matching activity at the bottom.', { b: '#fw-s4 [data-act="cx"] .t-match' }]
    ],

    'fw-s5': [
      ['Some special cases. The most important is the negative cycle.', { wt: 'Special cases ⚠️' }, { b: '#fw-s5 > h3:nth-of-type(1) + .fw-tbl-wrap' }],
      ['A negative cycle shows up as a negative number on the diagonal.', { h: '#fw-s5 > h3:nth-of-type(1) + .fw-tbl-wrap tr:nth-child(2)' }],
      ['In an undirected graph, even one negative edge is a negative cycle, because you can go back and forth.', { h: '#fw-s5 > h3:nth-of-type(1) + .fw-tbl-wrap tr:nth-child(4)' }],
      ['Here are the advantages and disadvantages, side by side.', { b: '#fw-s5 > h3:nth-of-type(2) + .fw-two' }],
      ['Now the common mistakes. The first is the most common: the wrong loop order.', { b: '#fw-s5 > h3:nth-of-type(3) + .fw-box' }],
      'Another trap: using 9999 as infinity. Add a negative edge to it, and the algorithm invents roads that do not exist.',
      ['Warshall’s algorithm is the yes-or-no version: it only asks whether a path exists.', { b: '#fw-s5 > h3:nth-of-type(4) + p + .fw-formula' }],
      ['Read the exam points carefully before the quiz.', { b: '#fw-s5 > h3:nth-of-type(5) + .fw-box' }],
      ['Then try the activity at the bottom.', { b: '#fw-s5 [data-act="mist"] .t-match' }]
    ],

    'fw-s6': [
      ['Now Floyd–Warshall in Python. There are four complete programs.', { wt: 'Floyd–Warshall in Python 🐍' }, { b: '#fw-s6 .fw-tabs' }],
      ['Program one prints the matrix after every phase, so you can compare it with the worked example.', { b: '#fw-p1 .fw-code pre' }],
      ['Python’s float infinity stays infinity even when you add a negative number.', { h: '#fw-p1 .fw-code pre', line: 4 }],
      ['Here is the whole algorithm: three loops, with k on the outside.', { h: '#fw-p1 .fw-code pre', line: [24, 27] }],
      ['Program two rebuilds the actual routes, using the next matrix.', { tab: '#fw-s6 .fw-tab[data-pane="fw-p2"]' }, { c: '#fw-s6 .fw-tab[data-pane="fw-p2"]' }],
      ['Program three detects a negative cycle, and program four is Warshall’s reachability version.', { tab: '#fw-s6 .fw-tab[data-pane="fw-p3"]' }, { c: '#fw-s6 .fw-tab[data-pane="fw-p3"]' }],
      ['Use the copy button to paste a program into your own editor, and run it.', { tab: '#fw-s6 .fw-tab[data-pane="fw-p1"]' }, { c: '#fw-p1 .fw-copy' }]
    ],

    'fw-s7': [
      ['This slide is for practice. Try each question yourself before you open the answer.', { wt: 'Practice ✍️' }],
      ['The conceptual questions are favourites in exams. Answer them aloud.', { b: '#fw-s7 > details' }],
      ['The trace question asks for D zero to D three. Draw four matrices, and copy the pivot row and column first.', { b: '#fw-trace-graph' }],
      ['The output-prediction question has a negative edge. Be careful with the signs.', { b: '#fw-s7 > h3:nth-of-type(3) + .fw-code' }],
      ['In the diagram question, add up the weights around each cycle.', { u: '#fw-s7 > h3:nth-of-type(4)' }],
      ['The programming exercises are a great way to revise. Pick at least two.', { b: '#fw-s7 > h3:nth-of-type(5) + ol' }],
      ['When you are ready, go to the final quiz with this button, or simply press Next.', { c: '#fw-s7 [data-go="fw-quiz"]' }]
    ],

    'fw-quiz': [
      ['Welcome to the final quiz. There are ten questions, and you need seven correct answers to pass.', { u: '#fw-quiz .t-eyebrow' }],
      ['Before you start, let us quickly revise the main ideas, without giving away any answers.', { wt: 'Quick revision 📝' }],
      ['Floyd–Warshall solves the all-pairs problem by dynamic programming.', { w: 'all pairs · dynamic programming' }],
      ['Remember the recurrence, and which loop goes outside.', { w: 'min(old, D[i][k] + D[k][j]) · k outermost' }],
      ['Negative edges are fine; check the diagonal for a negative cycle.', { w: 'negative diagonal ⇒ negative cycle' }],
      ['Read every question slowly.', { u: '#fw-quiz .t-q:nth-child(1) .t-q-t' }],
      ['Choose one answer for each question, then press Submit answers at the bottom.', { c: '#fw-quiz .t-quiz-submit' }],
      'After you submit, you will see the correct answer and a short explanation for every question.',
      'If you do not pass the first time, do not worry. Review the slides it suggests, and try again. All the best!'
    ],

    'fw-apply': [
      ['Let us finish at a district office that prints a distance chart.', { wt: 'Floyd–Warshall at work 🧾' }],
      ['The matrix holds the direct one-way roads between three towns. Infinity means no direct road.', { h: '#fw-apply-code', line: [1, 4] }],
      ['The three loops are the whole algorithm, with k on the outside.', { h: '#fw-apply-code', line: [6, 10] }, { n: 'k outermost!', at: '#fw-apply-code', p: 'tr' }],
      ['The output is the complete shortest-distance chart.', { b: '#fw-apply pre.out' }],
      ['Now answer the questions below. For each cell that changed, find the town that acted as a stop on the way.', { b: '#fw-apply .t-match' }],
      'Choose all the answers first, then press Check my answers. If something is wrong, read the hint and try again.',
      ['Finally, read the big idea and the key takeaways. They are a perfect summary for your revision notes.', { b: '#fw-apply .box.exam' }],
      'Well done for finishing this lesson. Next time you read a fare chart at a station, remember: it is an all-pairs table!'
    ]
  }
};
