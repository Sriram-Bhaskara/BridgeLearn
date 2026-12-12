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
      { strand: 'maths', t: 'A line through the origin has slope 4. What is y when x = 3?', o: [['12', 'ok'], ['4/3', 'maths', 'That divides the slope by x. The slope is a multiplier: y = 4 × x, not 4 ÷ x.'], ['4, the slope', 'idea', '4 is the slope, the multiplier. The question asks for y, which is the slope times x.']], why: 'Through the origin means y = m × x. With m = 4 and x = 3: y = 4 × 3 = 12.' },
      { strand: 'physics', t: 'A 3 kg cart accelerates at 4 m/s². What net force acts on it?', o: [['0.75 N', 'maths', 'That is 3 ÷ 4. Force is mass times acceleration, so multiply, do not divide.'], ['12 N', 'ok'], ['4 N, the acceleration', 'idea', '4 m/s² is the acceleration, not the force. The force also depends on the mass.']], why: 'F = m × a, the same shape as y = k × x with the mass as k. F = 3 kg × 4 m/s² = 12 N.' },
      { strand: 'chemistry', t: '3 L of a 4 M solution holds how many moles?', o: [['12 mol', 'ok'], ['0.75 mol', 'maths', 'That is 3 ÷ 4. Moles are molarity times volume, so multiply.'], ['4 mol, because it is 4 M', 'idea', '4 M means 4 mol in each litre. There are 3 litres, so there are 3 lots of 4.']], why: 'n = M × V, the same shape as y = k × x with the molarity as k. n = 4 mol/L × 3 L = 12 mol.' }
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
      { strand: 'maths', t: 'A bag has 3 red and 1 blue ball. Chance of blue?', o: [['1/4', 'ok'], ['1/3', 'maths', 'That divides blue by red. Probability divides by the total: 3 + 1 = 4 balls.'], ['3/4, red is more', 'idea', '3/4 is the chance of red. The question asks for blue.']], why: 'The ratio 3 : 1 makes 4 equal parts. Blue is 1 of the 4 parts, so P(blue) = 1/4.' },
      { strand: 'chemistry', t: '2H₂ + O₂ → 2H₂O. How many mol of O₂ react with 6 mol of H₂?', o: [['12 mol', 'maths', 'That multiplies 6 by 2. H₂ to O₂ is 2 : 1, so O₂ is half of H₂, not double.'], ['3 mol', 'ok'], ['6 mol, the same amount', 'idea', 'The equation does not use equal amounts. The numbers in front give a 2 : 1 ratio.']], why: 'H₂ : O₂ = 2 : 1. 6 mol of H₂ is 3 lots of 2, so it needs 3 lots of 1: 3 mol of O₂.' }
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
      { strand: 'maths', t: 'A line rises 12 while x goes across 3. What is its slope?', o: [['36', 'maths', 'That multiplies rise by run. Slope is rise divided by run.'], ['4', 'ok'], ['12, the rise', 'idea', '12 is only the rise. Slope compares the rise with the run.']], why: 'Slope = rise ÷ run = Δy ÷ Δx = 12 ÷ 3 = 4.' },
      { strand: 'physics', t: 'A car covers 150 m in 10 s at a steady speed. What is its velocity?', o: [['15 m/s', 'ok'], ['1500 m/s', 'maths', 'That multiplies distance by time. Velocity is distance divided by time.'], ['150 m/s, the distance', 'idea', '150 m is how far it went, not how fast. Divide by the time taken.']], why: 'Velocity is a rate: v = Δx ÷ Δt = 150 m ÷ 10 s = 15 m/s. It is the slope of the distance–time graph.' },
      { strand: 'chemistry', t: 'A reactant falls from 0.8 to 0.2 mol/L in 3 s. What is the average rate?', o: [['1.8 mol/L/s', 'maths', 'That multiplies the fall by the time. Rate divides the change by the time.'], ['0.2 mol/L/s', 'ok'], ['0.6 mol/L, the fall', 'idea', '0.6 mol/L is the total change. A rate is the change per second, and the unit needs /s.']], why: 'Change = 0.8 − 0.2 = 0.6 mol/L. Rate = change ÷ time = 0.6 ÷ 3 = 0.2 mol/L/s.' }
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
      { strand: 'maths', t: '2x + 3 = 11. What is x?', o: [['14', 'maths', 'That adds 3 instead of taking it away. To undo + 3, subtract 3 from both sides.'], ['4', 'ok'], ['11, the right side', 'idea', '11 is the whole right side, not x. Keep both sides balanced while you undo each step.']], why: 'Take 3 from both sides: 2x = 8. Divide both sides by 2: x = 4. Check: 2 × 4 + 3 = 11.' },
      { strand: 'physics', t: 'A ball falls with no friction and loses 40 J of height energy. How much movement energy does it gain?', o: [['80 J', 'maths', 'Energy is not doubled. What one kind loses, the other gains: the same 40 J.'], ['0 J, it lost energy', 'idea', 'The energy is not destroyed. It changes from height energy into movement energy.'], ['40 J', 'ok']], why: 'With no friction, total energy stays the same. Height energy lost = movement energy gained = 40 J.' },
      { strand: 'chemistry', t: '4 g of hydrogen burns completely with 32 g of oxygen. What mass of water forms?', o: [['28 g', 'maths', 'That subtracts. Both reactants end up in the water, so add the masses.'], ['36 g', 'ok'], ['32 g, only the oxygen counts', 'idea', 'The hydrogen atoms are in the water too. Every atom that goes in comes out.']], why: 'Mass is conserved: mass in = mass out. 4 g + 32 g = 36 g of water.' }
    ]
  }
};
