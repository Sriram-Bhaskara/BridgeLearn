window.BL_GAME_WHY = {};
(function () {
  const W = (q, why, wrong) => { window.BL_GAME_WHY[q] = { why, wrong }; };

  W('y = 3 × x. What is y when x = 4?', 'y = 3 × 4 = 12. The 3 is a multiplier.', { '7': 'That adds 3 + 4. The rule multiplies.', '1': 'That subtracts. The rule multiplies x by 3.' });
  W('1 pen costs ₹5. What do 6 pens cost?', 'Cost = 5 × 6 = ₹30. Each pen adds ₹5.', { '₹11': 'That adds 5 + 6. Six pens cost six lots of ₹5.', '₹25': 'That is only 5 pens. Count all 6.' });
  W('F = m × a. m = 2 kg, a = 3 m/s². What is F?', 'F = 2 × 3 = 6 N.', { '5 N': 'That adds mass and acceleration. Force multiplies them.', '1.5 N': 'That divides 3 by 2. F = m × a, so multiply.' });
  W('V = I × R. I = 2 A, R = 5 Ω. What is V?', 'V = 2 × 5 = 10 V.', { '7 V': 'That adds current and resistance. Ohm’s law multiplies.', '2.5 V': 'That divides 5 by 2. V = I × R, so multiply.' });
  W('F = 20 N, m = 4 kg. What is a?', 'a = F ÷ m = 20 ÷ 4 = 5 m/s².', { '80 m/s²': 'That multiplies. To find a, divide the force by the mass.', '16 m/s²': 'That subtracts. Rearrange F = m × a to a = F ÷ m.' });
  W('y = k × x. y = 21 when x = 7. What is k?', 'k = y ÷ x = 21 ÷ 7 = 3.', { '147': 'That multiplies 21 by 7. k is y divided by x.', '14': 'That subtracts. k is the multiplier: 7 × 3 = 21.' });
  W('V = 12 V, R = 4 Ω. What is I?', 'I = V ÷ R = 12 ÷ 4 = 3 A.', { '48 A': 'That multiplies. Rearrange V = I × R to I = V ÷ R.', '8 A': 'That subtracts. Divide the voltage by the resistance.' });
  W('n = M × V. M = 2 mol/L, V = 3 L. What is n?', 'n = 2 × 3 = 6 mol.', { '1.5 mol': 'That divides 3 by 2. Moles = molarity × volume.', '5 mol': 'That adds. The formula multiplies.' });
  W('Double the force on the same mass. The acceleration…', 'a = F ÷ m. Same m, twice the F, so a doubles.', { 'halves': 'Halving happens when the mass doubles, not the force.', 'stays the same': 'A bigger net force always changes the acceleration.' });
  W('In y = k × x, if x triples, y…', 'y is k times x, so 3 times the x gives 3 times the y.', { 'stays the same': 'y depends on x. Change x and y changes.', 'is divided by 3': 'That is inverse proportion. Here y grows with x.' });
  W('Same push, twice the mass. The acceleration…', 'a = F ÷ m. Twice the m with the same F gives half the a.', { 'doubles': 'More mass is harder to speed up, so a gets smaller.', 'stays the same': 'Mass is in the formula. Changing it changes a.' });

  W('4 workers take 6 days. How long do 8 workers take?', 'Total work = 4 × 6 = 24 worker-days. 24 ÷ 8 = 3 days.', { '12 days': 'More workers finish sooner, not later.', '6 days': 'Doubling the workers halves the time.' });
  W('x × y = 12 and x = 3. What is y?', 'y = 12 ÷ 3 = 4.', { '36': 'That multiplies 12 by 3. The product is fixed, so divide.', '9': 'That subtracts. y = 12 ÷ x.' });
  W('Double the speed on the same trip. The time…', 'speed × time = distance stays fixed, so double speed means half the time.', { 'doubles': 'Going faster gets you there sooner.', 'stays the same': 'Speed and time trade off when the distance is fixed.' });
  W('P × V = k. If P doubles, V…', 'The product P × V stays at k, so V must halve.', { 'doubles': 'Then P × V would be 4 times bigger. It must stay k.', 'stays the same': 'Then P × V would double. It must stay k.' });
  W('P × V = 24 and P = 4. What is V?', 'V = 24 ÷ 4 = 6.', { '96': 'That multiplies. Divide the constant by P.', '20': 'That subtracts. V = k ÷ P.' });
  W('A gas at 2 atm fills 9 L. At 6 atm (same temperature) it fills…', 'P × V = 2 × 9 = 18. At 6 atm, V = 18 ÷ 6 = 3 L.', { '27 L': 'More pressure squeezes the gas smaller, not bigger.', '13 L': 'Pressure and volume do not add. Their product stays fixed.' });

  W('A line rises 6 for a run of 2. What is the slope?', 'Slope = rise ÷ run = 6 ÷ 2 = 3.', { '12': 'That multiplies rise by run. Divide instead.', '4': 'That subtracts. Slope is rise divided by run.' });
  W('A car goes 100 m in 20 s at a steady speed. Speed?', 'Speed = distance ÷ time = 100 ÷ 20 = 5 m/s.', { '2000 m/s': 'That multiplies. Speed divides distance by time.', '80 m/s': 'That subtracts 20 from 100.' });
  W('Slope of the line from (0, 0) to (2, 8)?', 'Rise 8, run 2: slope = 8 ÷ 2 = 4.', { '16': 'That multiplies rise by run.', '1/4': 'That is run ÷ rise, upside down. Rise goes on top.' });
  W('Slope of the line from (1, 3) to (4, 9)?', 'Rise = 9 − 3 = 6, run = 4 − 1 = 3. Slope = 6 ÷ 3 = 2.', { '1/2': 'That is run ÷ rise, upside down.', '6': 'That is only the rise. Divide by the run, 3.' });
  W('Position goes from 10 m to 40 m in 6 s. Velocity?', 'Change = 40 − 10 = 30 m. v = 30 ÷ 6 = 5 m/s.', { '40 m/s': 'That uses the final position, not the change.', '6.7 m/s': 'That divides 40 by 6. Use the change in position, 30 m.' });
  W('A flat line on a position–time graph means…', 'Position is not changing, so the object is standing still.', { 'moving fast': 'Fast motion is a steep line, not a flat one.', 'speeding up': 'Speeding up shows as a curve that gets steeper.' });
  W('Slope of the line from (2, 10) to (6, 2)?', 'Rise = 2 − 10 = −8, run = 6 − 2 = 4. Slope = −8 ÷ 4 = −2.', { '2': 'The line goes down, so the slope is negative.', '−1/2': 'That is run ÷ rise, upside down.' });
  W('On a position–time graph, which line is faster?', 'Slope is speed. A steeper line covers more distance each second.', { 'the higher one': 'Higher means further away, not faster.', 'the longer one': 'Length does not tell speed. Steepness does.' });
  W('0.8 mol/L of reactant is used up in 4 s. Average rate?', 'Rate = change ÷ time = 0.8 ÷ 4 = 0.2 mol/L per s.', { '3.2 mol/L per s': 'That multiplies. Rate divides the change by the time.', '5 mol/L per s': 'That is 4 ÷ 0.8, upside down.' });

  W('A dozen is 12 things. A mole is…', 'A mole is a counting unit: 6.022 × 10²³ particles, Avogadro’s number.', { '12 particles': 'That is a dozen. A mole is a far bigger pack.', '1000 particles': 'Atoms are tiny, so the pack is enormous: 6.022 × 10²³.' });
  W('2 mol/L × 1 L = ?', 'n = M × V = 2 × 1 = 2 mol.', { '0.5 mol': 'That divides. Moles = molarity × volume.', '3 mol': 'That adds. The formula multiplies.' });
  W('18 g of water (molar mass 18 g/mol) is…', 'n = mass ÷ molar mass = 18 ÷ 18 = 1 mol.', { '18 mol': 'That is the mass in grams, not the moles.', '0.5 mol': 'One molar mass of a substance is exactly 1 mol.' });
  W('0.5 L of a 3 M solution holds how many moles?', 'n = 3 × 0.5 = 1.5 mol.', { '6 mol': 'That divides 3 by 0.5. Multiply instead.', '3.5 mol': 'That adds. Moles = molarity × volume.' });
  W('44 g of CO₂ (molar mass 44 g/mol) is…', 'n = 44 ÷ 44 = 1 mol.', { '44 mol': 'That is the mass, not the moles.', '2 mol': 'One molar mass is exactly 1 mol.' });
  W('2 mol dissolved to make 4 L. Molarity?', 'M = n ÷ V = 2 ÷ 4 = 0.5 M.', { '8 M': 'That multiplies. Molarity divides moles by litres.', '2 M': 'That ignores the volume. Spread over 4 L it is weaker.' });
  W('Which has more moles?', '1 × 1 = 1 mol, against 2 × 0.25 = 0.5 mol.', { '0.25 L of 2 M': 'Stronger, but much less of it: only 0.5 mol.', 'they are equal': 'Work out M × V for each: 1 mol and 0.5 mol.' });
  W('36 g of water (18 g/mol) is…', 'n = 36 ÷ 18 = 2 mol.', { '0.5 mol': 'That is 18 ÷ 36, upside down.', '18 mol': 'That is the molar mass, not the moles.' });
  W('Molarity tells you…', 'Molarity is moles per litre: how strong the solution is.', { 'total moles': 'Total moles need the volume too: n = M × V.', 'mass in grams': 'Molarity counts moles, not grams.' });

  W('Split 20 in the ratio 3 : 1. The smaller part?', '3 + 1 = 4 parts. 20 ÷ 4 = 5 each. The smaller share is 1 part = 5.', { '15': 'That is the bigger share, 3 parts.', '7': 'Divide by the total parts, 4, not by 3.' });
  W('How many equal parts does 3 : 1 have?', 'Add the parts: 3 + 1 = 4.', { '3': 'That is only the first share. Add both.', '2': 'That counts the numbers, not the parts.' });
  W('Simplify 6 : 2', 'Divide both by 2: 3 : 1.', { '6 : 1': 'You must divide both sides by the same number.', '2 : 6': 'That swaps the order. Keep the order.' });
  W('400 plants, 3 : 1 tall to short. How many tall?', '4 parts, 400 ÷ 4 = 100 each. Tall is 3 parts = 300.', { '100': 'That is the short plants, 1 part.', '133': 'That divides by 3. Divide by all 4 parts.' });
  W('Chance of a short plant in a 3 : 1 cross?', 'Short is 1 part out of 4 total, so 1/4.', { '1/3': 'That compares short with tall. Divide by the total, 4.', '3/4': 'That is the chance of tall.' });
  W('80 seeds, 3 : 1 round to wrinkled. How many wrinkled?', '80 ÷ 4 = 20 per part. Wrinkled is 1 part = 20.', { '60': 'That is the round seeds, 3 parts.', '27': 'Divide by all 4 parts, not 3.' });
  W('160 plants in 9 : 3 : 3 : 1. How many show both recessive traits?', '9 + 3 + 3 + 1 = 16 parts. 160 ÷ 16 = 10. Both recessive is 1 part = 10.', { '16': 'That is the number of parts, not plants.', '40': 'That is 1 part out of 4. There are 16 parts here.' });
  W('Which trait shows in 3 parts of a 3 : 1 cross?', 'The dominant trait shows whenever one dominant allele is present: 3 of 4.', { 'the recessive one': 'The recessive trait shows only in aa: 1 part.', 'neither': 'One trait must be the 3 parts. It is the dominant one.' });
  W('Red to blue is 2 : 3, with 25 balls. How many blue?', '5 parts, 25 ÷ 5 = 5 each. Blue is 3 parts = 15.', { '10': 'That is the red balls, 2 parts.', '12': 'Divide by all 5 parts first: 5 each.' });

  W('x + 5 = 12. What is x?', 'Take 5 from both sides: x = 7.', { '17': 'That adds 5. Undo + 5 by subtracting.', '60': 'That multiplies. Undo + 5 by subtracting.' });
  W('3x = 18. What is x?', 'Divide both sides by 3: x = 6.', { '15': 'That subtracts 3. Undo × 3 by dividing.', '54': 'That multiplies. Divide instead.' });
  W('V = I × R. Make I the subject.', 'Divide both sides by R: I = V ÷ R.', { 'I = V × R': 'Multiplying by R does not undo × R. Divide.', 'I = R ÷ V': 'Upside down. Check: 2 A × 5 Ω = 10 V, and 10 ÷ 5 = 2.' });
  W('F = m × a. Make a the subject.', 'Divide both sides by m: a = F ÷ m.', { 'a = F × m': 'To undo × m, divide by m.', 'a = m ÷ F': 'Upside down. F goes on top.' });
  W('2x + 4 = 14. What is x?', 'Take 4: 2x = 10. Divide by 2: x = 5.', { '9': 'That divides 18 by 2. Subtract 4 first, not add.', '7': 'That divides 14 by 2 and forgets the + 4.' });
  W('n = M × V. Make V the subject.', 'Divide both sides by M: V = n ÷ M.', { 'V = n × M': 'Undo × M by dividing.', 'V = M ÷ n': 'Upside down. n goes on top.' });
  W('v = u + a × t. Make t the subject.', 'Take u: v − u = a × t. Divide by a: t = (v − u) ÷ a.', { 't = v ÷ (u + a)': 'u is added, not multiplied. Subtract it first.', 't = (v + u) ÷ a': 'To undo + u, subtract u.' });
  W('P × V = k. Make V the subject.', 'Divide both sides by P: V = k ÷ P.', { 'V = k × P': 'Undo × P by dividing.', 'V = P ÷ k': 'Upside down. k goes on top.' });
  W('5x − 3 = 2x + 9. What is x?', 'Take 2x: 3x − 3 = 9. Add 3: 3x = 12. x = 4.', { '2': 'Check: 5 × 2 − 3 = 7 but 2 × 2 + 9 = 13. Not equal.', '6': 'Check: 5 × 6 − 3 = 27 but 2 × 6 + 9 = 21. Not equal.' });

  W('H₂ + Cl₂ → ? HCl. The missing number?', 'Left has 2 H and 2 Cl, so you need 2 HCl.', { '1': '1 HCl has only 1 H and 1 Cl. The left has 2 of each.', '4': '4 HCl would have 4 H. The left has only 2.' });
  W('5 + ? = 12', '12 − 5 = 7.', { '17': 'That adds 12 + 5. Find what is missing.', '6': 'Check: 5 + 6 = 11, not 12.' });
  W('In a balanced equation, atoms on each side are…', 'Atoms are not made or destroyed, so each side has the same atoms.', { 'different': 'Atoms rearrange; they are not lost or gained.', 'zero': 'Both sides have atoms. They are equal, not zero.' });
  W('? H₂ + O₂ → 2 H₂O. The missing number?', 'The right has 4 H, so you need 2 H₂.', { '1': '1 H₂ gives 2 H. The right side has 4.', '4': '4 H₂ gives 8 H. The right side has 4.' });
  W('A ball has 50 J at the top. At the bottom, with no friction, it has…', 'With no friction, total energy stays 50 J. It is now all kinetic.', { '0 J': 'Energy is not lost. It changes into kinetic energy.', '100 J': 'Energy is not created. It stays 50 J.' });
  W('N₂ + ? H₂ → 2 NH₃. The missing number?', '2 NH₃ has 6 H, so you need 3 H₂.', { '2': '2 H₂ gives only 4 H. You need 6.', '6': '6 H₂ gives 12 H. You need 6.' });
  W('CH₄ + ? O₂ → CO₂ + 2 H₂O. The missing number?', 'The right has 2 + 2 = 4 O atoms, so you need 2 O₂.', { '1': '1 O₂ gives 2 O. The right has 4.', '4': '4 O₂ gives 8 O. The right has 4.' });
  W('Photosynthesis uses 6 CO₂. How many O₂ are released?', '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. Six in, six out.', { '1': 'The balanced equation gives 6 O₂, not 1.', '12': 'Count the oxygen in the balanced equation: 6 O₂.' });
  W('100 J goes in and 60 J is useful. How much is wasted?', 'Energy in = useful + wasted, so wasted = 100 − 60 = 40 J.', { '160 J': 'That adds. Wasted is what is left over.', '60 J': 'That is the useful part.' });

  W('What is 10% of 1000?', '10% = 10 ÷ 100. 1000 × 0.1 = 100.', { '10': 'That is 1% of 1000.', '900': 'That is what is left after taking 10% away.' });
  W('25 out of 100 as a percentage?', 'Out of 100 is the percentage itself: 25%.', { '4%': 'That is 100 ÷ 25. Percent is part ÷ whole × 100.', '75%': 'That is the part that is not 25.' });
  W('What is 50% of 80?', '50% is half. Half of 80 = 40.', { '30': 'Half of 80 is 40.', '160': 'That doubles 80. 50% halves it.' });
  W('10% law: plants hold 10,000 J. How much reaches herbivores?', 'Only 10% passes up: 10,000 × 0.1 = 1,000 J.', { '100 J': 'That is two levels up, 1% of the start.', '9,000 J': 'That is the energy lost, 90%.' });
  W('80 J useful out of 100 J. Efficiency?', 'Efficiency = useful ÷ total × 100 = 80 ÷ 100 × 100 = 80%.', { '20%': 'That is the wasted part.', '125%': 'That is 100 ÷ 80, upside down. Efficiency can never pass 100%.' });
  W('₹200 goes up by 10%. New price?', '10% of 200 = 20. 200 + 20 = ₹220.', { '₹210': '10% of 200 is 20, not 10.', '₹180': 'That takes 10% away. The price went up.' });
  W('Plants hold 10,000 J. How much reaches carnivores two levels up?', '10,000 → 1,000 → 100 J. 10% each step.', { '1,000 J': 'That is one level up. Carnivores are two levels up.', '10 J': 'That is three levels up.' });
  W('80 halved three times gives…', '80 → 40 → 20 → 10.', { '20': 'That is only two halvings.', '40': 'That is only one halving.' });
  W('Expected 20 g, got 15 g. Percentage yield?', '15 ÷ 20 × 100 = 75%.', { '25%': 'That is the shortfall, not the yield.', '133%': 'That is 20 ÷ 15, upside down. Actual goes on top.' });

  W('1 km = ? m', 'Kilo means a thousand: 1 km = 1000 m.', { '100': 'That is a hectometre. Kilo means 1000.', '10': 'That is a decametre. Kilo means 1000.' });
  W('500 g in kg?', '1000 g = 1 kg, so 500 g = 0.5 kg.', { '5 kg': 'That divides by 100. There are 1000 g in a kg.', '50 kg': 'That divides by 10. Divide by 1000.' });
  W('The unit of force is the…', 'Force is measured in newtons (N).', { 'joule (J)': 'The joule is for energy.', 'watt (W)': 'The watt is for power.' });
  W('72 km/h in m/s?', '72 × 1000 ÷ 3600 = 20 m/s. A quick trick: divide by 3.6.', { '72 m/s': 'You must convert km to m and hours to seconds.', '7.2 m/s': 'That divides by 10. Divide by 3.6.' });
  W('2.5 L in mL?', '1 L = 1000 mL, so 2.5 × 1000 = 2500 mL.', { '250 mL': 'That multiplies by 100. Use 1000.', '25 mL': 'That multiplies by 10. Use 1000.' });
  W('The unit of acceleration is…', 'Acceleration is change in speed per second: (m/s) per s = m/s².', { 'm/s': 'That is the unit of speed.', 'N': 'That is the unit of force.' });
  W('1 N is the same as…', 'F = m × a, so 1 N = 1 kg × 1 m/s² = 1 kg·m/s².', { '1 kg·m/s': 'That is the unit of momentum.', '1 J/s': 'That is a watt, the unit of power.' });
  W('3 hours in seconds?', '3 × 60 × 60 = 10,800 s.', { '180 s': 'That is 3 minutes in seconds.', '1,080 s': 'Hours have 3600 s each: 3 × 3600.' });
  W('The unit of power is the…', 'Power is energy per second, in watts (W).', { 'joule (J)': 'The joule is for energy.', 'newton (N)': 'The newton is for force.' });

  W('10³ = ?', '10 × 10 × 10 = 1000.', { '100': 'That is 10².', '30': 'That is 10 × 3. A power multiplies 10 by itself.' });
  W('5 × 10² = ?', '5 × 100 = 500.', { '50': 'That is 5 × 10¹.', '5000': 'That is 5 × 10³.' });
  W('0.01 as a power of ten?', '0.01 = 1/100 = 10⁻².', { '10²': 'That is 100. Small numbers have negative powers.', '10⁻¹': 'That is 0.1.' });
  W('3.2 × 10⁴ = ?', 'Move the point 4 places right: 32,000.', { '3,200': 'That moves the point only 3 places.', '320,000': 'That moves the point 5 places.' });
  W('4500 in scientific notation?', '4500 = 4.5 × 1000 = 4.5 × 10³.', { '4.5 × 10⁴': 'That is 45,000.', '4.5 × 10²': 'That is 450.' });
  W('10³ × 10² = ?', 'Multiply powers by adding the indices: 3 + 2 = 5.', { '10⁶': 'Indices add when you multiply; they do not multiply.', '10¹': 'Indices subtract only when you divide.' });
  W('(2 × 10³) × (3 × 10⁴) = ?', '2 × 3 = 6, and 10³ × 10⁴ = 10⁷. So 6 × 10⁷.', { '6 × 10¹²': 'Add the indices, 3 + 4, do not multiply them.', '5 × 10⁷': 'Multiply 2 × 3, do not add.' });
  W('10⁶ ÷ 10² = ?', 'Divide powers by subtracting the indices: 6 − 2 = 4.', { '10³': 'Subtract the indices: 6 − 2 = 4, not 3.', '10⁸': 'That adds the indices. Dividing subtracts.' });
  W('Which is the smallest?', 'A more negative power of ten is smaller: 10⁻⁵ is tiny.', { '3 × 10⁻²': '0.03 is bigger than 0.00003.', '3 × 10²': 'That is 300, the biggest.' });

  W('The basic unit of life is the…', 'Every living thing is made of cells, the smallest living unit.', { 'organ': 'Organs are made of many tissues.', 'tissue': 'Tissues are groups of cells.' });
  W('Which part controls the cell?', 'The nucleus holds the DNA and controls the cell’s activities.', { 'cell wall': 'The cell wall gives shape and support.', 'vacuole': 'The vacuole stores water and materials.' });
  W('Plant cells have a ___ that animal cells lack.', 'Plant cells have a rigid cellulose cell wall.', { 'nucleus': 'Both plant and animal cells have a nucleus.', 'cell membrane': 'Every cell has a cell membrane.' });
  W('Where is energy released in a cell?', 'Mitochondria carry out respiration and release energy.', { 'ribosome': 'Ribosomes make proteins.', 'nucleus': 'The nucleus controls the cell.' });
  W('Small to big, the right order is…', 'Cells group into tissues, and tissues build organs.', { 'organ → cell → tissue': 'Organs are the biggest of the three.', 'tissue → cell → organ': 'Cells are smaller than tissues.' });
  W('Chloroplasts are found in…', 'Chloroplasts carry out photosynthesis, so they are in plant cells.', { 'animal cells': 'Animals do not photosynthesise.', 'every cell': 'Animal cells and root cells have none.' });
  W('Proteins are made at the…', 'Ribosomes join amino acids into proteins.', { 'vacuole': 'The vacuole stores materials.', 'cell wall': 'The cell wall gives support.' });
  W('A cell with no nucleus, like a bacterium, is…', 'Pro means before: prokaryotes have no true nucleus.', { 'eukaryotic': 'Eukaryotic cells have a true nucleus.', 'a tissue': 'A tissue is many cells, not one.' });
  W('What controls what enters and leaves a cell?', 'The cell membrane is selectively permeable.', { 'cell wall': 'The cell wall lets most things through. It gives support.', 'nucleus': 'The nucleus controls activities, not entry.' });

  W('Energy can be…', 'Energy is conserved: it only changes form.', { 'created from nothing': 'Energy cannot be created.', 'destroyed completely': 'Energy cannot be destroyed.' });
  W('A ball held at the top of a hill has mostly…', 'Height gives stored, potential energy.', { 'sound energy': 'A still ball makes no sound.', 'no energy': 'It has stored energy because of its height.' });
  W('The unit of energy is the…', 'Energy and work are measured in joules.', { 'newton (N)': 'The newton is for force.', 'metre (m)': 'The metre is for length.' });
  W('200 J goes in, 150 J is useful. How much is wasted?', '200 − 150 = 50 J wasted.', { '350 J': 'That adds. Wasted is the difference.', '150 J': 'That is the useful part.' });
  W('A 2 kg ball is lifted 5 m (g = 10 m/s²). PE gained?', 'PE = m × g × h = 2 × 10 × 5 = 100 J.', { '10 J': 'That forgets g. Multiply by 10.', '50 J': 'That forgets the mass. Multiply by 2.' });
  W('A falling ball loses PE and gains…', 'Height energy turns into movement energy: kinetic energy.', { 'mass': 'Mass does not change as it falls.', 'potential energy': 'It is losing height, so PE goes down.' });
  W('KE of a 2 kg ball moving at 3 m/s?', 'KE = ½ × m × v² = ½ × 2 × 9 = 9 J.', { '6 J': 'That is m × v. KE squares the speed and halves.', '18 J': 'That forgets the ½.' });
  W('1 kg dropped from 20 m (g = 10, no air). KE at the ground?', 'All PE becomes KE: m × g × h = 1 × 10 × 20 = 200 J.', { '20 J': 'That forgets g.', '10 J': 'That is m × g. Multiply by the height too.' });
  W('80 J in, 60 J useful. Efficiency?', '60 ÷ 80 × 100 = 75%.', { '133%': 'That is 80 ÷ 60, upside down. Useful goes on top.', '25%': 'That is the wasted share.' });

  W('Chance of heads on a fair coin?', '1 favourable out of 2 equally likely outcomes: 1/2.', { '1/4': 'That is two heads with two coins.', '1': 'A probability of 1 means certain. Heads is not certain.' });
  W('A die is rolled. Chance of a 6?', '1 favourable face out of 6: 1/6.', { '1/2': 'Only one of the six faces is a 6.', '6': 'A probability is never more than 1.' });
  W('A probability can never be more than…', '1 means certain. Nothing is more likely than certain.', { '0': '0 is the smallest value: impossible.', '1/2': 'Many events are more likely than 1/2.' });
  W('A bag has 3 red and 1 blue. Chance of blue?', '1 blue out of 4 balls: 1/4.', { '1/3': 'That divides by the red balls. Divide by the total.', '3/4': 'That is the chance of red.' });
  W('Chance of an even number on a die?', 'Evens are 2, 4, 6: 3 out of 6 = 1/2.', { '1/3': 'Count the evens: there are 3, not 2.', '1/6': 'That is the chance of one number.' });
  W('P(rain) = 0.3. P(no rain)?', 'The two add up to 1: 1 − 0.3 = 0.7.', { '0.3': 'That is the chance of rain.', '1.3': 'A probability cannot pass 1.' });
  W('Two fair coins. Chance of two heads?', 'HH, HT, TH, TT: 1 out of 4.', { '1/2': 'That is one coin. Two coins give 4 outcomes.', '1/3': 'There are 4 outcomes, not 3: HT and TH are different.' });
  W('Aa × Aa cross. Chance of aa?', 'The Punnett square gives AA, Aa, Aa, aa: 1 out of 4.', { '1/2': 'That is the chance of Aa.', '3/4': 'That is the chance of showing the dominant trait.' });
  W('Cards numbered 1–10. Chance of a prime?', 'Primes are 2, 3, 5, 7: 4 out of 10 = 2/5.', { '1/2': '1 is not a prime, and neither is 9.', '3/10': 'You missed one: 2 is a prime.' });

  W('A puck slides with no net force on it. It…', 'Newton’s first law: no net force, no change in motion.', { 'stops at once': 'Stopping needs a force, like friction.', 'speeds up': 'Speeding up needs a net force.' });
  W('F = m × a. m = 3 kg, a = 2 m/s². F?', 'F = 3 × 2 = 6 N.', { '5 N': 'That adds. Force multiplies.', '1.5 N': 'That divides. F = m × a.' });
  W('Force is measured in…', 'The SI unit of force is the newton.', { 'kilograms': 'Kilograms measure mass.', 'metres per second': 'That is a unit of speed.' });
  W('A 10 N push and a 4 N push act in opposite directions. Net force?', 'Opposite forces subtract: 10 − 4 = 6 N.', { '14 N': 'Add only when forces point the same way.', '40 N': 'Forces never multiply like that.' });
  W('F = 12 N, m = 3 kg. What is a?', 'a = F ÷ m = 12 ÷ 3 = 4 m/s².', { '36 m/s²': 'That multiplies. Divide F by m.', '9 m/s²': 'That subtracts.' });
  W('You push a wall. The wall pushes you…', 'Newton’s third law: equal and opposite forces.', { 'with no force': 'If it pushed back with nothing, your hand would go through.', 'with a bigger force': 'The two forces are always equal.' });
  W('The same force acts on a 2 kg and a 4 kg cart. The 4 kg cart’s acceleration is…', 'a = F ÷ m. Double the mass, half the acceleration.', { 'double': 'More mass makes it harder to speed up.', 'the same': 'Mass is in the formula, so a changes.' });
  W('A car moves at a steady speed in a straight line. Net force?', 'Steady speed in a line means no acceleration, so net force is zero.', { 'forwards': 'The engine force is balanced by friction and drag.', 'backwards': 'A backward net force would slow it down.' });
  W('Momentum of a 2 kg ball at 5 m/s?', 'p = m × v = 2 × 5 = 10 kg·m/s.', { '2.5 kg·m/s': 'That divides. Momentum multiplies.', '7 kg·m/s': 'That adds.' });

  W('Bacteria double every hour. 10 become, after 1 hour…', 'Double 10: 20.', { '11': 'That adds 1. Doubling multiplies by 2.', '100': 'That multiplies by 10.' });
  W('Double 1 three times. You get…', '1 → 2 → 4 → 8. That is 2³.', { '6': 'That adds 2 three times. Doubling multiplies.', '3': 'That counts the steps.' });
  W('Halve 100 twice. You get…', '100 → 50 → 25.', { '50': 'That is only one halving.', '98': 'That subtracts 2.' });
  W('5 cells double every hour. How many after 3 hours?', '5 → 10 → 20 → 40.', { '15': 'That multiplies by 3. Double three times: × 8.', '30': 'That is 5 × 2 × 3. Double each hour.' });
  W('Half-life of 2 days. 80 g left after 4 days?', '4 days is 2 half-lives: 80 → 40 → 20 g.', { '40 g': 'That is only one half-life.', '0 g': 'Halving never reaches zero.' });
  W('2⁵ = ?', '2 × 2 × 2 × 2 × 2 = 32.', { '10': 'That is 2 × 5. A power multiplies 2 by itself.', '25': 'That is 5².' });
  W('₹1000 grows 10% a year. After 2 years?', 'Year 1: 1100. Year 2: 1100 + 110 = ₹1210. Interest on interest.', { '₹1200': 'That is simple interest. The second 10% is on 1100.', '₹1020': '10% of 1000 is 100, not 10.' });
  W('Half-life of 5 min. Fraction left after 15 min?', '15 min is 3 half-lives: ½ × ½ × ½ = 1/8.', { '1/3': 'Halving three times gives 1/8, not 1/3.', '1/6': 'Halves multiply, they do not add.' });
  W('A population of 2 triples every year. After 3 years?', '2 → 6 → 18 → 54.', { '18': 'That is only two years.', '8': 'That is 2³. Start from 2 and multiply by 3 each year.' });

  W('Photosynthesis needs carbon dioxide, water and…', 'Light energy drives photosynthesis.', { 'oxygen': 'Oxygen is a product, not an input.', 'soil': 'Soil gives minerals, not the energy.' });
  W('Photosynthesis releases…', 'The by-product of photosynthesis is oxygen.', { 'carbon dioxide': 'Carbon dioxide is taken in.', 'nitrogen': 'Nitrogen is not part of the equation.' });
  W('Respiration releases…', 'Respiration breaks down glucose to release energy.', { 'sunlight': 'Sunlight is used in photosynthesis.', 'chlorophyll': 'Chlorophyll is a pigment, not a product.' });
  W('The green pigment that traps light is…', 'Chlorophyll absorbs light in chloroplasts.', { 'haemoglobin': 'Haemoglobin carries oxygen in blood.', 'glucose': 'Glucose is the sugar made.' });
  W('6CO₂ + 6H₂O → C₆H₁₂O₆ + ? O₂', 'Balance the oxygen: 18 O on the left, 6 in glucose, so 12 O = 6 O₂.', { '1': '1 O₂ leaves the oxygen unbalanced.', '12': '12 O₂ would be 24 O atoms. You need 12 atoms, which is 6 O₂.' });
  W('Respiration happens in the…', 'Aerobic respiration takes place in mitochondria.', { 'chloroplasts': 'Chloroplasts do photosynthesis.', 'cell wall': 'The cell wall only gives support.' });
  W('Respiration is roughly photosynthesis…', 'Respiration uses glucose and O₂ and gives CO₂ and water: the reverse.', { 'done twice': 'It runs the other way, not twice.', 'without glucose': 'Respiration needs glucose as fuel.' });
  W('Carbon atoms on each side of 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂?', '6 CO₂ has 6 C, and C₆H₁₂O₆ has 6 C. Balanced.', { '12': 'That counts hydrogen in glucose, not carbon.', '1': 'Each CO₂ has 1 C, and there are 6.' });
  W('Anaerobic respiration in muscles makes…', 'Without oxygen, muscles make lactic acid.', { 'oxygen': 'Anaerobic means without oxygen.', 'glucose': 'Glucose is used up, not made.' });

  W('Area of a 4 by 5 rectangle?', 'Area = 4 × 5 = 20.', { '9': 'That adds the sides.', '10': 'That is half of 20. A rectangle is not halved.' });
  W('A car goes 10 m/s for 6 s. Distance?', 'Area of the rectangle = 10 × 6 = 60 m.', { '16 m': 'That adds speed and time.', '4 m': 'That subtracts.' });
  W('On a velocity–time graph, the area under the line gives…', 'velocity × time = distance, so the area is distance.', { 'acceleration': 'Acceleration is the slope, not the area.', 'time': 'Time is on the x-axis.' });
  W('Area of a triangle, base 6 and height 4?', 'Area = ½ × 6 × 4 = 12.', { '24': 'That forgets the ½.', '10': 'That adds the sides.' });
  W('Steadily from 0 to 20 m/s in 4 s. Distance?', 'A triangle: ½ × 4 × 20 = 40 m.', { '80 m': 'That forgets the ½. The shape is a triangle.', '5 m': 'That is 20 ÷ 4, the acceleration.' });
  W('5 m/s for 2 s, then 10 m/s for 2 s. Distance?', 'Two rectangles: 5 × 2 + 10 × 2 = 10 + 20 = 30 m.', { '15 m': 'That adds the speeds. Multiply each by its time.', '20 m': 'That is only the second part.' });
  W('Steadily from 10 m/s to 20 m/s over 4 s. Distance?', 'A trapezium: average speed 15 × 4 = 60 m.', { '80 m': 'That uses the top speed the whole time.', '40 m': 'That uses the starting speed the whole time.' });
  W('The area under a current–time graph gives…', 'current × time = charge (Q = I × t).', { 'voltage': 'Voltage is not current × time.', 'resistance': 'Resistance is V ÷ I.' });
  W('A 10 N force acts over 3 m. Work done?', 'W = F × d = 10 × 3 = 30 J. The area under a force–distance graph.', { '13 J': 'That adds. Work multiplies.', '3.3 J': 'That divides. W = F × d.' });
})();
