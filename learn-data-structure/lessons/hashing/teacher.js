/* ==========================================================================
   LESSON DATA: Hashing
   Read by assets/teacher/teacher.js. Contains this lesson's slide list,
   learning goals, activities, final quiz and teacher explanations.
   Format: see assets/teacher/README.md
   ========================================================================== */
(window.IDN_TEACH = window.IDN_TEACH || {}).lesson = {
  root: 'dsa-hs',

  /* ---------- slides, in order ---------- */
  slides: [
    { id: 'hs-home',  label: 'Home',            badge: '⌂' },
    { id: 'hs-warm',  label: 'Warm-up',         badge: '★', task: 'warm' },
    { id: 'hs-goals', label: 'Goals',           badge: '🎯' },
    { id: 'hs-s1',    label: 'Hash tables' },
    { id: 'hs-s2',    label: 'Hash functions',  task: 'hf' },
    { id: 'hs-s3',    label: 'hash() in Python' },
    { id: 'hs-s4',    label: 'Collisions' },
    { id: 'hs-s5',    label: 'Chaining',        task: 'chain' },
    { id: 'hs-s6',    label: 'Linear probing',  task: 'lin' },
    { id: 'hs-s7',    label: 'Quadratic & double', task: 'probe' },
    { id: 'hs-s8',    label: 'Load factor',     task: 'lf' },
    { id: 'hs-s9',    label: 'dict & set' },
    { id: 'hs-s10',   label: 'Applications' },
    { id: 'hs-s11',   label: 'Complexity',      task: 'cx' },
    { id: 'hs-s12',   label: 'Mistakes' },
    { id: 'hs-s13',   label: 'Practice' },
    { id: 'hs-quiz',  label: 'Quiz',            badge: '✓', task: 'quiz' },
    { id: 'hs-apply', label: 'Use it',          badge: '→', task: 'apply' }
  ],

  /* ---------- learning goals (tick when the matching activity is done) ---------- */
  goals: [
    { act: 'hf',    t: 'Recognise the common <b>hash functions</b>: division, multiplication, mid-square, folding and more.', sub: 'Ticks when you match all 6 examples on the “Hash functions” slide.' },
    { act: 'chain', t: 'Insert and search keys with <b>separate chaining</b>.', sub: 'Ticks when you make all 5 predictions on the “Chaining” slide.' },
    { act: 'lin',   t: 'Trace <b>linear probing</b>, including deletion with a tombstone.', sub: 'Ticks when you make all 5 predictions on the “Linear probing” slide.' },
    { act: 'probe', t: 'Compare linear probing, quadratic probing, double hashing and chaining.', sub: 'Ticks when you match all 6 statements on the “Quadratic & double” slide.' },
    { act: 'lf',    t: 'Calculate the <b>load factor</b> and know when to <b>rehash</b>.', sub: 'Ticks when you make all 5 predictions on the “Load factor” slide.' },
    { act: 'cx',    t: 'State the <b>time complexity</b> of hash table operations.', sub: 'Ticks when you match all 6 operations on the “Complexity” slide.' }
  ],

  doneText: '🏁 Lesson complete! You have finished every activity on hashing. Well done!',

  /* ---------- activities ---------- */
  activities: {

    warm: {
      type: 'warmup', tag: 'Think', title: 'Is there a letter for flat 342?',
      gateMsg: 'Find the right answer to continue',
      q: 'What is the fastest way to check for Mrs Kulkarni’s letter?',
      options: [
        { t: 'Look through every letter that arrived today, one by one', ok: false,
          why: 'That works, but with hundreds of letters it is slow. And the work grows with every extra letter.' },
        { t: 'Sort all the letters by flat number first, then search', ok: false,
          why: 'Sorting takes time every single morning, and you still have to search afterwards.' },
        { t: 'Open box number 342 and look inside', ok: true,
          why: 'Correct! The flat number tells you exactly which box to open. You do not search at all: you compute the place. That is the idea of hashing.' }
      ]
    },

    hf: {
      type: 'match', tag: 'Practice', title: 'Which hash function is it?',
      intro: 'Read each example and choose the method it uses. The formulas are on this slide.',
      gateMsg: 'Match all 6 examples to continue',
      options: ['Division', 'Multiplication', 'Mid-square', 'Folding', 'Digit extraction', 'Polynomial rolling'], placeholder: 'Choose…',
      doneText: 'All 6 correct! Each method turns a key into a slot number in its own way. Division is the simplest and the most used.',
      items: [
        { v: '<code>h(25) = 25 % 7 = 4</code>', a: 'Division',
          why: 'The remainder after dividing by the table size.', hint: 'Which method uses % m only?' },
        { v: '<code>4567² = 20857489</code> → index <code>57</code>', a: 'Mid-square',
          why: 'Square the key, then keep the middle digits.', hint: 'Look at where 57 sits inside 20857489.' },
        { v: '<code>123456789</code> → <code>123 + 456 + 789</code>', a: 'Folding',
          why: 'The key is cut into equal parts and the parts are added.', hint: 'The key is split into groups.' },
        { v: 'Multiply the key by <code>0.618…</code>, keep the fraction, scale it by m', a: 'Multiplication',
          why: 'floor(m × ((k × A) mod 1)), with A close to 0.618.', hint: 'A constant between 0 and 1 is used.' },
        { v: 'ID <code>521487</code> → digits at positions 0, 2, 4 → <code>518</code>', a: 'Digit extraction',
          why: 'Chosen digit positions are picked and joined.', hint: 'Some digits are picked out, not added.' },
        { v: 'The string <code>"abc"</code> is treated as a number in base 31', a: 'Polynomial rolling',
          why: 'Every character is multiplied by a power of p, so the position matters.', hint: 'This method is made for strings.' }
      ]
    },

    chain: {
      type: 'predict', tag: 'Predict', title: 'Trace separate chaining',
      intro: 'Table size m = 7, h(k) = k % 7. Insert 10, 17, 24, 31 and 15, in that order.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['m = 7,  h(k) = k % 7', 'insert 10'],
          q: 'Which index does 10 go to?', options: ['1', '3', '0'], a: 1,
          out: ['10 % 7 = 3', '[3] → 10'],
          why: '7 goes into 10 once, leaving 3.' },
        { prompt: ['[3] → 10', 'insert 17   (17 % 7 = 3)'],
          q: 'Index 3 is already used. What happens to 17?', options: ['It replaces 10', 'It is added to the chain at index 3', 'It moves to index 4'], a: 1,
          out: ['[3] → 10 → 17'],
          why: 'In chaining, every slot holds a list. A colliding key simply joins the list at the same index.' },
        { prompt: ['insert 24 and 31   (both % 7 = 3)'],
          q: 'How many keys are in the chain at index 3 now?', options: ['2', '3', '4'], a: 2,
          out: ['[3] → 10 → 17 → 24 → 31'],
          why: '10, 17, 24 and 31 all leave a remainder of 3.' },
        { prompt: ['insert 15'],
          q: 'Which index does 15 go to?', options: ['1', '3', '5'], a: 0,
          out: ['15 % 7 = 1', '[1] → 15'],
          why: '14 is a multiple of 7, so 15 leaves 1.' },
        { prompt: ['[3] → 10 → 17 → 24 → 31', 'search 31'],
          q: 'How many keys must be compared to find 31?', options: ['1', '4', '7'], a: 1,
          out: ['compare 10, 17, 24, 31 → found after 4 comparisons'],
          why: 'The search walks the chain from the front. A long chain makes the search slow.' }
      ]
    },

    lin: {
      type: 'predict', tag: 'Predict', title: 'Trace linear probing',
      intro: 'Table size m = 7, h(k) = k % 7, probe sequence h, h + 1, h + 2, … (mod 7). Insert 10, 17, 24, 31 and 15.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['[3] = 10', 'insert 17   (h = 3)'],
          q: 'Where does 17 land?', options: ['3', '4', '0'], a: 1,
          out: ['probe 0: index 3 → taken', 'probe 1: index 4 → empty, place 17'],
          why: 'Linear probing tries the very next slot.' },
        { prompt: ['[3] = 10, [4] = 17', 'insert 24   (h = 3)'],
          q: 'Where does 24 land?', options: ['4', '5', '6'], a: 1,
          out: ['index 3 → taken', 'index 4 → taken', 'index 5 → empty, place 24'],
          why: 'Keep stepping forward one slot at a time until a slot is empty.' },
        { prompt: ['[3] = 10, [4] = 17, [5] = 24', 'insert 31   (h = 3)'],
          q: 'Where does 31 land?', options: ['6', '0', '2'], a: 0,
          out: ['indexes 3, 4, 5 → taken', 'index 6 → empty, place 31'],
          why: 'Notice the growing run of filled slots: 3, 4, 5, 6. This is primary clustering.' },
        { prompt: ['insert 15   (h = 15 % 7)'],
          q: 'Where does 15 land?', options: ['0', '1', '2'], a: 1,
          out: ['15 % 7 = 1', 'index 1 → empty, place 15'],
          why: 'Its home slot is free, so no probing is needed.' },
        { prompt: ['delete 17 (at index 4)', 'then search 24   (h = 3)'],
          q: 'What must index 4 hold so that 24 can still be found?', options: ['Nothing: empty it', 'A tombstone (deleted mark)', 'A copy of 24'], a: 1,
          out: ['[4] = DELETED', 'search 24: index 3 → 10, index 4 → deleted (skip), index 5 → 24 ✓'],
          why: 'An empty slot means “stop, not found”. A tombstone says “keep going”, so the probe chain is not broken.' }
      ]
    },

    probe: {
      type: 'match', tag: 'Practice', title: 'Which method is it?',
      intro: 'Each statement describes one way to handle collisions. Use the comparison table on this slide.',
      gateMsg: 'Match all 6 statements to continue',
      options: ['Linear probing', 'Quadratic probing', 'Double hashing', 'Separate chaining'], placeholder: 'Choose…',
      doneText: 'All 6 correct! The three probing methods differ only in the step size. Chaining avoids probing altogether.',
      items: [
        { v: 'Tries <code>h, h+1, h+2, …</code>', a: 'Linear probing',
          why: 'The step is always 1.', hint: 'The step never changes.' },
        { v: 'Long runs of filled slots grow (primary clustering)', a: 'Linear probing',
          why: 'Any key landing inside a run has to walk to its end.', hint: 'Which method checks neighbouring slots?' },
        { v: 'Tries <code>h + 1², h + 2², …</code> and may miss a free slot', a: 'Quadratic probing',
          why: 'The i² sequence does not always reach every slot.', hint: 'The jump grows as a square.' },
        { v: 'The step size comes from a second hash function', a: 'Double hashing',
          why: 'h1(k) + i·h2(k): keys with the same home slot follow different paths.', hint: 'Two functions are used.' },
        { v: 'The best spread of the three probing methods', a: 'Double hashing',
          why: 'Almost no clustering, because the jump depends on the key.', hint: 'Check the last row of the table.' },
        { v: 'A list at every slot; the load factor can go above 1', a: 'Separate chaining',
          why: 'Keys are stored outside the array, in lists, so there is no hard limit.', hint: 'Which method does not probe at all?' }
      ]
    },

    lf: {
      type: 'predict', tag: 'Predict', title: 'Load factor and rehashing',
      intro: 'Load factor α = n / m: the number of items divided by the table size.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['n = 7 items', 'm = 10 slots'],
          q: 'What is the load factor?', options: ['0.07', '0.7', '1.43'], a: 1,
          out: ['α = 7 / 10 = 0.70'],
          why: 'Divide the items by the slots.' },
        { prompt: ['chaining table', 'n = 14 items, m = 10 slots'],
          q: 'What is the load factor, and is it allowed?', options: ['1.4, allowed with chaining', '1.4, never allowed', '0.71, allowed'], a: 0,
          out: ['α = 14 / 10 = 1.40', 'chaining: average chain length 1.4, still works'],
          why: 'Chains can hold several keys, so α above 1 is possible. In open addressing it is impossible: every key needs its own slot.' },
        { prompt: ['size 5, max load 0.7', 'items: 10, 20, 30   (α = 0.6)', 'insert 40'],
          q: 'What happens?', options: ['40 is simply added', 'The table is resized first (rehash)', 'Insertion fails'], a: 1,
          out: ['4 / 5 = 0.8 > 0.7', '*** rehash: new size 11'],
          why: 'Adding 40 would push α past the limit, so a bigger table is made first.' },
        { prompt: ['new table size m = 11', 'h(k) = k % 11'],
          q: 'Where does 20 go in the new table?', options: ['0', '9', '2'], a: 1,
          out: ['20 % 11 = 9', 'size 11: {10: 10, 20: 9, 30: 8, 40: 7}'],
          why: 'The index depends on m. That is why every key must be re-inserted, not just copied.' },
        { prompt: ['rehash a table holding n items'],
          q: 'How long does one rehash take?', options: ['O(1)', 'O(log n)', 'O(n)'], a: 2,
          out: ['every one of the n keys is hashed again → O(n)', 'but it is rare, so insert stays O(1) on average'],
          why: 'Each key is visited once. Because the size doubles each time, rehashes are rare.' }
      ]
    },

    cx: {
      type: 'match', tag: 'Practice', title: 'How fast is it?',
      intro: 'n = number of items, m = table size. Use the tables on this slide.',
      gateMsg: 'Match all 6 operations to continue',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n + m)'], placeholder: 'Choose…',
      doneText: 'All 6 correct! A hash table is O(1) on average, but only while the hash function is good and the load factor is low.',
      items: [
        { v: 'Search in a hash table, average case', a: 'O(1)',
          why: 'The index is computed, and the chain or probe run is short.', hint: 'This is why we use hash tables.' },
        { v: 'Search when every key landed in one chain', a: 'O(n)',
          why: 'The chain is as long as the whole table: it becomes a linked list.', hint: 'Think of the worst case.' },
        { v: 'Rehashing into a bigger table', a: 'O(n)',
          why: 'Every key is hashed and inserted again.', hint: 'How many keys are moved?' },
        { v: 'Traversal: visit every slot and every item', a: 'O(n + m)',
          why: 'You touch all m slots, even the empty ones, and all n items.', hint: 'Empty slots are visited too.' },
        { v: 'Search in a balanced BST', a: 'O(log n)',
          why: 'Each comparison halves the remaining tree.', hint: 'Look at the second table.' },
        { v: 'Search in an unsorted array', a: 'O(n)',
          why: 'Every element may have to be checked.', hint: 'There is no shortcut.' }
      ]
    },

    quiz: {
      type: 'quiz', pass: 7,
      questions: [
        { q: 'Which index does the key 24 map to in a table of size 7 with h(k) = k % 7?', o: ['2', '3', '4', '5'], a: 1, review: 'hs-s2',
          why: '24 % 7 = 3, since 7 × 3 = 21 and 24 − 21 = 3.' },
        { q: 'What is a collision?', o: ['Two equal keys', 'A full table', 'A negative hash', 'Two different keys with the same index'], a: 3, review: 'hs-s4',
          why: 'A collision is two different keys hashed to the same slot.' },
        { q: 'In separate chaining, where do colliding keys go?', o: ['A list attached to the same index', 'The next empty slot in the array', 'A second table', 'They are discarded'], a: 0, review: 'hs-s5',
          why: 'Each slot holds a chain (list) of all keys that map to it.' },
        { q: 'Linear probing uses which probe sequence?', o: ['(h(k) + i²) mod m', '(h1 + i·h2) mod m', '(h(k) + i) mod m', 'random slots'], a: 2, review: 'hs-s6',
          why: 'Linear probing tries h(k), h(k)+1, h(k)+2, … all mod m.' },
        { q: 'What problem does linear probing suffer from?', o: ['Primary clustering', 'Secondary clustering only', 'No collisions at all', 'It needs two tables'], a: 0, review: 'hs-s6',
          why: 'Runs of occupied slots grow longer and make probes longer: primary clustering.' },
        { q: 'How do you correctly delete a key in open addressing?', o: ['Set the slot to empty', 'Shift all items left', 'Mark the slot as deleted (tombstone)', 'Rebuild the table every time'], a: 2, review: 'hs-s6',
          why: 'An empty slot would break the probe chain of other keys. A tombstone keeps it intact.' },
        { q: 'A table of size 10 holds 7 items. What is the load factor?', o: ['0.07', '7', '1.7', '0.7'], a: 3, review: 'hs-s8',
          why: '7 / 10 = 0.7.' },
        { q: 'Which statement about Python’s built-in hash() for strings is true?', o: ['It is the same in every run', 'It is randomised for each process', 'It is a secure password hash', 'It never collides'], a: 1, review: 'hs-s3',
          why: 'String hashes are randomised for each Python process, so never store them. It is not a password hash.' },
        { q: 'Which of these cannot be used as a key in a Python dict?', o: ['A tuple (1, 2)', 'A string', 'A list [1, 2]', 'An integer'], a: 2, review: 'hs-s9',
          why: 'A list can change, so it is unhashable: Python raises TypeError.' },
        { q: 'When a table grows from size 5 to 11, why must every key be re-inserted?', o: ['To remove duplicates', 'Because the index hash(key) % m changes when m changes', 'Because Python forgets the old keys', 'It is not needed: the old indexes still work'], a: 1, review: 'hs-s8',
          why: 'For example, 20 % 5 = 0 but 20 % 11 = 9. Every key may move to a new slot.' }
      ]
    },

    apply: {
      type: 'match', mode: 'check', tag: 'Your turn', title: 'Counting the votes',
      intro: 'Use the code and the output above. <code>count</code> is a Python dict, which is a hash table.',
      gateMsg: 'Answer every question correctly to finish',
      placeholder: 'Choose…', checkLabel: 'Check my answers',
      doneText: 'Perfect! One pass over the votes, with an O(1) dictionary update for each slip: that is hashing at work.',
      items: [
        { v: 'Who becomes class monitor?', label: 'Winner',
          options: ['Asha', 'Ravi', 'Meena'], a: 'Asha',
          why: 'Asha has 3 votes, the most.', hint: 'Look at the second output line.' },
        { v: 'How many votes did Ravi get?', label: 'Ravi',
          options: ['1', '2', '3'], a: '2',
          why: 'count["Ravi"] is 2.', hint: 'Look at the dictionary in the first output line.' },
        { v: 'What does <code>"Imran" in count</code> print?', label: 'Imran in count',
          options: ['True', 'False', 'KeyError'], a: 'False',
          why: 'Nobody voted for Imran, so the key is not there. The in test never raises an error.', hint: 'Look at the last output line.' },
        { v: 'What would <code>count.get("Imran", 0)</code> return?', label: 'get with default',
          options: ['0', 'None', 'KeyError'], a: '0',
          why: 'get returns the default when the key is missing. That is why the loop can use get(name, 0) + 1.', hint: 'The second argument is the default.' },
        { v: 'How long does one update <code>count[name] = …</code> take, on average?', label: 'One update',
          options: ['O(1)', 'O(log n)', 'O(n)'], a: 'O(1)',
          why: 'A dict computes the slot from the key.', hint: 'A dict is a hash table.' },
        { v: 'How long does counting all n votes take?', label: 'All votes',
          options: ['O(1)', 'O(n)', 'O(n²)'], a: 'O(n)',
          why: 'n slips, each with an O(1) update.', hint: 'One pass over the list.' }
      ]
    }
  },

  /* ---------- teacher explanations ----------
     A sentence is a plain string, or ["sentence", action, action, …].
     Never give away quiz or practice answers here: clues only. */
  explain: {
    'hs-home': [
      ['Hello, and welcome to the last lesson of this course: hashing.', { wt: 'Today: HASHING #️⃣' }],
      'Hashing answers one question very fast: where is this item stored?',
      ['Instead of searching, we compute the place, so a lookup takes constant time on average.', { w: 'compute the place, do not search' }],
      ['In this lesson you will learn hash functions, collisions, chaining, probing, load factor and rehashing, and how Python dictionaries use them.', { b: '#hs-home .ov-grid' }],
      ['There are two live labs: a hash function calculator and a hash table simulator.', { c: '#hs-home .ov[data-go="hs-s7"]' }],
      ['At the end there is a short scored quiz. You need seven out of ten to pass.', { c: '#hs-home .ov[data-go="hs-quiz"]' }],
      'On every slide, press Listen to hear me explain it, and watch the marks I draw on the screen.',
      'Let us start with a quick warm-up. Press Next.'
    ],

    'hs-warm': [
      ['Here is a small puzzle from a housing society.', { wt: 'Warm-up 🧠' }],
      ['There is one letter box for every flat, and each box is labelled with its flat number.', { b: '#hs-warm .grid2 .mini:nth-child(1)' }],
      ['The postman follows a simple rule for every letter.', { b: '#hs-warm .grid2 .mini:nth-child(2)' }],
      'Mrs Kulkarni wants to know, quickly, whether a letter has come for her.',
      ['Choose your answer below. This question is not scored, so take your time, and read the feedback for every option you try.', { b: '#hs-warm .t-opts' }]
    ],

    'hs-goals': [
      ['Let us see what you will be able to do by the end of this lesson.', { wt: 'Your goals 🎯' }],
      ['First, you will recognise the common hash functions.', { h: '#hs-goals .t-goal:nth-child(1)' }],
      ['Then you will trace the two big ways of handling collisions: chaining and linear probing.', { h: '#hs-goals .t-goal:nth-child(2)' }, { h: '#hs-goals .t-goal:nth-child(3)' }],
      ['A collision simply means two keys want the same slot.', { keep: 1 }, { n: 'collision = same slot', at: '#hs-goals .t-goal:nth-child(2)', p: 'tr' }],
      ['You will compare all the probing methods.', { h: '#hs-goals .t-goal:nth-child(4)' }],
      ['And you will work with the load factor, rehashing and the cost of every operation.', { h: '#hs-goals .t-goal:nth-child(5)' }, { h: '#hs-goals .t-goal:nth-child(6)' }],
      ['Each goal gets a tick when you finish its activity. Let us begin.', { c: '#hs-goals .t-goal:nth-child(1) .t-tick' }, { n: 'gets a tick ✓', at: '#hs-goals .t-goal:nth-child(1) .t-tick', p: 'right' }]
    ],

    'hs-s1': [
      ['Hashing converts a key into a number, and uses that number as the position where the data is stored.', { wt: 'What is hashing? 🔑' }, { b: '#hs-s1 .box.def' }],
      ['Why does it matter? Searching a list takes O of n, and even binary search takes O of log n. Hashing takes O of one on average.', { b: '#hs-s1 > h3:nth-of-type(1) + ul' }],
      ['You already use hashing every day: phone contacts, library shelves, and dictionaries.', { b: '#hs-s1 .grid3' }],
      ['A hash table stores key and value pairs in an array of m slots. The index is the hash of the key, modulo m.', { b: '#hs-s1 > h3:nth-of-type(3) + ul' }],
      ['Here, roll numbers are stored using roll modulo five. Roll one hundred and one goes to slot one.', { b: '#hs-s1 > h3:nth-of-type(3) + ul + p + .diagram' }],
      'It is like the letter boxes in the warm-up: the number on the letter tells you exactly which box to open.',
      ['These are the steps of hashing: key, hash function, hash value, index, store.', { b: '#hs-s1 > h3:nth-of-type(4) + ol' }],
      ['To find a key later, we repeat the very same calculation, and go straight to its slot.', { b: '#hs-s1 .box.tip' }]
    ],

    'hs-s2': [
      ['A hash function maps a key of any kind to a fixed range of numbers.', { wt: 'Hash functions ⚙️' }, { b: '#hs-s2 .box.def' }],
      ['Notice the difference: the hash value can be huge, but the table index is always between zero and m minus one.', { b: '#hs-s2 .box.def + .tbl-wrap' }],
      ['A good hash function is deterministic: the same key always gives the same value.', { h: '#hs-s2 > h3:nth-of-type(1) + .tbl-wrap tbody tr:nth-child(1)' }],
      ['It also spreads keys evenly over all the slots.', { h: '#hs-s2 > h3:nth-of-type(1) + .tbl-wrap tbody tr:nth-child(2)' }],
      ['Then come six types. The division method is the simplest: the key modulo m.', { b: '#hs-s2 > h4:nth-of-type(1) + ul' }],
      'Think of distributing students into seven sections by roll number: the remainder after dividing by seven decides the section.',
      ['This table sums up what each method is good for, and its weakness.', { b: '#hs-s2 > h4:nth-of-type(6) ~ .tbl-wrap' }],
      ['Try the calculator. Type a key and a table size, and press the button.', { c: '#hf1-k' }, { c: '#hf1-go' }],
      ['Now try the matching activity at the bottom. Look closely at what each example does to the key.', { b: '#hs-s2 [data-act="hf"] .t-match' }]
    ],

    'hs-s3': [
      ['Python has a built-in hash function that returns an integer for any hashable object.', { wt: 'hash() in Python 🐍' }, { b: '#hs-s3 > .sec-head ~ .code-wrap' }],
      ['Small integers hash to themselves. Strings and tuples get a computed hash. Lists cannot be hashed at all.', { b: '#hs-s3 > .code-wrap ~ ul' }],
      ['Here is the golden rule: if two objects are equal, their hashes must be equal too.', { b: '#hs-s3 > h3:nth-of-type(1) + .box.def' }],
      'The reverse is not true. Two different objects may share a hash. That is a collision.',
      ['You can also write your own hash function for strings, by combining every character and its position.', { b: '#hs-s3 > h3:nth-of-type(2) + p' }],
      ['String hashes in Python change from one run to the next. This protects web servers from attacks.', { b: '#hs-s3 > h3:nth-of-type(3) + p' }],
      ['So never save a hash value to a file, and never use hash for passwords.', { b: '#hs-s3 .box.warn' }]
    ],

    'hs-s4': [
      ['A collision happens when two different keys produce the same index.', { wt: 'Collisions 💥' }, { b: '#hs-s4 .box.def' }],
      ['Why do they happen? There are far more possible keys than slots. This is the pigeonhole principle.', { b: '#hs-s4 > h3:nth-of-type(1) + ul' }],
      'If forty students share thirty lockers, at least two students must share one. It cannot be avoided.',
      ['In this example, ten, seventeen, twenty-four and thirty-one all leave a remainder of three.', { b: '#hs-s4 > h3:nth-of-type(1) + ul + p + .diagram' }],
      ['Collisions slow every lookup, and without a plan, data is overwritten and lost.', { b: '#hs-s4 > h3:nth-of-type(3) + ul' }],
      ['There are two families of solutions: separate chaining, and open addressing.', { b: '#hs-s4 .grid2' }],
      ['This table compares them. Notice where the colliding keys go in each case.', { b: '#hs-s4 .tbl-wrap' }, { h: '#hs-s4 .tbl-wrap tbody tr:nth-child(1)' }]
    ],

    'hs-s5': [
      ['In separate chaining, every slot holds a list of all the keys that map to it.', { wt: 'Separate chaining ⛓️' }, { b: '#hs-s5 .box.def' }],
      ['To insert, compute the index and add the key to that list. To search, compute the index and walk the list.', { b: '#hs-s5 .box.def + ul' }],
      ['Here, four keys share slot three, so slot three has a chain of four.', { b: '#hs-s5 .box.def + ul + .diagram' }],
      'It is like a railway platform where several coaches of one train stand behind each other on the same track.',
      ['Follow the insertions one at a time in these small pictures.', { b: '#hs-s5 .dgrid' }],
      ['This is a full hash table class in Python, with insert, search and delete.', { b: '#hs-s5 > h3:nth-of-type(2) + p + .code-wrap' }],
      ['Searching for a key at the end of a long chain needs one comparison for every key before it.', { b: '#hs-s5 > h4 + p' }],
      ['Now try the prediction activity at the bottom. Work out each remainder carefully.', { b: '#hs-s5 [data-act="chain"] .t-stepper' }]
    ],

    'hs-s6': [
      ['Open addressing stores every key inside the array itself. There are no lists.', { wt: 'Open addressing 🚪' }, { b: '#hs-s6 .box.def' }],
      ['This table compares it with chaining.', { b: '#hs-s6 > .tbl-wrap' }],
      ['The simplest kind is linear probing: if the slot is taken, try the next one, and the next, wrapping around at the end.', { b: '#hs-s6 > h3 + .box.def' }],
      'It is like a cinema hall with free seating. If your favourite seat is taken, you sit in the next free seat in the same row.',
      ['Follow the same five keys, step by step.', { b: '#hs-s6 .dgrid' }],
      ['Deletion needs care. If we simply empty a slot, a later search stops there too early.', { b: '#hs-s6 > h4:nth-of-type(2) + ul' }],
      ['So we leave a tombstone: a mark that says, this slot was used, keep looking.', { u: '#hs-s6 > h4:nth-of-type(2) + ul' }],
      ['Linear probing also builds long runs of filled slots. This is called primary clustering.', { b: '#hs-s6 > h4:nth-of-type(3) + p' }],
      ['Now try the prediction activity at the bottom.', { b: '#hs-s6 [data-act="lin"] .t-stepper' }]
    ],

    'hs-s7': [
      ['Quadratic probing jumps further each time: one squared, two squared, three squared.', { wt: 'Quadratic & double hashing 🦘' }, { b: '#hs-s7 > h3:nth-of-type(1) + .box.def' }],
      ['Here four keys with the same home slot spread out to zero, one, four and nine.', { b: '#hs-s7 > h3:nth-of-type(1) + .box.def + p + .diagram' }],
      'It breaks up the long runs. But keys with the same home slot still follow the same path. That is secondary clustering.',
      ['Double hashing uses a second hash function to choose the step size.', { b: '#hs-s7 > h3:nth-of-type(2) + .box.def' }],
      ['Why two functions? So that keys sharing a home slot take different paths.', { b: '#hs-s7 > h3:nth-of-type(2) + .box.def + p' }],
      ['This table compares all three probing methods.', { b: '#hs-s7 > h3:nth-of-type(3) ~ .tbl-wrap' }, { h: '#hs-s7 > h3:nth-of-type(3) ~ .tbl-wrap tbody tr:nth-child(3)' }],
      ['Now play with the simulator. Choose a method here.', { c: '#hs-sim-m' }],
      ['Press Demo to insert five keys, and read the probe log, line by line.', { c: '#hs-sim-demo' }, { b: '#hs-sim-log' }],
      ['Then try the matching activity at the bottom.', { b: '#hs-s7 [data-act="probe"] .t-match' }]
    ],

    'hs-s8': [
      ['Every operation works the same way: compute the index, then look in the chain or follow the probes.', { wt: 'Operations & load factor ⚖️' }, { b: '#hs-s8 > .tbl-wrap' }],
      ['That is why a hash table beats an unsorted array: it does not need to look at every element.', { b: '#hs-s8 .box.tip' }],
      ['The load factor alpha is the number of items divided by the number of slots.', { b: '#hs-s8 > h3:nth-of-type(1) + .box.def' }, { w: 'α = n / m' }],
      ['These bars show it. The fuller the table, the more collisions, and the slower it gets.', { b: '#hs-s8 .bars' }],
      'Think of a local train. When it is half full, you find a seat at once. When it is packed, you push past many people.',
      ['When alpha passes a limit, about zero point seven, we rehash: make a bigger table and insert every key again.', { b: '#hs-s8 > h3:nth-of-type(2) + .box.def' }],
      ['Why insert again, and not just copy? Read the second point here.', { b: '#hs-s8 > h3:nth-of-type(2) + .box.def + ul' }],
      ['Now try the prediction activity at the bottom.', { b: '#hs-s8 [data-act="lf"] .t-stepper' }]
    ],

    'hs-s9': [
      ['Python’s dictionary and set are hash tables.', { wt: 'dict and set 📖' }, { b: '#hs-s9 > h3:nth-of-type(1) + p' }],
      ['Python calls hash on the key, then finds the slot. That is why keys must be hashable.', { b: '#hs-s9 > h3:nth-of-type(1) + p + ul' }],
      ['Real Python dicts are smarter than our textbook tables, but the idea is the same.', { b: '#hs-s9 .box.warn' }],
      ['Here are seven practical programs. Each one solves a common problem in a single pass.', { b: '#hs-s9 .tabs' }],
      ['For example, an anagram check counts the letters of one word, then subtracts the letters of the other.', { tab: '#hs-s9 .tab-btn[data-pane="hs-c4"]' }, { b: '#hs-c4' }],
      'Silent and listen use exactly the same letters, so they are anagrams. So are earth and heart.',
      ['Two sum is a famous interview question. For each number, look up the partner it needs in a dictionary.', { tab: '#hs-s9 .tab-btn[data-pane="hs-c6"]' }, { b: '#hs-c6' }],
      ['Open each tab and run the code yourself.', { tab: '#hs-s9 .tab-btn[data-pane="hs-c1"]' }]
    ],

    'hs-s10': [
      ['Hashing is everywhere: databases, caches, compilers, and checking for duplicates.', { wt: 'Applications 🌍' }, { b: '#hs-s10 > h3:nth-of-type(1) + .tbl-wrap' }],
      'When you type your PNR number on a railway website, a hash index can find your booking among millions at once.',
      ['But there is another kind of hashing, with a very different goal: cryptographic hashing.', { b: '#hs-s10 > h3:nth-of-type(2) + p + .tbl-wrap' }],
      'A table hash needs to be fast. A cryptographic hash needs to be impossible to reverse.',
      ['SHA-256 is a cryptographic hash. Change one letter, and the whole output changes.', { b: '#hs-s10 > h4:nth-of-type(1) + .code-wrap' }],
      ['Passwords need special, slow hashes with a salt, so that guessing is too expensive.', { b: '#hs-s10 > h4:nth-of-type(2) + ul' }],
      ['Remember this warning.', { b: '#hs-s10 .box.warn' }]
    ],

    'hs-s11': [
      ['Let us read the cost of every operation.', { wt: 'Complexity ⏱️' }, { b: '#hs-s11 > p + .tbl-wrap' }],
      ['Insert, search and delete are O of one on average.', { h: '#hs-s11 > p + .tbl-wrap tbody tr:nth-child(2)' }],
      'But the worst case is O of n, when all keys pile up in one place.',
      ['Rehashing is O of n, but it happens rarely, so each insert is still O of one on average.', { h: '#hs-s11 > p + .tbl-wrap tbody tr:nth-child(5)' }],
      ['A low load factor and a good hash function keep you close to O of one.', { b: '#hs-s11 > h3:nth-of-type(1) + ul' }],
      ['This table compares a hash table with other structures.', { b: '#hs-s11 > h3:nth-of-type(2) + .tbl-wrap' }],
      'A hash table has the fastest lookups, but it keeps no order. For sorted data or range queries, use a balanced tree.',
      ['Now try the matching activity at the bottom.', { b: '#hs-s11 [data-act="cx"] .t-match' }]
    ],

    'hs-s12': [
      ['Here are nine mistakes that beginners often make with hashing.', { wt: 'Common mistakes ⚠️' }],
      ['The first one: assuming collisions never happen. They always do.', { b: '#hs-s12 > h3:nth-of-type(1) + .op' }],
      ['Another common one: emptying a slot when deleting in open addressing. Use a tombstone.', { b: '#hs-s12 > h3:nth-of-type(1) + .op + .op + .op + .op + .op' }],
      'And never use a list as a dictionary key. Use a tuple instead.',
      ['Below are twenty interview questions. Click any question to open its answer.', { b: '#hs-s12 > h3:nth-of-type(2) + details' }],
      'Try to answer each one aloud before you open it. That is the best practice for a real interview.'
    ],

    'hs-s13': [
      ['Time to practise. Here are ten problems, from beginner to advanced.', { wt: 'Practice 💪' }, { b: '#hs-s13 .exer' }],
      'Almost all of them use the same trick: keep a dictionary or a set of what you have seen so far.',
      ['Try each problem yourself first. Then open its solution.', { b: '#hs-s13 > h3:nth-of-type(2) + details' }],
      ['The FAQ answers the questions students ask most often.', { b: '#hs-s13 > h3:nth-of-type(3) + details' }],
      ['The scored quiz has its own slide. Press this button, or Next, when you are ready.', { c: '#hs-s13 [data-go="hs-quiz"]' }],
      ['And here are the key takeaways for your revision notes.', { b: '#hs-s13 .box.tip' }]
    ],

    'hs-quiz': [
      ['Welcome to the final quiz. There are ten questions, and you need seven correct answers to pass.', { u: '#hs-quiz .t-eyebrow' }],
      ['Before you start, let us quickly revise the main ideas, without giving away any answers.', { wt: 'Quick revision 📝' }],
      ['A hash function turns a key into an index.', { w: 'key → h(k) → index' }],
      ['Collisions are handled by chaining, or by probing for another slot.', { w: 'chaining · linear · quadratic · double' }],
      ['The load factor tells you how full the table is.', { w: 'α = n / m' }],
      ['Read every question slowly, and work out any remainder on paper.', { u: '#hs-quiz .t-q:nth-child(1) .t-q-t' }],
      ['Choose one answer for each question, then press Submit answers at the bottom.', { c: '#hs-quiz .t-quiz-submit' }],
      'After you submit, you will see the correct answer and a short explanation for every question.',
      'If you do not pass the first time, do not worry. Review the slides it suggests, and try again. All the best!'
    ],

    'hs-apply': [
      ['Let us count the votes of a class election, with a dictionary.', { wt: 'Hashing in a classroom 🗳️' }],
      ['The slips are in a list. The empty dictionary will hold one count per name.', { h: '#hs-apply-code', line: [1, 2] }],
      ['For each slip, we read the old count with get, defaulting to zero, and add one.', { h: '#hs-apply-code', line: [3, 4] }, { n: 'get(name, 0): no error', at: '#hs-apply-code', p: 'tr' }],
      ['Then the program prints the counts, the winner, and checks one more name.', { h: '#hs-apply-code', line: [5, 7] }, { b: '#hs-apply pre.out' }],
      ['Now answer the questions below. Use the output, and remember that a dict is a hash table.', { b: '#hs-apply .t-match' }],
      'Choose all the answers first, then press Check my answers. If something is wrong, read the hint and try again.',
      ['Finally, read the big idea and the key takeaways. They are a perfect summary for your revision notes.', { b: '#hs-apply .box.exam' }],
      'Congratulations on finishing this lesson, and the whole course. Keep practising!'
    ]
  }
};
