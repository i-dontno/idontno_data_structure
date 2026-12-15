/* ==========================================================================
   LESSON DATA: Applications of Graphs
   Read by assets/teacher/teacher.js. Contains this lesson's slide list,
   learning goals, activities, final quiz and teacher explanations.
   Format: see assets/teacher/README.md
   ========================================================================== */
(window.IDN_TEACH = window.IDN_TEACH || {}).lesson = {
  root: 'dsa-ga',

  /* ---------- slides, in order ---------- */
  slides: [
    { id: 'ga-home',  label: 'Home',            badge: '⌂' },
    { id: 'ga-warm',  label: 'Warm-up',         badge: '★', task: 'warm' },
    { id: 'ga-goals', label: 'Goals',           badge: '🎯' },
    { id: 'ga-s1',    label: 'Real world',      task: 'algo' },
    { id: 'ga-s2',    label: 'Concepts & lab',  task: 'terms' },
    { id: 'ga-s3',    label: 'Social networks', task: 'sna' },
    { id: 'ga-s4',    label: 'Routing',         task: 'route' },
    { id: 'ga-s5',    label: 'Complexity' },
    { id: 'ga-s6',    label: 'Special cases',   task: 'mist' },
    { id: 'ga-s7',    label: 'Python' },
    { id: 'ga-s8',    label: 'Practice' },
    { id: 'ga-quiz',  label: 'Quiz',            badge: '✓', task: 'quiz' },
    { id: 'ga-apply', label: 'Use it',          badge: '→', task: 'apply' }
  ],

  /* ---------- learning goals (tick when the matching activity is done) ---------- */
  goals: [
    { act: 'algo',  t: 'Match a real-world question to the right <b>graph algorithm</b>.', sub: 'Ticks when you match all 6 questions on the “Real world” slide.' },
    { act: 'terms', t: 'Use the words of <b>social network analysis</b> and <b>routing</b>.', sub: 'Ticks when you match all 6 terms on the “Concepts & lab” slide.' },
    { act: 'sna',   t: 'Find <b>mutual friends</b>, <b>degrees of separation</b> and <b>bridges</b> in a social network.', sub: 'Ticks when you make all 5 predictions on the “Social networks” slide.' },
    { act: 'route', t: 'Explain <b>link-state</b> and <b>distance-vector</b> routing.', sub: 'Ticks when you make all 5 predictions on the “Routing” slide.' },
    { act: 'mist',  t: 'Avoid the <b>common mistakes</b> in both applications.', sub: 'Ticks when you judge all 6 statements on the “Special cases” slide.' }
  ],

  doneText: '🏁 Lesson complete! You have finished every activity on the applications of graphs. Well done!',

  /* ---------- activities ---------- */
  activities: {

    warm: {
      type: 'warmup', tag: 'Think', title: 'What does each office need to know?',
      gateMsg: 'Find the best answer to continue',
      q: 'To pass the letter on correctly, what must each sorting office know?',
      options: [
        { t: 'The complete route from Pune to Guwahati, written on every bag', ok: false,
          why: 'That would work, but it is far more than needed. If a road closes, every bag would carry a wrong route.' },
        { t: 'Only which office to send it to next, for each destination', ok: true,
          why: 'Correct! Each office only needs the next stop. The full route appears hop by hop. Internet routers work exactly like this: a routing table holds the cost and the next hop for each destination.' },
        { t: 'Nothing: bags are sent in a random direction until they arrive', ok: false,
          why: 'Your letter might travel round India for months. Every office must know a good next stop.' }
      ]
    },

    algo: {
      type: 'match', tag: 'Practice', title: 'Which algorithm answers it?',
      intro: 'Each real-world question is a standard graph question. Choose the algorithm.',
      gateMsg: 'Match all 6 questions to continue',
      options: ['BFS', 'Dijkstra’s', 'Floyd–Warshall', 'Prim’s / Kruskal’s'], placeholder: 'Choose…',
      doneText: 'All 6 correct! You already know every algorithm these applications need.',
      items: [
        { v: 'How many friendships separate me from a film star?', a: 'BFS',
          why: 'Unweighted shortest path: BFS levels.', hint: 'Do friendships have weights?' },
        { v: 'Which way should a router send a packet (link-state)?', a: 'Dijkstra’s',
          why: 'Each router runs Dijkstra on the whole map.', hint: 'Links have costs, and the source is this router.' },
        { v: 'A table of distances between every pair of routers', a: 'Floyd–Warshall',
          why: 'All-pairs shortest paths.', hint: 'How many sources?' },
        { v: 'The cheapest way to cable all the offices of a company', a: 'Prim’s / Kruskal’s',
          why: 'That is a minimum spanning tree.', hint: 'Connect everything, cheapest total.' },
        { v: 'Can everyone in the network reach everyone else?', a: 'BFS',
          why: 'Connected components need only a traversal.', hint: 'Do you need costs at all?' },
        { v: 'The fastest drive across a city, with travel times on roads', a: 'Dijkstra’s',
          why: 'Weighted shortest path from one source.', hint: 'Are the roads weighted?' }
      ]
    },

    terms: {
      type: 'match', tag: 'Practice', title: 'Name the idea',
      intro: 'Choose the term each description defines.',
      gateMsg: 'Match all 6 terms to continue',
      options: ['Triadic closure', 'Clustering coefficient', 'Betweenness centrality', 'Next hop', 'Convergence', 'Count-to-infinity'], placeholder: 'Choose…',
      doneText: 'All 6 correct! These words appear again and again in exam questions on applications.',
      items: [
        { v: 'If A and B are friends, and B and C are friends, A and C will probably become friends', a: 'Triadic closure',
          why: 'Closing the triangle is the basis of friend suggestions.', hint: 'Which idea is about triangles?' },
        { v: 'How many of a person’s friends are friends with each other', a: 'Clustering coefficient',
          why: 'It measures how tight a friend circle is.', hint: 'Which measure looks inside one person’s circle?' },
        { v: 'How often a person lies on the shortest paths between others', a: 'Betweenness centrality',
          why: 'Bridges and brokers score high.', hint: 'Which measure is about being “in between”?' },
        { v: 'The neighbour a router sends a packet to, for one destination', a: 'Next hop',
          why: 'Routing tables store the next hop, not the whole path.', hint: 'Which word is about one step only?' },
        { v: 'All routing tables are correct and have stopped changing', a: 'Convergence',
          why: 'The network has settled.', hint: 'Which word means “settled”?' },
        { v: 'After a failure, routers keep raising each other’s costs slowly', a: 'Count-to-infinity',
          why: 'A distance-vector problem: bad news travels slowly.', hint: 'Which problem makes the numbers climb?' }
      ]
    },

    sna: {
      type: 'predict', tag: 'Predict', title: 'Analyse the friendship network',
      intro: 'Use the network in the figure on this slide: 10 people, 14 friendships.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['Isha’s friends: Neha, Sara, Vikram, Arjun'],
          q: 'What is Isha’s degree?', options: ['3', '4', '5'], a: 1,
          out: ['degree = number of friends = 4'],
          why: 'Degree simply counts the edges at a vertex.' },
        { prompt: ['BFS from Aarav', 'level 1: Diya, Kabir, Meera'],
          q: 'At what distance is Rohan?', options: ['1', '2', '3'], a: 1,
          out: ['Aarav → Meera → Rohan  →  distance 2'],
          why: 'Rohan is first found when Meera is taken from the queue.' },
        { prompt: ['a person with 3 friends', 'exactly 1 pair of those friends know each other'],
          q: 'What is the clustering coefficient?', options: ['1/3 ≈ 0.33', '1/2', '3'], a: 0,
          out: ['possible pairs = 3 × 2 / 2 = 3', 'C = 1 / 3 ≈ 0.33'],
          why: 'Divide the links among friends by the number of possible pairs.' },
        { prompt: ['the college group and the office group', 'are joined only through Rohan and Neha'],
          q: 'Removing which person splits the network in two?', options: ['Isha', 'Rohan', 'Aarav'], a: 1,
          out: ['Rohan is a bridge: every path between the groups goes through him'],
          why: 'High betweenness, low degree: a typical broker.' },
        { prompt: ['Sara’s friends: Neha, Vikram, Isha', 'friends of friends who are not her friends: Arjun (via Isha and Vikram), Rohan (via Neha)'],
          q: 'Whom should the app suggest to Sara first?', options: ['Arjun', 'Rohan', 'Neha'], a: 0,
          out: ['Arjun: 2 mutual friends', 'Rohan: 1 mutual friend'],
          why: 'More mutual friends means a stronger suggestion.' }
      ]
    },

    route: {
      type: 'predict', tag: 'Predict', title: 'Think like a router',
      intro: 'Use the example network and the tables on this slide.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['a routing table entry, for one destination'],
          q: 'What does it store?', options: ['The whole path', 'The total cost and the next hop', 'Only the destination'], a: 1,
          out: ['destination → (cost, next hop)', 'the full path appears hop by hop'],
          why: 'Each router only needs to know the next step.' },
        { prompt: ['R1–R3 direct link costs 4', 'R1–R2 = 1,  R2–R3 = 2'],
          q: 'What is R1’s next hop for R3?', options: ['R3', 'R2', 'R4'], a: 1,
          out: ['direct: 4', 'via R2: 1 + 2 = 3  →  next hop R2'],
          why: 'The cheapest route does not use the direct link.' },
        { prompt: ['distance vector:  D_X(Z) = min over neighbours v of { cost(X, v) + D_v(Z) }', 'X–Y = 3,  Y–Z = 2,  X–Z = 4'],
          q: 'What is D_X(Z), and which next hop?', options: ['5, via Y', '4, via Z', '3, via Y'], a: 1,
          out: ['via Z: 4 + 0 = 4', 'via Y: 3 + 2 = 5  →  4, via Z'],
          why: 'Take the minimum over all neighbours.' },
        { prompt: ['distance-vector, round 0: routers know their direct links'],
          q: 'After round k, routes of up to how many hops are known?', options: ['k', 'k + 1', '2k'], a: 1,
          out: ['round 0: 1 hop', 'round 1: 2 hops', 'round k: k + 1 hops'],
          why: 'Each round adds one more hop of knowledge.' },
        { prompt: ['poisoned reverse: advertise a route back to where you learned it, with cost ∞'],
          q: 'Which routing loops does it stop?', options: ['Loops between two routers', 'Loops of three or more routers', 'All loops'], a: 0,
          out: ['two-router loops: stopped', 'loops of three or more: can still form'],
          why: 'That is why the example still takes several rounds.' }
      ]
    },

    mist: {
      type: 'match', tag: 'Practice', title: 'Correct or mistake?',
      intro: 'Decide whether each statement is correct or a common mistake.',
      gateMsg: 'Judge all 6 statements to continue',
      options: ['Correct', 'Mistake'], placeholder: 'Correct or mistake?',
      doneText: 'All 6 correct! BFS for separation, visited marks, sensible suggestions, next hops and an infinity cap.',
      items: [
        { v: 'Use DFS to find the degrees of separation', a: 'Mistake',
          why: 'DFS finds a path, not the shortest one. Use BFS.', hint: 'Which traversal works level by level?' },
        { v: 'Mark people as visited in BFS so the search never loops', a: 'Correct',
          why: 'Friendships form cycles.', hint: 'Are there cycles in a friendship network?' },
        { v: 'Suggest people who are already your friends', a: 'Mistake',
          why: 'Skip yourself and your existing friends.', hint: 'Would you want to see your best friend suggested?' },
        { v: 'A routing table stores only the cost and the next hop for each destination', a: 'Correct',
          why: 'Not whole paths.', hint: 'What does a sorting office need to know?' },
        { v: 'Write distance-vector code with no cap on “infinity”', a: 'Mistake',
          why: 'Count-to-infinity could then run for a very long time.', hint: 'What does RIP use 16 for?' },
        { v: 'An average of 3.57 degrees of separation means 3.57 friendship links', a: 'Mistake',
          why: 'It counts the people in between, so it means 4.57 links.', hint: 'Links or people in between?' }
      ]
    },

    quiz: {
      type: 'quiz', pass: 7,
      gateMsg: 'Submit the quiz to continue',
      questions: [
        { q: 'Which algorithm finds the degrees of separation between people in an unweighted friendship graph?', o: ['DFS', 'BFS', 'Prim’s', 'Kruskal’s'], a: 1, review: 'ga-s3',
          why: 'BFS visits people level by level, so it finds the fewest friendship links.' },
        { q: 'Suggesting friends-of-friends who share many mutual friends is based on which idea?', o: ['Triadic closure', 'Count-to-infinity', 'Topological sorting', 'Path compression'], a: 0, review: 'ga-s3',
          why: 'If A–B and B–C are friends, A–C are likely to become friends.' },
        { q: 'A person with few friends who lies on many shortest paths between groups has high…', o: ['Degree centrality', 'Clustering coefficient', 'Betweenness centrality', 'In-degree'], a: 2, review: 'ga-s3',
          why: 'Betweenness measures how often a person is “in between” others.' },
        { q: 'A person has 4 friends, and exactly 3 pairs of those friends are friends with each other. Clustering coefficient?', o: ['0.75', '0.50', '0.33', '3'], a: 1, review: 'ga-s3',
          why: '4 friends give 4 × 3 / 2 = 6 possible pairs; 3 / 6 = 0.50.' },
        { q: 'OSPF is a ___ routing protocol that uses ___ algorithm.', o: ['distance-vector, Bellman–Ford', 'link-state, Dijkstra’s', 'link-state, Kruskal’s', 'path-vector, BFS'], a: 1, review: 'ga-s4',
          why: 'Every OSPF router learns the whole map and runs Dijkstra itself.' },
        { q: 'In RIP, which hop count means “unreachable” (infinity)?', o: ['8', '15', '16', '255'], a: 2, review: 'ga-s4',
          why: 'RIP treats 16 as infinity, so the longest usable route is 15 hops.' },
        { q: 'The count-to-infinity problem occurs in…', o: ['Link-state routing', 'Distance-vector routing', 'BFS on social graphs', 'Floyd–Warshall'], a: 1, review: 'ga-s4',
          why: 'Routers that only know their neighbours’ distances can keep raising each other’s costs after a failure.' },
        { q: 'Which representation is suitable for a social network with a billion users and about 200 friends each?', o: ['Adjacency matrix', 'Adjacency list', 'Incidence matrix', 'Edge list sorted by weight'], a: 1, review: 'ga-s2',
          why: 'The graph is huge but sparse; a matrix would need V² cells, almost all zero.' },
        { q: 'In link-state routing, every router…', o: ['knows only its neighbours’ distance lists', 'learns the whole map and runs Dijkstra itself', 'stores whole paths for every packet', 'sends packets in a random direction'], a: 1, review: 'ga-s4',
          why: 'Link-state advertisements are flooded to everyone, so each router has the full map.' },
        { q: 'Removing Rohan splits the example network into two groups. Rohan is a…', o: ['Leaf', 'Hub with the highest degree', 'Bridge (broker)', 'Clique'], a: 2, review: 'ga-s3',
          why: 'He has only 2 friends but links the two groups: high betweenness, low degree.' }
      ]
    },

    apply: {
      type: 'match', mode: 'check', tag: 'Your turn', title: 'People you may know',
      intro: 'Use the code and its output. Draw the five students and their friendships on paper.',
      gateMsg: 'Answer every question correctly to finish',
      placeholder: 'Choose…', checkLabel: 'Check my answers',
      doneText: 'Perfect! Counting mutual friends among friends-of-friends is triadic closure in a few lines of code.',
      items: [
        { v: 'Who is suggested first?', label: 'Top suggestion',
          options: ['Kabir', 'Imran', 'Meena'], a: 'Kabir',
          why: 'Kabir shares 2 mutual friends with Asha.', hint: 'Look at the output.' },
        { v: 'Which two people are Asha and Kabir’s mutual friends?', label: 'Mutual friends',
          options: ['Ravi and Meena', 'Ravi and Imran', 'Meena and Imran'], a: 'Ravi and Meena',
          why: 'Both are friends with Asha and with Kabir.', hint: 'Compare Asha’s list with Kabir’s list.' },
        { v: 'Why is Meena never suggested?', label: 'Meena',
          options: ['She is already Asha’s friend', 'She has no friends', 'She is not in the dictionary'], a: 'She is already Asha’s friend',
          why: 'The check “ff not in g[me]” skips existing friends.', hint: 'Look at the if line.' },
        { v: 'Which idea is this program based on?', label: 'Idea',
          options: ['Triadic closure', 'Count-to-infinity', 'Betweenness'], a: 'Triadic closure',
          why: 'Friends of friends are likely friends.', hint: 'Which idea closes triangles?' },
        { v: 'What is Asha’s degree?', label: 'Asha’s degree',
          options: ['2', '3', '4'], a: '2',
          why: 'She has two friends.', hint: 'Count her list.' },
        { v: 'Is this friendship graph directed or undirected?', label: 'Direction',
          options: ['Directed', 'Undirected'], a: 'Undirected',
          why: 'Every friendship appears in both people’s lists.', hint: 'If Ravi lists Kabir, does Kabir list Ravi?' }
      ]
    }
  },

  /* ---------- teacher explanations ----------
     A sentence is a plain string, or ["sentence", action, action, …].
     Never give away quiz or practice answers here: clues only. */
  explain: {
    'ga-home': [
      ['Hello, and welcome to the last lesson of Module four: graphs at work.', { wt: 'Today: GRAPH APPLICATIONS 🌐' }],
      'You have learned BFS, DFS, Dijkstra, Floyd–Warshall, Prim’s and Kruskal’s. Now let us see where they are really used.',
      ['The same data structure answers two very different questions: whom should I add as a friend, and which way should an Internet packet go?', { w: 'social networks · routing' }],
      ['In this lesson you will explore a friendship network, and a network of routers.', { b: '#ga-home .ov-grid' }],
      ['There are two visualisers: a social network explorer, and a routing simulator where you can even break a link.', { c: '#ga-home .ov[data-go="ga-s4"]' }],
      ['At the end there is a short scored quiz. You need seven out of ten to pass.', { c: '#ga-home .ov[data-go="ga-quiz"]' }],
      'On every slide, press Listen to hear me explain it, and watch the marks I draw on the screen.',
      'Let us start with a quick warm-up. Press Next.'
    ],

    'ga-warm': [
      ['Here is a small puzzle about the post office.', { wt: 'Warm-up 🧠' }],
      ['A letter from Pune to Guwahati passes through several sorting offices.', { b: '#ga-warm .grid2' }],
      'Each office reads the PIN code and passes the bag on.',
      'Think about what each office really needs to know to do its job.',
      ['Choose your answer below. This question is not scored, so take your time, and read the feedback for every option you try.', { b: '#ga-warm .t-opts' }]
    ],

    'ga-goals': [
      ['Let us see what you will be able to do by the end of this lesson.', { wt: 'Your goals 🎯' }],
      ['First, you will match a real-world question to the right graph algorithm.', { h: '#ga-goals .t-goal:nth-child(1)' }],
      ['Second, you will use the words of social network analysis and routing.', { h: '#ga-goals .t-goal:nth-child(2)' }],
      ['Third, you will analyse a friendship network: mutual friends, distances and bridges.', { h: '#ga-goals .t-goal:nth-child(3)' }],
      ['A bridge person is someone who links two groups that would otherwise never meet.', { keep: 1 }, { n: 'bridge = links two groups', at: '#ga-goals .t-goal:nth-child(3)', p: 'tr' }],
      ['Fourth, you will explain the two families of routing algorithms, and fifth, avoid the common mistakes.', { h: '#ga-goals .t-goal:nth-child(4)' }, { h: '#ga-goals .t-goal:nth-child(5)' }],
      ['Each goal gets a tick when you finish its activity. Let us begin.', { c: '#ga-goals .t-goal:nth-child(1) .t-tick' }, { n: 'gets a tick ✓', at: '#ga-goals .t-goal:nth-child(1) .t-tick', p: 'right' }]
    ],

    'ga-s1': [
      ['Whenever a problem is about things and the relationships between them, a graph is usually the right data structure.', { wt: 'Graphs in the real world 🌍' }, { b: '#ga-s1 .ga-def' }],
      ['Here are two worlds. In a social network, people are vertices and friendships are edges. In a computer network, routers are vertices and links are edges.', { b: '#ga-s1 .ga-vs' }],
      ['This table is the key to the whole lesson: each real question becomes a graph question, and each graph question has an algorithm.', { b: '#ga-s1 > h3:nth-of-type(2) + .ga-tbl-wrap' }],
      ['Degrees of separation need BFS.', { h: '#ga-s1 > h3:nth-of-type(2) + .ga-tbl-wrap tr:nth-child(2)' }],
      ['The best route for a data packet needs Dijkstra or Bellman–Ford.', { h: '#ga-s1 > h3:nth-of-type(2) + .ga-tbl-wrap tr:nth-child(6)' }],
      ['Graphs are also behind maps, web search, recommendations and the spread of diseases.', { b: '#ga-s1 .ga-grid' }],
      'When a shopping app says “customers who bought this also bought that”, it is following edges in a graph.',
      ['Now try the activity at the bottom.', { b: '#ga-s1 [data-act="algo"] .t-match' }]
    ],

    'ga-s2': [
      ['How do we model a social network? It depends on the relationship.', { wt: 'Modelling 📐' }, { b: '#ga-s2 > h3:nth-of-type(1) + ul' }],
      ['Mutual friendships give an undirected graph. One-way follows give a directed graph.', { h: '#ga-s2 > h3:nth-of-type(1) + ul li:nth-child(1)' }, { h: '#ga-s2 > h3:nth-of-type(1) + ul li:nth-child(2)' }],
      ['In a computer network, routers are vertices, and every link has a cost that is never negative.', { b: '#ga-s2 > h3:nth-of-type(2) + ul' }],
      ['This table gives the words of social network analysis. Look at triadic closure: friends of friends tend to become friends.', { b: '#ga-s2 > h3:nth-of-type(3) + .ga-tbl-wrap' }, { h: '#ga-s2 > h3:nth-of-type(3) + .ga-tbl-wrap tr:nth-child(8)' }],
      ['And these are the words of routing. A routing table stores, for each destination, the cost and the next hop.', { b: '#ga-s2 > h3:nth-of-type(4) + .ga-tbl-wrap' }, { h: '#ga-s2 > h3:nth-of-type(4) + .ga-tbl-wrap tr:nth-child(4)' }],
      ['A social network is huge but sparse, so it is stored as an adjacency list.', { b: '#ga-s2 > h3:nth-of-type(5) + p' }],
      ['Try the modelling lab. Part A asks which kind of graph fits each scenario.', { b: '#ga-scen' }],
      ['Part B compares the memory of a matrix and a list for millions of users.', { c: '#ga-mem-v' }],
      ['Then try the activity at the bottom.', { b: '#ga-s2 [data-act="terms"] .t-match' }]
    ],

    'ga-s3': [
      ['Social network analysis studies relationships between people with graph theory.', { wt: 'Social networks 👥' }],
      ['Here is our example: a college group on the left, an office group on the right, joined through Rohan and Neha.', { b: '#ga-soc-static' }],
      ['Mutual friends are simply the intersection of two friend sets.', { b: '#ga-s3 > h3:nth-of-type(1) + p' }],
      ['Friend suggestions count, for each friend of a friend, how many mutual friends there are.', { b: '#ga-s3 > h3:nth-of-type(2) + p + ol' }],
      ['Degrees of separation are BFS distances.', { b: '#ga-s3 .ga-pseudo' }],
      ['This table traces BFS from Aarav, level by level.', { b: '#ga-s3 > h4:nth-of-type(1) + .ga-tbl-wrap' }],
      ['The clustering coefficient measures how tight a person’s circle is.', { b: '#ga-s3 .ga-formula' }],
      ['Now look at centrality. Isha has the most friends, but Rohan and Neha have the highest betweenness: every message between the groups passes through them.', { b: '#ga-s3 > h4:nth-of-type(2) + .ga-tbl-wrap' }],
      'In a family, the most important person for passing news is often not the one with the most friends, but the aunt who knows both sides of the family.',
      ['Try the explorer. Choose a person, then choose a tool.', { b: '#ga-sv-modes' }, { b: '#ga-sv-graph' }],
      ['Then try the prediction activity at the bottom.', { b: '#ga-s3 [data-act="sna"] .t-stepper' }]
    ],

    'ga-s4': [
      ['The Internet is a graph of millions of routers. Routing is the shortest-path problem, solved by many computers together.', { wt: 'Routing 🌐' }, { b: '#ga-rt-static' }],
      ['A router does not store whole paths. For each destination, it stores only the cost and the next hop.', { b: '#ga-s4 > h3:nth-of-type(1) + p' }],
      ['There are two families: link-state, where everyone knows the whole map, and distance-vector, where routers only talk to neighbours.', { b: '#ga-s4 .ga-vs' }],
      ['In link-state routing, each router floods its links to everyone, then runs Dijkstra.', { b: '#ga-s4 > h3:nth-of-type(2) + ol' }],
      ['Here is Dijkstra at router R1. Notice that even R3 is reached through R2, because that is cheaper.', { b: '#ga-s4 > h4:nth-of-type(1) + .ga-tbl-wrap' }],
      ['In distance-vector routing, every router applies the Bellman–Ford equation to its neighbours’ lists.', { b: '#ga-s4 > h3:nth-of-type(3) + p + .ga-formula' }],
      ['After a link fails, bad news travels slowly. This is the count-to-infinity problem.', { b: '#ga-s4 > h4:nth-of-type(2) + p' }],
      'It is like a rumour that a shop is closed. Each person asks a neighbour, who says “I heard it is open”, and the wrong news keeps going round.',
      ['Try the routing simulator. Choose an algorithm, break a link, and press Step.', { c: '#ga-rv-algo' }, { c: '#ga-rv-fail' }],
      ['Then try the prediction activity at the bottom.', { b: '#ga-s4 [data-act="route"] .t-stepper' }]
    ],

    'ga-s5': [
      ['How fast are these operations? First, social networks stored as a list of sets.', { wt: 'Complexity ⏱️' }, { b: '#ga-s5 > h3:nth-of-type(1) + .ga-tbl-wrap' }],
      ['Checking whether two people are friends is constant time with sets.', { h: '#ga-s5 > h3:nth-of-type(1) + .ga-tbl-wrap tr:nth-child(2)' }],
      ['Degrees of separation need one BFS: O of V plus E.', { h: '#ga-s5 > h3:nth-of-type(1) + .ga-tbl-wrap tr:nth-child(6)' }],
      ['Betweenness for everyone is the most expensive: one BFS from every vertex.', { h: '#ga-s5 > h3:nth-of-type(1) + .ga-tbl-wrap tr:nth-child(9)' }],
      ['This table compares the two routing approaches.', { b: '#ga-s5 > h3:nth-of-type(2) + .ga-tbl-wrap' }],
      ['And this one is a summary of the whole module: which algorithm, for which graph, for which application.', { b: '#ga-s5 > h3:nth-of-type(3) + .ga-tbl-wrap' }],
      'Copy this last table into your revision notes. It links every graph lesson together.'
    ],

    'ga-s6': [
      ['Some special cases in social networks.', { wt: 'Special cases ⚠️' }, { b: '#ga-s6 > h3:nth-of-type(1) + .ga-tbl-wrap' }],
      ['And in routing.', { b: '#ga-s6 > h3:nth-of-type(2) + .ga-tbl-wrap' }],
      ['Here are the advantages and disadvantages of modelling with graphs.', { b: '#ga-s6 .ga-two' }],
      ['Now the common mistakes. The first: DFS finds a path, but not the shortest one.', { b: '#ga-s6 > h3:nth-of-type(4) + .ga-box' }],
      'Another trap: degrees of separation sometimes count links, and sometimes count the people in between. Always say which one you mean.',
      ['Read the exam points before the quiz.', { b: '#ga-s6 .ga-exam' }],
      ['Then try the activity at the bottom.', { b: '#ga-s6 [data-act="mist"] .t-match' }]
    ],

    'ga-s7': [
      ['Now the applications in Python. There are four programs.', { wt: 'Applications in Python 🐍' }, { b: '#ga-s7 .ga-tabs' }],
      ['Program one is a small social network analyser. Mutual friends are one set intersection.', { b: '#ga-p1 .ga-code pre' }, { h: '#ga-p1 .ga-code pre', line: [20, 21] }],
      ['Degrees of separation use a BFS with a deque.', { h: '#ga-p1 .ga-code pre', line: [34, 39] }],
      ['Program two computes the three centrality measures.', { tab: '#ga-s7 .ga-tab[data-pane="ga-p2"]' }, { c: '#ga-s7 .ga-tab[data-pane="ga-p2"]' }],
      ['Programs three and four simulate link-state and distance-vector routing.', { tab: '#ga-s7 .ga-tab[data-pane="ga-p3"]' }, { c: '#ga-s7 .ga-tab[data-pane="ga-p3"]' }],
      ['Use the copy button to paste a program into your own editor, and run it.', { tab: '#ga-s7 .ga-tab[data-pane="ga-p1"]' }, { c: '#ga-p1 .ga-copy' }]
    ],

    'ga-s8': [
      ['This slide is for practice. Try each question yourself before you open the answer.', { wt: 'Practice ✍️' }],
      ['The conceptual questions are favourites in exams. Answer them aloud.', { b: '#ga-s8 > details' }],
      ['In trace question (a), run BFS on this graph and write the queue after every step.', { b: '#ga-trace-graph' }],
      ['In the output question, work out the friends of friends by hand.', { b: '#ga-s8 > h3:nth-of-type(3) + .ga-code' }],
      ['In the diagram question, compare degree with betweenness. They point to different people.', { b: '#ga-id-graph' }],
      ['When you are ready, go to the final quiz with this button, or simply press Next.', { c: '#ga-s8 [data-go="ga-quiz"]' }]
    ],

    'ga-quiz': [
      ['Welcome to the final quiz. There are ten questions, and you need seven correct answers to pass.', { u: '#ga-quiz .t-eyebrow' }],
      ['Before you start, let us quickly revise the main ideas, without giving away any answers.', { wt: 'Quick revision 📝' }],
      ['Social networks: BFS for separation, set intersection for mutual friends.', { w: 'BFS · intersection · triadic closure' }],
      ['Remember the three kinds of centrality, and what each one rewards.', { w: 'degree · closeness · betweenness' }],
      ['Routing: link-state uses Dijkstra; distance-vector uses Bellman–Ford, and can count to infinity.', { w: 'OSPF = link-state · RIP = distance-vector' }],
      ['Read every question slowly.', { u: '#ga-quiz .t-q:nth-child(1) .t-q-t' }],
      ['Choose one answer for each question, then press Submit answers at the bottom.', { c: '#ga-quiz .t-quiz-submit' }],
      'After you submit, you will see the correct answer and a short explanation for every question.',
      'If you do not pass the first time, do not worry. Review the slides it suggests, and try again. All the best!'
    ],

    'ga-apply': [
      ['Let us finish with a feature you see every day: people you may know.', { wt: 'Graphs in your social app 🤝' }],
      ['The friendships are stored as an adjacency list.', { h: '#ga-apply-code', line: [1, 5] }],
      ['For each of Asha’s friends, the code looks at that friend’s friends.', { h: '#ga-apply-code', line: [7, 8] }],
      ['It skips Asha herself and her existing friends, and counts the rest.', { h: '#ga-apply-code', line: [9, 10] }, { n: 'count = mutual friends', at: '#ga-apply-code', p: 'tr' }],
      ['The output lists the suggestions, best first.', { b: '#ga-apply pre.out' }],
      ['Now answer the questions below. Draw the five students as dots and join the friends.', { b: '#ga-apply .t-match' }],
      'Choose all the answers first, then press Check my answers. If something is wrong, read the hint and try again.',
      ['Finally, read the big idea and the key takeaways. They are a perfect summary for your revision notes.', { b: '#ga-apply .box.exam' }],
      'Well done for finishing this lesson, and all of Module four. Graphs really are everywhere!'
    ]
  }
};
