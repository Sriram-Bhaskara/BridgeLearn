window.BL_CLUSTERS = {
  proportion: {
    title: 'Direct proportion',
    cls: 11,
    core: 'y = k × x',
    idea: 'One quantity is a fixed multiple of another.',
    concept: 'direct-proportion',
    lesson: 'cluster-proportion',
    members: [
      { strand: 'maths', chapter: 'Straight Lines', formula: 'y = m × x', k: 'the slope', example: 'A line with slope 5: at x = 2, y = 10', new: 'Point–slope form, angle between lines' },
      { strand: 'physics', chapter: 'Laws of Motion', formula: 'F = m × a', k: 'the mass', example: 'Push a 5 kg trolley at 2 m/s²: it takes 10 N', new: 'Forces as vectors, free-body diagrams' },
      { strand: 'chemistry', chapter: 'Some Basic Concepts of Chemistry', formula: 'n = M × V', k: 'the molarity', example: '2 L of a 5 mol/L solution holds 10 mol', new: 'The mole itself, dilution' }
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
      { strand: 'maths', chapter: 'Probability', formula: 'P = favourable ÷ total', k: 'the parts', example: '1 part out of 4: P = 1/4', new: 'Sample spaces, complementary events' },
      { strand: 'chemistry', chapter: 'Chemical Reactions and Equations', formula: '2H₂ + O₂ → 2H₂O', k: 'the mole ratio', example: '2 : 1 : 2 — 4 mol H₂ needs 2 mol O₂', new: 'Types of reactions, oxidation and reduction' },
      { strand: 'biology', chapter: 'Heredity and Evolution', formula: 'tall : short = 3 : 1', k: 'the trait ratio', example: '400 plants: 300 tall, 100 short', new: 'Sex determination, evolution' }
    ],
    checks: [
      { strand: 'maths', t: 'A bag has 3 red and 1 blue ball. Chance of blue?', o: [['1/4', 'ok'], ['1/3', 'maths'], ['3/4, red is more', 'idea']] },
      { strand: 'chemistry', t: '2H₂ + O₂ → 2H₂O. How many mol of O₂ react with 6 mol of H₂?', o: [['12 mol', 'maths'], ['3 mol', 'ok'], ['6 mol, the same amount', 'idea']] },
      { strand: 'biology', t: '200 plants in a 3 : 1 tall to short ratio. How many short?', o: [['50', 'ok'], ['67', 'maths'], ['150, short is the 3', 'idea']] }
    ]
  }
};
