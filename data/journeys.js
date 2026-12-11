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
  p10e: {
    title: 'Electricity',
    concept: 'direct-proportion',
    lead: 'V = I × R has the same shape as y = k × x. The constant k is the resistance.',
    map: [
      ['Direct proportion', 'y = k × x', 'V = I × R'],
      ['The constant', 'k', 'R, resistance in ohms'],
      ['Rearranging', 'x = y ÷ k', 'I = V ÷ R']
    ],
    q: {
      t: 'A 10 Ω resistor has 2 A flowing through it. What is the voltage across it?',
      o: [['5 V', 'maths'], ['20 V', 'ok'], ['12 V', 'idea'], ["I don't remember this", 'gone']],
      patterns: [
        ['10\\s*[/÷]\\s*2|=\\s*5', 'maths', 'You divided instead of multiplying. V = I × R.'],
        ['add|plus|\\+', 'idea', 'Voltage is not the sum. It is current times resistance.']
      ]
    },
    q2: {
      t: 'A lamp has 6 V across it and 3 A through it. What is its resistance?',
      o: [['18 Ω', 'maths'], ['2 Ω', 'ok'], ['3 Ω, the same as the current', 'idea'], ["I don't remember this", 'gone']]
    },
    r: {
      t: 'A 5 Ω resistor has 4 A through it. What is the voltage?',
      o: [['20 V', 'ok'], ['1.25 V', 'maths'], ['9 V', 'idea'], ['Still not sure', 'gone']]
    },
    r2: {
      t: 'A heater has 12 V across it and 4 A through it. What is its resistance?',
      o: [['48 Ω', 'maths'], ['3 Ω', 'ok'], ['8 Ω', 'idea'], ['Still not sure', 'gone']]
    },
    lab: { maths: 'the maths', idea: 'the physics idea', gone: 'the memory' },
    fix: {
      maths: { h: 'Your physics is fine. The rearranging slipped.', why: 'V = I × R has the same shape as y = k × x. Multiply, never divide, to get V.', steps: ['V = I × R. Here I = 2 A and R = 10 Ω.', '2 × 10 = 20 V.', 'To find I instead, divide: I = V ÷ R.'] },
      idea: { h: "Your maths is fine. What Ohm's law means needs a refresh.", why: 'Resistance is how hard it is for current to flow. More resistance means more voltage needed.', steps: ['Think of water in a pipe. R is a narrow section.', 'Push more water (current) through a narrow pipe and you need more pressure (voltage).', 'V = I × R: 2 A through 10 Ω needs 20 V of push.'] },
      gone: { h: 'You studied this before. It has faded, not vanished.', why: 'You met direct proportion in {source}.', steps: ['V = I × R is just y = k × x in disguise.', 'The constant k is the resistance R.', '2 A × 10 Ω = 20 V.'] }
    },
    next: ['Series and parallel circuits', 'Power: P = I × V', "Kirchhoff's voltage law"],
    saved: 20,
    bank: 'direct-proportion',
    lesson: 'p10e'
  },
  p9w: {
    title: 'Work and Energy',
    concept: 'direct-proportion',
    lead: 'W = F × d has the same shape as y = k × x. The constant k is the force.',
    map: [
      ['Direct proportion', 'y = k × x', 'W = F × d'],
      ['The constant', 'k', 'F, force in newtons'],
      ['Energy', 'joules', 'work done = energy transferred']
    ],
    q: {
      t: 'A force of 50 N pushes a box 4 m. How much work is done?',
      o: [['12.5 J', 'maths'], ['200 J', 'ok'], ['54 J', 'idea'], ["I don't remember this", 'gone']],
      patterns: [
        ['50\\s*[/÷]\\s*4|12\\.5', 'maths', 'You divided. Work = force times distance.'],
        ['add|plus|\\+|54', 'idea', 'Work is not the sum. It is force times distance.']
      ]
    },
    q2: {
      t: '300 J of work is done pushing a crate 6 m. What force was used?',
      o: [['1800 N', 'maths'], ['50 N', 'ok'], ['306 N', 'idea'], ["I don't remember this", 'gone']]
    },
    r: {
      t: 'A 20 N force moves a trolley 10 m. How much work is done?',
      o: [['200 J', 'ok'], ['2 J', 'maths'], ['30 J', 'idea'], ['Still not sure', 'gone']]
    },
    r2: {
      t: '400 J of work is done over 8 m. What force was used?',
      o: [['3200 N', 'maths'], ['50 N', 'ok'], ['408 N', 'idea'], ['Still not sure', 'gone']]
    },
    lab: { maths: 'the maths', idea: 'the physics idea', gone: 'the memory' },
    fix: {
      maths: { h: 'Your physics is fine. The calculation slipped.', why: 'Work = force × distance. Multiply, do not divide.', steps: ['W = F × d is y = k × x.', '50 N × 4 m = 200 J.', 'To find F from W and d, divide: F = W ÷ d.'] },
      idea: { h: 'Your maths is fine. The physics concept needs a refresh.', why: 'Work means energy transferred by a force moving through a distance.', steps: ['Imagine pushing a heavy box across a room.', 'Push harder (more force) or further (more distance) = more work.', 'W = F × d: 50 N × 4 m = 200 J of energy transferred.'] },
      gone: { h: 'You studied this before. It has faded, not vanished.', why: 'You met multiplication and proportion in {source}.', steps: ['Work = force × distance.', 'The unit is the joule (J) = 1 newton-metre.', '50 × 4 = 200 J.'] }
    },
    next: ['Kinetic energy: KE = ½ m v²', 'Potential energy: PE = m g h', 'Conservation of energy'],
    saved: 15,
    bank: 'direct-proportion',
    lesson: 'p9w'
  },
  m8r: {
    title: 'Linear Equations',
    concept: 'balance',
    lead: 'Rearranging an equation is balancing: what you do to one side, you do to the other.',
    map: [
      ['Balance', 'left = right', 'both sides of the equation stay equal'],
      ['Inverse operation', 'undo + with −, undo × with ÷', 'isolate the unknown by undoing'],
      ['Same idea in science', 'F = m × a → a = F ÷ m', 'rearrange any formula the same way']
    ],
    q: {
      t: 'Solve: 3x + 5 = 20',
      o: [['x = 5', 'ok'], ['x = 8.33', 'maths'], ['x = 25', 'idea'], ["I don't remember this", 'gone']],
      patterns: [
        ['20\\s*[/÷]\\s*3|8\\.3|6\\.6', 'maths', 'You divided 20 by 3 without subtracting 5 first.'],
        ['20\\s*\\+\\s*5|25', 'idea', 'You added instead of subtracting. To undo +5, subtract 5.']
      ]
    },
    q2: {
      t: 'Solve: 2x − 7 = 9',
      o: [['x = 1', 'maths'], ['x = 8', 'ok'], ['x = 16', 'idea'], ["I don't remember this", 'gone']]
    },
    r: {
      t: 'Solve: 4x + 3 = 19',
      o: [['x = 4', 'ok'], ['x = 5.5', 'maths'], ['x = 22', 'idea'], ['Still not sure', 'gone']]
    },
    r2: {
      t: 'Solve: 5x − 10 = 25',
      o: [['x = 3', 'maths'], ['x = 7', 'ok'], ['x = 35', 'idea'], ['Still not sure', 'gone']]
    },
    lab: { maths: 'the calculation', idea: 'the method', gone: 'the memory' },
    fix: {
      maths: { h: 'You know the method. The arithmetic slipped.', why: 'Two steps: first undo the addition, then undo the multiplication.', steps: ['3x + 5 = 20. Subtract 5 from both sides: 3x = 15.', 'Divide both sides by 3: x = 5.', 'Check: 3(5) + 5 = 20. Correct.'] },
      idea: { h: 'The arithmetic is fine. The method needs a refresh.', why: 'To isolate x, undo operations in reverse order: last operation first.', steps: ['The last thing done to x was +5. Undo it: subtract 5.', '3x + 5 − 5 = 20 − 5 gives 3x = 15.', 'Then undo the ×3: divide both sides by 3. x = 5.'] },
      gone: { h: 'You studied this before. It has faded, not vanished.', why: 'You met balancing in {source}.', steps: ['An equation is a balance. Keep both sides equal.', 'To move +5 to the other side, subtract 5 from both sides.', 'To remove ×3, divide both sides by 3.'] }
    },
    next: ['Simultaneous equations', 'Quadratic equations', 'Rearranging science formulas'],
    saved: 15,
    bank: 'balance',
    lesson: 'm8r'
  },
  m9p: {
    title: 'Probability',
    concept: 'ratio',
    lead: 'Probability is a ratio: favourable outcomes divided by total outcomes.',
    map: [
      ['Ratio', 'part : whole', 'favourable : total'],
      ['As a fraction', '1 out of 4 = 1/4', 'P(event) = favourable ÷ total'],
      ['In chemistry', 'mole ratio 2 : 1', 'chance of picking that element']
    ],
    q: {
      t: 'A bag has 3 red and 7 blue marbles. What is the probability of picking a red one?',
      o: [['3/7', 'maths'], ['3/10', 'ok'], ['7/10', 'idea'], ["I don't remember this", 'gone']],
      patterns: [
        ['3\\s*[/÷]\\s*7|3/7', 'maths', 'You divided red by blue. The denominator should be the total: 3 + 7 = 10.'],
        ['7/10|7\\s*[/÷]\\s*10', 'idea', 'That is the probability of blue, not red. Use the count of the colour asked about.']
      ]
    },
    q2: {
      t: 'A fair die is rolled. What is the probability of getting a number greater than 4?',
      o: [['4/6', 'maths'], ['2/6', 'ok'], ['2/4', 'idea'], ["I don't remember this", 'gone']]
    },
    r: {
      t: 'A bag has 5 green and 15 yellow balls. What is the probability of picking green?',
      o: [['5/20', 'ok'], ['5/15', 'maths'], ['15/20', 'idea'], ['Still not sure', 'gone']]
    },
    r2: {
      t: 'A box has 4 triangles and 6 circles. Probability of picking a triangle?',
      o: [['4/6', 'maths'], ['4/10', 'ok'], ['6/10', 'idea'], ['Still not sure', 'gone']]
    },
    lab: { maths: 'the fraction', idea: 'what to count', gone: 'the memory' },
    fix: {
      maths: { h: 'You know what to count. The fraction slipped.', why: 'The denominator is the total number of outcomes, not the other group.', steps: ['Total marbles: 3 red + 7 blue = 10.', 'P(red) = red ÷ total = 3 ÷ 10 = 3/10.', 'Same idea in chemistry ratios: total parts first, then the one you want.'] },
      idea: { h: 'Your fractions are fine. What to count needs a refresh.', why: 'Count the outcomes you want on top, all possible outcomes on the bottom.', steps: ['The question asks for red, so red goes on top: 3.', 'Total marbles on the bottom: 3 + 7 = 10.', 'P(red) = 3/10. Same logic as mole ratios in chemistry.'] },
      gone: { h: 'You studied this before. It has faded, not vanished.', why: 'You met ratios and fractions in {source}.', steps: ['Probability = what you want ÷ everything possible.', '3 red out of 10 total = 3/10.', 'Same idea as chemical ratios: part over whole.'] }
    },
    next: ['Compound events', 'Independent and dependent probability', 'Conditional probability'],
    saved: 15,
    bank: 'ratio',
    lesson: 'm9p'
  }
};
