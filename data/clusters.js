window.BL_CLUSTERS = {
  proportion: {
    title: 'Direct proportion',
    cls: 11,
    core: 'y = k × x',
    idea: 'One quantity is a fixed multiple of another.',
    concept: 'direct-proportion',
    lesson: 'cluster-proportion',
    members: [
      { strand: 'maths', chapter: 'Straight Lines', formula: 'y = m × x', k: 'the slope', example: 'A line with slope 5: at x = 2, y = 10', new: 'Point–slope form, angle between lines', mistake: 'Taking the slope as a y-value. The slope is the multiplier, not the answer.' },
      { strand: 'physics', chapter: 'Laws of Motion', formula: 'F = m × a', k: 'the mass', example: 'Push a 5 kg trolley at 2 m/s²: it takes 10 N', new: 'Forces as vectors, free-body diagrams', mistake: 'Using one applied force when several act. F is the net force.' },
      { strand: 'chemistry', chapter: 'Some Basic Concepts of Chemistry', formula: 'n = M × V', k: 'the molarity', example: '2 L of a 5 mol/L solution holds 10 mol', new: 'The mole itself, dilution', mistake: 'Using millilitres. V must be in litres: 250 mL = 0.25 L.' }
    ],
    checks: [
      { strand: 'maths', t: 'A line through the origin has slope 4. What is y when x = 3?', o: [['12', 'ok'], ['4/3', 'maths'], ['4, the slope', 'idea']] },
      { strand: 'physics', t: 'A 3 kg cart accelerates at 4 m/s². What net force acts on it?', o: [['0.75 N', 'maths'], ['12 N', 'ok'], ['4 N, the acceleration', 'idea']] },
      { strand: 'chemistry', t: '3 L of a 4 M solution holds how many moles?', o: [['12 mol', 'ok'], ['0.75 mol', 'maths'], ['4 mol, because it is 4 M', 'idea']] }
    ]
  },
  ratio: {
    title: 'Ratio and equal parts',
    cls: 10,
    core: 'a : b',
    idea: 'A ratio splits a whole into equal parts.',
    concept: 'ratio',
    lesson: 'concept-ratio',
    members: [
      { strand: 'maths', chapter: 'Probability', formula: 'P = favourable ÷ total', k: 'the parts', example: '1 part out of 4: P = 1/4', new: 'Sample spaces, complementary events', mistake: 'Dividing by the other part instead of the total: 1 out of 4 is 1/4, not 1/3.' },
      { strand: 'chemistry', chapter: 'Chemical Reactions and Equations', formula: '2H₂ + O₂ → 2H₂O', k: 'the mole ratio', example: '2 : 1 : 2 — 4 mol H₂ needs 2 mol O₂', new: 'Types of reactions, oxidation and reduction', mistake: 'Reading the ratio from masses. The coefficients give a mole ratio, not a gram ratio.' }
    ],
    checks: [
      { strand: 'maths', t: 'A bag has 3 red and 1 blue ball. Chance of blue?', o: [['1/4', 'ok'], ['1/3', 'maths'], ['3/4, red is more', 'idea']] },
      { strand: 'chemistry', t: '2H₂ + O₂ → 2H₂O. How many mol of O₂ react with 6 mol of H₂?', o: [['12 mol', 'maths'], ['3 mol', 'ok'], ['6 mol, the same amount', 'idea']] }
    ]
  },
  rate: {
    title: 'Rate of change',
    cls: 12,
    core: 'rate = change ÷ change',
    idea: 'How much one quantity changes for each step of another.',
    concept: 'slope-rate',
    members: [
      { strand: 'maths', chapter: 'Applications of Derivatives', formula: 'm = Δy ÷ Δx', k: 'the slope', example: 'y rises 6 while x rises 2: the slope is 3', new: 'The derivative: the slope at a single point', mistake: 'Swapping rise and run. It is Δy on top, Δx below.' },
      { strand: 'physics', chapter: 'Motion in a Straight Line', formula: 'v = Δx ÷ Δt', k: 'the velocity', example: '20 m in 4 s: v = 5 m/s', new: 'Instantaneous velocity and acceleration', mistake: 'Using total distance when the question asks for displacement.' },
      { strand: 'chemistry', chapter: 'Chemical Kinetics', formula: 'rate = Δ[R] ÷ Δt', k: 'the reaction rate', example: 'Concentration falls 0.6 mol/L in 3 s: rate = 0.2 mol/L/s', new: 'Rate laws and order of reaction', mistake: 'Dropping the sign. Reactants fall, so rate = −Δ[R] ÷ Δt is positive.' }
    ],
    checks: [
      { strand: 'maths', t: 'A line rises 12 while x goes across 3. What is its slope?', o: [['36', 'maths'], ['4', 'ok'], ['12, the rise', 'idea']] },
      { strand: 'physics', t: 'A car covers 150 m in 10 s at a steady speed. What is its velocity?', o: [['15 m/s', 'ok'], ['1500 m/s', 'maths'], ['150 m/s, the distance', 'idea']] },
      { strand: 'chemistry', t: 'A reactant falls from 0.8 to 0.2 mol/L in 3 s. What is the average rate?', o: [['1.8 mol/L/s', 'maths'], ['0.2 mol/L/s', 'ok'], ['0.6 mol/L, the fall', 'idea']] }
    ]
  },
  conservation: {
    title: 'Balance and conservation',
    cls: 9,
    core: 'in = out',
    idea: 'What goes in equals what comes out. Nothing is lost.',
    concept: 'balance',
    members: [
      { strand: 'maths', chapter: 'Linear Equations in Two Variables', formula: 'LHS = RHS', k: 'the balance point', example: '2x + 3 = 11: take 3 from both sides, x = 4', new: 'Two unknowns, solved together', mistake: 'Changing only one side. Whatever you do to the LHS, do to the RHS.' },
      { strand: 'physics', chapter: 'Work and Energy', formula: 'energy in = energy out', k: 'the total energy', example: 'A ball loses 40 J of height energy and gains 40 J of movement energy', new: 'Work, power and the work-energy theorem', mistake: 'Forgetting friction. With friction some energy turns into heat, but the total still holds.' },
      { strand: 'chemistry', chapter: 'Atoms and Molecules', formula: 'mass in = mass out', k: 'the total mass', example: '4 g of H₂ + 32 g of O₂ makes 36 g of water', new: 'Writing and balancing equations', mistake: 'Changing subscripts to balance. Only the numbers in front can change.' }
    ],
    checks: [
      { strand: 'maths', t: '2x + 3 = 11. What is x?', o: [['14', 'maths'], ['4', 'ok'], ['11, the right side', 'idea']] },
      { strand: 'physics', t: 'A ball falls with no friction and loses 40 J of height energy. How much movement energy does it gain?', o: [['80 J', 'maths'], ['0 J, it lost energy', 'idea'], ['40 J', 'ok']] },
      { strand: 'chemistry', t: '4 g of hydrogen burns completely with 32 g of oxygen. What mass of water forms?', o: [['28 g', 'maths'], ['36 g', 'ok'], ['32 g, only the oxygen counts', 'idea']] }
    ]
  }
};
