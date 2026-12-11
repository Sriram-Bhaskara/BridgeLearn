window.BL_JOURNEYS = {
  p11b: {
    title: 'Laws of Motion',
    concept: 'direct-proportion',
    lead: 'F = m × a has the same shape as y = k × x. Here the constant k is the mass.',
    map: [
      ['Direct proportion', 'y = k × x', 'F = m × a'],
      ['The constant', 'k', 'm, the mass'],
      ['Force and motion', 'F = m × a', 'F = m × a, now as vectors']
    ],
    q: {
      t: 'A 2 kg trolley gets a net push of 10 N. What is its acceleration?',
      o: [['5 m/s²', 'ok'], ['20 m/s²', 'maths'], ['5 m/s, at a steady speed', 'idea'], ["I don't remember this", 'gone']],
      patterns: [
        ['10\\s*[x×*]\\s*2|2\\s*[x×*]\\s*10|=\\s*20', 'maths', 'You multiplied force by mass. Acceleration is force divided by mass.'],
        ['speed|steady|constant', 'idea', 'A force does not set a steady speed. It changes the speed.']
      ]
    },
    r: {
      t: 'A 4 kg box gets a net push of 12 N. What is its acceleration?',
      o: [['48 m/s²', 'maths'], ['3 m/s²', 'ok'], ['3 m/s, at a steady speed', 'idea'], ['Still not sure', 'gone']]
    },
    q2: {
      t: 'A 6 N net force makes a trolley speed up at 2 m/s². What is its mass?',
      o: [['12 kg', 'maths'], ['6 kg, the same as the force', 'idea'], ['3 kg', 'ok'], ["I don't remember this", 'gone']]
    },
    r2: {
      t: 'A 5 kg cart gets a net push of 20 N. What is its acceleration?',
      o: [['4 m/s²', 'ok'], ['100 m/s²', 'maths'], ['4 m/s, at a steady speed', 'idea'], ['Still not sure', 'gone']]
    },
    lab: { maths: 'the maths', idea: 'the physics idea', gone: 'the memory' },
    fix: {
      maths: { h: 'Your physics is fine. The rearranging slipped.', why: 'You multiplied 10 × 2. Force is mass times acceleration, so acceleration is force divided by mass.', steps: ['F = m × a has the same shape as y = k × x. Here k is the mass.', 'To get a alone, divide both sides by m: a = F ÷ m.', '10 N ÷ 2 kg = 5 m/s².'] },
      idea: { h: 'Your maths is fine. The physics idea needs a refresh.', why: 'A force does not set the speed. It sets how quickly the speed changes.', steps: ['5 m/s² means the speed grows by 5 m/s every second.', 'From rest: 5 m/s after 1 s, 10 m/s after 2 s, 15 m/s after 3 s.', 'A steady speed needs zero net force. That is Newton’s first law.'] },
      gone: { h: 'You studied this before. It has faded, not vanished.', why: 'You met this in {source}.', steps: ['Push a trolley harder and it speeds up faster.', 'Load it heavier and the same push speeds it up more slowly.', 'Together: F = m × a. To find a, divide: a = F ÷ m.'] }
    },
    next: ['Forces as vectors', 'Free-body diagrams', 'Momentum: F = Δp ÷ Δt'],
    saved: 20,
    bank: 'direct-proportion',
    lesson: 'p11b'
  },
  c11: {
    title: 'Molarity',
    concept: 'concentration',
    lead: 'Molarity is direct proportion, counting the mole you met earlier.',
    map: [
      ['Direct proportion', 'y = k × x', 'n = M × V'],
      ['The constant', 'k', 'M, moles per litre'],
      ['The mole', 'mole = mass ÷ molar mass', 'the same mole, counted per litre']
    ],
    q: {
      t: 'You have 0.5 L of a 2 M salt solution. How many moles of salt are in it?',
      o: [['4 mol', 'maths'], ['1 mol', 'ok'], ['2 mol, because it is 2 M', 'idea'], ["I don't remember this", 'gone']],
      patterns: [
        ['2\\s*[÷/]\\s*0?\\.5|=\\s*4', 'maths', 'You divided by the volume. More solution holds more moles, so multiply.'],
        ['it is 2|same as|2 m\\b', 'idea', 'Molarity is a concentration, not an amount.']
      ]
    },
    r: {
      t: 'You have 0.2 L of a 3 M solution. How many moles are in it?',
      o: [['0.6 mol', 'ok'], ['15 mol', 'maths'], ['3 mol, because it is 3 M', 'idea'], ['Still not sure', 'gone']]
    },
    q2: {
      t: 'How many moles of salt are in 2 L of a 0.5 M solution?',
      o: [['4 mol', 'maths'], ['1 mol', 'ok'], ['0.5 mol, because it is 0.5 M', 'idea'], ["I don't remember this", 'gone']]
    },
    r2: {
      t: 'How many moles are in 0.25 L of a 4 M solution?',
      o: [['16 mol', 'maths'], ['4 mol, because it is 4 M', 'idea'], ['1 mol', 'ok'], ['Still not sure', 'gone']]
    },
    lab: { maths: 'the maths', idea: 'the chemistry idea', gone: 'the memory' },
    fix: {
      maths: { h: 'Your chemistry is fine. The proportion slipped.', why: 'You divided 2 by 0.5. More solution holds more moles, so multiply.', steps: ['n = M × V is y = k × x. M is the constant k.', 'More litres means more moles: multiply, never divide.', '2 mol/L × 0.5 L = 1 mol. The litres cancel.'] },
      idea: { h: 'Your maths is fine. What molarity means needs a refresh.', why: 'Molarity is a concentration, not an amount.', steps: ['2 M means 2 moles in every litre, like 2 spoons of sugar per glass.', 'Half a litre holds half of that: 1 mol.', 'A cup of a strong solution can hold less than a bucket of a weak one.'] },
      gone: { h: 'You studied this before. It has faded, not vanished.', why: 'You met this in {source}.', steps: ['A mole is a counting unit, like a dozen, but 6.022 × 10²³ particles.', 'Molarity counts how many moles sit in one litre.', 'Moles = molarity × litres: 2 × 0.5 = 1 mol.'] }
    },
    next: ['Dilution: M₁V₁ = M₂V₂', 'Molarity versus molality', 'Preparing a standard solution'],
    saved: 25,
    bank: 'mole',
    lesson: 'c11'
  },
  p11a: {
    title: 'Motion in a Straight Line',
    concept: 'slope-rate',
    lead: 'Velocity from a graph is the slope you drew in Maths.',
    map: [
      ['Slope', 'rise ÷ run', 'velocity = Δx ÷ Δt'],
      ['The y-axis', 'y', 'position, in metres'],
      ['Speed', 'distance ÷ time', 'velocity, now with a direction']
    ],
    q: {
      t: 'A position–time graph is a straight line from (0 s, 0 m) to (4 s, 20 m). What is the velocity?',
      o: [['5 m/s', 'ok'], ['80 m/s', 'maths'], ['20 m/s, the line ends at 20', 'idea'], ["I don't remember this", 'gone']],
      patterns: [
        ['20\\s*[x×*]\\s*4|4\\s*[x×*]\\s*20|=\\s*80', 'maths', 'You multiplied. Slope is the change in position divided by the change in time.'],
        ['ends|highest|top|end point', 'idea', 'The end point shows where you are, not how fast you move.']
      ]
    },
    r: {
      t: 'A straight line runs from (0 s, 6 m) to (3 s, 18 m). What is the velocity?',
      o: [['6 m/s', 'maths'], ['18 m/s, the line ends at 18', 'idea'], ['4 m/s', 'ok'], ['Still not sure', 'gone']]
    },
    q2: {
      t: 'A position–time line goes from (2 s, 10 m) to (6 s, 30 m). What is the velocity?',
      o: [['0.2 m/s', 'maths'], ['5 m/s', 'ok'], ['30 m/s, the line ends at 30', 'idea'], ["I don't remember this", 'gone']]
    },
    r2: {
      t: 'A line goes from (1 s, 4 m) to (5 s, 24 m). What is the velocity?',
      o: [['5 m/s', 'ok'], ['24 m/s, the line ends at 24', 'idea'], ['0.2 m/s', 'maths'], ['Still not sure', 'gone']]
    },
    lab: { maths: 'the maths', idea: 'the physics idea', gone: 'the memory' },
    fix: {
      maths: { h: 'Your physics is fine. The slope sum slipped.', why: 'Slope is the change in y divided by the change in x.', steps: ['Slope = (y₂ − y₁) ÷ (x₂ − x₁).', 'Here: (20 − 0) ÷ (4 − 0).', '= 5 m/s. Subtract first, then divide.'] },
      idea: { h: 'Your maths is fine. Reading the graph needs a refresh.', why: 'On this graph the height shows where you are. The steepness shows how fast you move.', steps: ['A high, flat line means far away but standing still.', 'A steep line means moving fast, wherever it starts.', 'So read the slope, not the end point: 20 ÷ 4 = 5 m/s.'] },
      gone: { h: 'You studied this before. It has faded, not vanished.', why: 'You met this in {source}.', steps: ['Pick two points on the line.', 'Rise is the change in position. Run is the change in time.', 'Velocity = rise ÷ run.'] }
    },
    next: ['Velocity–time graphs', 'Area under the graph as displacement', 'Instantaneous velocity'],
    saved: 15,
    bank: 'slope-rate',
    lesson: 'p11a'
  },
  m11: {
    title: 'Straight Lines',
    concept: 'slope-rate',
    lead: 'The slope of a line is the steepness from earlier graphs, now given a name: m.',
    map: [
      ['Linear graphs', 'y = mx + c', 'y = mx + c, slope m'],
      ['Steepness', 'how steep the graph is', 'm = (y₂ − y₁) ÷ (x₂ − x₁)']
    ],
    q: {
      t: 'A line passes through (1, 2) and (3, 8). What is its slope?',
      o: [['1/3', 'maths'], ['3', 'ok'], ['8, the highest point', 'idea'], ["I don't remember this", 'gone']],
      patterns: [
        ['2\\s*[÷/]\\s*6|1\\s*/\\s*3', 'maths', 'The fraction is upside down. The change in y goes on top.'],
        ['highest|top|biggest', 'idea', 'Slope is not a point on the line. It is how much y climbs per step in x.']
      ]
    },
    r: {
      t: 'A line passes through (2, 1) and (4, 9). What is its slope?',
      o: [['4', 'ok'], ['1/4', 'maths'], ['9, the highest point', 'idea'], ['Still not sure', 'gone']]
    },
    q2: {
      t: 'A line passes through (0, 1) and (2, 9). What is its slope?',
      o: [['9, the highest point', 'idea'], ['4', 'ok'], ['1/4', 'maths'], ["I don't remember this", 'gone']]
    },
    r2: {
      t: 'A line passes through (1, 5) and (4, 11). What is its slope?',
      o: [['1/2', 'maths'], ['2', 'ok'], ['11, the highest point', 'idea'], ['Still not sure', 'gone']]
    },
    lab: { maths: 'the calculation', idea: 'the concept', gone: 'the memory' },
    fix: {
      maths: { h: 'The idea is right. The fraction is upside down.', why: 'You divided the change in x by the change in y.', steps: ['Slope is rise over run: the change in y goes on top.', '(8 − 2) ÷ (3 − 1) = 6 ÷ 2.', '= 3.'] },
      idea: { h: 'The arithmetic is fine. What slope means needs a refresh.', why: 'Slope is not a point on the line. It is how much y climbs for each step in x.', steps: ['From x = 1 to x = 3, y climbs from 2 to 8.', 'That is 6 up for 2 across.', '6 ÷ 2 = 3 for every step.'] },
      gone: { h: 'You studied this before. It has faded, not vanished.', why: 'You met this in {source}.', steps: ['Remember plotting y = 2x + 1? Each step right, it went 2 up.', 'That 2 up per step is the slope, m.', 'For two points: m = (y₂ − y₁) ÷ (x₂ − x₁).'] }
    },
    next: ['Point–slope form', 'Angle between two lines', 'Distance of a point from a line'],
    saved: 15,
    bank: 'slope-rate',
    lesson: 'm11'
  },
  b10: {
    title: 'Heredity and Genetics',
    concept: 'ratio',
    lead: 'Mendel’s 3 : 1 is the ratio you learned in Maths, applied to pea plants.',
    map: [
      ['Ratio', 'a : b', 'tall : short = 3 : 1'],
      ['Equal parts', '3 + 1 = 4 parts', '4 equal groups of plants'],
      ['Probability', 'favourable ÷ total', 'chance of short = 1 ÷ 4']
    ],
    q: {
      t: 'A cross gives 400 pea plants in a 3 : 1 ratio of tall to short. How many are short?',
      o: [['133', 'maths'], ['100', 'ok'], ['300, the short ones are the 3', 'idea'], ["I don't remember this", 'gone']],
      patterns: [
        ['400\\s*[÷/]\\s*3|133', 'maths', 'You divided by 3. A 3 : 1 ratio has 4 equal parts, so divide by 4.'],
        ['short.*3|300', 'idea', 'Short is the recessive trait, so it is the 1 part, not the 3.']
      ]
    },
    r: {
      t: 'A cross gives 200 plants in a 3 : 1 ratio of round to wrinkled seeds. How many are wrinkled?',
      o: [['150, the wrinkled ones are the 3', 'idea'], ['67', 'maths'], ['50', 'ok'], ['Still not sure', 'gone']]
    },
    q2: {
      t: 'In a 3 : 1 cross, what fraction of the plants show the recessive trait?',
      o: [['1/4', 'ok'], ['1/3', 'maths'], ['3/4, the recessive trait is the 3', 'idea'], ["I don't remember this", 'gone']]
    },
    r2: {
      t: 'A cross gives 120 plants in a 3 : 1 ratio of purple to white flowers. How many are white?',
      o: [['40', 'maths'], ['30', 'ok'], ['90, the white ones are the 3', 'idea'], ['Still not sure', 'gone']]
    },
    lab: { maths: 'the maths', idea: 'the biology idea', gone: 'the memory' },
    fix: {
      maths: { h: 'Your biology is fine. The ratio sum slipped.', why: 'A 3 : 1 ratio has 3 + 1 = 4 equal parts, not 3.', steps: ['Add the parts: 3 + 1 = 4 equal parts.', 'One part = 400 ÷ 4 = 100 plants.', 'Short is 1 part: 100 plants.'] },
      idea: { h: 'Your maths is fine. Which trait is which needs a refresh.', why: 'The dominant trait shows in 3 parts. The recessive trait shows in 1 part.', steps: ['Tall is dominant, so tall is the 3.', 'Short is recessive, so short is the 1.', '1 part of 400 ÷ 4 = 100 short plants.'] },
      gone: { h: 'You studied this before. It has faded, not vanished.', why: 'You met ratios in {source}.', steps: ['A ratio 3 : 1 means for every 3 of one, there is 1 of the other.', 'Together that makes groups of 4.', '400 plants make 100 groups, each with 1 short plant.'] }
    },
    next: ['Dihybrid cross: 9 : 3 : 3 : 1', 'Punnett squares', 'Sex determination'],
    saved: 15,
    bank: 'ratio',
    lesson: 'b10'
  }
};
