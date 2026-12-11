window.BL_STRANDS = {
  maths: { name: 'Maths', color: '#8FA8FF', soft: 'rgba(143,168,255,0.14)', icon: '📐' },
  physics: { name: 'Physics', color: '#FF9A3D', soft: 'rgba(255,154,61,0.14)', icon: '⚡' },
  chemistry: { name: 'Chemistry', color: '#FF5FD2', soft: 'rgba(255,95,210,0.14)', icon: '⚗️' },
  science: { name: 'Science', color: '#4ECDC4', soft: 'rgba(78,205,196,0.14)', icon: '🔬' },
};

window.BL_CONCEPTS = {
  'direct-proportion': { name: 'Direct proportion', form: 'y = k × x', idea: 'One quantity is a fixed multiple of another.', bank: 'direct-proportion', lesson: 'concept-direct-proportion' },
  'inverse-proportion': { name: 'Inverse proportion', form: 'x × y = k', idea: 'When one doubles, the other halves.', bank: 'inverse-proportion' },
  'slope-rate': { name: 'Slope and rate of change', form: 'rise ÷ run = Δy ÷ Δx', idea: 'How much one quantity changes for each step of another.', bank: 'slope-rate', lesson: 'concept-slope' },
  'linear-graphs': { name: 'Reading straight-line graphs', form: 'y = mx + c', idea: 'A straight line means a steady rate.', bank: 'slope-rate' },
  'rearranging': { name: 'Rearranging a formula', form: 'solve for the unknown', idea: 'Do the same thing to both sides to get one quantity alone.', bank: 'rearranging' },
  'balance': { name: 'Balance and conservation', form: 'LHS = RHS', idea: 'What goes in equals what comes out.', bank: 'balance' },
  'ratio': { name: 'Ratio', form: 'a : b', idea: 'Equal parts of a whole, compared.', bank: 'ratio', lesson: 'concept-ratio' },
  'percentage': { name: 'Percentage', form: 'part ÷ whole × 100', idea: 'A fraction out of one hundred.', bank: 'percentage' },
  'probability': { name: 'Probability', form: 'favourable ÷ total', idea: 'How likely an outcome is, from 0 to 1.', bank: 'probability' },
  'mole': { name: 'The mole', form: 'n = mass ÷ molar mass', idea: 'A counting unit for particles, like a dozen.', bank: 'mole' },
  'concentration': { name: 'Concentration', form: 'amount ÷ volume', idea: 'How much is packed into each litre.', bank: 'mole' },
  'newton-laws': { name: 'Force and motion', form: 'F = m × a', idea: 'A net force changes how fast something moves.', bank: 'newton-laws' },
  'energy-conservation': { name: 'Energy conservation', form: 'energy in = energy out', idea: 'Energy changes form but the total stays the same.', bank: 'energy-conservation' },
  'area-under-graph': { name: 'Area under a graph', form: 'area = base × height', idea: 'The area under a rate graph gives the total.', bank: 'area-under-graph' },
  'exponential': { name: 'Exponential change', form: 'N = N₀ × rᵗ', idea: 'Growing or shrinking by the same factor each step.', bank: 'exponential' },
  'scientific-notation': { name: 'Powers of ten', form: 'a × 10ⁿ', idea: 'A short way to write very large or very small numbers.', bank: 'scientific-notation' },
  'units': { name: 'Units and measurement', form: 'value × unit', idea: 'Every quantity needs a unit, and units convert.', bank: 'units' }
};

