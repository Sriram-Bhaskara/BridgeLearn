window.BL_BANKS = {
  'direct-proportion': {
    easy: [
      { q: 'y = 3 × x. What is y when x = 4?', o: ['12', '7', '1'], a: '12' },
      { q: '1 pen costs ₹5. What do 6 pens cost?', o: ['₹30', '₹11', '₹25'], a: '₹30' },
      { q: 'F = m × a. m = 2 kg, a = 3 m/s². What is F?', o: ['6 N', '5 N', '1.5 N'], a: '6 N' },
      { q: 'V = I × R. I = 2 A, R = 5 Ω. What is V?', o: ['10 V', '7 V', '2.5 V'], a: '10 V' }
    ],
    medium: [
      { q: 'F = 20 N, m = 4 kg. What is a?', o: ['5 m/s²', '80 m/s²', '16 m/s²'], a: '5 m/s²' },
      { q: 'y = k × x. y = 21 when x = 7. What is k?', o: ['3', '147', '14'], a: '3' },
      { q: 'V = 12 V, R = 4 Ω. What is I?', o: ['3 A', '48 A', '8 A'], a: '3 A' },
      { q: 'n = M × V. M = 2 mol/L, V = 3 L. What is n?', o: ['6 mol', '1.5 mol', '5 mol'], a: '6 mol' }
    ],
    hard: [
      { q: 'Double the force on the same mass. The acceleration…', o: ['doubles', 'halves', 'stays the same'], a: 'doubles' },
      { q: 'In y = k × x, if x triples, y…', o: ['triples', 'stays the same', 'is divided by 3'], a: 'triples' },
      { q: 'Same push, twice the mass. The acceleration…', o: ['halves', 'doubles', 'stays the same'], a: 'halves' }
    ]
  },
  'inverse-proportion': {
    easy: [
      { q: '4 workers take 6 days. How long do 8 workers take?', o: ['3 days', '12 days', '6 days'], a: '3 days' },
      { q: 'x × y = 12 and x = 3. What is y?', o: ['4', '36', '9'], a: '4' },
      { q: 'Double the speed on the same trip. The time…', o: ['halves', 'doubles', 'stays the same'], a: 'halves' }
    ],
    medium: [
      { q: 'P × V = k. If P doubles, V…', o: ['halves', 'doubles', 'stays the same'], a: 'halves' },
      { q: 'P × V = 24 and P = 4. What is V?', o: ['6', '96', '20'], a: '6' }
    ],
    hard: [
      { q: 'A gas at 2 atm fills 9 L. At 6 atm (same temperature) it fills…', o: ['3 L', '27 L', '13 L'], a: '3 L' }
    ]
  },
  'slope-rate': {
    easy: [
      { q: 'A line rises 6 for a run of 2. What is the slope?', o: ['3', '12', '4'], a: '3' },
      { q: 'A car goes 100 m in 20 s at a steady speed. Speed?', o: ['5 m/s', '2000 m/s', '80 m/s'], a: '5 m/s' },
      { q: 'Slope of the line from (0, 0) to (2, 8)?', o: ['4', '16', '1/4'], a: '4' }
    ],
    medium: [
      { q: 'Slope of the line from (1, 3) to (4, 9)?', o: ['2', '1/2', '6'], a: '2' },
      { q: 'Position goes from 10 m to 40 m in 6 s. Velocity?', o: ['5 m/s', '40 m/s', '6.7 m/s'], a: '5 m/s' },
      { q: 'A flat line on a position–time graph means…', o: ['standing still', 'moving fast', 'speeding up'], a: 'standing still' }
    ],
    hard: [
      { q: 'Slope of the line from (2, 10) to (6, 2)?', o: ['−2', '2', '−1/2'], a: '−2' },
      { q: 'On a position–time graph, which line is faster?', o: ['the steeper one', 'the higher one', 'the longer one'], a: 'the steeper one' },
      { q: '0.8 mol/L of reactant is used up in 4 s. Average rate?', o: ['0.2 mol/L per s', '3.2 mol/L per s', '5 mol/L per s'], a: '0.2 mol/L per s' }
    ]
  },
  'mole': {
    easy: [
      { q: 'A dozen is 12 things. A mole is…', o: ['6.022 × 10²³ particles', '12 particles', '1000 particles'], a: '6.022 × 10²³ particles' },
      { q: '2 mol/L × 1 L = ?', o: ['2 mol', '0.5 mol', '3 mol'], a: '2 mol' },
      { q: '18 g of water (molar mass 18 g/mol) is…', o: ['1 mol', '18 mol', '0.5 mol'], a: '1 mol' }
    ],
    medium: [
      { q: '0.5 L of a 3 M solution holds how many moles?', o: ['1.5 mol', '6 mol', '3.5 mol'], a: '1.5 mol' },
      { q: '44 g of CO₂ (molar mass 44 g/mol) is…', o: ['1 mol', '44 mol', '2 mol'], a: '1 mol' },
      { q: '2 mol dissolved to make 4 L. Molarity?', o: ['0.5 M', '8 M', '2 M'], a: '0.5 M' }
    ],
    hard: [
      { q: 'Which has more moles?', o: ['1 L of 1 M', '0.25 L of 2 M', 'they are equal'], a: '1 L of 1 M' },
      { q: '36 g of water (18 g/mol) is…', o: ['2 mol', '0.5 mol', '18 mol'], a: '2 mol' },
      { q: 'Molarity tells you…', o: ['moles in each litre', 'total moles', 'mass in grams'], a: 'moles in each litre' }
    ]
  },
  'ratio': {
    easy: [
      { q: 'Split 20 in the ratio 3 : 1. The smaller part?', o: ['5', '15', '7'], a: '5' },
      { q: 'How many equal parts does 3 : 1 have?', o: ['4', '3', '2'], a: '4' },
      { q: 'Simplify 6 : 2', o: ['3 : 1', '6 : 1', '2 : 6'], a: '3 : 1' }
    ],
    medium: [
      { q: '400 plants, 3 : 1 tall to short. How many tall?', o: ['300', '100', '133'], a: '300' },
      { q: 'Chance of a short plant in a 3 : 1 cross?', o: ['1/4', '1/3', '3/4'], a: '1/4' },
      { q: '80 seeds, 3 : 1 round to wrinkled. How many wrinkled?', o: ['20', '60', '27'], a: '20' }
    ],
    hard: [
      { q: '160 plants in 9 : 3 : 3 : 1. How many show both recessive traits?', o: ['10', '16', '40'], a: '10' },
      { q: 'Which trait shows in 3 parts of a 3 : 1 cross?', o: ['the dominant one', 'the recessive one', 'neither'], a: 'the dominant one' },
      { q: 'Red to blue is 2 : 3, with 25 balls. How many blue?', o: ['15', '10', '12'], a: '15' }
    ]
  },
  'rearranging': {
    easy: [
      { q: 'x + 5 = 12. What is x?', o: ['7', '17', '60'], a: '7' },
      { q: '3x = 18. What is x?', o: ['6', '15', '54'], a: '6' },
      { q: 'V = I × R. Make I the subject.', o: ['I = V ÷ R', 'I = V × R', 'I = R ÷ V'], a: 'I = V ÷ R' }
    ],
    medium: [
      { q: 'F = m × a. Make a the subject.', o: ['a = F ÷ m', 'a = F × m', 'a = m ÷ F'], a: 'a = F ÷ m' },
      { q: '2x + 4 = 14. What is x?', o: ['5', '9', '7'], a: '5' },
      { q: 'n = M × V. Make V the subject.', o: ['V = n ÷ M', 'V = n × M', 'V = M ÷ n'], a: 'V = n ÷ M' }
    ],
    hard: [
      { q: 'v = u + a × t. Make t the subject.', o: ['t = (v − u) ÷ a', 't = v ÷ (u + a)', 't = (v + u) ÷ a'], a: 't = (v − u) ÷ a' },
      { q: 'P × V = k. Make V the subject.', o: ['V = k ÷ P', 'V = k × P', 'V = P ÷ k'], a: 'V = k ÷ P' },
      { q: '5x − 3 = 2x + 9. What is x?', o: ['4', '2', '6'], a: '4' }
    ]
  },
  'balance': {
    easy: [
      { q: 'H₂ + Cl₂ → ? HCl. The missing number?', o: ['2', '1', '4'], a: '2' },
      { q: '5 + ? = 12', o: ['7', '17', '6'], a: '7' },
      { q: 'In a balanced equation, atoms on each side are…', o: ['equal', 'different', 'zero'], a: 'equal' }
    ],
    medium: [
      { q: '? H₂ + O₂ → 2 H₂O. The missing number?', o: ['2', '1', '4'], a: '2' },
      { q: 'A ball has 50 J at the top. At the bottom, with no friction, it has…', o: ['50 J', '0 J', '100 J'], a: '50 J' },
      { q: 'N₂ + ? H₂ → 2 NH₃. The missing number?', o: ['3', '2', '6'], a: '3' }
    ],
    hard: [
      { q: 'CH₄ + ? O₂ → CO₂ + 2 H₂O. The missing number?', o: ['2', '1', '4'], a: '2' },
      { q: 'Photosynthesis uses 6 CO₂. How many O₂ are released?', o: ['6', '1', '12'], a: '6' },
      { q: '100 J goes in and 60 J is useful. How much is wasted?', o: ['40 J', '160 J', '60 J'], a: '40 J' }
    ]
  },
  'percentage': {
    easy: [
      { q: 'What is 10% of 1000?', o: ['100', '10', '900'], a: '100' },
      { q: '25 out of 100 as a percentage?', o: ['25%', '4%', '75%'], a: '25%' },
      { q: 'What is 50% of 80?', o: ['40', '30', '160'], a: '40' }
    ],
    medium: [
      { q: '10% law: plants hold 10,000 J. How much reaches herbivores?', o: ['1,000 J', '100 J', '9,000 J'], a: '1,000 J' },
      { q: '80 J useful out of 100 J. Efficiency?', o: ['80%', '20%', '125%'], a: '80%' },
      { q: '₹200 goes up by 10%. New price?', o: ['₹220', '₹210', '₹180'], a: '₹220' }
    ],
    hard: [
      { q: 'Plants hold 10,000 J. How much reaches carnivores two levels up?', o: ['100 J', '1,000 J', '10 J'], a: '100 J' },
      { q: '80 halved three times gives…', o: ['10', '20', '40'], a: '10' },
      { q: 'Expected 20 g, got 15 g. Percentage yield?', o: ['75%', '25%', '133%'], a: '75%' }
    ]
  },
  'units': {
    easy: [
      { q: '1 km = ? m', o: ['1000', '100', '10'], a: '1000' },
      { q: '500 g in kg?', o: ['0.5 kg', '5 kg', '50 kg'], a: '0.5 kg' },
      { q: 'The unit of force is the…', o: ['newton (N)', 'joule (J)', 'watt (W)'], a: 'newton (N)' }
    ],
    medium: [
      { q: '72 km/h in m/s?', o: ['20 m/s', '72 m/s', '7.2 m/s'], a: '20 m/s' },
      { q: '2.5 L in mL?', o: ['2500 mL', '250 mL', '25 mL'], a: '2500 mL' },
      { q: 'The unit of acceleration is…', o: ['m/s²', 'm/s', 'N'], a: 'm/s²' }
    ],
    hard: [
      { q: '1 N is the same as…', o: ['1 kg·m/s²', '1 kg·m/s', '1 J/s'], a: '1 kg·m/s²' },
      { q: '3 hours in seconds?', o: ['10,800 s', '180 s', '1,080 s'], a: '10,800 s' },
      { q: 'The unit of power is the…', o: ['watt (W)', 'joule (J)', 'newton (N)'], a: 'watt (W)' }
    ]
  },
  'scientific-notation': {
    easy: [
      { q: '10³ = ?', o: ['1000', '100', '30'], a: '1000' },
      { q: '5 × 10² = ?', o: ['500', '50', '5000'], a: '500' },
      { q: '0.01 as a power of ten?', o: ['10⁻²', '10²', '10⁻¹'], a: '10⁻²' }
    ],
    medium: [
      { q: '3.2 × 10⁴ = ?', o: ['32,000', '3,200', '320,000'], a: '32,000' },
      { q: '4500 in scientific notation?', o: ['4.5 × 10³', '4.5 × 10⁴', '4.5 × 10²'], a: '4.5 × 10³' },
      { q: '10³ × 10² = ?', o: ['10⁵', '10⁶', '10¹'], a: '10⁵' }
    ],
    hard: [
      { q: '(2 × 10³) × (3 × 10⁴) = ?', o: ['6 × 10⁷', '6 × 10¹²', '5 × 10⁷'], a: '6 × 10⁷' },
      { q: '10⁶ ÷ 10² = ?', o: ['10⁴', '10³', '10⁸'], a: '10⁴' },
      { q: 'Which is the smallest?', o: ['3 × 10⁻⁵', '3 × 10⁻²', '3 × 10²'], a: '3 × 10⁻⁵' }
    ]
  },
  'cell': {
    easy: [
      { q: 'The basic unit of life is the…', o: ['cell', 'organ', 'tissue'], a: 'cell' },
      { q: 'Which part controls the cell?', o: ['nucleus', 'cell wall', 'vacuole'], a: 'nucleus' },
      { q: 'Plant cells have a ___ that animal cells lack.', o: ['cell wall', 'nucleus', 'cell membrane'], a: 'cell wall' }
    ],
    medium: [
      { q: 'Where is energy released in a cell?', o: ['mitochondria', 'ribosome', 'nucleus'], a: 'mitochondria' },
      { q: 'Small to big, the right order is…', o: ['cell → tissue → organ', 'organ → cell → tissue', 'tissue → cell → organ'], a: 'cell → tissue → organ' },
      { q: 'Chloroplasts are found in…', o: ['plant cells', 'animal cells', 'every cell'], a: 'plant cells' }
    ],
    hard: [
      { q: 'Proteins are made at the…', o: ['ribosomes', 'vacuole', 'cell wall'], a: 'ribosomes' },
      { q: 'A cell with no nucleus, like a bacterium, is…', o: ['prokaryotic', 'eukaryotic', 'a tissue'], a: 'prokaryotic' },
      { q: 'What controls what enters and leaves a cell?', o: ['cell membrane', 'cell wall', 'nucleus'], a: 'cell membrane' }
    ]
  },
  'energy-conservation': {
    easy: [
      { q: 'Energy can be…', o: ['changed from one form to another', 'created from nothing', 'destroyed completely'], a: 'changed from one form to another' },
      { q: 'A ball held at the top of a hill has mostly…', o: ['potential energy', 'sound energy', 'no energy'], a: 'potential energy' },
      { q: 'The unit of energy is the…', o: ['joule (J)', 'newton (N)', 'metre (m)'], a: 'joule (J)' }
    ],
    medium: [
      { q: '200 J goes in, 150 J is useful. How much is wasted?', o: ['50 J', '350 J', '150 J'], a: '50 J' },
      { q: 'A 2 kg ball is lifted 5 m (g = 10 m/s²). PE gained?', o: ['100 J', '10 J', '50 J'], a: '100 J' },
      { q: 'A falling ball loses PE and gains…', o: ['kinetic energy', 'mass', 'potential energy'], a: 'kinetic energy' }
    ],
    hard: [
      { q: 'KE of a 2 kg ball moving at 3 m/s?', o: ['9 J', '6 J', '18 J'], a: '9 J' },
      { q: '1 kg dropped from 20 m (g = 10, no air). KE at the ground?', o: ['200 J', '20 J', '10 J'], a: '200 J' },
      { q: '80 J in, 60 J useful. Efficiency?', o: ['75%', '133%', '25%'], a: '75%' }
    ]
  },
  'probability': {
    easy: [
      { q: 'Chance of heads on a fair coin?', o: ['1/2', '1/4', '1'], a: '1/2' },
      { q: 'A die is rolled. Chance of a 6?', o: ['1/6', '1/2', '6'], a: '1/6' },
      { q: 'A probability can never be more than…', o: ['1', '0', '1/2'], a: '1' }
    ],
    medium: [
      { q: 'A bag has 3 red and 1 blue. Chance of blue?', o: ['1/4', '1/3', '3/4'], a: '1/4' },
      { q: 'Chance of an even number on a die?', o: ['1/2', '1/3', '1/6'], a: '1/2' },
      { q: 'P(rain) = 0.3. P(no rain)?', o: ['0.7', '0.3', '1.3'], a: '0.7' }
    ],
    hard: [
      { q: 'Two fair coins. Chance of two heads?', o: ['1/4', '1/2', '1/3'], a: '1/4' },
      { q: 'Aa × Aa cross. Chance of aa?', o: ['1/4', '1/2', '3/4'], a: '1/4' },
      { q: 'Cards numbered 1–10. Chance of a prime?', o: ['2/5', '1/2', '3/10'], a: '2/5' }
    ]
  },
  'newton-laws': {
    easy: [
      { q: 'A puck slides with no net force on it. It…', o: ['keeps the same speed', 'stops at once', 'speeds up'], a: 'keeps the same speed' },
      { q: 'F = m × a. m = 3 kg, a = 2 m/s². F?', o: ['6 N', '5 N', '1.5 N'], a: '6 N' },
      { q: 'Force is measured in…', o: ['newtons', 'kilograms', 'metres per second'], a: 'newtons' }
    ],
    medium: [
      { q: 'A 10 N push and a 4 N push act in opposite directions. Net force?', o: ['6 N', '14 N', '40 N'], a: '6 N' },
      { q: 'F = 12 N, m = 3 kg. What is a?', o: ['4 m/s²', '36 m/s²', '9 m/s²'], a: '4 m/s²' },
      { q: 'You push a wall. The wall pushes you…', o: ['back with an equal force', 'with no force', 'with a bigger force'], a: 'back with an equal force' }
    ],
    hard: [
      { q: 'The same force acts on a 2 kg and a 4 kg cart. The 4 kg cart’s acceleration is…', o: ['half', 'double', 'the same'], a: 'half' },
      { q: 'A car moves at a steady speed in a straight line. Net force?', o: ['zero', 'forwards', 'backwards'], a: 'zero' },
      { q: 'Momentum of a 2 kg ball at 5 m/s?', o: ['10 kg·m/s', '2.5 kg·m/s', '7 kg·m/s'], a: '10 kg·m/s' }
    ]
  },
  'exponential': {
    easy: [
      { q: 'Bacteria double every hour. 10 become, after 1 hour…', o: ['20', '11', '100'], a: '20' },
      { q: 'Double 1 three times. You get…', o: ['8', '6', '3'], a: '8' },
      { q: 'Halve 100 twice. You get…', o: ['25', '50', '98'], a: '25' }
    ],
    medium: [
      { q: '5 cells double every hour. How many after 3 hours?', o: ['40', '15', '30'], a: '40' },
      { q: 'Half-life of 2 days. 80 g left after 4 days?', o: ['20 g', '40 g', '0 g'], a: '20 g' },
      { q: '2⁵ = ?', o: ['32', '10', '25'], a: '32' }
    ],
    hard: [
      { q: '₹1000 grows 10% a year. After 2 years?', o: ['₹1210', '₹1200', '₹1020'], a: '₹1210' },
      { q: 'Half-life of 5 min. Fraction left after 15 min?', o: ['1/8', '1/3', '1/6'], a: '1/8' },
      { q: 'A population of 2 triples every year. After 3 years?', o: ['54', '18', '8'], a: '54' }
    ]
  },
  'photosynthesis-respiration': {
    easy: [
      { q: 'Photosynthesis needs carbon dioxide, water and…', o: ['sunlight', 'oxygen', 'soil'], a: 'sunlight' },
      { q: 'Photosynthesis releases…', o: ['oxygen', 'carbon dioxide', 'nitrogen'], a: 'oxygen' },
      { q: 'Respiration releases…', o: ['energy', 'sunlight', 'chlorophyll'], a: 'energy' }
    ],
    medium: [
      { q: 'The green pigment that traps light is…', o: ['chlorophyll', 'haemoglobin', 'glucose'], a: 'chlorophyll' },
      { q: '6CO₂ + 6H₂O → C₆H₁₂O₆ + ? O₂', o: ['6', '1', '12'], a: '6' },
      { q: 'Respiration happens in the…', o: ['mitochondria', 'chloroplasts', 'cell wall'], a: 'mitochondria' }
    ],
    hard: [
      { q: 'Respiration is roughly photosynthesis…', o: ['in reverse', 'done twice', 'without glucose'], a: 'in reverse' },
      { q: 'Carbon atoms on each side of 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂?', o: ['6', '12', '1'], a: '6' },
      { q: 'Anaerobic respiration in muscles makes…', o: ['lactic acid', 'oxygen', 'glucose'], a: 'lactic acid' }
    ]
  },
  'area-under-graph': {
    easy: [
      { q: 'Area of a 4 by 5 rectangle?', o: ['20', '9', '10'], a: '20' },
      { q: 'A car goes 10 m/s for 6 s. Distance?', o: ['60 m', '16 m', '4 m'], a: '60 m' },
      { q: 'On a velocity–time graph, the area under the line gives…', o: ['distance', 'acceleration', 'time'], a: 'distance' }
    ],
    medium: [
      { q: 'Area of a triangle, base 6 and height 4?', o: ['12', '24', '10'], a: '12' },
      { q: 'Steadily from 0 to 20 m/s in 4 s. Distance?', o: ['40 m', '80 m', '5 m'], a: '40 m' },
      { q: '5 m/s for 2 s, then 10 m/s for 2 s. Distance?', o: ['30 m', '15 m', '20 m'], a: '30 m' }
    ],
    hard: [
      { q: 'Steadily from 10 m/s to 20 m/s over 4 s. Distance?', o: ['60 m', '80 m', '40 m'], a: '60 m' },
      { q: 'The area under a current–time graph gives…', o: ['charge', 'voltage', 'resistance'], a: 'charge' },
      { q: 'A 10 N force acts over 3 m. Work done?', o: ['30 J', '13 J', '3.3 J'], a: '30 J' }
    ]
  }
};
