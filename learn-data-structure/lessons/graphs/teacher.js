/* ==========================================================================
   LESSON DATA: Graphs
   Read by assets/teacher/teacher.js. Contains this lesson's slide list,
   learning goals, activities, final quiz and teacher explanations.
   Format: see assets/teacher/README.md
   ========================================================================== */
(window.IDN_TEACH = window.IDN_TEACH || {}).lesson = {
  root: 'dsa-gr',

  /* ---------- slides, in order ---------- */
  slides: [
    { id: 'gr-home',  label: 'Home',            badge: '⌂' },
    { id: 'gr-warm',  label: 'Warm-up',         badge: '★', task: 'warm' },
    { id: 'gr-goals', label: 'Goals',           badge: '🎯' },
    { id: 'gr-s1',    label: 'What is a graph', task: 'words' },
    { id: 'gr-s2',    label: 'Graph lab' },
    { id: 'gr-s3',    label: 'Types',           task: 'types' },
    { id: 'gr-s4',    label: 'Matrix',          task: 'mat' },
    { id: 'gr-s5',    label: 'List',            task: 'lst' },
    { id: 'gr-s6',    label: 'Matrix or list',  task: 'pick' },
    { id: 'gr-s7',    label: 'Python' },
    { id: 'gr-s8',    label: 'Practice' },
    { id: 'gr-quiz',  label: 'Quiz',            badge: '✓', task: 'quiz' },
    { id: 'gr-apply', label: 'Use it',          badge: '→', task: 'apply' }
  ],

  /* ---------- learning goals (tick when the matching activity is done) ---------- */
  goals: [
    { act: 'words', t: 'Use the graph words: <b>vertex, edge, degree, path, cycle</b>.', sub: 'Ticks when you match all 6 examples on the “What is a graph” slide.' },
    { act: 'types', t: 'Recognise <b>weighted, directed, disconnected</b> and <b>acyclic</b> graphs.', sub: 'Ticks when you sort all 6 examples on the “Types” slide.' },
    { act: 'mat',   t: 'Write the <b>adjacency matrix</b> of a graph.', sub: 'Ticks when you make all 5 predictions on the “Matrix” slide.' },
    { act: 'lst',   t: 'Write the <b>adjacency list</b> of a graph.', sub: 'Ticks when you make all 5 predictions on the “List” slide.' },
    { act: 'pick',  t: 'Choose between a <b>matrix</b> and a <b>list</b> for a real task.', sub: 'Ticks when you sort all 6 tasks on the “Matrix or list” slide.' }
  ],

  doneText: '🏁 Lesson complete! You have finished every activity on graphs. Well done!',

  /* ---------- activities ---------- */
  activities: {

    warm: {
      type: 'warmup', tag: 'Think', title: 'What does the metro map really show?',
      gateMsg: 'Find the best answer to continue',
      q: 'Which description of the metro map is the most useful for a computer?',
      options: [
        { t: 'A set of stations, plus a list of which pairs of stations are joined by a track', ok: true,
          why: 'Correct! Points plus the connections between them: that is exactly a graph. The stations are vertices and the tracks are edges.' },
        { t: 'A list of stations in alphabetical order', ok: false,
          why: 'An alphabetical list loses the most important information: which stations you can travel between.' },
        { t: 'A photo of the map, stored pixel by pixel', ok: false,
          why: 'A computer cannot plan a journey from pixels. It needs to know which stations are connected.' }
      ]
    },

    words: {
      type: 'match', tag: 'Practice', title: 'Name the part',
      intro: 'Think of a road map. Choose the graph word for each example.',
      gateMsg: 'Match all 6 examples to continue',
      options: ['Vertex', 'Edge', 'Degree', 'Path', 'Cycle'], placeholder: 'Choose…',
      doneText: 'All 6 correct! Things are vertices, connections are edges, and walks along edges are paths and cycles.',
      items: [
        { v: 'A city on the map', a: 'Vertex',
          why: 'A point of the graph.', hint: 'Is it a thing, or a connection between things?' },
        { v: 'A road joining two cities', a: 'Edge',
          why: 'A connection between two vertices.', hint: 'It joins two points.' },
        { v: 'The number of roads that meet at one city', a: 'Degree',
          why: 'Degree counts the edges at a vertex.', hint: 'It is a count, not a route.' },
        { v: 'A route from Pune to Nagpur through other cities', a: 'Path',
          why: 'A sequence of edges from one vertex to another.', hint: 'Does it end where it started?' },
        { v: 'A round trip that ends in the city where it started', a: 'Cycle',
          why: 'A path whose start and end are the same vertex.', hint: 'Where does the trip end?' },
        { v: 'A person in a social network', a: 'Vertex',
          why: 'People are the points; friendships are the edges.', hint: 'Is a person a thing or a connection?' }
      ]
    },

    types: {
      type: 'match', tag: 'Practice', title: 'Which type is it?',
      intro: 'Each example shows one property most clearly. Choose it.',
      gateMsg: 'Sort all 6 examples to continue',
      options: ['Weighted', 'Directed', 'Disconnected', 'Acyclic'], placeholder: 'Choose…',
      doneText: 'All 6 correct! Numbers on edges: weighted. Arrows: directed. Unreachable parts: disconnected. No way back: acyclic.',
      items: [
        { v: 'A road map with the distance in km written on every road', a: 'Weighted',
          why: 'Each edge carries a number.', hint: 'What is written on the edges?' },
        { v: 'Instagram “follows”: A can follow B without B following A', a: 'Directed',
          why: 'Each edge has a direction.', hint: 'Does the connection work both ways?' },
        { v: 'Two islands with towns on each, and no bridge or ferry between them', a: 'Disconnected',
          why: 'Some vertices cannot be reached from others.', hint: 'Can you reach every town from every other town?' },
        { v: 'A family tree, drawn from grandparents to grandchildren', a: 'Acyclic',
          why: 'You can never come back to where you started.', hint: 'Can you walk in a circle?' },
        { v: 'One-way streets in an old city centre', a: 'Directed',
          why: 'You may drive only one way along each edge.', hint: 'Can you drive both ways?' },
        { v: 'Train fares between cities, in rupees', a: 'Weighted',
          why: 'Each connection has a cost.', hint: 'What does each edge carry?' }
      ]
    },

    mat: {
      type: 'predict', tag: 'Predict', title: 'Fill the adjacency matrix',
      intro: 'Vertices are numbered 0, 1, 2, … mat[i][j] = 1 means there is an edge from i to j.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['undirected graph, 3 vertices', 'edges: 0 – 1,  1 – 2'],
          q: 'What is <code>mat[1][0]</code>?', options: ['0', '1'], a: 1,
          out: ['edge 0 – 1 works both ways', 'mat[0][1] = 1 and mat[1][0] = 1'],
          why: 'In an undirected graph, every edge fills two cells.' },
        { prompt: [['# the same graph', 'c'], 'row 1 = [1, 0, 1]'],
          q: 'What does the sum of row 1 tell you?', options: ['The degree of vertex 1, which is 2', 'The number of vertices', 'The number of edges'], a: 0,
          out: ['1 + 0 + 1 = 2  →  vertex 1 has 2 neighbours'],
          why: 'In an undirected graph, a row sum is the degree of that vertex.' },
        { prompt: ['directed graph, 3 vertices', 'edge 2 → 0'],
          q: 'Which cell becomes 1?', options: ['mat[2][0]', 'mat[0][2]', 'Both'], a: 0,
          out: ['row = where the edge starts, column = where it ends', 'mat[2][0] = 1,  mat[0][2] stays 0'],
          why: 'A directed edge fills only one cell.' },
        { prompt: ['any simple graph', 'mat[i][i] = ?'],
          q: 'What is on the diagonal?', options: ['0', '1', 'The degree'], a: 0,
          out: ['no vertex is joined to itself  →  mat[i][i] = 0'],
          why: 'A simple graph has no self-loops.' },
        { prompt: ['undirected graph with 4 edges'],
          q: 'How many 1s does its adjacency matrix contain?', options: ['4', '8', '16'], a: 1,
          out: ['each edge fills two cells  →  2 × 4 = 8'],
          why: 'mat[i][j] and mat[j][i] are both set for every edge.' }
      ]
    },

    lst: {
      type: 'predict', tag: 'Predict', title: 'Fill the adjacency list',
      intro: 'adjList[i] holds the neighbours of vertex i.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['undirected graph', 'edges: 0 – 1,  0 – 2,  1 – 2', 'adjList[0] = ?'],
          q: 'What is <code>adjList[0]</code>?', options: ['[1, 2]', '[1]', '[0, 1, 2]'], a: 0,
          out: ['0 is joined to 1 and to 2  →  [1, 2]'],
          why: 'List every vertex that shares an edge with 0.' },
        { prompt: ['directed graph', 'edges: 1 → 0,  2 → 0,  1 → 2', 'adjList[0] = ?'],
          q: 'What is <code>adjList[0]</code>?', options: ['[1, 2]', '[] (empty)', '[0]'], a: 1,
          out: ['no edge starts at 0  →  adjList[0] = []'],
          why: 'A directed list stores only outgoing edges.' },
        { prompt: [['# the same directed graph', 'c'], 'adjList[1] = ?'],
          q: 'What is <code>adjList[1]</code>?', options: ['[0, 2]', '[0]', '[2]'], a: 0,
          out: ['1 → 0 and 1 → 2  →  [0, 2]'],
          why: 'Both edges start at vertex 1.' },
        { prompt: ['undirected graph with E edges'],
          q: 'How many entries do all the lists hold together?', options: ['E', '2E', 'V × V'], a: 1,
          out: ['each edge a – b appears in a’s list and in b’s list  →  2E'],
          why: 'An undirected edge is stored twice.' },
        { prompt: ['weighted edge 0 – 3 with weight 7'],
          q: 'What does <code>adjList[0]</code> store for this edge?', options: ['3', '(3, 7)', '7'], a: 1,
          out: ['adjList[0] contains (3, 7)   (neighbour, weight)'],
          why: 'A weighted list keeps the neighbour and the weight together.' }
      ]
    },

    pick: {
      type: 'match', tag: 'Practice', title: 'Matrix or list?',
      intro: 'Think about memory and about which question you ask most often.',
      gateMsg: 'Sort all 6 tasks to continue',
      options: ['Adjacency matrix', 'Adjacency list'], placeholder: 'Choose…',
      doneText: 'All 6 correct! Dense graphs and quick “is there an edge?” questions suit a matrix; big sparse graphs and neighbour walks suit a list.',
      items: [
        { v: 'A road network of 1,000 cities, each with about 4 roads', a: 'Adjacency list',
          why: 'It is sparse: a matrix would be mostly zeros.', hint: 'How many of the 1,000 × 1,000 cells would be used?' },
        { v: 'A small graph where almost every vertex is joined to every other', a: 'Adjacency matrix',
          why: 'It is dense, so the matrix is not wasted.', hint: 'Would most cells be 1?' },
        { v: 'You often ask: “Is there an edge between u and v?”', a: 'Adjacency matrix',
          why: 'One cell lookup, O(1).', hint: 'Which structure answers in one step?' },
        { v: 'You visit every neighbour of every vertex, as BFS does', a: 'Adjacency list',
          why: 'Each list holds exactly the neighbours, so the total work is O(V + E).', hint: 'Which one avoids scanning a full row?' },
        { v: 'A social network with crores of users, each with a few hundred friends', a: 'Adjacency list',
          why: 'V × V cells would never fit in memory.', hint: 'Work out V × V for crores of users.' },
        { v: 'Flight connections between 10 airports, where most pairs are connected', a: 'Adjacency matrix',
          why: 'Small and dense: 100 cells is nothing.', hint: 'Is the graph small, and are most pairs joined?' }
      ]
    },

    quiz: {
      type: 'quiz', pass: 7,
      gateMsg: 'Submit the quiz to continue',
      questions: [
        { q: 'In a graph, the connections between vertices are called:', o: ['Nodes', 'Edges', 'Leaves', 'Roots'], a: 1, review: 'gr-s1',
          why: 'Vertices (nodes) are the points; edges are the connections between them.' },
        { q: 'What is the maximum number of edges in an undirected simple graph with 5 vertices?', o: ['5', '20', '10', '25'], a: 2, review: 'gr-s1',
          why: 'V(V − 1)/2 = 5 × 4 / 2 = 10.' },
        { q: 'The adjacency matrix of an undirected graph is always:', o: ['Symmetric', 'All ones', 'Upper triangular', 'The identity matrix'], a: 0, review: 'gr-s4',
          why: 'Every edge i – j sets both mat[i][j] and mat[j][i].' },
        { q: 'A directed graph has the edge 2 → 5. Which cell is set to 1?', o: ['mat[5][2]', 'Both cells', 'mat[2][2]', 'mat[2][5]'], a: 3, review: 'gr-s4',
          why: 'The row is where the edge starts and the column is where it ends.' },
        { q: 'How much memory does an adjacency list need?', o: ['O(V²)', 'O(V + E)', 'O(E²)', 'O(1)'], a: 1, review: 'gr-s6',
          why: 'One list per vertex, plus one entry per edge end.' },
        { q: 'Checking whether the edge u – v exists takes O(1) time in:', o: ['An adjacency list', 'Neither', 'An adjacency matrix', 'Both'], a: 2, review: 'gr-s6',
          why: 'The matrix answers by reading a single cell.' },
        { q: 'A graph in which you can never walk around and come back to the start is:', o: ['Cyclic', 'Weighted', 'Complete', 'Acyclic'], a: 3, review: 'gr-s3',
          why: 'Acyclic means it has no cycles.' },
        { q: 'In an undirected graph, the sum of row i of the adjacency matrix is:', o: ['The degree of vertex i', 'The number of vertices', 'The number of edges', 'Always 1'], a: 0, review: 'gr-s4',
          why: 'Each 1 in the row is one neighbour of vertex i.' },
        { q: 'For the undirected edge a – b, the adjacency list stores:', o: ['Only b in a’s list', 'b in a’s list and a in b’s list', 'Only a in b’s list', 'Nothing'], a: 1, review: 'gr-s5',
          why: 'An undirected edge works both ways, so it is stored in both lists.' },
        { q: 'Which representation suits a sparse graph with millions of vertices?', o: ['Adjacency matrix', 'Either: they use the same memory', 'Adjacency list', 'A V × V table of weights'], a: 2, review: 'gr-s6',
          why: 'A list uses O(V + E) memory; a matrix needs V × V cells, which is far too many.' }
      ]
    },

    apply: {
      type: 'match', mode: 'check', tag: 'Your turn', title: 'The friendship network',
      intro: 'Use the code and its output. Each student is a vertex and each friendship is an edge.',
      gateMsg: 'Answer every question correctly to finish',
      placeholder: 'Choose…', checkLabel: 'Check my answers',
      doneText: 'Perfect! An undirected adjacency list stores each friendship twice, so the edges are half the total of the degrees.',
      items: [
        { v: 'Is this graph directed or undirected?', label: 'Direction',
          options: ['Directed', 'Undirected'], a: 'Undirected',
          why: 'Every friendship appears in both students’ lists.', hint: 'If Asha lists Ravi, does Ravi list Asha?' },
        { v: 'How many edges (friendships) are there?', label: 'Edges',
          options: ['4', '8', '5'], a: '4',
          why: 'The degrees add up to 8, and each edge is counted twice.', hint: 'Add the printed numbers, then halve.' },
        { v: 'Who has the highest degree?', label: 'Most friends',
          options: ['Asha', 'Ravi', 'Meena'], a: 'Ravi',
          why: 'Ravi has 3 friends.', hint: 'Look at the output.' },
        { v: 'Is the graph connected?', label: 'Connected?',
          options: ['Yes', 'No'], a: 'No',
          why: 'Zoya has no edges, so nobody can reach her.', hint: 'Can every student reach every other one?' },
        { v: 'What size would the adjacency matrix be?', label: 'Matrix size',
          options: ['4 × 4', '5 × 5', '8 × 8'], a: '5 × 5',
          why: 'One row and one column per student.', hint: 'Count the vertices.' },
        { v: 'Is there a cycle?', label: 'Cycle?',
          options: ['Yes', 'No'], a: 'Yes',
          why: 'Asha – Ravi – Meena – Asha.', hint: 'Can you start at Asha and come back to her?' }
      ]
    }
  },

  /* ---------- teacher explanations ----------
     A sentence is a plain string, or ["sentence", action, action, …].
     Never give away quiz or practice answers here: clues only. */
  explain: {
    'gr-home': [
      ['Hello, and welcome to Module four, and to our first lesson on graphs.', { wt: 'Today: GRAPHS 🕸️' }],
      'A tree has one root and branches that never meet again. A graph is freer: anything can connect to anything.',
      ['Cities and roads, friends and followers, web pages and links: all of these are graphs.', { w: 'things + connections = graph' }],
      ['In this lesson you will learn the words, build your own graph in a lab, and store a graph in two ways: a matrix and a list.', { b: '#gr-home .ov-grid' }],
      ['The graph lab updates the matrix and the list as you draw.', { c: '#gr-home .ov[data-go="gr-s2"]' }],
      ['At the end there is a short scored quiz. You need seven out of ten to pass.', { c: '#gr-home .ov[data-go="gr-quiz"]' }],
      'On every slide, press Listen to hear me explain it, and watch the marks I draw on the screen.',
      'Let us start with a quick warm-up. Press Next.'
    ],

    'gr-warm': [
      ['Here is a small puzzle about the metro.', { wt: 'Warm-up 🧠' }],
      ['A metro map shows stations, and the tracks between them.', { b: '#gr-warm .grid2' }],
      'Notice what the map leaves out: the real distances, the buildings, the roads above ground.',
      'If a computer had to plan your journey, what would it need to know?',
      ['Choose your answer below. This question is not scored, so take your time, and read the feedback for every option you try.', { b: '#gr-warm .t-opts' }]
    ],

    'gr-goals': [
      ['Let us see what you will be able to do by the end of this lesson.', { wt: 'Your goals 🎯' }],
      ['First, you will use the graph words: vertex, edge, degree, path and cycle.', { h: '#gr-goals .t-goal:nth-child(1)' }],
      ['Second, you will recognise the main types of graph.', { h: '#gr-goals .t-goal:nth-child(2)' }],
      ['Third and fourth, you will write a graph as an adjacency matrix and as an adjacency list.', { h: '#gr-goals .t-goal:nth-child(3)' }, { h: '#gr-goals .t-goal:nth-child(4)' }],
      ['Adjacent simply means next to each other, joined by one edge.', { keep: 1 }, { n: 'adjacent = joined by one edge', at: '#gr-goals .t-goal:nth-child(3)', p: 'tr' }],
      ['And fifth, you will choose the right one for a real task.', { h: '#gr-goals .t-goal:nth-child(5)' }],
      ['Each goal gets a tick when you finish its activity. Let us begin.', { c: '#gr-goals .t-goal:nth-child(1) .t-tick' }, { n: 'gets a tick ✓', at: '#gr-goals .t-goal:nth-child(1) .t-tick', p: 'right' }]
    ],

    'gr-s1': [
      ['A graph is a way to show things and the connections between them.', { wt: 'What is a graph? 🕸️' }, { u: '#gr-s1 > p.sub' }],
      ['It is a non-linear structure made of vertices, also called nodes, and edges, the connections.', { b: '#gr-s1 > p.sub + p' }],
      ['On a map, each city is a vertex and each road is an edge.', { b: '#gr-s1 .note' }],
      ['Here are the words you must know.', { b: '#gr-s1 .g3' }],
      ['Two vertices joined by an edge are adjacent; they are neighbours.', { h: '#gr-s1 .g3 .card:nth-child(3)' }],
      ['The degree of a vertex is the number of edges that meet there. In a directed graph we count arrows in and arrows out separately.', { h: '#gr-s1 .g3 .card:nth-child(4)' }],
      ['A path is a route along edges, and a cycle is a path that comes back to where it started.', { h: '#gr-s1 .g3 .card:nth-child(5)' }, { h: '#gr-s1 .g3 .card:nth-child(6)' }],
      ['Click these buttons to see graphs from real life.', { b: '#rltabs' }],
      'Think of your phone’s contacts and who calls whom. That is a graph too.',
      ['In this lesson we use simple graphs: no self-loops, and at most one edge between two vertices.', { h: '#gr-s1 ul.n li:nth-child(1)' }],
      ['Now try the activity at the bottom.', { b: '#gr-s1 [data-act="words"] .t-match' }]
    ],

    'gr-s2': [
      ['This is your own graph lab. Draw a graph, and watch the computer store it.', { wt: 'Graph lab ✏️' }],
      ['Choose a tool from this row: add a vertex, add an edge, move, or delete.', { b: '#gr-s2 > p.sub + .row' }],
      ['Then click on the drawing area.', { b: '#lsv' }],
      ['You can switch between undirected and directed edges, and between unweighted and weighted.', { b: '#gr-s2 > p.sub + .row + .row' }],
      ['Or start from one of these ready-made graphs.', { b: '#lpre' }],
      ['As you draw, the adjacency matrix updates here.', { b: '#lmat' }],
      ['And the adjacency list updates here.', { b: '#llst' }],
      'Notice how both describe exactly the same graph, just in different shapes.',
      ['The degrees, and some facts about your graph, are shown below.', { b: '#ldeg' }],
      'Try this: draw a triangle, then switch to directed, and see how the matrix changes.'
    ],

    'gr-s3': [
      ['Graphs come in several types. Click a type to see an example.', { wt: 'Types of graphs 🔍' }, { b: '#tytabs' }],
      ['The picture and the explanation change with each button.', { b: '#tysv' }, { b: '#tyinfo' }],
      ['This table groups the types into four questions.', { b: '#gr-s3 .wrap' }],
      ['Is there a number on each edge? Then the graph is weighted.', { h: '#gr-s3 .wrap tr:nth-child(2)' }],
      ['Do the edges have arrowheads? Then it is directed.', { h: '#gr-s3 .wrap tr:nth-child(3)' }],
      ['Can you reach every vertex from every other? Then it is connected.', { h: '#gr-s3 .wrap tr:nth-child(4)' }],
      ['Can you walk around and return to the start? Then it has a cycle.', { h: '#gr-s3 .wrap tr:nth-child(5)' }],
      'A one-way street map is directed. A road map with distances is weighted. Many real graphs are both.',
      ['Remember: a graph has one answer in each row.', { b: '#gr-s3 .note' }],
      ['Now try the activity at the bottom.', { b: '#gr-s3 [data-act="types"] .t-match' }]
    ],

    'gr-s4': [
      ['The first way to store a graph is an adjacency matrix: a table of zeros and ones.', { wt: 'Adjacency matrix 🔢' }],
      ['For n vertices, make an n by n table filled with zeros.', { h: '#gr-s4 > p.sub + ul.n li:nth-child(1)' }],
      ['If there is an edge from i to j, put a one in row i, column j.', { h: '#gr-s4 > p.sub + ul.n li:nth-child(2)' }],
      ['In an undirected graph, set both cells, so the table is symmetric.', { h: '#gr-s4 > p.sub + ul.n li:nth-child(3)' }],
      ['In a directed graph, the row is where the edge starts and the column is where it ends.', { h: '#gr-s4 > p.sub + ul.n li:nth-child(4)' }],
      'It is like a railway distance chart at a station: rows and columns are cities, and each cell answers one question about a pair.',
      ['Step through the example here.', { b: '#gr-s4 .sx' }],
      ['Two useful facts: the diagonal is always zero, and a row sum gives the degree.', { b: '#gr-s4 .sx + ul.n' }],
      ['Now try the prediction activity at the bottom.', { b: '#gr-s4 [data-act="mat"] .t-stepper' }]
    ],

    'gr-s5': [
      ['The second way to store a graph is an adjacency list: every vertex keeps its own list of neighbours.', { wt: 'Adjacency list 📋' }],
      ['Make an array of n lists, one for each vertex.', { h: '#gr-s5 ul.n li:nth-child(1)' }],
      ['List i holds every vertex joined to vertex i.', { h: '#gr-s5 ul.n li:nth-child(2)' }],
      ['For an undirected edge, put each vertex in the other’s list.', { h: '#gr-s5 ul.n li:nth-child(3)' }],
      ['For a directed edge, only the starting vertex gets the entry.', { h: '#gr-s5 ul.n li:nth-child(4)' }],
      ['For a weighted graph, store pairs: the neighbour and the weight.', { h: '#gr-s5 ul.n li:nth-child(5)' }],
      'It is like the contacts list on your phone: you store only the people you actually know, not everyone in the city.',
      ['Step through the example here.', { b: '#gr-s5 .sx' }],
      ['Now try the prediction activity at the bottom.', { b: '#gr-s5 [data-act="lst"] .t-stepper' }]
    ],

    'gr-s6': [
      ['So which one should you use? This table compares them.', { wt: 'Matrix or list? ⚖️' }, { b: '#gr-s6 .wrap' }],
      ['A matrix always needs V times V cells, even if there are hardly any edges. A list needs only V plus E.', { h: '#gr-s6 .wrap tr:nth-child(2)' }],
      ['But to check one edge, the matrix needs one look, while the list must be scanned.', { h: '#gr-s6 .wrap tr:nth-child(3)' }],
      ['To find all neighbours, the list is better: it holds exactly the neighbours.', { h: '#gr-s6 .wrap tr:nth-child(4)' }],
      ['In short: dense graphs suit a matrix, sparse graphs suit a list.', { h: '#gr-s6 .wrap tr:nth-child(6)' }, { w: 'dense → matrix · sparse → list' }],
      ['Use the calculator to compare the memory for any number of vertices and edges.', { c: '#cv' }, { b: '#cout' }],
      'Try a thousand vertices with three thousand edges, and see how big the difference is.',
      ['Then try the activity at the bottom.', { b: '#gr-s6 [data-act="pick"] .t-match' }]
    ],

    'gr-s7': [
      ['Here is a graph in Python. There are three short programs.', { wt: 'Graphs in Python 🐍' }],
      ['Choose a program with these buttons.', { b: '#gr-s7 .row' }],
      ['The first builds an adjacency matrix as a list of lists.', { b: '#c0' }],
      ['This loop sets one cell for each edge, and this line sets the mirror cell, because the graph is undirected.', { h: '#c0', line: [5, 7] }],
      'The second program builds an adjacency list, and the third stores weights as pairs.',
      ['Use the copy button to paste a program into your own editor, and run it.', { c: '#cp' }]
    ],

    'gr-s8': [
      ['This slide has three practice drills, with instant feedback.', { wt: 'Practice drills ✍️' }],
      ['In the first drill, decide what type of graph you are looking at.', { u: '#gr-s8 > h3:nth-of-type(1)' }],
      ['In the second, write the adjacency matrix of the graph shown.', { u: '#gr-s8 > h3:nth-of-type(2)' }],
      ['In the third, write its adjacency list.', { u: '#gr-s8 > h3:nth-of-type(3)' }],
      'Press Next graph to get a fresh one each time. Do at least three of each kind.',
      'When you are ready, press Next for the final quiz.'
    ],

    'gr-quiz': [
      ['Welcome to the final quiz. There are ten questions, and you need seven correct answers to pass.', { u: '#gr-quiz .t-eyebrow' }],
      ['Before you start, let us quickly revise the main ideas, without giving away any answers.', { wt: 'Quick revision 📝' }],
      ['Vertices are the things, edges are the connections.', { w: 'vertex = thing · edge = connection' }],
      ['An undirected edge fills two matrix cells and appears in two lists.', { w: 'undirected: store it twice' }],
      ['A directed edge goes from the row to the column.', { w: 'directed: row = from, column = to' }],
      ['And remember the memory: V squared for a matrix, V plus E for a list.', { w: 'matrix O(V²) · list O(V + E)' }],
      ['Read every question slowly.', { u: '#gr-quiz .t-q:nth-child(1) .t-q-t' }],
      ['Choose one answer for each question, then press Submit answers at the bottom.', { c: '#gr-quiz .t-quiz-submit' }],
      'After you submit, you will see the correct answer and a short explanation for every question.',
      'If you do not pass the first time, do not worry. Review the slides it suggests, and try again. All the best!'
    ],

    'gr-apply': [
      ['Let us finish with a graph you belong to: your class friendship network.', { wt: 'A friendship graph 🤝' }],
      ['Each key of the dictionary is a student, and its list holds that student’s friends.', { h: '#gr-apply-code', line: [1, 7] }],
      ['The loop prints each student and the length of their list.', { h: '#gr-apply-code', line: [8, 9] }, { b: '#gr-apply pre.out' }],
      ['The length of a vertex’s list is its degree.', { keep: 1 }, { n: 'len(list) = degree', at: '#gr-apply-code', p: 'tr' }],
      ['Now answer the questions below. Draw the five students as dots and join the friends with lines.', { b: '#gr-apply .t-match' }],
      'Choose all the answers first, then press Check my answers. If something is wrong, read the hint and try again.',
      ['Finally, read the big idea and the key takeaways. They are a perfect summary for your revision notes.', { b: '#gr-apply .box.exam' }],
      'Well done for finishing this lesson. Next time an app says “people you may know”, remember: it is walking through a graph!'
    ]
  }
};
