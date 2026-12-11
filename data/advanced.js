window.BL_ADV = {
  'direct-proportion': [
    {
      q: 'How many mL of 0.25 M NaOH contain 0.02 mol of NaOH?',
      o: ['80 mL', '12.5 mL', '5 mL'], a: '80 mL',
      link: { type: 'horizontal', from: 'Class 11 Maths · Straight lines', text: 'n = M × V has the shape y = k × x, with the molarity M as the constant k.' },
      sol: ['Write it as y = k × x: n = M × V, so V = n ÷ M.', 'V = 0.02 mol ÷ 0.25 mol/L = 0.08 L.', '0.08 L × 1000 = 80 mL.'],
      alt: 'Without the bridge: 0.25 mol sits in 1000 mL, so 0.02 mol needs (0.02 ÷ 0.25) × 1000 = 80 mL.'
    },
    {
      q: 'Two horizontal forces, 30 N east and 10 N west, act on a 4 kg block on a smooth floor. If the mass were doubled with the same forces, the acceleration would be…',
      o: ['2.5 m/s²', '10 m/s²', '5 m/s²'], a: '2.5 m/s²',
      link: { type: 'vertical', from: 'Class 9 Physics · Force and laws of motion', text: 'F = m × a: for the same net force, acceleration is proportional to 1 ÷ mass.' },
      sol: ['Net force = 30 − 10 = 20 N.', 'New mass = 8 kg, so a = F ÷ m = 20 ÷ 8.', 'a = 2.5 m/s².'],
      alt: 'Without the bridge: the old acceleration is 20 ÷ 4 = 5 m/s². Doubling the mass halves it, giving 2.5 m/s².'
    },
    {
      q: 'A straight line through the origin passes through (3, 12). What is the area between the line, the x-axis and x = 5?',
      o: ['50', '100', '60'], a: '50',
      link: { type: 'vertical', from: 'Class 8 Maths · Direct proportion', text: 'Through the origin means y = k × x. Here k = 12 ÷ 3 = 4, and the area is an integral in Class 12.' },
      sol: ['y = k × x with k = 12 ÷ 3 = 4, so y = 4x.', 'At x = 5, y = 20. The shape is a triangle.', 'Area = ½ × 5 × 20 = 50.'],
      alt: 'With calculus: the area is the integral of 4x from 0 to 5, which is 2x² = 50.'
    }
  ],
  'inverse-proportion': [
    {
      q: 'A gas occupies 6 L at 2 atm. At constant temperature, what is its volume at 3 atm?',
      o: ['4 L', '9 L', '3 L'], a: '4 L',
      link: { type: 'diagonal', from: 'Class 8 Maths · Inverse proportion', text: 'Boyle’s law is x × y = k, with pressure and volume as x and y.' },
      sol: ['P × V = constant, so 2 × 6 = 12.', 'New volume: V = 12 ÷ 3.', 'V = 4 L.'],
      alt: 'Without the bridge: pressure rises by a factor 3 ÷ 2 = 1.5, so the volume falls by the same factor: 6 ÷ 1.5 = 4 L.'
    },
    {
      q: 'Resistors of 4 Ω and 12 Ω are each connected, one at a time, across the same 12 V battery. The ratio of the currents, 4 Ω : 12 Ω, is…',
      o: ['3 : 1', '1 : 3', '4 : 12'], a: '3 : 1',
      link: { type: 'horizontal', from: 'Class 10 Maths · Inverse variation', text: 'For a fixed V, I = V ÷ R, so I and R are inversely proportional.' },
      sol: ['For a fixed voltage, I × R = V is constant.', 'So the currents are in the inverse ratio of the resistances: 1/4 : 1/12.', 'That is 3 : 1.'],
      alt: 'Without the bridge: I = 12 ÷ 4 = 3 A and I = 12 ÷ 12 = 1 A, so the ratio is 3 : 1.'
    },
    {
      q: 'x and y vary inversely. When x = 6, y = 8. What is y when x increases by 50%?',
      o: ['16/3', '12', '4'], a: '16/3',
      link: { type: 'vertical', from: 'Class 8 Maths · Inverse proportion', text: 'The product x × y stays fixed at k.' },
      sol: ['k = 6 × 8 = 48.', 'New x = 6 × 1.5 = 9.', 'y = 48 ÷ 9 = 16/3.'],
      alt: 'Without the bridge: x is multiplied by 1.5, so y is multiplied by 1 ÷ 1.5 = 2/3: 8 × 2/3 = 16/3.'
    }
  ],
  'slope-rate': [
    {
      q: 'A straight line passes through (2, 5) and (6, 13). Where does it cut the y-axis?',
      o: ['(0, 1)', '(0, 3)', '(0, 2)'], a: '(0, 1)',
      link: { type: 'vertical', from: 'Class 9 Maths · Linear equations in two variables', text: 'Slope = rise ÷ run, then y = mx + c gives the intercept c.' },
      sol: ['Slope m = (13 − 5) ÷ (6 − 2) = 2.', 'Use y = mx + c at (2, 5): 5 = 2 × 2 + c.', 'c = 1, so it cuts the y-axis at (0, 1).'],
      alt: 'Without y = mx + c: going back 2 units in x from (2, 5) lowers y by 2 × 2 = 4, giving (0, 1).'
    },
    {
      q: 'A particle’s position is x = 3t² metres. Its instantaneous velocity at t = 2 s is…',
      o: ['12 m/s', '6 m/s', '24 m/s'], a: '12 m/s',
      link: { type: 'horizontal', from: 'Class 11 Maths · Limits and derivatives', text: 'Velocity is the slope of the position–time graph at one point, which is the derivative.' },
      sol: ['Velocity v = dx/dt = 6t.', 'At t = 2 s: v = 12 m/s.', 'This is the slope of the tangent to the x–t graph at t = 2.'],
      alt: 'Without calculus: average velocity from t = 2 to t = 2.01 is (3 × 2.01² − 12) ÷ 0.01 ≈ 12.03 m/s. It tends to 12.'
    },
    {
      q: 'For A → B, [A] falls from 0.80 to 0.50 mol/L in 30 s. The average rate of reaction is…',
      o: ['0.010 mol/L/s', '0.027 mol/L/s', '0.30 mol/L/s'], a: '0.010 mol/L/s',
      link: { type: 'diagonal', from: 'Class 9 Maths · Slope of a line', text: 'Rate = Δ[A] ÷ Δt is the slope of the concentration–time graph.' },
      sol: ['Change in concentration = 0.80 − 0.50 = 0.30 mol/L.', 'Divide by the time: 0.30 ÷ 30.', 'Rate = 0.010 mol/L/s (the slope of the graph, with the sign flipped).'],
      alt: 'Without the bridge: this is “amount used up per second”: 0.30 mol/L over 30 s is 0.01 per second.'
    }
  ],
  'mole': [
    {
      q: 'How many atoms are in 4.4 g of CO₂? (C = 12, O = 16, Nₐ = 6 × 10²³)',
      o: ['1.8 × 10²³', '6 × 10²²', '1.8 × 10²⁴'], a: '1.8 × 10²³',
      link: { type: 'horizontal', from: 'Class 11 Maths · Powers of ten', text: 'Chain n = m ÷ M, then N = n × Nₐ, and keep the powers of ten tidy.' },
      sol: ['M(CO₂) = 12 + 32 = 44 g/mol, so n = 4.4 ÷ 44 = 0.1 mol.', 'Molecules = 0.1 × 6 × 10²³ = 6 × 10²².', 'Each molecule has 3 atoms: 3 × 6 × 10²² = 1.8 × 10²³.'],
      alt: 'Without the bridge: 44 g holds 6 × 10²³ molecules, so 4.4 g is a tenth of that. Multiply by 3 atoms each.'
    },
    {
      q: '5.85 g of NaCl (M = 58.5 g/mol) is dissolved to make 500 mL of solution. Its molarity is…',
      o: ['0.2 M', '0.1 M', '2 M'], a: '0.2 M',
      link: { type: 'horizontal', from: 'Class 11 Maths · Ratio and proportion', text: 'M = n ÷ V is a ratio of moles to litres, and n = M × V is direct proportion.' },
      sol: ['n = 5.85 ÷ 58.5 = 0.1 mol.', 'Convert the volume: 500 mL = 0.5 L.', 'M = 0.1 ÷ 0.5 = 0.2 mol/L.'],
      alt: 'Without the bridge: 0.1 mol in half a litre means 0.2 mol in a full litre.'
    },
    {
      q: '4 g of H₂ burns completely in O₂ to form water. What mass of water forms? (H = 1, O = 16)',
      o: ['36 g', '18 g', '72 g'], a: '36 g',
      link: { type: 'diagonal', from: 'Class 8 Maths · Ratio', text: '2H₂ + O₂ → 2H₂O gives the mole ratio H₂ : H₂O = 2 : 2 = 1 : 1.' },
      sol: ['n(H₂) = 4 ÷ 2 = 2 mol.', 'The ratio H₂ : H₂O is 1 : 1, so 2 mol of water forms.', 'Mass = 2 × 18 = 36 g.'],
      alt: 'Without the bridge: 4 g H₂ combines with 32 g O₂ (2 : 16 per mole of atoms). By conservation of mass: 4 + 32 = 36 g.'
    }
  ],
  'ratio': [
    {
      q: 'Two numbers are in the ratio 3 : 5. If 4 is added to each, the ratio becomes 7 : 11. The larger original number is…',
      o: ['40', '20', '24'], a: '40',
      link: { type: 'vertical', from: 'Class 7 Maths · Ratio and proportion', text: 'Write the numbers as 3k and 5k, so the ratio is fixed but the size is not.' },
      sol: ['Numbers: 3k and 5k. Then (3k + 4) ÷ (5k + 4) = 7 ÷ 11.', 'Cross-multiply: 33k + 44 = 35k + 28, so k = 8.', 'The larger number is 5k = 40.'],
      alt: 'Without k: try pairs in ratio 3 : 5. (24, 40) becomes (28, 44) = 7 : 11. ✓'
    },
    {
      q: 'A lever has an effort arm of 80 cm and a load arm of 20 cm. What effort balances a 60 N load?',
      o: ['15 N', '240 N', '40 N'], a: '15 N',
      link: { type: 'diagonal', from: 'Class 8 Maths · Ratio', text: 'Effort × effort arm = load × load arm, so effort : load = load arm : effort arm.' },
      sol: ['Effort ÷ load = load arm ÷ effort arm = 20 ÷ 80 = 1 ÷ 4.', 'Effort = 60 × 1/4.', 'Effort = 15 N.'],
      alt: 'Without the bridge: moments balance: E × 80 = 60 × 20, so E = 1200 ÷ 80 = 15 N.'
    },
    {
      q: 'In N₂ + 3H₂ → 2NH₃, 6 mol of H₂ reacts completely with excess N₂. How many moles of NH₃ form?',
      o: ['4 mol', '6 mol', '9 mol'], a: '4 mol',
      link: { type: 'diagonal', from: 'Class 8 Maths · Ratio', text: 'The coefficients give the mole ratio H₂ : NH₃ = 3 : 2.' },
      sol: ['Mole ratio H₂ : NH₃ = 3 : 2.', '6 mol H₂ is 2 lots of 3 mol.', 'So NH₃ = 2 × 2 = 4 mol.'],
      alt: 'Without the bridge: 3 mol H₂ gives 2 mol NH₃, so 6 mol gives twice as much: 4 mol.'
    }
  ],
  'rearranging': [
    {
      q: 'From v² = u² + 2as, find a when u = 4 m/s, v = 10 m/s and s = 21 m.',
      o: ['2 m/s²', '1 m/s²', '4 m/s²'], a: '2 m/s²',
      link: { type: 'diagonal', from: 'Class 8 Maths · Linear equations in one variable', text: 'Do the same to both sides: subtract u², then divide by 2s.' },
      sol: ['a = (v² − u²) ÷ (2s).', 'v² − u² = 100 − 16 = 84.', 'a = 84 ÷ 42 = 2 m/s².'],
      alt: 'Without rearranging first: put the numbers in, 100 = 16 + 42a, then solve 42a = 84.'
    },
    {
      q: 'Using PV = nRT, find T if P = 2 atm, V = 4.1 L, n = 0.2 mol and R = 0.082 L·atm/(mol·K).',
      o: ['500 K', '50 K', '5000 K'], a: '500 K',
      link: { type: 'diagonal', from: 'Class 9 Maths · Linear equations', text: 'Isolate T by dividing both sides by nR.' },
      sol: ['T = PV ÷ (nR).', 'PV = 2 × 4.1 = 8.2, and nR = 0.2 × 0.082 = 0.0164.', 'T = 8.2 ÷ 0.0164 = 500 K.'],
      alt: 'Without the bridge: 8.2 = 0.0164 × T, and 0.0164 × 500 = 8.2, so T = 500 K.'
    },
    {
      q: 'If a/b = c/d, which expression equals a/(a + b)?',
      o: ['c/(c + d)', 'c/d', 'd/(c + d)'], a: 'c/(c + d)',
      link: { type: 'vertical', from: 'Class 9 Maths · Ratio and proportion', text: 'Equal ratios let you write a = kc and b = kd for one number k.' },
      sol: ['Let a = kc and b = kd.', 'a ÷ (a + b) = kc ÷ (kc + kd).', 'Cancel k: c ÷ (c + d).'],
      alt: 'Test with numbers: a/b = c/d = 2/3 gives a/(a + b) = 2/5, and c/(c + d) = 2/5. ✓'
    }
  ],
  'balance': [
    {
      q: 'Balance x Fe + y O₂ → z Fe₂O₃. The smallest whole numbers x : y : z are…',
      o: ['4 : 3 : 2', '2 : 3 : 1', '4 : 6 : 2'], a: '4 : 3 : 2',
      link: { type: 'diagonal', from: 'Class 8 Maths · Linear equations', text: 'Atoms of each element on the left must equal atoms on the right, like LHS = RHS.' },
      sol: ['Fe: x = 2z. O: 2y = 3z.', 'Try z = 2: x = 4 and 2y = 6, so y = 3.', 'Check: 4 Fe and 6 O on the left, 4 Fe and 6 O on the right.'],
      alt: 'Without equations: balance oxygen first with an even count, 3 O₂ gives 6 O, so 2 Fe₂O₃. Then 4 Fe.'
    },
    {
      q: 'A 2 kg trolley moving at 3 m/s hits a 4 kg trolley at rest, and they stick together. The common speed is…',
      o: ['1 m/s', '1.5 m/s', '3 m/s'], a: '1 m/s',
      link: { type: 'diagonal', from: 'Class 8 Maths · Equations (LHS = RHS)', text: 'Momentum before = momentum after is a balance, like LHS = RHS.' },
      sol: ['Before: 2 × 3 + 4 × 0 = 6 kg·m/s.', 'After: (2 + 4) × v = 6v.', 'Balance: 6v = 6, so v = 1 m/s.'],
      alt: 'Without the bridge: the same 6 kg·m/s of momentum is now shared by 6 kg, so the speed is 6 ÷ 6 = 1 m/s.'
    },
    {
      q: 'If x + 1/x = 5, then x² + 1/x² equals…',
      o: ['23', '25', '27'], a: '23',
      link: { type: 'vertical', from: 'Class 9 Maths · Algebraic identities', text: 'Square both sides: whatever you do to one side, do to the other.' },
      sol: ['Square both sides: x² + 2 + 1/x² = 25.', 'Subtract 2 from both sides.', 'x² + 1/x² = 23.'],
      alt: 'Without squaring: x ≈ 4.79 or 0.209, and x² + 1/x² ≈ 22.95 + 0.044 ≈ 23.'
    }
  ],
  'percentage': [
    {
      q: 'A solution has 18 g of glucose dissolved in 82 g of water. The mass percentage of glucose is…',
      o: ['18%', '22%', '82%'], a: '18%',
      link: { type: 'diagonal', from: 'Class 7 Maths · Percentage', text: 'Mass % = part ÷ whole × 100, and the whole is the solution, not the water.' },
      sol: ['Total mass of solution = 18 + 82 = 100 g.', 'Percentage = 18 ÷ 100 × 100.', '= 18%.'],
      alt: 'A common slip is 18 ÷ 82 = 22%, which divides by the water, not by the whole solution.'
    },
    {
      q: 'A machine does 600 J of useful work at 80% efficiency. How much energy was supplied?',
      o: ['750 J', '480 J', '680 J'], a: '750 J',
      link: { type: 'diagonal', from: 'Class 7 Maths · Percentage', text: 'Efficiency = useful ÷ input × 100.' },
      sol: ['0.80 = 600 ÷ input.', 'Input = 600 ÷ 0.80.', 'Input = 750 J.'],
      alt: 'Without the bridge: 80% of the input is 600 J, so 10% is 75 J and 100% is 750 J.'
    },
    {
      q: 'A price rises by 20% and then falls by 20%. The net change is…',
      o: ['a 4% decrease', 'no change', 'a 4% increase'], a: 'a 4% decrease',
      link: { type: 'vertical', from: 'Class 8 Maths · Percentage', text: 'Percentages multiply as factors: 1.20 × 0.80.' },
      sol: ['Rise of 20% is × 1.20. Fall of 20% is × 0.80.', 'Combined: 1.20 × 0.80 = 0.96.', '0.96 is 4% below the start.'],
      alt: 'With numbers: ₹100 → ₹120 → 20% of 120 is 24 → ₹96, which is 4% lower.'
    }
  ],
  'units': [
    {
      q: 'A car travels at 90 km/h. How long does it take to cover 450 m?',
      o: ['18 s', '5 s', '45 s'], a: '18 s',
      link: { type: 'horizontal', from: 'Class 11 Maths · Dimensional reasoning', text: 'Convert to one system first: 90 km/h ÷ 3.6 = 25 m/s.' },
      sol: ['90 km/h = 90 ÷ 3.6 = 25 m/s.', 'Time = distance ÷ speed = 450 ÷ 25.', 'Time = 18 s.'],
      alt: 'Without converting speed: 450 m = 0.45 km, and 0.45 ÷ 90 h = 0.005 h = 18 s.'
    },
    {
      q: 'A liquid has density 1.2 g/mL. What is the mass of 2.5 L of it?',
      o: ['3000 g', '3 g', '300 g'], a: '3000 g',
      link: { type: 'diagonal', from: 'Class 8 Maths · Unit conversion', text: 'Convert litres to mL before multiplying by g/mL.' },
      sol: ['2.5 L = 2500 mL.', 'Mass = density × volume = 1.2 × 2500.', 'Mass = 3000 g = 3 kg.'],
      alt: 'Without converting the volume: 1 L is 1.2 kg, so 2.5 L is 3 kg.'
    },
    {
      q: 'Which expression has the dimensions of acceleration? (v speed, r length)',
      o: ['v²/r', 'v·r', 'v/r²'], a: 'v²/r',
      link: { type: 'horizontal', from: 'Class 11 Maths · Powers and indices', text: 'Treat units like algebra: m²/s² ÷ m = m/s².' },
      sol: ['v² has units m²/s².', 'Divide by r (m): m²/s² ÷ m = m/s².', 'Acceleration is m/s², so it is v²/r.'],
      alt: 'Check the others: v·r is m²/s, and v/r² is 1/(m·s). Neither is m/s².'
    }
  ],
  'scientific-notation': [
    {
      q: 'How far does light travel in 2 × 10⁻⁶ s? (c = 3 × 10⁸ m/s)',
      o: ['6 × 10² m', '6 × 10¹⁴ m', '1.5 × 10¹⁴ m'], a: '6 × 10² m',
      link: { type: 'horizontal', from: 'Class 11 Maths · Laws of exponents', text: 'Multiply the numbers and add the powers: 10⁸ × 10⁻⁶ = 10².' },
      sol: ['Distance = speed × time = (3 × 10⁸) × (2 × 10⁻⁶).', 'Numbers: 3 × 2 = 6. Powers: 8 + (−6) = 2.', 'Distance = 6 × 10² m = 600 m.'],
      alt: 'Without notation: 2 × 10⁻⁶ s is 2 microseconds, and light covers 300 m each microsecond: 600 m.'
    },
    {
      q: 'What is the mass of one hydrogen atom? (H = 1 g/mol, Nₐ = 6 × 10²³)',
      o: ['1.67 × 10⁻²⁴ g', '6 × 10⁻²⁴ g', '1.67 × 10²⁴ g'], a: '1.67 × 10⁻²⁴ g',
      link: { type: 'horizontal', from: 'Class 11 Maths · Laws of exponents', text: 'Dividing by 10²³ is the same as multiplying by 10⁻²³.' },
      sol: ['One mole (1 g) holds 6 × 10²³ atoms.', 'Mass of one atom = 1 ÷ (6 × 10²³).', '≈ 0.167 × 10⁻²³ = 1.67 × 10⁻²⁴ g.'],
      alt: 'Sense check: an atom must weigh far less than 1 g, so the power must be negative.'
    },
    {
      q: 'Two charges of 2 × 10⁻⁶ C each are 0.2 m apart. F = 9 × 10⁹ × q₁q₂ ÷ r². The force is…',
      o: ['0.9 N', '9 N', '0.09 N'], a: '0.9 N',
      link: { type: 'horizontal', from: 'Class 12 Maths · Exponents and logarithms', text: 'Keep numbers and powers of ten separate, then combine.' },
      sol: ['q₁q₂ = 4 × 10⁻¹². r² = 4 × 10⁻².', 'F = 9 × 10⁹ × 4 × 10⁻¹² ÷ (4 × 10⁻²).', '= 9 × 10⁹⁻¹²⁺² = 9 × 10⁻¹ = 0.9 N.'],
      alt: 'Without notation: 9 × 10⁹ × 4 × 10⁻¹² = 0.036, and 0.036 ÷ 0.04 = 0.9 N.'
    }
  ],
  'energy-conservation': [
    {
      q: 'A 2 kg ball is thrown straight up at 20 m/s (g = 10 m/s², no air). The maximum height is…',
      o: ['20 m', '40 m', '10 m'], a: '20 m',
      link: { type: 'vertical', from: 'Class 9 Physics · Work and energy', text: 'Kinetic energy at the start equals potential energy at the top.' },
      sol: ['Energy in = energy out: ½mv² = mgh.', 'The mass cancels: h = v² ÷ 2g.', 'h = 400 ÷ 20 = 20 m.'],
      alt: 'Without energy: v² = u² − 2gh with v = 0 gives the same, h = 400 ÷ 20 = 20 m.'
    },
    {
      q: 'Burning 1 g of fuel gives 40 kJ. Minimum mass of fuel to warm 2 kg of water by 20 °C? (c = 4.2 kJ/kg·°C)',
      o: ['4.2 g', '8.4 g', '168 g'], a: '4.2 g',
      link: { type: 'horizontal', from: 'Class 11 Physics · Thermal properties', text: 'Heat released = heat absorbed. This is the same energy balance.' },
      sol: ['Heat needed Q = m × c × ΔT = 2 × 4.2 × 20 = 168 kJ.', 'Fuel needed = 168 ÷ 40.', '= 4.2 g.'],
      alt: 'Without the bridge: 1 g gives 40 kJ, so you need 168 ÷ 40 = 4.2 lots of 1 g.'
    },
    {
      q: 'a + b + c = 30. If a decreases by 4 and b increases by 7, c must…',
      o: ['decrease by 3', 'increase by 3', 'decrease by 11'], a: 'decrease by 3',
      link: { type: 'diagonal', from: 'Class 8 Maths · Equations', text: 'A conserved total: changes must add up to zero.' },
      sol: ['Total change must be zero: −4 + 7 + Δc = 0.', 'Δc = −3.', 'So c decreases by 3.'],
      alt: 'The same idea holds for energy: what one part gains, another part loses.'
    }
  ],
  'area-under-graph': [
    {
      q: 'A body speeds up uniformly from 0 to 10 m/s in 4 s, then moves at a constant 10 m/s for 6 s. The total distance is…',
      o: ['80 m', '100 m', '40 m'], a: '80 m',
      link: { type: 'vertical', from: 'Class 9 Maths · Areas of triangles and rectangles', text: 'On a speed–time graph, area = distance.' },
      sol: ['Triangle: ½ × 4 × 10 = 20 m.', 'Rectangle: 10 × 6 = 60 m.', 'Total = 80 m.'],
      alt: 'With equations: s = ½(0 + 10)×4 = 20 m, then 10 × 6 = 60 m. The total is 80 m.'
    },
    {
      q: 'A reaction rate is a constant 0.05 mol/L/s for 20 s, then falls linearly to 0 over the next 10 s. The total concentration change is…',
      o: ['1.25 mol/L', '1.5 mol/L', '1.0 mol/L'], a: '1.25 mol/L',
      link: { type: 'diagonal', from: 'Class 9 Maths · Area of a trapezium', text: 'Area under a rate–time graph = amount reacted.' },
      sol: ['Rectangle: 0.05 × 20 = 1.0 mol/L.', 'Triangle: ½ × 10 × 0.05 = 0.25 mol/L.', 'Total = 1.25 mol/L.'],
      alt: 'Using the trapezium: ½(30 + 20) × 0.05 = 1.25 mol/L.'
    },
    {
      q: 'The area under y = 2x from x = 1 to x = 4 is…',
      o: ['15', '16', '8'], a: '15',
      link: { type: 'vertical', from: 'Class 9 Maths · Linear graphs', text: 'A straight line makes a trapezium, and in Class 12 the same area is an integral.' },
      sol: ['At x = 1, y = 2. At x = 4, y = 8.', 'Trapezium area = ½ × (2 + 8) × 3.', '= 15.'],
      alt: 'With calculus: the integral of 2x is x², so 4² − 1² = 15.'
    }
  ],
  'exponential': [
    {
      q: 'A sample has a half-life of 5 h. What fraction remains after 20 h?',
      o: ['1/16', '1/4', '1/8'], a: '1/16',
      link: { type: 'vertical', from: 'Class 9 Maths · Powers and exponents', text: 'Each half-life multiplies by ½, so n half-lives multiply by (½)ⁿ.' },
      sol: ['Number of half-lives = 20 ÷ 5 = 4.', 'Fraction = (½)⁴.', '= 1/16.'],
      alt: 'Halve four times: 1 → ½ → ¼ → ⅛ → 1/16.'
    },
    {
      q: 'A culture of 100 bacteria triples every 2 h. How many after 6 h?',
      o: ['2700', '1800', '900'], a: '2700',
      link: { type: 'vertical', from: 'Class 9 Maths · Exponents', text: 'N = N₀ × rᵗ with r = 3 per period.' },
      sol: ['Number of periods = 6 ÷ 2 = 3.', 'N = 100 × 3³ = 100 × 27.', 'N = 2700.'],
      alt: 'Step by step: 100 → 300 → 900 → 2700.'
    },
    {
      q: 'In a first-order reaction, [A] falls from 80 mol/L to 10 mol/L in 30 s. The half-life is…',
      o: ['10 s', '15 s', '30 s'], a: '10 s',
      link: { type: 'diagonal', from: 'Class 9 Maths · Exponents', text: 'Concentration halves in equal times, like repeated multiplication by ½.' },
      sol: ['80 → 40 → 20 → 10 is 3 halvings.', 'So 30 s holds 3 half-lives.', 'Half-life = 30 ÷ 3 = 10 s.'],
      alt: 'With the formula: 10 = 80 × (½)ⁿ gives (½)ⁿ = 1/8, so n = 3.'
    }
  ],
  'probability': [
    {
      q: 'Two fair dice are thrown. The probability that the sum is 8 is…',
      o: ['5/36', '1/6', '1/9'], a: '5/36',
      link: { type: 'vertical', from: 'Class 9 Maths · Probability', text: 'Favourable ÷ total, with 36 equally likely pairs.' },
      sol: ['Total outcomes = 6 × 6 = 36.', 'Sum 8: (2,6), (3,5), (4,4), (5,3), (6,2), which is 5 outcomes.', 'P = 5/36.'],
      alt: 'A common slip is counting only 3 pairs, or 6 outcomes out of 36.'
    },
    {
      q: 'A nucleus has half-life T. The probability it has NOT decayed after 2T is…',
      o: ['1/4', '1/2', '3/4'], a: '1/4',
      link: { type: 'diagonal', from: 'Class 9 Maths · Probability', text: 'Each half-life is a 1/2 chance of surviving, and independent chances multiply.' },
      sol: ['Chance of surviving one half-life = 1/2.', 'Two half-lives in a row: 1/2 × 1/2.', '= 1/4.'],
      alt: 'Decay is random for one atom, but for many atoms a quarter remain after 2T.'
    },
    {
      q: '1 in 10 collisions has enough energy. Of those, 1 in 5 has the right orientation. The fraction that react is…',
      o: ['1/50', '1/15', '3/10'], a: '1/50',
      link: { type: 'diagonal', from: 'Class 9 Maths · Probability', text: 'Both conditions must hold, so multiply the probabilities.' },
      sol: ['P(enough energy) = 1/10.', 'P(right orientation | energy) = 1/5.', 'P(both) = 1/10 × 1/5 = 1/50.'],
      alt: 'Imagine 100 collisions: 10 have enough energy, and 2 of those are oriented right. So 2 in 100 = 1/50.'
    }
  ],
  'newton-laws': [
    {
      q: 'A 5 kg block slides down a smooth 30° incline (g = 10 m/s²). Its acceleration is…',
      o: ['5 m/s²', '10 m/s²', '8.66 m/s²'], a: '5 m/s²',
      link: { type: 'horizontal', from: 'Class 11 Maths · Trigonometric functions', text: 'Resolve the weight along the slope: component = mg sin 30°.' },
      sol: ['Force along the slope = mg sin 30° = 5 × 10 × 0.5 = 25 N.', 'F = m × a, so a = 25 ÷ 5.', 'a = 5 m/s², which is g sin 30°.'],
      alt: 'A common slip uses cos 30°, which is the component pressing into the slope, not along it.'
    },
    {
      q: 'A 10 N force pushes a 2 kg block that touches a 3 kg block on a smooth floor. The force the 2 kg block exerts on the 3 kg block is…',
      o: ['6 N', '10 N', '4 N'], a: '6 N',
      link: { type: 'vertical', from: 'Class 9 Physics · Force and laws of motion', text: 'Treat both blocks as one system first (F = ma), then look at one block alone.' },
      sol: ['Whole system: a = 10 ÷ (2 + 3) = 2 m/s².', 'The 3 kg block alone: F = m × a.', 'F = 3 × 2 = 6 N.'],
      alt: 'Check with the 2 kg block: 10 − F = 2 × 2, so F = 6 N. ✓'
    },
    {
      q: 'A 60 kg person stands in a lift accelerating upward at 2 m/s² (g = 10 m/s²). The normal force on the person is…',
      o: ['720 N', '600 N', '480 N'], a: '720 N',
      link: { type: 'vertical', from: 'Class 9 Physics · Force and laws of motion', text: 'Net force = m × a, and the net force is N minus the weight.' },
      sol: ['Upward is positive: N − mg = ma.', 'N = m(g + a) = 60 × 12.', 'N = 720 N.'],
      alt: 'The lift speeds up upward, so the floor must push harder than the weight (600 N).'
    }
  ]
};
