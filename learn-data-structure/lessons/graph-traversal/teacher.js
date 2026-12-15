/* ==========================================================================
   LESSON DATA: Graph Traversal
   Read by assets/teacher/teacher.js. Contains this lesson's slide list,
   learning goals, activities, final quiz and teacher explanations.
   Format: see assets/teacher/README.md
   ========================================================================== */
(window.IDN_TEACH = window.IDN_TEACH || {}).lesson = {
  root: 'dsa-gt',

  /* ---------- slides, in order ---------- */
  slides: [
    { id: 'gt-home',  label: 'Home',          badge: '⌂' },
    { id: 'gt-warm',  label: 'Warm-up',       badge: '★', task: 'warm' },
    { id: 'gt-goals', label: 'Goals',         badge: '🎯' },
    { id: 'gt-s1',    label: 'What is it',    task: 'ideas' },
    { id: 'gt-s2',    label: 'BFS',           task: 'bfs' },
    { id: 'gt-s3',    label: 'DFS',           task: 'dfs' },
    { id: 'gt-s4',    label: 'BFS vs DFS',    task: 'cmp' },
    { id: 'gt-s5',    label: 'Special cases', task: 'mist' },
    { id: 'gt-s6',    label: 'Python' },
    { id: 'gt-s7',    label: 'Practice' },
    { id: 'gt-quiz',  label: 'Quiz',          badge: '✓', task: 'quiz' },
    { id: 'gt-apply', label: 'Use it',        badge: '→', task: 'apply' }
  ],

  /* ---------- learning goals (tick when the matching activity is done) ---------- */
  goals: [
    { act: 'ideas', t: 'Explain the <b>four ideas</b> behind every traversal.', sub: 'Ticks when you match all 6 statements on the “What is it” slide.' },
    { act: 'bfs',   t: 'Trace <b>breadth first search</b> with a queue.', sub: 'Ticks when you make all 5 predictions on the “BFS” slide.' },
    { act: 'dfs',   t: 'Trace <b>depth first search</b> with a stack, and spot a cycle.', sub: 'Ticks when you make all 5 predictions on the “DFS” slide.' },
    { act: 'cmp',   t: 'Choose <b>BFS or DFS</b> for a task.', sub: 'Ticks when you sort all 6 tasks on the “BFS vs DFS” slide.' },
    { act: 'mist',  t: 'Avoid the <b>common mistakes</b>.', sub: 'Ticks when you judge all 6 statements on the “Special cases” slide.' }
  ],

  doneText: '🏁 Lesson complete! You have finished every activity on graph traversal. Well done!',

  /* ---------- activities ---------- */
  activities: {

    warm: {
      type: 'warmup', tag: 'Think', title: 'Which plan finds the child sooner?',
      gateMsg: 'Find the better plan to continue',
      q: 'The child is most likely close to the balloon stall. Which plan should the mother use?',
      options: [
        { t: 'Plan A: check the nearest stalls first, ring by ring', ok: true,
          why: 'Correct! If the child is probably close, checking the nearest places first finds him soonest. This ring-by-ring search is breadth first search.' },
        { t: 'Plan B: follow one lane to its end before trying the next', ok: false,
          why: 'Plan B is depth first search. It is great for exploring everything, but it may walk far down the wrong lane while the child is two stalls away.' },
        { t: 'Walk around at random', ok: false,
          why: 'Random walking may check the same stalls again and again and miss others. A good search remembers where it has already looked.' }
      ]
    },

    ideas: {
      type: 'match', tag: 'Practice', title: 'Four ideas behind every traversal',
      intro: 'Choose the idea each statement is about.',
      gateMsg: 'Match all 6 statements to continue',
      options: ['Start vertex', 'Visited marking', 'Neighbour order', 'To-do list'], placeholder: 'Choose…',
      doneText: 'All 6 correct! A start, visited marks, a neighbour rule and a to-do list: every traversal needs all four.',
      items: [
        { v: 'Only vertices that can be reached from here are visited', a: 'Start vertex',
          why: 'The traversal spreads out from where it starts.', hint: 'Where does the traversal begin?' },
        { v: 'Without it, a cycle would send us round and round forever', a: 'Visited marking',
          why: 'We must remember where we have already been.', hint: 'What stops us from going in circles?' },
        { v: 'On this page, the smaller number always goes first', a: 'Neighbour order',
          why: 'A fixed rule makes the order predictable.', hint: 'Which idea decides between several neighbours?' },
        { v: 'A queue gives BFS; a stack gives DFS', a: 'To-do list',
          why: 'The structure that holds vertices waiting to be explored decides the traversal.', hint: 'Where do we keep the vertices still to explore?' },
        { v: 'Change it, and the same algorithm visits vertices in a different but correct order', a: 'Neighbour order',
          why: 'Traversal orders are not unique.', hint: 'What changes the order without breaking the algorithm?' },
        { v: 'A set or an array of true and false values', a: 'Visited marking',
          why: 'It records which vertices have been seen.', hint: 'What do we store for every vertex?' }
      ]
    },

    bfs: {
      type: 'predict', tag: 'Predict', title: 'Trace BFS',
      intro: 'Graph: 0 → [1, 2], 1 → [0, 3, 4], 2 → [0, 5, 6], and 3, 4, 5, 6 are leaves. Start at 0. Smaller neighbours first.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['queue = [0]', 'visit 0, add its unvisited neighbours'],
          q: 'What is the queue after visiting 0?', options: ['[1, 2]', '[2, 1]', '[1]'], a: 0,
          out: ['0 → neighbours 1, 2  →  queue [1, 2]'],
          why: 'Neighbours are added in increasing order at the back.' },
        { prompt: ['queue = [1, 2]', 'take 1 from the front'],
          q: 'What is the queue after visiting 1?', options: ['[3, 4, 2]', '[2, 3, 4]', '[2]'], a: 1,
          out: ['1 → neighbours 0 (visited), 3, 4', 'queue [2, 3, 4]'],
          why: 'New vertices join at the back, behind 2.' },
        { prompt: [['# keep going until the queue is empty', 'c']],
          q: 'What is the full BFS order?', options: ['0 1 3 4 2 5 6', '0 1 2 3 4 5 6', '0 2 1 6 5 4 3'], a: 1,
          out: ['level 0: 0', 'level 1: 1 2', 'level 2: 3 4 5 6'],
          why: 'BFS finishes one level before it starts the next.' },
        { prompt: [['# the same graph', 'c'], 'distance of 5 from 0 = ?'],
          q: 'How many edges from 0 to 5?', options: ['1', '2', '3'], a: 1,
          out: ['0 → 2 → 5  →  d = 2'],
          why: 'BFS levels are distances in edges.' },
        { prompt: ['when should a vertex be marked visited?'],
          q: 'Choose the correct moment.', options: ['When it is added to the queue', 'When it is taken out of the queue'], a: 0,
          out: ['mark on ADD  →  each vertex enters the queue only once'],
          why: 'Marking late lets the same vertex join the queue several times.' }
      ]
    },

    dfs: {
      type: 'predict', tag: 'Predict', title: 'Trace DFS',
      intro: 'The same graph: 0 → [1, 2], 1 → [0, 3, 4], 2 → [0, 5, 6]. Start at 0. Smaller neighbours first.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['visit 0', 'unvisited neighbours: 1, 2'],
          q: 'Where does DFS go next?', options: ['1', '2', 'Both, at the same time'], a: 0,
          out: ['go deeper into 1 (the smaller neighbour)', 'stack: [0, 1]'],
          why: 'DFS follows one neighbour all the way before trying the next.' },
        { prompt: ['at 1: neighbours 0 (visited), 3, 4'],
          q: 'Where does DFS go next?', options: ['2', '3', '4'], a: 1,
          out: ['go deeper into 3  →  stack: [0, 1, 3]'],
          why: 'It keeps going deep before coming back to 2.' },
        { prompt: ['at 3: the only neighbour, 1, is visited'],
          q: 'What happens now?', options: ['DFS stops', 'Backtrack to 1 and try its next neighbour', 'Jump to 2'], a: 1,
          out: ['pop 3  →  back at 1', 'next unvisited neighbour of 1: 4'],
          why: 'A dead end means backtrack, not stop.' },
        { prompt: [['# continue to the end', 'c']],
          q: 'What is the full DFS order?', options: ['0 1 2 3 4 5 6', '0 1 3 4 2 5 6', '0 2 5 6 1 3 4'], a: 1,
          out: ['0 → 1 → 3, back, 4, back, back', '→ 2 → 5, back, 6'],
          why: 'The whole subtree under 1 is finished before 2 is touched.' },
        { prompt: ['directed graph: 0 → 1 → 2 → 0', 'DFS from 0: stack [0, 1, 2]', '2 sees neighbour 0'],
          q: 'What does this edge 2 → 0 tell you?', options: ['Nothing special', 'It is a back edge: the graph has a cycle', 'The graph is disconnected'], a: 1,
          out: ['0 is still on the stack  →  back edge  →  cycle'],
          why: 'An edge to a vertex still on the stack points back to an ancestor.' }
      ]
    },

    cmp: {
      type: 'match', tag: 'Practice', title: 'BFS or DFS?',
      intro: 'Choose the traversal that suits each task better.',
      gateMsg: 'Sort all 6 tasks to continue',
      options: ['BFS', 'DFS'], placeholder: 'BFS or DFS?',
      doneText: 'All 6 correct! Nearest-first questions want BFS; go-deep questions like cycles, ordering and mazes want DFS.',
      items: [
        { v: 'Fewest stops between two metro stations', a: 'BFS',
          why: 'BFS finds the path with the fewest edges.', hint: 'Which one explores by levels?' },
        { v: 'Does this directed graph have a cycle?', a: 'DFS',
          why: 'DFS finds back edges.', hint: 'Which one keeps the current path on a stack?' },
        { v: 'Order college courses so every prerequisite comes first', a: 'DFS',
          why: 'Topological sorting is built on DFS.', hint: 'Which one finishes a whole branch before moving on?' },
        { v: 'Show everyone within two friend steps of you', a: 'BFS',
          why: 'Levels 1 and 2 of a BFS are exactly that.', hint: 'Which one counts distance in steps?' },
        { v: 'Find any way out of a maze', a: 'DFS',
          why: 'Follow one corridor to the end, then backtrack.', hint: 'Which one is like walking down one corridor at a time?' },
        { v: 'It uses a queue', a: 'BFS',
          why: 'First in, first out keeps BFS level by level.', hint: 'Which structure is first in, first out?' }
      ]
    },

    mist: {
      type: 'match', tag: 'Practice', title: 'Correct or mistake?',
      intro: 'Decide whether each statement is correct or a common mistake.',
      gateMsg: 'Judge all 6 statements to continue',
      options: ['Correct', 'Mistake'], placeholder: 'Correct or mistake?',
      doneText: 'All 6 correct! You will avoid the traps that cost most students marks.',
      items: [
        { v: 'Mark a vertex visited when it is added to the BFS queue', a: 'Correct',
          why: 'Then no vertex can join the queue twice.', hint: 'What happens if two vertices both add the same neighbour?' },
        { v: 'Use a stack to get a BFS order', a: 'Mistake',
          why: 'A stack gives DFS. BFS needs a queue.', hint: 'Which structure decides the traversal?' },
        { v: 'Use BFS to find the cheapest route in a road map with distances', a: 'Mistake',
          why: 'BFS counts edges, not weights. Use Dijkstra.', hint: 'Does BFS look at the numbers on the edges?' },
        { v: 'For a disconnected graph, start a new traversal from each unvisited vertex', a: 'Correct',
          why: 'One traversal reaches only one component.', hint: 'Can one traversal cross to a part with no edges to it?' },
        { v: 'A different neighbour order gives a different, but still correct, traversal', a: 'Correct',
          why: 'Traversal orders are not unique.', hint: 'Is there only one right order?' },
        { v: 'One DFS from any vertex always visits every vertex', a: 'Mistake',
          why: 'Not in a disconnected or directed graph.', hint: 'Think of two separate parts.' }
      ]
    },

    quiz: {
      type: 'quiz', pass: 7,
      gateMsg: 'Submit the quiz to continue',
      questions: [
        { q: 'Which data structure does BFS use?', o: ['Stack', 'Queue', 'Heap', 'Array of arrays'], a: 1, review: 'gt-s2',
          why: 'A queue is first in, first out, so vertices found earlier (closer to the start) are visited earlier.' },
        { q: 'DFS uses which structure (directly or through recursion)?', o: ['Queue', 'Stack', 'Priority queue', 'Hash table'], a: 1, review: 'gt-s3',
          why: 'A stack is last in, first out, so the newest vertex is explored first. Recursion uses the call stack.' },
        { q: 'Time complexity of BFS and DFS with an adjacency list?', o: ['O(V)', 'O(V + E)', 'O(V × E)', 'O(E log V)'], a: 1, review: 'gt-s4',
          why: 'Every vertex is processed once and every edge is checked once (or twice in an undirected graph).' },
        { q: 'Which traversal finds the shortest path (fewest edges) in an unweighted graph?', o: ['DFS', 'BFS', 'Both always', 'Neither'], a: 1, review: 'gt-s2',
          why: 'BFS reaches vertices level by level, so each vertex is reached by the fewest edges.' },
        { q: 'Why do we mark vertices as visited?', o: ['To save memory', 'To make the output sorted', 'To avoid visiting a vertex again and looping forever in a cycle', 'Only DFS needs it'], a: 2, review: 'gt-s1',
          why: 'Without visited marks, a cycle sends the traversal around forever.' },
        { q: 'In DFS, an edge to a vertex that is still on the stack is called:', o: ['A tree edge', 'A back edge, which shows a cycle', 'A cross edge', 'A weighted edge'], a: 1, review: 'gt-s3',
          why: 'It points back to an ancestor, so a cycle exists.' },
        { q: 'How do you visit every vertex of a disconnected graph?', o: ['One BFS from any vertex is enough', 'Start a new traversal from every vertex that is still unvisited', 'Convert it to a tree first', 'It is impossible'], a: 1, review: 'gt-s5',
          why: 'Each unvisited vertex starts a new traversal. The number of starts equals the number of connected components.' },
        { q: 'Which can use more memory on a very wide graph with many vertices on one level?', o: ['BFS, because the queue holds a whole level', 'DFS, because it uses recursion', 'Both need the same', 'Neither uses memory'], a: 0, review: 'gt-s4',
          why: 'BFS keeps all vertices of the current level in the queue. DFS keeps only the current path.' },
        { q: 'Graph: 0 → [1, 2], 1 → [3], 2 → [3], 3 → []. What is the BFS order from 0?', o: ['0 1 3 2', '3 1 2 0', '0 1 2 3', '0 2 1 3'], a: 2, review: 'gt-s2',
          why: 'Level 1 is 1 and 2; level 2 is 3. BFS finishes a level before the next.' },
        { q: 'Why does a recursive DFS need no stack written by you?', o: ['It uses a queue instead', 'The function calls use the computer’s call stack', 'It visits every vertex twice', 'It sorts the vertices first'], a: 1, review: 'gt-s3',
          why: 'Each recursive call waits on the call stack, which plays the role of the DFS stack.' }
      ]
    },

    apply: {
      type: 'match', mode: 'check', tag: 'Your turn', title: 'Degrees of separation',
      intro: 'Use the code and its output.',
      gateMsg: 'Answer every question correctly to finish',
      placeholder: 'Choose…', checkLabel: 'Check my answers',
      doneText: 'Perfect! A queue gives BFS, and BFS levels are exactly the “friend steps” the app wants.',
      items: [
        { v: 'Which traversal does this code perform?', label: 'Traversal',
          options: ['BFS', 'DFS'], a: 'BFS',
          why: 'It takes from the front of a queue and adds to the back.', hint: 'Look at popleft and append.' },
        { v: 'How many friend steps is Kabir from you?', label: 'Kabir',
          options: ['2', '3', '4'], a: '3',
          why: 'You → Asha (or Ravi) → Meena → Kabir.', hint: 'Look at the output.' },
        { v: 'Which student is taken out of the queue right after “You”?', label: 'Second out',
          options: ['Asha', 'Ravi', 'Meena'], a: 'Asha',
          why: 'Asha was added first, so she leaves first.', hint: 'Which name is first in You’s list?' },
        { v: 'How many students are friends of friends (exactly 2 steps)?', label: 'Distance 2',
          options: ['1', '2', '3'], a: '2',
          why: 'Meena and Imran.', hint: 'Count the 2s in the output.' },
        { v: 'Meena is reached from both Asha and Ravi. Why is she added only once?', label: 'Only once',
          options: ['Because of the “if v not in dist” check', 'Because Ravi has no edge to her', 'Because the queue is sorted'], a: 'Because of the “if v not in dist” check',
          why: 'dist works as the visited set.', hint: 'Which line stops repeats?' },
        { v: 'If we used a stack instead of a queue, would the distances always be the fewest steps?', label: 'With a stack',
          options: ['Yes', 'No'], a: 'No',
          why: 'A stack gives DFS, which can reach a vertex by a longer path first.', hint: 'Which traversal guarantees the fewest edges?' }
      ]
    }
  },

  /* ---------- teacher explanations ----------
     A sentence is a plain string, or ["sentence", action, action, …].
     Never give away quiz or practice answers here: clues only. */
  explain: {
    'gt-home': [
      ['Hello gyus, and welcome to this lesson on graph traversal.', { wt: 'Today: GRAPH TRAVERSAL 🧭' }],
      'Traversing a graph means visiting every vertex, without getting lost and without going in circles.',
      ['There are two famous methods: breadth first search and depth first search.', { w: 'BFS and DFS' }],
      ['In this lesson you will watch both run step by step, race them against each other, and then trace them yourself.', { b: '#gt-home .ov-grid' }],
      ['The comparison slide runs BFS and DFS side by side on the same graph.', { c: '#gt-home .ov[data-go="gt-s4"]' }],
      ['At the end there is a short scored quiz. You need seven out of ten to pass.', { c: '#gt-home .ov[data-go="gt-quiz"]' }],
      'On every slide, press Listen to hear me explain it, and watch the marks I draw on the screen.',
      'Let us start with a quick warm-up. Press Next.'
    ],

    'gt-warm': [
      ['Here is a small puzzle from a gavchi jatra that is village mela.', { wt: 'Warm-up 🧠' }],
      'A little boy has wandered away from the balloon stall, and the lanes of stalls branch off in every direction.',
      ['His mother can search in two ways: ring by ring around the balloon stall, or one lane at a time, all the way to its end.', { b: '#gt-warm .grid2' }],
      'Children who wander off are usually close by. Which plan finds him sooner?',
      ['Choose your answer below. This question is not scored, so take your time, and read the feedback for every option you try.', { b: '#gt-warm .t-opts' }]
    ],

    'gt-goals': [
      ['Let us see what you will be able to do by the end of this lesson.', { wt: 'Your goals 🎯' }],
      ['First, you will explain the four ideas behind every traversal.', { h: '#gt-goals .t-goal:nth-child(1)' }],
      ['Second and third, you will trace breadth first search and depth first search.', { h: '#gt-goals .t-goal:nth-child(2)' }, { h: '#gt-goals .t-goal:nth-child(3)' }],
      ['Breadth means width: BFS spreads wide first. Depth means going down: DFS dives deep first.', { keep: 1 }, { n: 'breadth = wide · depth = deep', at: '#gt-goals .t-goal:nth-child(2)', p: 'tr' }],
      ['Fourth, you will choose BFS or DFS for a task.', { h: '#gt-goals .t-goal:nth-child(4)' }],
      ['And fifth, you will avoid the common mistakes.', { h: '#gt-goals .t-goal:nth-child(5)' }],
      ['Each goal gets a tick when you finish its activity. Let us begin.', { c: '#gt-goals .t-goal:nth-child(1) .t-tick' }, { n: 'gets a tick ✓', at: '#gt-goals .t-goal:nth-child(1) .t-tick', p: 'right' }]
    ],

    'gt-s1': [
      ['Traversal means visiting every vertex of a graph, one by one, by following its edges.', { wt: 'What is traversal? 🧭' }, { u: '#gt-s1 > p.sub' }],
      ['An array has a first element and a fixed order. A graph has neither, and it may have cycles.', { b: '#gt-s1 > p.sub + p' }],
      ['We traverse to search, to find routes, to check connectivity and to detect cycles.', { b: '#gt-s1 .note' }],
      ['Every traversal rests on four ideas.', { b: '#gt-s1 .g3' }],
      ['A start vertex: only vertices reachable from it are visited.', { h: '#gt-s1 .g3 .card:nth-child(1)' }],
      ['Visited marks: without them, a cycle sends us round forever.', { h: '#gt-s1 .g3 .card:nth-child(2)' }],
      ['A neighbour order, and a to-do list. A queue gives BFS, and a stack gives DFS.', { h: '#gt-s1 .g3 .card:nth-child(3)' }, { h: '#gt-s1 .g3 .card:nth-child(4)' }],
      ['Click these buttons for everyday pictures of the two strategies.', { b: '#antabs' }],
      ['And try this slider: walk a triangle without visited marks, and see what happens.', { c: '#nvs' }],
      'It is like a security guard who does not tick off the rooms he has checked. He may keep checking the same three rooms all night.',
      ['Now try the activity at the bottom.', { b: '#gt-s1 [data-act="ideas"] .t-match' }]
    ],

    'gt-s2': [
      ['Breadth first search visits the start, then all its neighbours, then their neighbours, level by level.', { wt: 'Breadth first search 🌊' }, { u: '#gt-s2 > p.sub' }],
      'It is like ripples spreading out when you drop a stone in a pond.',
      ['Here are the steps. Mark the start, and put it in a queue.', { h: '#gt-s2 ol.n li:nth-child(1)' }],
      ['Take the vertex at the front and visit it.', { h: '#gt-s2 ol.n li:nth-child(2)' }],
      ['Add each unvisited neighbour to the back, marking it as you add it.', { h: '#gt-s2 ol.n li:nth-child(3)' }],
      ['Why a queue? Vertices found first are explored first, which keeps BFS moving level by level.', { b: '#gt-s2 .note' }],
      ['Now watch BFS run. Choose a graph and a start vertex, and press Next.', { b: '#gt-s2 .tr' }],
      ['BFS gives the shortest path in an unweighted graph, because it reaches every vertex by the fewest edges.', { h: '#gt-s2 ul.n li:nth-child(1)' }],
      ['With an adjacency list, BFS takes O of V plus E time.', { h: '#gt-s2 ul.n li:nth-child(3)' }],
      ['Now try the prediction activity at the bottom.', { b: '#gt-s2 [data-act="bfs"] .t-stepper' }]
    ],

    'gt-s3': [
      ['Depth first search goes as deep as it can along one path. At a dead end, it backtracks and tries the next path.', { wt: 'Depth first search 🕳️' }, { u: '#gt-s3 > p.sub' }],
      'It is like exploring a maze with a ball of thread: follow one corridor to its end, then wind back to the last junction.',
      ['Visit the vertex, then go deeper into its first unvisited neighbour.', { h: '#gt-s3 ol.n li:nth-child(1)' }, { h: '#gt-s3 ol.n li:nth-child(2)' }],
      ['When there is nowhere new to go, backtrack.', { h: '#gt-s3 ol.n li:nth-child(3)' }],
      ['Why a stack? The newest vertex is explored first, so we keep going deeper. Recursion does the same with the call stack.', { b: '#gt-s3 .note' }],
      ['Watch DFS run. The stack shows the path from the start to the current vertex.', { b: '#gt-s3 .tr' }],
      ['A back edge, to a vertex still on the stack, means the graph has a cycle.', { h: '#gt-s3 ul.n li:nth-child(1)' }],
      ['DFS is used for cycle detection, topological sorting, and solving mazes.', { h: '#gt-s3 ul.n li:nth-child(3)' }],
      ['Now try the prediction activity at the bottom.', { b: '#gt-s3 [data-act="dfs"] .t-stepper' }]
    ],

    'gt-s4': [
      ['Let us compare the two traversals.', { wt: 'BFS vs DFS ⚖️' }, { b: '#gt-s4 .wrap' }],
      ['BFS uses a queue; DFS uses a stack or recursion.', { h: '#gt-s4 .wrap tr:nth-child(2)' }],
      ['Only BFS guarantees the fewest edges.', { h: '#gt-s4 .wrap tr:nth-child(4)' }],
      ['Both take O of V plus E time.', { h: '#gt-s4 .wrap tr:nth-child(5)' }],
      ['Their memory needs differ: BFS suffers on wide graphs, DFS on deep ones.', { h: '#gt-s4 .wrap tr:nth-child(6)' }],
      ['Now race them. Pick a graph and a start vertex.', { b: '#cgr' }],
      ['Step through both, and compare the order in which they visit.', { b: '#gt-s4 .a-grid' }],
      'Notice that both visit exactly the same vertices. Only the order differs.',
      ['Then try the activity at the bottom.', { b: '#gt-s4 [data-act="cmp"] .t-match' }]
    ],

    'gt-s5': [
      ['Some graphs need extra care.', { wt: 'Special cases ⚠️' }, { b: '#gt-s5 > .a-grid' }],
      ['In a disconnected graph, one traversal reaches only one part. Start again from each unvisited vertex.', { h: '#gt-s5 > .a-grid .card:nth-child(1)' }],
      ['In a directed graph, you may only follow the arrows, so some vertices may be unreachable.', { h: '#gt-s5 > .a-grid .card:nth-child(2)' }],
      ['And the order is not unique: a different neighbour rule gives a different, still correct, order.', { h: '#gt-s5 > .a-grid .card:nth-child(4)' }],
      ['Now the mistakes students often make. The first one is very common: marking visited too late in BFS.', { b: '#gt-s5 ul.n' }, { h: '#gt-s5 ul.n li:nth-child(1)' }],
      ['And this one: BFS counts edges, not weights. Weighted routes need Dijkstra’s algorithm, our next lesson.', { h: '#gt-s5 ul.n li:nth-child(5)' }],
      ['Click these buttons for advice on which traversal to use.', { b: '#wtabs' }],
      ['Then try the activity at the bottom.', { b: '#gt-s5 [data-act="mist"] .t-match' }]
    ],

    'gt-s6': [
      ['Here are BFS and DFS in Python. The graph is a dictionary of neighbour lists.', { wt: 'Traversal in Python 🐍' }, { u: '#gt-s6 > p.sub' }],
      ['Choose a program with these buttons.', { b: '#gt-s6 .row' }],
      ['This is BFS. Notice that a vertex is marked visited when it is added to the queue.', { h: '#c0', line: [6, 9] }],
      ['The loop takes from the front, visits, and adds unvisited neighbours to the back.', { h: '#c0', line: [10, 16] }],
      'The other tabs show recursive DFS, iterative DFS with an explicit stack, and BFS distances and components.',
      ['Use the copy button to paste a program into your own editor, and run it.', { c: '#cp' }]
    ],

    'gt-s7': [
      ['This slide is for practice. Neighbours are always taken in increasing order.', { wt: 'Practice ✍️' }, { u: '#gt-s7 > p.sub' }],
      ['Problem one asks for a BFS order, and problem two for a DFS order. Write the queue or the stack on paper as you go.', { u: '#gt-s7 > h3:nth-of-type(1)' }, { u: '#gt-s7 > h3:nth-of-type(2)' }],
      ['Problem three asks for shortest distances, using BFS levels.', { u: '#gt-s7 > h3:nth-of-type(3)' }],
      ['In the trainer, click the vertices in the order the traversal visits them. The page tells you at once if a click is wrong.', { b: '#trn' }],
      'Do each problem at least twice, once with BFS and once with DFS.',
      'When you are ready, press Next for the final quiz.'
    ],

    'gt-quiz': [
      ['Welcome to the final quiz. There are ten questions, and you need seven correct answers to pass.', { u: '#gt-quiz .t-eyebrow' }],
      ['Before you start, let us quickly revise the main ideas, without giving away any answers.', { wt: 'Quick revision 📝' }],
      ['BFS uses a queue and moves level by level.', { w: 'BFS = queue = levels' }],
      ['DFS uses a stack, or recursion, and goes deep first.', { w: 'DFS = stack = deep' }],
      ['Mark vertices as visited, and start again for every unreached part.', { w: 'visited marks · restart for each part' }],
      ['Read every question slowly.', { u: '#gt-quiz .t-q:nth-child(1) .t-q-t' }],
      ['Choose one answer for each question, then press Submit answers at the bottom.', { c: '#gt-quiz .t-quiz-submit' }],
      'After you submit, you will see the correct answer and a short explanation for every question.',
      'If you do not pass the first time, do not worry. Review the slides it suggests, and try again. All the best!'
    ],

    'gt-apply': [
      ['Let us finish with a feature you have seen in social apps: degrees of separation.', { wt: 'BFS in a social app 🤝' }],
      ['The friendships are stored as an adjacency list.', { h: '#gt-apply-code', line: [2, 7] }],
      ['The dictionary dist records each student’s distance, and also works as the visited set.', { h: '#gt-apply-code', line: [8, 9] }],
      ['The loop takes from the front of the queue and adds new students at the back.', { h: '#gt-apply-code', line: [10, 15] }, { n: 'queue → BFS', at: '#gt-apply-code', p: 'tr' }],
      ['The output shows every student’s distance from you.', { b: '#gt-apply pre.out' }],
      ['Now answer the questions below. Draw the network, and trace the queue on paper.', { b: '#gt-apply .t-match' }],
      'Choose all the answers first, then press Check my answers. If something is wrong, read the hint and try again.',
      ['Finally, read the big idea and the key takeaways. They are a perfect summary for your revision notes.', { b: '#gt-apply .box.exam' }],
      'Well done for finishing this lesson. Next, we will add weights to the edges, and meet Dijkstra’s algorithm!'
    ]
  }
};
