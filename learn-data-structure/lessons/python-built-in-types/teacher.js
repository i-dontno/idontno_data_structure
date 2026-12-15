/* ==========================================================================
   LESSON DATA: Python built-in data types
   Read by assets/teacher/teacher.js. Contains this lesson's slide list,
   learning goals, activities, final quiz and teacher explanations.
   Format: see assets/teacher/README.md
   ========================================================================== */
(window.IDN_TEACH = window.IDN_TEACH || {}).lesson = {
  root: 'dsa-py',

  /* ---------- slides, in order ---------- */
  slides: [
    { id: 'py-home',  label: 'Home',                 badge: '⌂' },
    { id: 'py-warm',  label: 'Warm-up',              badge: '★', task: 'warm' },
    { id: 'py-goals', label: 'Goals',                badge: '🎯' },
    { id: 'py-s1',    label: 'Introduction',         task: 'kinds' },
    { id: 'py-s2',    label: 'Numeric & Boolean',    task: 'num' },
    { id: 'py-s3',    label: 'Sequence types',       task: 'seq' },
    { id: 'py-s4',    label: 'Dict, set, binary & None', task: 'map' },
    { id: 'py-s5',    label: 'Compare & mutability', task: 'mut' },
    { id: 'py-s6',    label: 'Check & convert',      task: 'conv' },
    { id: 'py-s7',    label: 'Practical programs' },
    { id: 'py-s8',    label: 'Mistakes & interview' },
    { id: 'py-s9',    label: 'Practice & conclusion' },
    { id: 'py-quiz',  label: 'Quiz',                 badge: '✓', task: 'quiz' },
    { id: 'py-apply', label: 'Use it',               badge: '→', task: 'apply' }
  ],

  /* ---------- learning goals (tick when the matching activity is done) ---------- */
  goals: [
    { act: 'kinds', t: 'Pick a sensible <b>type</b> for each piece of real data.', sub: 'Ticks when you explore all 6 fields on the “Introduction” slide.' },
    { act: 'num',   t: 'Predict the result of <b>number and boolean</b> expressions.', sub: 'Ticks when you make all 5 predictions on the “Numeric & Boolean” slide.' },
    { act: 'seq',   t: 'Choose between <b>str, list, tuple and range</b> for a task.', sub: 'Ticks when you match all 6 tasks on the “Sequence types” slide.' },
    { act: 'map',   t: 'Explain what <b>dict, set, the binary types and None</b> are for.', sub: 'Ticks when you open all 4 cards on the “Dict, set, binary & None” slide.' },
    { act: 'mut',   t: 'Sort the types into <b>mutable</b> and <b>immutable</b>.', sub: 'Ticks when you sort all 7 types on the “Compare & mutability” slide.' },
    { act: 'conv',  t: 'Predict what <b>type conversion</b> returns, or which error it raises.', sub: 'Ticks when you make all 5 predictions on the “Check & convert” slide.' }
  ],

  doneText: '🏁 Lesson complete! You have finished every activity on Python’s built-in types. Well done!',

  /* ---------- activities ---------- */
  activities: {

    warm: {
      type: 'warmup', tag: 'Think', title: 'Number or text?',
      gateMsg: 'Find the best type to continue',
      q: 'Which Python type should store the mobile number?',
      options: [
        { t: '<code>int</code>, because a mobile number is made of digits', ok: false,
          why: 'It looks like a number, but you never add or multiply phone numbers. As an int, the plus sign and the spaces are lost, and a landline’s leading 0 disappears: 020 would become 20.' },
        { t: '<code>str</code>, because we only store and show it, and the +, spaces and leading 0 must stay', ok: true,
          why: 'Correct! A type is chosen by what you <b>do</b> with the value. A phone number is only stored, shown and compared, never used in maths, so text is the right type.' },
        { t: '<code>float</code>, because it is a very large number', ok: false,
          why: 'A float stores about 15 significant digits and is meant for measurements like 98.6. It would drop the +91 and the spaces, and it is not exact.' }
      ]
    },

    kinds: {
      type: 'hotspots', tag: 'Explore', title: 'One student, six types',
      intro: 'Tap each field of Asha’s student record to see its type and why that type fits.',
      gateMsg: 'Tap all 6 fields to continue',
      empty: '👆 Tap a field above to see its type.',
      items: [
        { em: '🪪', label: 'name', pills: ['str', 'text'], title: '"name": "Asha"',
          html: '<div class="t-facts"><div><b>type</b><span>str</span></div><div><b>why</b><span>A name is text. We join it, print it and search it, but never add it.</span></div><div><b>try</b><span><code>"Asha".upper()</code> gives <code>"ASHA"</code>.</span></div></div>' },
        { em: '🎂', label: 'age', pills: ['int', 'whole'], title: '"age": 20',
          html: '<div class="t-facts"><div><b>type</b><span>int</span></div><div><b>why</b><span>A whole number that we may compare or add to, like age + 1 next year.</span></div><div><b>try</b><span><code>20 // 3</code> gives <code>6</code>.</span></div></div>' },
        { em: '📈', label: 'cgpa', pills: ['float', 'decimal'], title: '"cgpa": 8.7',
          html: '<div class="t-facts"><div><b>type</b><span>float</span></div><div><b>why</b><span>It has a decimal part, and we find averages with it.</span></div><div><b>try</b><span><code>8.7 * 9.5</code> gives a percentage.</span></div></div>' },
        { em: '✅', label: 'is_placed', pills: ['bool', 'yes / no'], title: '"is_placed": False',
          html: '<div class="t-facts"><div><b>type</b><span>bool</span></div><div><b>why</b><span>Only two answers are possible: True or False.</span></div><div><b>try</b><span><code>if not student["is_placed"]:</code> sends a reminder.</span></div></div>' },
        { em: '📚', label: 'subjects', pills: ['list', 'many items'], title: '"subjects": ["DSA", "Python", "DBMS"]',
          html: '<div class="t-facts"><div><b>type</b><span>list</span></div><div><b>why</b><span>Several items in order, and the list can grow when she adds an elective.</span></div><div><b>try</b><span><code>subjects.append("AI")</code></span></div></div>' },
        { em: '🧑‍🏫', label: 'mentor', pills: ['None', 'not yet'], title: '"mentor": None',
          html: '<div class="t-facts"><div><b>type</b><span>NoneType</span></div><div><b>why</b><span>No mentor has been given yet. None means “no value here”.</span></div><div><b>try</b><span><code>if student["mentor"] is None:</code></span></div></div>' }
      ]
    },

    num: {
      type: 'predict', tag: 'Predict', title: 'What does Python print?',
      intro: 'Guess the output first, then check. Watch out for division and for floats.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['print(9 / 3)'], q: 'What is printed?', options: ['3', '3.0', '3.00'], a: 1,
          out: ['3.0'], why: 'The <code>/</code> operator always gives a float, even when the division is exact.' },
        { prompt: ['print(-7 // 2)'], q: 'What is printed?', options: ['-3', '-4', '-3.5'], a: 1,
          out: ['-4'], why: '<code>//</code> rounds <b>down</b>, towards minus infinity. −3.5 rounded down is −4.' },
        { prompt: ['print(0.1 + 0.7 == 0.8)'], q: 'What is printed?', options: ['True', 'False', 'Error'], a: 1,
          out: ['False', ['# 0.1 + 0.7 is really 0.7999999999999999', 'c']], why: '0.1 and 0.7 cannot be stored exactly in binary, so the sum is a tiny bit off. Compare floats with <code>math.isclose()</code>.' },
        { prompt: ['print(True * 5)'], q: 'What is printed?', options: ['True', '5', 'Error'], a: 1,
          out: ['5'], why: '<code>bool</code> is a kind of <code>int</code>: True behaves as 1.' },
        { prompt: ['print(bool("0"))'], q: 'What is printed?', options: ['True', 'False', '0'], a: 0,
          out: ['True'], why: 'Only the <b>empty</b> string is falsy. <code>"0"</code> is a string with one character, so it is truthy.' }
      ]
    },

    seq: {
      type: 'match', tag: 'Practice', title: 'Which sequence type?',
      intro: 'Choose the best type for each task. Ask: is it text? Will it change? Is it just a run of numbers?',
      gateMsg: 'Match all 6 tasks to continue',
      options: ['str', 'list', 'tuple', 'range'], placeholder: 'Choose…',
      doneText: 'All 6 correct! Text → str, a growing collection → list, a fixed record → tuple, a run of numbers → range.',
      items: [
        { v: 'A shopping cart that grows as you add items', a: 'list',
          why: 'It changes all the time, so it must be mutable.', hint: 'Will the collection change after it is created?' },
        { v: 'The (latitude, longitude) of Pune, which never changes', a: 'tuple',
          why: 'A fixed record of two values.', hint: 'Two related values that must never change.' },
        { v: 'A customer’s name', a: 'str',
          why: 'A name is text.', hint: 'Is it text or a collection of items?' },
        { v: 'Run a loop exactly 10 times', a: 'range',
          why: '<code>range(10)</code> gives 0 to 9 without storing a list.', hint: 'You only need a run of numbers.' },
        { v: 'A dictionary key made of (row, column)', a: 'tuple',
          why: 'Keys must be immutable; a tuple of ints is hashable.', hint: 'Dictionary keys must never change.' },
        { v: 'A to-do list where finished tasks are removed', a: 'list',
          why: 'Items are removed, so the collection must change in place.', hint: 'Which type lets you remove an item?' }
      ]
    },

    map: {
      type: 'accordion', tag: 'Compare', title: 'Four more types, four different jobs',
      intro: 'Open each card to see what the type is for, with an everyday example.',
      gateMsg: 'Open all 4 cards to continue',
      cards: [
        { ico: '{ }', title: 'dict', sub: 'look up by key',
          html: '<div class="t-two"><div class="t-box"><b>What</b>Pairs of <code>key: value</code>. You find a value by its key, not by a position. Lookup is O(1) on average.</div><div class="t-box alt"><b>Like</b>Your phone’s contacts: you type the name, the phone shows the number.</div></div>' },
        { ico: '∪', title: 'set and frozenset', sub: 'unique items',
          html: '<div class="t-two"><div class="t-box"><b>What</b>An unordered group with no duplicates. <code>x in s</code> is O(1) on average. A frozenset is the frozen, unchangeable version.</div><div class="t-box alt"><b>Like</b>The list of states you have visited: visiting Goa twice still counts once.</div></div>' },
        { ico: '01', title: 'bytes, bytearray, memoryview', sub: 'raw data',
          html: '<div class="t-two"><div class="t-box"><b>What</b>Raw numbers from 0 to 255. <code>bytes</code> is fixed, <code>bytearray</code> can change, <code>memoryview</code> looks at the data without copying it.</div><div class="t-box alt"><b>Like</b>The photo or PDF you send on a chat app travels as bytes.</div></div>' },
        { ico: '∅', title: 'None', sub: 'no value yet',
          html: '<div class="t-two"><div class="t-box"><b>What</b>The single value <code>None</code>, meaning “nothing here”. Test it with <code>is None</code>.</div><div class="t-box alt"><b>Like</b>An empty seat label on an exam hall chart before the roll numbers are put up.</div></div>' }
      ]
    },

    mut: {
      type: 'match', tag: 'Practice', title: 'Mutable or immutable?',
      intro: 'Can an object of this type be changed in place after it is created?',
      gateMsg: 'Sort all 7 types to continue',
      options: ['Mutable', 'Immutable'], placeholder: 'Choose…',
      doneText: 'All 7 correct! list, dict and set change in place; numbers, strings, tuples and frozensets never do.',
      items: [
        { v: '<code>list</code>', a: 'Mutable', why: 'append, remove and item assignment change it in place.', hint: 'Can you append to it?' },
        { v: '<code>tuple</code>', a: 'Immutable', why: 'Once made, its slots cannot change.', hint: 'Try <code>t[0] = 5</code> in your head. What happens?' },
        { v: '<code>str</code>', a: 'Immutable', why: '<code>upper()</code> and <code>replace()</code> return a new string.', hint: 'Does <code>s.upper()</code> change s, or give a new string?' },
        { v: '<code>dict</code>', a: 'Mutable', why: 'You can add, change and delete keys.', hint: 'Can you add a new key to it?' },
        { v: '<code>set</code>', a: 'Mutable', why: '<code>add()</code> and <code>remove()</code> change it.', hint: 'Does a set have an add() method?' },
        { v: '<code>frozenset</code>', a: 'Immutable', why: 'It is the frozen version of a set: no add or remove.', hint: 'The name gives a clue.' },
        { v: '<code>int</code>', a: 'Immutable', why: '<code>x += 1</code> makes a new int and re-points the name.', hint: 'After <code>x += 1</code>, is it the same object?' }
      ]
    },

    conv: {
      type: 'predict', tag: 'Predict', title: 'Convert it: guess first, then check',
      intro: 'For each line, predict what Python gives back, or which error it raises.',
      gateMsg: 'Make all 5 predictions to continue',
      steps: [
        { prompt: ['print(int("42") + 1)'], q: 'What is printed?', options: ['"421"', '43', 'Error'], a: 1,
          out: ['43'], why: '<code>int("42")</code> turns the text into the number 42, and then 1 is added.' },
        { prompt: ['print(int("4.5"))'], q: 'What happens?', options: ['4', '5', 'ValueError'], a: 2,
          out: [["ValueError: invalid literal for int() with base 10: '4.5'", 'err']], why: '<code>int()</code> only accepts text that looks like a whole number. Use <code>int(float("4.5"))</code> instead.' },
        { prompt: ['print(float("1e3"))'], q: 'What is printed?', options: ['1e3', '1000.0', 'Error'], a: 1,
          out: ['1000.0'], why: '<code>1e3</code> is scientific notation for 1 × 10³.' },
        { prompt: ['print(list("abc"))'], q: 'What is printed?', options: ["['abc']", "['a', 'b', 'c']", 'Error'], a: 1,
          out: ["['a', 'b', 'c']"], why: '<code>list()</code> takes each item of the iterable. The items of a string are its characters.' },
        { prompt: ['print("Age: " + 20)'], q: 'What happens?', options: ['Age: 20', 'TypeError', 'Age: "20"'], a: 1,
          out: [['TypeError: can only concatenate str (not "int") to str', 'err']], why: 'Python never guesses between text and numbers. Write <code>"Age: " + str(20)</code> or use an f-string.' }
      ]
    },

    quiz: {
      type: 'quiz', pass: 7,
      gateMsg: 'Submit the quiz to continue',
      questions: [
        { q: 'What is the type of <code>(5)</code>?', o: ['tuple', 'int', 'list', 'str'], a: 1, review: 'py-s8',
          why: 'Brackets alone do nothing. <code>(5)</code> is the integer 5. The tuple needs a comma: <code>(5,)</code>.' },
        { q: 'Which of these is immutable?', o: ['list', 'dict', 'tuple', 'set'], a: 2, review: 'py-s5',
          why: 'A tuple cannot be changed after it is created. List, dict and set are all mutable.' },
        { q: 'What does <code>bool([])</code> return?', o: ['True', 'False', 'None', 'TypeError'], a: 1, review: 'py-s2',
          why: 'Empty containers (and 0, 0.0, \'\', None) are falsy, so <code>bool([])</code> is <code>False</code>.' },
        { q: 'What is the result of <code>type({})</code>?', o: ['set', 'dict', 'list', 'frozenset'], a: 1, review: 'py-s4',
          why: '<code>{}</code> is an empty dictionary. An empty set is created with <code>set()</code>.' },
        { q: 'What is printed by <code>print(int(-3.99))</code>?', o: ['-4', '-3', '3', 'ValueError'], a: 1, review: 'py-s6',
          why: '<code>int()</code> truncates toward zero. It does not round, so -3.99 becomes -3.' },
        { q: 'Which type can be used as a dictionary key?', o: ['list', 'set', 'dict', 'tuple of ints'], a: 3, review: 'py-s4',
          why: 'Keys must be hashable, which means immutable. A tuple of ints qualifies; lists, sets and dicts do not.' },
        { q: 'After <code>a = [1, 2]; b = a; b.append(3)</code>, what is <code>a</code>?', o: ['[1, 2]', '[1, 2, 3]', '[3]', 'Error'], a: 1, review: 'py-s5',
          why: '<code>b = a</code> makes both names refer to the same list, so the change is visible through both.' },
        { q: 'Which expression is <code>True</code>?', o: ['isinstance(True, int)', 'type(True) == int', 'isinstance(1, bool)', 'isinstance(\'a\', int)'], a: 0, review: 'py-s6',
          why: '<code>bool</code> is a subclass of <code>int</code>, so <code>isinstance(True, int)</code> is <code>True</code>. <code>type(True)</code> is <code>bool</code>, not <code>int</code>.' },
        { q: 'Which type gives an O(1) average membership test, <code>x in s</code>?', o: ['list', 'tuple', 'set', 'str'], a: 2, review: 'py-s5',
          why: 'A set is a hash table, so it jumps straight to where x would be. A list or tuple must check item by item: O(n).' },
        { q: 'What does <code>list(dict.fromkeys([3, 1, 3, 2]))</code> give?', o: ['[1, 2, 3]', '[3, 1, 2]', '[3, 1, 3, 2]', '{3: None, 1: None, 2: None}'], a: 1, review: 'py-s8',
          why: 'Dictionary keys are unique and keep insertion order, so the duplicates go and the first-seen order stays.' }
      ]
    },

    apply: {
      type: 'match', mode: 'check', tag: 'Your turn', title: 'Inside the ticket',
      intro: 'Use the ticket dictionary above to answer each question.',
      gateMsg: 'Answer every question correctly to finish',
      placeholder: 'Choose…', checkLabel: 'Check my answers',
      doneText: 'Perfect! You can read the type of every field, and you know which ones can change in place.',
      items: [
        { v: 'What is the type of <code>ticket["pnr"]</code>?', label: 'Type of pnr',
          options: ['int', 'str', 'float'], a: 'str',
          why: 'It is written in quotes. A PNR is never used in maths.', hint: 'Look carefully at how the value is written.' },
        { v: 'What is the type of <code>ticket["berths"]</code>?', label: 'Type of berths',
          options: ['list', 'tuple', 'set'], a: 'tuple',
          why: 'Round brackets with commas make a tuple.', hint: 'Which brackets are used?' },
        { v: 'Ravi cancels. Which field can be changed in place with <code>remove()</code>?', label: 'Can change in place',
          options: ['passengers', 'berths', 'pnr'], a: 'passengers',
          why: 'Only the list is mutable. Tuples and strings have no remove().', hint: 'Which of these is mutable?' },
        { v: 'What is the type of <code>ticket</code> itself?', label: 'Type of ticket',
          options: ['list', 'dict', 'set'], a: 'dict',
          why: 'Curly braces with key: value pairs make a dictionary.', hint: 'It holds key: value pairs.' },
        { v: 'Both passengers cancel and the list becomes empty. What is <code>bool(ticket["passengers"])</code>?', label: 'Empty list',
          options: ['True', 'False', 'None'], a: 'False',
          why: 'An empty list is falsy.', hint: 'Is an empty container truthy or falsy?' },
        { v: 'Could <code>ticket["berths"]</code> be used as a dictionary key?', label: 'Usable as a key',
          options: ['Yes', 'No'], a: 'Yes',
          why: 'A tuple of ints is immutable and hashable.', hint: 'Keys must be immutable. Is a tuple of ints immutable?' }
      ]
    }
  },

  /* ---------- teacher explanations ----------
     A sentence is a plain string, or ["sentence", action, action, …].
     Never give away quiz or practice answers here: clues only. */
  explain: {
    'py-home': [
      ['Hello, and welcome to this lesson on Python\'s built-in data types.', { wt: 'Today: Python data types 🐍' }],
      ['Think of a kitchen. Rice goes in a big steel dabba, spices go in a masala box with small cups, and milk goes in a bottle.', { w: 'Kitchen: the right container for each thing 🍚' }],
      'You choose the container by what you keep in it, and by what you will do with it.',
      ['Python works the same way. Every value lives in a type: whole numbers, decimals, text, lists, dictionaries and more.', { b: '#py-home .hero-types' }],
      ['A list, for example, is like a dabba you can keep adding to.', { c: '#py-home .hero-types .hot' }],
      ['In this lesson you will meet every built-in type, learn which ones can change, and learn how to check and convert them.', { b: '#py-home .ov-grid' }],
      ['There are labs on the comparison slide and on the convert slide, where you can see real Python results.', { c: '#py-home .ov[data-go="py-s5"]' }],
      ['At the end there is a short scored quiz. You need seven out of ten to pass.', { c: '#py-home .ov[data-go="py-quiz"]' }],
      'Use the step buttons at the top, or the Back and Next buttons at the bottom, to move between slides.',
      'On every slide, press Listen to hear me explain it. Let us start with a quick warm-up. Press Next.'
    ],

    'py-warm': [
      ['Here is a small puzzle to warm up your brain.', { wt: 'Warm-up 🧠' }],
      ['You are building a contacts app, just like the one on your phone.', { b: '#py-warm .tbl-wrap' }],
      ['Look at the mobile number. It has a plus sign, the country code nine one, and some spaces.', { h: '#py-warm .tbl-wrap table tr:nth-child(3)' }],
      ['And the landline number starts with a zero.', { h: '#py-warm .tbl-wrap table tr:nth-child(4)' }],
      'Here is the question. Should Python store the mobile number as a number, or as text?',
      'Here is a hint. Think about what you will do with a phone number. Will you ever add two phone numbers together?',
      ['Choose your answer below. This question is not scored, so take your time, and read the feedback for every option.', { b: '#py-warm .t-opts' }]
    ],

    'py-goals': [
      ['Let us see what you will be able to do by the end of this lesson.', { wt: 'Your goals 🎯' }],
      ['First, you will pick a sensible type for each piece of real data.', { h: '#py-goals .t-goal:nth-child(1)' }],
      ['Second, you will predict the results of number and true or false expressions.', { h: '#py-goals .t-goal:nth-child(2)' }],
      ['Third, you will choose between strings, lists, tuples and ranges.', { h: '#py-goals .t-goal:nth-child(3)' }],
      ['Fourth, you will learn what dictionaries, sets, the binary types and None are for.', { h: '#py-goals .t-goal:nth-child(4)' }],
      ['Fifth, you will sort the types into mutable and immutable. Mutable simply means it can be changed after it is made.', { h: '#py-goals .t-goal:nth-child(5)' }, { n: 'mutable = can change\nimmutable = cannot', at: '#py-goals .t-goal:nth-child(5)', p: 'tr' }],
      ['And sixth, you will predict what a type conversion gives, or which error it raises.', { h: '#py-goals .t-goal:nth-child(6)' }],
      ['Each goal gets a tick when you finish its activity. Let us begin.', { c: '#py-goals .t-goal:nth-child(1) .t-tick' }]
    ],

    'py-s1': [
      ['Let us start with the definition.', { b: '#py-s1 .box.def' }],
      ['A data type tells Python what kind of value an object holds, and what you are allowed to do with it.', { h: '#py-s1 .box.def strong' }],
      ['For example, five plus three adds numbers, but the text five plus the text three joins them into fifty three.', { h: '#py-s1 > ul li:nth-child(1)' }, { w: '5 + 3 → 8      "5" + "3" → "53"' }],
      ['The right type also makes programs faster, and prevents surprising bugs.', { h: '#py-s1 > ul li:nth-child(2)' }, { h: '#py-s1 > ul li:nth-child(3)' }],
      ['Now, an important idea: in Python you never declare a type. The type belongs to the object, not to the name.', { u: '#py-s1 > h3:nth-of-type(2)' }],
      'A name is like a sticky label. You can peel the label off a jar of sugar and stick it on a jar of salt.',
      ['Look at this code. The same name x first points to a number, then to text, then to a list.', { b: '#py-s1 > .code-wrap' }],
      ['Python is also strongly typed. It will not quietly mix text and numbers; it raises an error instead.', { b: '#py-s1 .box.tip' }],
      ['This student record uses almost every common type: text for the name, a whole number for the age, and so on.', { b: '#py-s1 > h3:nth-of-type(3) + p + .code-wrap' }],
      ['The table at the bottom shows all the built-in types, grouped into families.', { b: '#py-s1 > .tbl-wrap' }],
      ['Below it, tap each field of Asha\'s record to see why that type fits. Here is the name.', { hs: 0 }, { b: '#py-s1 .t-hs-detail' }],
      'Now tap the other five yourself. Before you read, guess the type and the reason.'
    ],

    'py-s2': [
      ['Numbers are the simplest data. Python has three number types, and the true or false type is closely related.', { wt: 'Numbers and booleans 🔢' }],
      ['First, int, the whole numbers. A Python int has no size limit. Two to the power one hundred works perfectly.', { b: '#py-s2 > .typ-grp + .op' }],
      ['Notice the two kinds of division. A single slash always gives a decimal. A double slash gives a whole number, rounded down.', { h: '#py-s2 > .typ-grp + .op .mini.pro li:nth-child(2)' }, { w: '/ → float      // → rounded down' }],
      ['Next, float, the decimal numbers. Floats are stored in binary, so some decimals cannot be stored exactly.', { b: '#py-s2 > .typ-grp + .op + .op' }],
      ['That is why zero point one plus zero point two is not exactly zero point three. Look at the output.', { h: '#py-s2 > .typ-grp + .op + .op pre.out', line: [2, 3] }],
      'It is like one third written as zero point three three three. You can never write it completely.',
      ['Complex numbers have a real part and an imaginary part. Electrical engineers use them for A C circuits.', { b: '#py-s2 > .typ-grp + .op + .op + .op > p' }],
      ['Finally, bool. It has only two values, True and False, with capital letters.', { b: '#py-s2 > .typ-grp ~ .typ-grp + .op' }],
      ['Here is a surprise: bool is a kind of int. True behaves like one, and False behaves like zero.', { u: '#py-s2 > .typ-grp ~ .typ-grp + .op > p' }],
      ['And remember the falsy values: zero, empty text, empty containers and None. Everything else counts as true.', { h: '#py-s2 > .typ-grp ~ .typ-grp + .op .mini.pro li:nth-child(2)' }],
      ['Now try the prediction activity at the bottom. Read each line slowly, and think about the type of the result.', { b: '#py-s2 [data-act="num"] .t-stepper' }]
    ],

    'py-s3': [
      ['A sequence is an ordered collection. Every item has a position, called an index, starting from zero.', { wt: 'Sequences 📏' }, { b: '#py-s3 > p' }],
      ['Minus one means the last item. So in the word Python, index minus one is the letter n.', { w: 's[0] → first      s[-1] → last' }],
      ['The string type, s t r, stores text. Strings are immutable: upper and replace give you a new string.', { b: '#py-s3 > .typ-grp + .op' }],
      ['The list is the most used type in Python. It is ordered, it can change, and it allows duplicates.', { b: '#py-s3 > .typ-grp + .op + .op' }],
      ['A list is a dynamic array, exactly what you studied in the arrays lesson. So append is fast, but insert at the front is slow.', { h: '#py-s3 > .typ-grp + .op + .op .mini.pro li:nth-child(3)' }],
      ['A tuple is like a list that is sealed. Once made, it cannot change.', { b: '#py-s3 > .typ-grp + .op + .op + .op' }],
      ['Be careful: a one item tuple needs a comma. Five in brackets is just the number five.', { h: '#py-s3 > .typ-grp + .op + .op + .op .algo-note' }],
      ['A range is a run of numbers made on demand. Even a range of one billion uses almost no memory, because it stores only start, stop and step.', { b: '#py-s3 > .typ-grp + .op + .op + .op + .op' }],
      'It is like a bus timetable that says every ten minutes from six to ten. You do not need to print every single bus time.',
      ['The tip box gives a simple rule: if it will change, use a list; if it is a fixed record, use a tuple.', { b: '#py-s3 .box.tip' }],
      ['Now try the matching activity. For each task ask: is it text, will it change, or is it just a run of numbers?', { b: '#py-s3 [data-act="seq"] .t-match' }]
    ],

    'py-s4': [
      ['This slide covers the dictionary, the sets, the binary types and None.', { wt: 'Dict, set, bytes, None 🗂️' }],
      ['A dictionary stores key and value pairs. You look up a value by its key, not by its position.', { b: '#py-s4 > .typ-grp + .op' }],
      'Think of your phone\'s contacts. You type Amma, and the phone shows the number. Amma is the key, the number is the value.',
      ['Keys must be unique, and they must be immutable. Lookup is very fast, O of one on average, because a dictionary is a hash table.', { h: '#py-s4 > .typ-grp + .op .mini.pro li:nth-child(1)' }, { h: '#py-s4 > .typ-grp + .op .mini.pro li:nth-child(3)' }],
      ['A set keeps only unique items, in no particular order.', { b: '#py-s4 > .typ-grp ~ .typ-grp + .op' }],
      ['Careful here: empty curly braces make an empty dictionary, not an empty set. For an empty set, write set with round brackets.', { h: '#py-s4 > .typ-grp ~ .typ-grp + .op .algo-note' }, { w: '{} → empty dict      set() → empty set' }],
      ['A frozenset is a set that is frozen. It cannot change, so it can be a dictionary key.', { b: '#py-s4 > .typ-grp ~ .typ-grp + .op + .op > p' }],
      ['The binary types store raw bytes, numbers from zero to two hundred and fifty five. You meet them when you read images or send data over a network.', { b: '#py-s4 > p' }],
      ['Finally, None. It means no value here. A function that returns nothing gives back None.', { b: '#py-s4 > p ~ .typ-grp + .op' }],
      ['Always test it with is None, not with double equals.', { h: '#py-s4 > p ~ .typ-grp + .op .mini.pro li:nth-child(3)' }],
      ['Now open the four cards at the bottom. Each one gives the job of a type, with an everyday example.', { acc: 0 }, { b: '#py-s4 [data-act="map"] .t-acc' }],
      'Open the other three yourself, and try to think of one more example for each.'
    ],

    'py-s5': [
      ['This slide puts all the types side by side.', { wt: 'Compare and mutability ⚖️' }, { b: '#py-s5 > h3:nth-of-type(1) + .tbl-wrap' }],
      ['Read the table row by row. For each type, ask three questions: is it ordered, can it change, and does it allow duplicates?', { w: 'ordered?   mutable?   duplicates?' }],
      ['Now the most important idea of this lesson: mutable versus immutable.', { b: '#py-s5 .box.def' }],
      ['A mutable object can be changed in place, and it keeps the same identity. An immutable object can never change; any change makes a new object.', { h: '#py-s5 .box.def p' }],
      'Think of a whiteboard and a printed certificate. You can rub out and rewrite the whiteboard. To change a certificate, the college must print a new one.',
      ['Now the aliasing trap. When you write b equals a, you do not get a copy. Both names point to the same list.', { u: '#py-s5 > h3:nth-of-type(3)' }, { b: '#py-s5 > h3:nth-of-type(3) + p + .code-wrap' }],
      ['So a change made through b also shows through a.', { keep: 1 }, { n: 'two labels, ONE list', at: '#py-s5 > h3:nth-of-type(3) + p + .code-wrap', p: 'tr' }],
      ['Try the mutability lab. Pick an operation, and press Run it, to see the real result from Python.', { c: '#py-mut-run' }],
      ['The type explorer lets you type any value and see its type and properties.', { c: '#py-ex-in' }],
      ['The last table links types to speed. Searching a list is O of n, but searching a set is O of one on average.', { b: '#py-s5 > h3:nth-of-type(4) + p + .tbl-wrap' }],
      ['Now try the activity at the bottom: sort each type into mutable or immutable.', { b: '#py-s5 [data-act="mut"] .t-match' }]
    ],

    'py-s6': [
      ['How do we check the type of a value? There are two functions.', { wt: 'Check and convert 🔄' }, { b: '#py-s6 > .grid2' }],
      ['type of x gives the exact class. isinstance of x and C asks: is x a C, or a kind of C?', { w: 'type(x) → exact class      isinstance(x, C) → is it a kind of C?' }],
      ['Here is the classic exam point. The type of True is bool, not int. But isinstance of True and int is True, because bool is a kind of int.', { b: '#py-s6 .box.exam' }],
      ['Next, conversion. Python converts automatically only when it is safe, always towards the wider type.', { b: '#py-s6 > h4:nth-of-type(1) + p' }],
      'Like pouring a small glass of water into a bigger jug. Nothing spills, so it is safe.',
      ['But text and numbers are never mixed automatically. You must ask for the conversion yourself.', { b: '#py-s6 > .tbl-wrap' }],
      ['Look at this row: int of a decimal does not round. It simply cuts off the decimal part, towards zero.', { h: '#py-s6 > .tbl-wrap table tr:nth-child(2)' }],
      ['And set of a list drops the duplicates, but it also loses the order.', { h: '#py-s6 > .tbl-wrap table tr:nth-child(7)' }],
      ['Try the conversion lab. Pick a value and a function, and press Convert, to see the real result or the error.', { c: '#py-cv-run' }],
      ['Then try the prediction activity. Some lines work, and some raise an error. Decide before you check.', { b: '#py-s6 [data-act="conv"] .t-stepper' }]
    ],

    'py-s7': [
      ['Now let us see all these types working together in real programs.', { wt: 'Practical programs 🐍' }, { b: '#py-s7 .tabs' }],
      ['Program one uses a list for marks that change, and a tuple for coordinates that never change.', { tab: '#py-s7 .tab-btn[data-pane="py-c1"]' }, { h: '#py-c1 pre', line: [2, 3] }],
      ['Watch this line. Trying to change a tuple raises an error, which the program catches.', { h: '#py-c1 pre', line: 13 }],
      ['Program two stores student records in a dictionary, using the roll number as the key.', { tab: '#py-s7 .tab-btn[data-pane="py-c2"]' }, { h: '#py-c2 pre', line: [2, 5] }],
      ['The get method returns a default message, instead of crashing, when a key is missing.', { h: '#py-c2 pre', line: 12 }],
      ['Program three removes duplicate email addresses using a set.', { tab: '#py-s7 .tab-btn[data-pane="py-c3"]' }, { h: '#py-c3 pre', line: 4 }],
      'Notice that a set loses the order. The rest of the program shows two ways to keep the original order.',
      ['Programs four and five cover number calculations, and checking and converting types.', { tab: '#py-s7 .tab-btn[data-pane="py-c5"]' }, { c: '#py-s7 .tab-btn[data-pane="py-c5"]' }],
      ['Use the copy button to paste any program into your own editor. Run it, then change it. That is the best way to learn.', { c: '#py-c5 .copy-btn' }]
    ],

    'py-s8': [
      ['Every beginner makes these mistakes. Let us learn them once, so you never make them in an exam.', { wt: 'Common mistakes ⚠️' }],
      ['Each card shows the wrong code on the left, and the better code on the right, with real output.', { b: '#py-s8 > h3:nth-of-type(1) + .op .wrongright' }],
      ['Mistake one: b equals a does not make a copy. Use the copy method, or slicing.', { b: '#py-s8 > h3:nth-of-type(1) + .op > h4' }],
      ['Mistake two: a one item tuple needs a comma.', { b: '#py-s8 > h3:nth-of-type(1) + .op + .op > h4' }],
      ['Mistake three: empty curly braces make a dictionary, not a set.', { b: '#py-s8 > h3:nth-of-type(1) + .op + .op + .op > h4' }],
      ['Mistake eight is very common in lab exams: input always gives you text, even when the user types digits.', { b: '#py-s8 > h3:nth-of-type(1) + .op + .op + .op + .op + .op + .op + .op + .op > h4' }],
      'So if a student types twenty and you add one, Python complains, because you are adding a number to text.',
      ['Below the mistakes are ten interview questions. Answer each one aloud before you open it.', { b: '#py-s8 > h3:nth-of-type(2) + details' }],
      ['Question eight is a favourite: what is the difference between double equals and is? Think about values versus the very same object.', { c: '#py-s8 > details:nth-of-type(8) summary' }]
    ],

    'py-s9': [
      ['This slide is for practice, like the exercises at the end of a textbook chapter.', { wt: 'Practice time ✍️' }],
      ['There are five exercises. Try each one yourself first.', { b: '#py-s9 > p + .exer' }],
      ['Open the hint only if you are stuck, and open the solution only after you have written your own code.', { c: '#py-s9 > p + .exer details summary' }],
      ['Exercise three asks you to remove duplicates but keep the order. Remember what a plain set does to the order.', { b: '#py-s9 > p + .exer + .exer + .exer' }],
      ['Exercise five uses try and except. That is the safe way to convert text that might not be a number.', { b: '#py-s9 > p + .exer + .exer + .exer + .exer + .exer' }],
      ['When you are ready, go to the final quiz with this button, or simply press Next.', { c: '#py-s9 [data-go="py-quiz"]' }],
      ['The conclusion lists the key takeaways for revision.', { b: '#py-s9 .box.tip' }],
      ['And this table shows where each type goes next: lists become stacks and queues, and dictionaries become hash tables and graphs.', { b: '#py-s9 > .tbl-wrap' }]
    ],

    'py-quiz': [
      ['Welcome to the final quiz. There are ten questions, and you need seven correct answers to pass.', { u: '#py-quiz .t-eyebrow' }],
      ['Before you start, let us quickly revise the main ideas, without giving away any answers.', { wt: 'Quick revision 📝' }],
      ['Brackets alone do not make a tuple. Look for the comma.', { w: 'a tuple needs a comma' }],
      ['Empty containers, zero and None are falsy.', { w: 'empty → falsy' }],
      ['int of a decimal cuts towards zero. It does not round.', { w: 'int() cuts, it does not round' }],
      ['b equals a gives two names for one object.', { w: 'b = a → the SAME object' }],
      ['Dictionary keys and set items must be immutable.', { w: 'keys must be immutable' }],
      ['Read every question slowly.', { u: '#py-quiz .t-q:nth-child(1) .t-q-t' }],
      ['Choose one answer for each question, then press Submit answers at the bottom.', { c: '#py-quiz .t-quiz-submit' }],
      'After you submit, you will see the correct answer and a short explanation for every question.',
      'If you do not pass the first time, do not worry. Review the slides it suggests, and try again. All the best!'
    ],

    'py-apply': [
      ['Let us finish with something real: a train ticket, stored as one Python dictionary.', { wt: 'A ticket in Python 🚆' }],
      ['The whole ticket is one dictionary, with a key for every field.', { h: '#py-apply-code', line: 1 }],
      ['The P N R is ten digits, but we never do maths with it, just like the phone number in the warm-up.', { h: '#py-apply-code', line: 2 }],
      ['The fare has paise, so it needs a decimal.', { h: '#py-apply-code', line: 4 }],
      ['The passengers and the berths look similar, but look carefully at the brackets.', { h: '#py-apply-code', line: [5, 6] }],
      ['The last line prints the type name of the fare, and the number of passengers.', { h: '#py-apply-code', line: 9 }, { b: '#py-apply pre.out' }],
      ['Now answer the questions below. For each field, ask: what type is it, and can it change?', { b: '#py-apply .t-match' }],
      'Choose all the answers first, then press Check my answers. If something is wrong, read the hint and try again.',
      ['Finally, read the big idea and the key takeaways. They make a perfect revision note.', { b: '#py-apply .box.exam' }],
      'Well done for finishing this lesson. In the next lesson, recursion, you will see functions that call themselves.'
    ]
  }
};