window.BL_CONCEPT_AS = {
  'direct-proportion': {
    maths: { f: 'y = m × x', t: 'm is the slope', ex: 'Slope 5: at x = 2, y = 10' },
    physics: { f: 'F = m × a', t: 'm is the mass', ex: 'A 5 kg trolley at 2 m/s² needs 10 N' },
    chemistry: { f: 'n = M × V', t: 'M is the molarity', ex: '2 L of 5 mol/L holds 10 mol' }
  },
  'inverse-proportion': {
    maths: { f: 'x × y = k', t: 'k is the fixed product', ex: 'x = 4, y = 3 gives k = 12. At x = 6, y = 2' },
    physics: { f: 'I = V ÷ R', t: 'current falls as resistance rises', ex: '12 V: 2 Ω gives 6 A, 4 Ω gives 3 A' },
    chemistry: { f: 'P × V = k', t: 'k is fixed by amount and temperature', ex: '2 atm × 3 L = 6. At 1 atm the volume is 6 L' }
  },
  'slope-rate': {
    maths: { f: 'slope = Δy ÷ Δx', t: 'steepness of the line', ex: 'Rise 6 over a run of 2 gives slope 3' },
    physics: { f: 'v = Δs ÷ Δt', t: 'speed is the slope of a distance–time graph', ex: '100 m in 20 s gives 5 m/s' },
    chemistry: { f: 'rate = Δ[A] ÷ Δt', t: 'rate is the slope of a concentration–time graph', ex: '0.6 mol/L in 30 s gives 0.02 mol/L/s' }
  },
  'linear-graphs': {
    maths: { f: 'y = mx + c', t: 'm is the slope, c is where it cuts the y-axis', ex: 'y = 2x + 1 cuts the y-axis at 1' },
    physics: { f: 'v = u + a × t', t: 'a is the slope, u is the starting value', ex: 'u = 2, a = 3: at t = 3, v = 11' },
    chemistry: { f: 'V = k × T', t: 'a straight line through the origin (kelvin)', ex: 'Double the temperature in kelvin, double the volume' }
  },
  'rearranging': {
    maths: { f: '3x + 2 = 11', t: 'do the same to both sides', ex: 'Subtract 2, divide by 3: x = 3' },
    physics: { f: 'F = m × a  →  a = F ÷ m', t: 'divide both sides by m', ex: '12 N on 4 kg gives 3 m/s²' },
    chemistry: { f: 'n = m ÷ M  →  m = n × M', t: 'multiply both sides by M', ex: '0.5 mol of NaCl (58.5 g/mol) is 29.25 g' }
  },
  'balance': {
    maths: { f: 'LHS = RHS', t: 'both sides of = stay equal', ex: 'x + 3 = 7: subtract 3 from both sides' },
    physics: { f: 'net force = 0', t: 'forces balance, so no acceleration', ex: '10 N pushing each way: the trolley does not speed up' },
    chemistry: { f: 'atoms in = atoms out', t: 'a balanced equation', ex: '2H₂ + O₂ → 2H₂O has 4 H and 2 O on both sides' }
  },
  'ratio': {
    maths: { f: 'a : b', t: 'compare parts of a whole', ex: '3 : 2 is the same as 6 : 4' },
    physics: { f: 'effort arm : load arm', t: 'a lever trades force for distance', ex: 'Arms 4 : 1: a 4 N effort lifts 16 N' },
    chemistry: { f: 'mole ratio', t: 'the numbers in front of each formula', ex: '2H₂ + O₂ → 2H₂O: 4 mol H₂ needs 2 mol O₂' }
  },
  'percentage': {
    maths: { f: 'part ÷ whole × 100', t: 'a fraction out of 100', ex: '25 out of 200 is 12.5%' },
    physics: { f: 'efficiency = useful ÷ input × 100', t: 'how much energy does the job', ex: '80 J useful out of 100 J is 80%' },
    chemistry: { f: 'mass % = part ÷ total × 100', t: 'how much of the mixture is the solute', ex: '20 g salt in 100 g solution is 20%' }
  },
  'probability': {
    maths: { f: 'favourable ÷ total', t: 'a number from 0 to 1', ex: 'A fair die: P(even) = 3 ÷ 6' },
    physics: { f: 'half-life', t: 'each atom has the same chance of decaying', ex: 'After one half-life, half the atoms remain' },
    chemistry: { f: 'successful collisions', t: 'only some collisions have enough energy', ex: 'Heating raises the chance a collision reacts' }
  },
  'mole': {
    maths: { f: 'a × 10ⁿ', t: 'a huge count in a short form', ex: 'Avogadro’s number is 6.022 × 10²³' },
    physics: { f: 'N = n × Nₐ', t: 'count particles from moles', ex: '2 mol is about 1.2 × 10²⁴ molecules' },
    chemistry: { f: 'n = m ÷ M', t: 'moles from mass', ex: '18 g of water is 1 mol' }
  },
  'concentration': {
    maths: { f: 'amount ÷ volume', t: 'a rate: how much per unit', ex: '6 mol in 3 L is 2 mol per L' },
    physics: { f: 'ρ = m ÷ V', t: 'density is mass per unit volume', ex: '500 g in 250 mL is 2 g/mL' },
    chemistry: { f: 'M = n ÷ V', t: 'moles per litre', ex: '2 mol in 0.5 L is 4 mol/L' }
  },
  'newton-laws': {
    maths: { f: 'y = k × x', t: 'F against a is a straight line, slope m', ex: 'Slope 5: a = 2 gives F = 10' },
    physics: { f: 'F = m × a', t: 'a net force changes the speed', ex: '10 N on 2 kg gives 5 m/s²' },
    chemistry: { f: 'P = F ÷ A', t: 'gas pressure is force from particles per area', ex: '10 N on 0.5 m² is 20 Pa' }
  },
  'energy-conservation': {
    maths: { f: 'a + b = k', t: 'the total stays fixed', ex: 'a = 7, b = 3: if a drops to 5, b rises to 5' },
    physics: { f: 'PE + KE = constant', t: 'energy changes form, not amount', ex: '1 kg falling 5 m: 50 J of PE becomes 50 J of KE (g = 10)' },
    chemistry: { f: 'bond energy ↔ heat', t: 'reactions release or absorb energy', ex: 'Burning gives out heat that was stored in bonds' }
  },
  'area-under-graph': {
    maths: { f: 'area = base × height', t: 'area of a rectangle or triangle', ex: '4 by 3 is an area of 12' },
    physics: { f: 'area under v–t = distance', t: 'speed × time', ex: '5 m/s for 4 s covers 20 m' },
    chemistry: { f: 'area under rate–t = amount reacted', t: 'rate × time', ex: '0.02 mol/L/s for 30 s is 0.6 mol/L' }
  },
  'exponential': {
    maths: { f: 'N = N₀ × rᵗ', t: 'multiply by the same factor each step', ex: 'Doubling: 3, 6, 12, 24' },
    physics: { f: 'N = N₀ × (½)ⁿ', t: 'n is the number of half-lives', ex: '80 g becomes 40, then 20, after 2 half-lives' },
    chemistry: { f: '[A] halves each half-life', t: 'first-order decay', ex: 'Half-life 10 s: 8, 4, 2 mol/L' }
  },
  'scientific-notation': {
    maths: { f: 'a × 10ⁿ', t: 'a short form for huge or tiny numbers', ex: '5400 = 5.4 × 10³' },
    physics: { f: 'c = 3 × 10⁸ m/s', t: 'the speed of light', ex: 'Light covers 3 × 10⁸ m in 1 s' },
    chemistry: { f: 'Nₐ = 6.022 × 10²³', t: 'particles in one mole', ex: '1 mol holds 6.022 × 10²³ particles' }
  },
  'units': {
    maths: { f: 'value × unit', t: 'a number alone means nothing', ex: '1 km = 1000 m' },
    physics: { f: 'km/h ÷ 3.6 = m/s', t: 'convert before you calculate', ex: '72 km/h is 20 m/s' },
    chemistry: { f: 'mL ÷ 1000 = L', t: 'n = M × V needs litres', ex: '500 mL is 0.5 L' }
  }
};
