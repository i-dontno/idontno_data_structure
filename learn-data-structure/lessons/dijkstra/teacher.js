/* ==========================================================================
   LESSON DATA: Dijkstra's Algorithm
   Read by assets/teacher/teacher.js. Contains this lesson's slide list,
   learning goals, activities, final quiz and teacher explanations.
   Format: see assets/teacher/README.md
   ========================================================================== */
(window.IDN_TEACH = window.IDN_TEACH || {}).lesson = {
  root: 'dsa-dj',

  /* ---------- slides, in order ---------- */
  slides: [
    { id: 'dj-home',  label: 'Home',           badge: '⌂' },
    { id: 'dj-warm',  label: 'Warm-up',        badge: '★', task: 'warm' },
    { id: 'dj-goals', label: 'Goals',          badge: '🎯' },
    { id: 'dj-s1',    label: 'What is it',     task: 'why' },
    { id: 'dj-s2',    label: 'Concepts & lab', task: 'relax' },
    { id: 'dj-s3',    label: 'Visualiser',     task: 'trace' },
    { id: 'dj-s4',    label: 'Directed' },
    { id: 'dj-s5',    label: 'Complexity',     task: 'cx' },
    { id: 'dj-s6',    label: 'Special cases',  task: 'case' },
    { id: 'dj-s7',    label: 'Python' },
    { id: 'dj-s8',    label: 'Practice' },
    { id: 'dj-quiz',  label: 'Quiz',           badge: '✓', task: 'quiz' },
    { id: 'dj-apply', label: 'Use it',         badge: '→', task: 'apply' }
  ],

  /* ---------- learning goals (tick when the matching activity is done) ---------- */
  goals: [
    { act: 'why',   t: 'Tell when you need the <b>cheapest</b> path, not just the <b>fewest edges</b>.', sub: 'Ticks when you sort all 6 tasks on the “What is it” slide.' },
    { act: 'relax', t: 'Apply the <b>relaxation rule</b> correctly.', sub: 'Ticks when you make all 5 predictions on the “Concepts & lab” slide.' },
    { act: 'trace', t: 'Trace Dijkstra’s algorithm <b>step by step</b> and rebuild the path.', sub: 'Ticks when you make all 5 predictions on the “Visualiser” slide.' },
    { act: 'cx',    t: 'State the <b>time complexity</b> of each version, and of its rivals.', sub: 'Ticks when you match all 6 rows on the “Complexity” slide.' },
    { act: 'case',  t: 'Know which <b>special cases</b> work and which break the algorithm.', sub: 'Ticks when you sort all 6 cases on the “Special cases” slide.' }
  ],

  doneText: '🏁 Lesson complete! You have finished every activity on Dijkstra’s algorithm. Well done!',

  /* ---------- activities ---------- */
  activities: {

    warm: {
      type: 'warmup', tag: 'Think', title: 'Which route is cheaper?',
      gateMsg: 'Find the cheaper route to continue',
      q: 'The fare is per kilometre. Which route costs Priya less?',
      options: [
        { t: 'Route 1, because it uses only 2 roads', ok: false,
          why: 'Fewer roads is not the same as fewer kilometres. Add up the lengths: 9 km against 6 km.' },
        { t: 'Route 2, because its total distance is smaller', ok: true,
          why: 'Correct! The fare depends on the total kilometres, not on how many roads you use. Dijkstra’s algorithm finds exactly this: the route with the smallest total weight.' },
        { t: 'Both cost the same', ok: false,
          why: 'Add up each route: 5 + 4 = 9 km and 2 + 1 + 2 + 1 = 6 km.' }
      ]
    },

    why: {
      type: 'match', tag: 'Practice', title: 'BFS or Dijkstra?',
      intro: 'If every edge costs the same, fewest edges is enough. Otherwise you need the cheapest total.',
      gateMsg: 'Sort all 6 tasks to continue',
      options: ['BFS', 'Dijkstra'], placeholder: 'BFS or Dijkstra?',
      doneText: 'All 6 correct! Equal costs: BFS. Different costs: Dijkstra.',
      items: [
        { v: 'The fewest stops between two metro stations', a: 'BFS',
          why: 'Every stop counts the same, so fewest edges is the answer.', hint: 'Are we counting stops or adding weights?' },
        { v: 'The cheapest train fare from Chennai to Delhi over several legs', a: 'Dijkstra',
          why: 'Each leg has a different fare.', hint: 'Do the legs all cost the same?' },
        { v: 'The shortest route in km on a road map', a: 'Dijkstra',
          why: 'Roads have different lengths.', hint: 'Is every road the same length?' },
        { v: 'Can I reach this web page by clicking links at all?', a: 'BFS',
          why: 'Only reachability matters; there are no costs.', hint: 'Is there any cost to add up?' },
        { v: 'The fastest drive when roads have different travel times', a: 'Dijkstra',
          why: 'Travel times are weights.', hint: 'What is written on each edge?' },
        { v: 'The fewest friend steps between two people', a: 'BFS',
          why: 'Every friendship counts as one step.', hint: 'Does any friendship cost more than another?' }
      ]
    },

    relax: {
      type: 'predict', tag: 'Predict', title: 'Relax the edge',
      intro: 'Rule: if dist[u] + w(u, v) < dist[v], set dist[v] = dist[u] + w(u, v) and parent[v] = u. Use the calculator on this slide to check.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['dist[u] = 5,  w(u, v) = 3,  dist[v] = 10'],
          q: 'What is dist[v] after relaxing?', options: ['10', '8', '13'], a: 1,
          out: ['5 + 3 = 8 < 10  →  dist[v] = 8, parent[v] = u'],
          why: 'The route through u is cheaper, so v is updated.' },
        { prompt: ['dist[u] = 5,  w(u, v) = 3,  dist[v] = 8'],
          q: 'Does v change?', options: ['Yes, the parent becomes u', 'No: it is only a tie'], a: 1,
          out: ['5 + 3 = 8, which is not < 8  →  no change'],
          why: 'The test is strictly less than, so a tie keeps the old parent.' },
        { prompt: ['dist[u] = 4,  w(u, v) = 2,  dist[v] = ∞'],
          q: 'What is dist[v] after relaxing?', options: ['∞', '6', '2'], a: 1,
          out: ['4 + 2 = 6 < ∞  →  dist[v] = 6'],
          why: 'Any real route beats “not found yet”.' },
        { prompt: ['before the main loop starts'],
          q: 'What are the starting distances?', options: ['All 0', 'Source 0, every other vertex ∞', 'All ∞'], a: 1,
          out: ['dist[source] = 0', 'dist[every other v] = ∞', 'queue = [(0, source)]'],
          why: 'We are already at the source; nothing else has been found yet.' },
        { prompt: ['B is already settled with dist[B] = 3', 'the queue now pops the entry (7, B)'],
          q: 'What does the algorithm do with (7, B)?', options: ['Settle B again with 7', 'Ignore it: it is a stale entry', 'Stop'], a: 1,
          out: ['B is already settled  →  skip (7, B)'],
          why: 'Old, longer entries stay in the queue and are simply skipped when they reach the front.' }
      ]
    },

    trace: {
      type: 'predict', tag: 'Predict', title: 'Trace a small graph',
      intro: 'Undirected graph: A–B 4, A–C 1, C–B 2, B–D 1, C–D 5. Source A.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['settle A (0)', 'relax: B = 4, C = 1'],
          q: 'Which vertex is settled next?', options: ['B', 'C', 'D'], a: 1,
          out: ['queue: (1, C), (4, B)  →  settle C'],
          why: 'The smallest tentative distance is settled next.' },
        { prompt: ['settle C (1)', 'relax C–B: 1 + 2'],
          q: 'What is dist[B] now?', options: ['4', '3', '2'], a: 1,
          out: ['1 + 2 = 3 < 4  →  dist[B] = 3'],
          why: 'The route A → C → B beats the direct road A → B.' },
        { prompt: [['# after that update', 'c'], 'parent[B] = ?'],
          q: 'What is parent[B]?', options: ['A', 'C', 'D'], a: 1,
          out: ['parent[B] = C'],
          why: 'The parent always changes together with the distance.' },
        { prompt: ['settle B (3)', 'relax B–D: 3 + 1;  D was 6 (through C)'],
          q: 'What is the final dist[D]?', options: ['6', '5', '4'], a: 2,
          out: ['3 + 1 = 4 < 6  →  dist[D] = 4'],
          why: 'Going through B is cheaper than the direct road from C.' },
        { prompt: ['follow parent[] back from D'],
          q: 'What is the shortest path from A to D?', options: ['A → B → D', 'A → C → D', 'A → C → B → D'], a: 2,
          out: ['D ← B ← C ← A  →  reverse  →  A → C → B → D (cost 4)'],
          why: 'More edges, but the smallest total weight.' }
      ]
    },

    cx: {
      type: 'match', tag: 'Practice', title: 'How fast is it?',
      intro: 'V is the number of vertices and E the number of edges.',
      gateMsg: 'Match all 6 rows to continue',
      options: ['O((V + E) log V)', 'O(V²)', 'O(V + E)', 'O(V × E)'], placeholder: 'Choose…',
      doneText: 'All 6 correct! A heap suits sparse graphs, a plain scan suits dense ones, and Bellman-Ford pays extra to allow negative weights.',
      items: [
        { v: 'Dijkstra with an adjacency list and a binary heap', a: 'O((V + E) log V)',
          why: 'Each heap operation costs O(log V).', hint: 'Look at the first row of the table.' },
        { v: 'Dijkstra with an adjacency matrix and a linear scan for the minimum', a: 'O(V²)',
          why: 'V rounds, each scanning V vertices.', hint: 'How many vertices does each round scan?' },
        { v: 'BFS on an unweighted graph', a: 'O(V + E)',
          why: 'No priority queue is needed.', hint: 'BFS uses a plain queue.' },
        { v: 'Bellman-Ford', a: 'O(V × E)',
          why: 'It relaxes every edge V − 1 times.', hint: 'Look at the comparison table.' },
        { v: 'Dijkstra on a very dense graph, matrix version', a: 'O(V²)',
          why: 'Dense graphs suit the simple scan.', hint: 'Which version is good for dense graphs?' },
        { v: 'Dijkstra on a sparse road network, heap version', a: 'O((V + E) log V)',
          why: 'Sparse graphs suit the heap.', hint: 'Which version is good for sparse graphs?' }
      ]
    },

    case: {
      type: 'match', tag: 'Practice', title: 'Works, breaks, or ∞?',
      intro: 'Choose what happens in each situation.',
      gateMsg: 'Sort all 6 cases to continue',
      options: ['Works fine', 'Wrong answers possible', 'Distance stays ∞'], placeholder: 'Choose…',
      doneText: 'All 6 correct! Cycles, zero weights and stale entries are fine; negative weights and stopping too early are not.',
      items: [
        { v: 'The graph has a cycle, and every weight is positive', a: 'Works fine',
          why: 'Cycles are not a problem; negative weights are.', hint: 'Is a cycle the same as a negative edge?' },
        { v: 'One edge has weight 0', a: 'Works fine',
          why: 'Zero is allowed: weights must be 0 or more.', hint: 'Is 0 negative?' },
        { v: 'One edge has weight −2', a: 'Wrong answers possible',
          why: 'A settled vertex could later become cheaper.', hint: 'Can a settled distance still improve?' },
        { v: 'A vertex has no route from the source', a: 'Distance stays ∞',
          why: 'It is never reached, so it keeps ∞ and has no parent.', hint: 'Is it ever relaxed?' },
        { v: 'Stopping as soon as the destination is first discovered', a: 'Wrong answers possible',
          why: 'A cheaper route may still be found. Stop only when it is settled.', hint: 'Is a tentative distance final?' },
        { v: 'Skipping stale entries when they reach the front of the queue', a: 'Works fine',
          why: 'That is exactly what the algorithm should do.', hint: 'Is the vertex already settled?' }
      ]
    },

    quiz: {
      type: 'quiz', pass: 7,
      gateMsg: 'Submit the quiz to continue',
      questions: [
        { q: 'What does Dijkstra’s algorithm compute?', o: ['The cheapest paths from one source to all vertices, when no weight is negative', 'The path with the fewest edges only', 'A minimum spanning tree', 'The longest path'], a: 0, review: 'dj-s1',
          why: 'It finds shortest (cheapest) paths from a single source in a graph whose edge weights are 0 or more.' },
        { q: 'Relaxing an edge (u, v) means:', o: ['Deleting the edge', 'Checking if dist[u] + w gives a shorter route to v, and updating if it does', 'Settling v', 'Adding w to every distance'], a: 1, review: 'dj-s2',
          why: 'Relaxation compares the new candidate distance with dist[v] and updates dist and parent only if it is strictly smaller.' },
        { q: 'Which vertex is settled next?', o: ['The vertex with the fewest edges', 'The alphabetically first vertex', 'The unsettled vertex with the smallest tentative distance', 'The most recently discovered vertex'], a: 2, review: 'dj-s3',
          why: 'The priority queue always gives back the entry with the smallest distance.' },
        { q: 'When is the shortest distance to a vertex final?', o: ['As soon as it is first discovered', 'When its (non-stale) entry is removed from the priority queue', 'After one relaxation', 'Only when the algorithm ends'], a: 1, review: 'dj-s3',
          why: 'With non-negative weights, no later route can beat the smallest queue entry, so it is final when it is removed.' },
        { q: 'Why does Dijkstra need non-negative weights?', o: ['Negative numbers cannot be stored', 'It makes the heap slower', 'Because graphs have cycles', 'A later negative edge could make an already-settled vertex cheaper, breaking the “final” assumption'], a: 3, review: 'dj-s6',
          why: 'Cycles with non-negative weights are fine; a negative edge breaks the rule that a settled distance is final.' },
        { q: 'Time for an adjacency list with a binary heap (lazy duplicates)?', o: ['O(V²)', 'O((V + E) log V)', 'O(V + E)', 'O(E²)'], a: 1, review: 'dj-s5',
          why: 'Each edge can cause one heap insertion costing O(log V), and each vertex is settled once.' },
        { q: 'At the end, dist[v] is ∞. This means:', o: ['A negative cycle exists', 'v is unreachable from the source', 'v was settled first', 'The algorithm failed'], a: 1, review: 'dj-s6',
          why: 'Infinity means no route was ever found. The vertex has no parent and no path.' },
        { q: 'Two routes to v have equal total cost. With the strict test (<), parent[v] …', o: ['changes to the later route', 'becomes empty', 'stays as the first route found', 'stops the algorithm'], a: 2, review: 'dj-s2',
          why: 'The update happens only when the new distance is strictly smaller, so a tie keeps the old parent.' },
        { q: 'How do you rebuild the path to t?', o: ['Sort the distances', 'Follow parent[] from t back to the source, then reverse', 'Run BFS again', 'Read the queue in order'], a: 1, review: 'dj-s7',
          why: 'parent[t], parent[parent[t]], … leads back to the source. Reverse that list to get the path.' },
        { q: 'Edges: A–C = 1, C–B = 2, A–B = 4. What is the shortest distance from A to B?', o: ['4', '2', '3', '1'], a: 2, review: 'dj-s3',
          why: 'A → C → B costs 1 + 2 = 3, which beats the direct road of 4.' }
      ]
    },

    apply: {
      type: 'match', mode: 'check', tag: 'Your turn', title: 'The cheapest bus journey',
      intro: 'Use the code and its output. Trace the heap on paper if you like.',
      gateMsg: 'Answer every question correctly to finish',
      placeholder: 'Choose…', checkLabel: 'Check my answers',
      doneText: 'Perfect! The cheapest route may use more buses, and stale queue entries are simply skipped.',
      items: [
        { v: 'What is the cheapest fare from Pune to Kolhapur?', label: 'Pune → Kolhapur',
          options: ['270', '370', '390'], a: '270',
          why: 'Pune → Satara → Kolhapur: 120 + 150.', hint: 'Look at the output.' },
        { v: 'Which route gives that fare?', label: 'Route',
          options: ['Pune → Satara → Kolhapur', 'Pune → Solapur → Kolhapur', 'Pune → Satara → Solapur → Kolhapur'], a: 'Pune → Satara → Kolhapur',
          why: '120 + 150 = 270.', hint: 'Add the fares along each route.' },
        { v: 'Why is the fare to Solapur 280 and not 300?', label: 'Solapur',
          options: ['Pune → Satara → Solapur is cheaper', 'The direct bus costs 280', 'It is a mistake'], a: 'Pune → Satara → Solapur is cheaper',
          why: '120 + 160 = 280 < 300.', hint: 'Which relaxation lowered it?' },
        { v: 'Which city is taken from the heap right after Pune?', label: 'Second out',
          options: ['Satara', 'Solapur', 'Kolhapur'], a: 'Satara',
          why: 'It has the smallest tentative fare, 120.', hint: 'Which entry is smallest after Pune is processed?' },
        { v: 'Which heap entry is stale and gets skipped?', label: 'Stale entry',
          options: ['(300, "Solapur")', '(120, "Satara")', '(270, "Kolhapur")'], a: '(300, "Solapur")',
          why: 'Solapur was already settled with 280.', hint: 'Which city’s fare was later lowered?' },
        { v: 'A promotion offers a fare of −50 on one bus. Can this code still be trusted?', label: 'Negative fare',
          options: ['Yes', 'No'], a: 'No',
          why: 'Dijkstra needs weights of 0 or more. Use Bellman-Ford.', hint: 'What does Dijkstra assume about weights?' }
      ]
    }
  },

  /* ---------- teacher explanations ----------
     A sentence is a plain string, or ["sentence", action, action, …].
     Never give away quiz or practice answers here: clues only. */
  explain: {
    'dj-home': [
      ['Hello, and welcome to this lesson on Dijkstra’s algorithm.', { wt: 'Today: DIJKSTRA 🗺️' }],
      'In the last lesson, BFS found the route with the fewest edges. But real roads have different lengths, and real tickets have different prices.',
      ['Dijkstra’s algorithm finds the cheapest route from one starting point to every other point.', { w: 'cheapest = smallest total weight' }],
      ['In this lesson you will build graphs in a lab, and watch every comparison in two visualisers.', { b: '#dj-home .ov-grid' }],
      ['The step-by-step visualiser shows the priority queue, the distance table and the parents at every step.', { c: '#dj-home .ov[data-go="dj-s3"]' }],
      ['At the end there is a short scored quiz. You need seven out of ten to pass.', { c: '#dj-home .ov[data-go="dj-quiz"]' }],
      'On every slide, press Listen to hear me explain it, and watch the marks I draw on the screen.',
      'Let us start with a quick warm-up. Press Next.'
    ],

    'dj-warm': [
      ['Here is a small puzzle about an auto-rickshaw fare.', { wt: 'Warm-up 🧠' }],
      ['The driver offers two routes: a highway with only two roads, and a town route with four short lanes.', { b: '#dj-warm .grid2' }],
      'The fare is charged per kilometre. Count carefully.',
      ['Choose your answer below. This question is not scored, so take your time, and read the feedback for every option you try.', { b: '#dj-warm .t-opts' }]
    ],

    'dj-goals': [
      ['Let us see what you will be able to do by the end of this lesson.', { wt: 'Your goals 🎯' }],
      ['First, you will tell when you need the cheapest path rather than the fewest edges.', { h: '#dj-goals .t-goal:nth-child(1)' }],
      ['Second, you will apply the relaxation rule.', { h: '#dj-goals .t-goal:nth-child(2)' }],
      ['Relaxing an edge simply means checking whether it offers a cheaper route, and updating if it does.', { keep: 1 }, { n: 'relax = try a cheaper route', at: '#dj-goals .t-goal:nth-child(2)', p: 'tr' }],
      ['Third, you will trace the algorithm step by step and rebuild the path.', { h: '#dj-goals .t-goal:nth-child(3)' }],
      ['Fourth and fifth, you will state its complexity, and know its special cases.', { h: '#dj-goals .t-goal:nth-child(4)' }, { h: '#dj-goals .t-goal:nth-child(5)' }],
      ['Each goal gets a tick when you finish its activity. Let us begin.', { c: '#dj-goals .t-goal:nth-child(1) .t-tick' }, { n: 'gets a tick ✓', at: '#dj-goals .t-goal:nth-child(1) .t-tick', p: 'right' }]
    ],

    'dj-s1': [
      ['Dijkstra’s algorithm finds the cheapest route from one starting vertex to all the others.', { wt: 'What is Dijkstra? 🗺️' }, { u: '#dj-s1 > p.sub' }],
      ['In a weighted graph, every edge has a cost: distance, time or money.', { b: '#dj-s1 > p.sub + p' }],
      ['Here is the key idea: shortest means the smallest total weight, not the fewest edges.', { b: '#dj-s1 .note' }],
      ['It is used in road navigation, network routing, cheap flight searches and games.', { b: '#dj-s1 .g4' }],
      ['BFS finds the fewest edges. That is the cheapest route only when every edge costs the same.', { h: '#dj-s1 ul.n li:nth-child(3)' }],
      ['Try it. A student goes from Home to School. Choose a route with these buttons and compare.', { b: '#dj-rt' }],
      'Notice that the route with the fewest roads is not the cheapest one.',
      ['These revision notes sum up the slide.', { b: '#dj-s1 .rev' }],
      ['Now try the activity at the bottom.', { b: '#dj-s1 [data-act="why"] .t-match' }]
    ],

    'dj-s2': [
      ['First, the vocabulary. Read these cards.', { wt: 'Concepts and lab 📖' }, { b: '#dj-s2 .g3' }],
      ['The source is where we start. dist of v is the best cost found so far to reach v.', { h: '#dj-s2 .g3 .card:nth-child(4)' }, { h: '#dj-s2 .g3 .card:nth-child(5)' }],
      ['A settled vertex has a final distance that will never change.', { h: '#dj-s2 .g3 .card:nth-child(10)' }],
      ['Now the heart of the algorithm: the relaxation rule.', { b: '#dj-s2 .fm' }],
      ['If going through u is strictly cheaper than what v has now, update v’s distance and its parent.', { w: 'if dist[u] + w < dist[v]: update' }],
      'It is like a shopkeeper comparing quotes from suppliers. He switches only if the new quote is cheaper, not if it is the same.',
      ['Try the relaxation calculator.', { c: '#dj-ru' }, { b: '#dj-rout' }],
      ['These notes give the starting state and the main loop.', { b: '#dj-s2 > .a-box + .note' }, { b: '#dj-s2 > .a-box + .note + .note' }],
      ['In the graph lab, edit the graph, choose a source and a destination, and press Run Dijkstra.', { c: '#dj-run' }, { b: '#dj-labsvg' }],
      ['Now try the prediction activity at the bottom.', { b: '#dj-s2 [data-act="relax"] .t-stepper' }]
    ],

    'dj-s3': [
      ['This visualiser replays the real algorithm, one event at a time.', { wt: 'Watch it run 🎬' }],
      ['Choose a source and a destination.', { b: '#dj-s3 > p.sub + .row' }],
      ['Then press Next.', { c: '#dj-vn' }, { b: '#dj-vsvg' }],
      ['The priority queue always hands back the smallest distance. Struck-through entries are stale.', { b: '#dj-vpq' }],
      ['Each step is explained here.', { b: '#dj-vexp' }],
      ['The distance table and the predecessor table update as you go.', { b: '#dj-vdist' }, { b: '#dj-vpred' }],
      'Watch for the moment a vertex’s distance drops. That is a successful relaxation.',
      ['When a better route is found, the old queue entry is not deleted. It is ignored when it reaches the front.', { h: '#dj-s3 ul.n li:nth-child(2)' }],
      ['At the last step, the teal edges form the shortest-path tree.', { h: '#dj-s3 ul.n li:nth-child(3)' }],
      ['Now try the prediction activity at the bottom. Keep a small table on paper.', { b: '#dj-s3 [data-act="trace"] .t-stepper' }]
    ],

    'dj-s4': [
      ['In a directed graph, edges are one-way streets.', { wt: 'Directed graphs ➡️' }, { u: '#dj-s4 > p.sub' }],
      ['An edge u to v takes you from u to v, but not back.', { b: '#dj-s4 .g3 .card:nth-child(1)' }],
      ['When u is settled, only the edges that start at u are relaxed.', { b: '#dj-s4 .g3 .card:nth-child(2)' }],
      ['So the cost from A to B can differ from the cost from B to A.', { b: '#dj-s4 .g3 .card:nth-child(3)' }],
      'Think of one-way streets in an old city: going to the market may be short, but coming back may need a long detour.',
      ['Step through this visualiser, then press Reverse all arrows, and run it again.', { c: '#dj-d-rev' }, { b: '#dj-d-svg' }],
      ['Or swap the source and the destination.', { c: '#dj-d-swap' }],
      ['A vertex with no incoming edge from the reachable part stays at infinity.', { h: '#dj-s4 ul.n li:nth-child(3)' }]
    ],

    'dj-s5': [
      ['How fast is Dijkstra’s algorithm? It depends on how the graph and the queue are stored.', { wt: 'Complexity ⏱️' }],
      ['With an adjacency list and a binary heap, it takes O of V plus E, times log V.', { b: '#dj-s5 > p + .wrap' }, { h: '#dj-s5 > p + .wrap tr:nth-child(2)' }],
      ['With an adjacency matrix and a simple scan, it takes O of V squared, which is good for very dense graphs.', { h: '#dj-s5 > p + .wrap tr:nth-child(4)' }],
      ['Always say which version you mean.', { b: '#dj-s5 .note' }],
      ['Now compare it with other algorithms. BFS is faster, but only for equal weights.', { b: '#dj-s5 > h3:nth-of-type(1) + .wrap' }],
      ['Bellman-Ford is slower, but it allows negative weights.', { h: '#dj-s5 > h3:nth-of-type(1) + .wrap tr:nth-child(4)' }],
      ['Use the operation-count explorer to compare the versions for any graph size.', { c: '#dj-cv' }, { b: '#dj-cout' }],
      ['Then try the matching activity at the bottom.', { b: '#dj-s5 [data-act="cx"] .t-match' }]
    ],

    'dj-s6': [
      ['Some special cases. First, cycles are fine, as long as no weight is negative.', { wt: 'Special cases ⚠️' }, { b: '#dj-s6 .note' }],
      ['These small demos are computed live. Look at the negative edge one carefully.', { b: '#dj-demos' }],
      ['Zero-weight edges are allowed, and unreachable vertices keep infinity.', { h: '#dj-s6 > h3:nth-of-type(1) + ul.n li:nth-child(1)' }, { h: '#dj-s6 > h3:nth-of-type(1) + ul.n li:nth-child(2)' }],
      ['The shortest distance is unique, but the shortest path may not be.', { h: '#dj-s6 > h3:nth-of-type(1) + ul.n li:nth-child(3)' }],
      ['Now the common mistakes. This one loses many marks: stop only when the destination is settled, not when it is first discovered.', { b: '#dj-s6 > h3:nth-of-type(2) + ul.n' }, { h: '#dj-s6 > h3:nth-of-type(2) + ul.n li:nth-child(4)' }],
      'It is like declaring a winner after the first lap of a race. Someone may still overtake.',
      ['Try the spot-the-mistake puzzle. Click the line with the bug.', { b: '#dj-sm' }],
      ['Then try the activity at the bottom.', { b: '#dj-s6 [data-act="case"] .t-match' }]
    ],

    'dj-s7': [
      ['Here is Dijkstra’s algorithm as pseudocode and as Python.', { wt: 'Dijkstra in Python 🐍' }],
      ['Choose a tab with these buttons.', { b: '#dj-s7 > p.sub + .row' }],
      ['Start: every distance is infinity, except the source, and the queue holds the source.', { h: '#dj-c0', line: [2, 5] }],
      ['Pop the smallest entry, and skip it if the vertex is already settled.', { h: '#dj-c0', line: [7, 10] }],
      ['Relax every edge: update only when strictly shorter, and push the new entry.', { h: '#dj-c0', line: [11, 16] }],
      ['The Python version uses heapq, which compares tuples, so the distance comes first.', { h: '#dj-s7 ul.n li:nth-child(2)' }],
      ['The check, u in settled, is what handles stale entries.', { h: '#dj-s7 ul.n li:nth-child(3)' }],
      ['Use the copy button to paste the program into your own editor.', { c: '#dj-cp' }]
    ],

    'dj-s8': [
      ['This slide is for practice. Every problem is made from a real graph.', { wt: 'Practice ✍️' }, { u: '#dj-s8 > p.sub' }],
      ['Part A asks you to type answers: distances, parents, paths and tables.', { b: '#dj-ex' }],
      ['Part B is a step trainer. Click the vertex that Dijkstra settles next, each time.', { b: '#dj-trn' }],
      ['Part C shows a situation. Decide what kind it is.', { b: '#dj-idc' }],
      'Press New problem for a fresh one. Try at least three of each.',
      ['When you are ready, go to the final quiz with this button, or simply press Next.', { c: '#dj-s8 [data-go="dj-quiz"]' }]
    ],

    'dj-quiz': [
      ['Welcome to the final quiz. There are ten questions, and you need seven correct answers to pass.', { u: '#dj-quiz .t-eyebrow' }],
      ['Before you start, let us quickly revise the main ideas, without giving away any answers.', { wt: 'Quick revision 📝' }],
      ['Relax only when strictly cheaper, and update the parent too.', { w: 'dist[u] + w < dist[v] → update' }],
      ['Always settle the smallest tentative distance next.', { w: 'pop the smallest' }],
      ['A settled distance is final, but only when there are no negative weights.', { w: 'weights ≥ 0' }],
      ['Read every question slowly.', { u: '#dj-quiz .t-q:nth-child(1) .t-q-t' }],
      ['Choose one answer for each question, then press Submit answers at the bottom.', { c: '#dj-quiz .t-quiz-submit' }],
      'After you submit, you will see the correct answer and a short explanation for every question.',
      'If you do not pass the first time, do not worry. Review the slides it suggests, and try again. All the best!'
    ],

    'dj-apply': [
      ['Let us finish with a bus-booking app.', { wt: 'Dijkstra in a booking app 🚌' }],
      ['The fares of direct buses are the edge weights.', { h: '#dj-apply-code', line: [2, 5] }],
      ['Every city starts at infinity, except Pune at zero.', { h: '#dj-apply-code', line: [6, 8] }],
      ['The loop pops the cheapest entry, skips stale ones, and relaxes the edges.', { h: '#dj-apply-code', line: [9, 16] }, { n: 'skip stale entries', at: '#dj-apply-code', p: 'tr' }],
      ['The output gives the cheapest fare to every city.', { b: '#dj-apply pre.out' }],
      ['Now answer the questions below. Trace the heap on paper as you go.', { b: '#dj-apply .t-match' }],
      'Choose all the answers first, then press Check my answers. If something is wrong, read the hint and try again.',
      ['Finally, read the big idea and the key takeaways. They are a perfect summary for your revision notes.', { b: '#dj-apply .box.exam' }],
      'Well done for finishing this lesson. Next time your map app picks a route, remember: Dijkstra’s idea is working inside!'
    ]
  }
};
