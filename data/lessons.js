window.BL_LESSONS = {
  p11b: {
    title: 'Force, mass and acceleration',
    visual: [
      { do: 'say', text: 'Here is a 2 kilogram trolley, sitting still.' },
      { do: 'actor', id: 'cart', kind: 'block', x: 220, y: 330, size: 110, from: 'left', label: '2 kg' },
      { do: 'arrow', id: 'push', x1: 90, y1: 330, x2: 160, y2: 330, color: '#FF9A3D', label: '10 N' },
      { do: 'say', text: 'We push it with a net force of 10 newtons.' },
      { do: 'move', id: 'cart', x: 760, y: 330, ms: 2200, ease: 'in' },
      { do: 'say', text: 'It does not just move. It speeds up, faster and faster. That speeding up is the acceleration.' },
      { do: 'clear' },
      { do: 'table', x: 180, y: 150, rows: [['Earlier', 'y = k × x'], ['Now', 'F = m × a'], ['The constant k', 'm, the mass']] },
      { do: 'say', text: 'F equals m times a is the same shape as y equals k times x. The constant k is the mass.' }
    ],
    ask: { q: 'Same push, but the trolley is twice as heavy. The acceleration…', options: ['halves', 'doubles', 'stays the same'], correct: 'halves' }
  },
  c11: {
    title: 'How many moles are in the beaker?',
    visual: [
      { do: 'say', text: 'A 2 molar solution has 2 moles in every litre.' },
      { do: 'beaker', id: 'b1', x: 230, y: 380, litres: 1, perLitre: 2, label: '1 L of 2 M' },
      { do: 'say', text: 'One litre holds 2 moles. Each dot here is one mole.' },
      { do: 'beaker', id: 'b2', x: 560, y: 380, litres: 0.5, perLitre: 2, label: '0.5 L of 2 M' },
      { do: 'say', text: 'Half a litre of the same solution holds half as much: 1 mole.' },
      { do: 'clear' },
      { do: 'table', x: 180, y: 150, rows: [['Earlier', 'y = k × x'], ['Now', 'n = M × V'], ['The constant k', 'M, moles per litre']] },
      { do: 'say', text: 'n equals M times V is the same shape as y equals k times x. More litres, more moles. Multiply, never divide.' }
    ],
    ask: { q: '1 L of a 3 M solution holds…', options: ['3 mol', '0.33 mol', '1 mol'], correct: '3 mol' }
  },
  p11a: {
    title: 'Velocity is a slope',
    visual: [
      { do: 'say', text: 'This graph shows position against time.' },
      { do: 'graph', id: 'g', x: 170, y: 90, w: 520, h: 340, xMax: 4, yMax: 20, xLabel: 'time (s)', yLabel: 'position (m)', points: [[0, 0], [4, 20]] },
      { do: 'say', text: 'Pick two points. The run is the change in time: 4 seconds.' },
      { do: 'riseRun', graph: 'g', from: [0, 0], to: [4, 20], rise: '20 m', run: '4 s' },
      { do: 'say', text: 'The rise is the change in position: 20 metres. Velocity is rise divided by run: 20 divided by 4, which is 5 metres per second.' },
      { do: 'say', text: 'Read the steepness, not the end point. The end point only tells you where you are.' }
    ],
    ask: { q: 'A steeper position–time line means…', options: ['moving faster', 'further away', 'standing still'], correct: 'moving faster' }
  },
  m11: {
    title: 'Slope is rise over run',
    visual: [
      { do: 'say', text: 'Here is the line through 1 comma 2 and 3 comma 8.' },
      { do: 'graph', id: 'g', x: 170, y: 90, w: 520, h: 340, xMax: 4, yMax: 10, xLabel: 'x', yLabel: 'y', points: [[1, 2], [3, 8]] },
      { do: 'riseRun', graph: 'g', from: [1, 2], to: [3, 8], rise: '6', run: '2' },
      { do: 'say', text: 'From x equals 1 to x equals 3, the line climbs from 2 to 8. That is 6 up for 2 across.' },
      { do: 'say', text: 'Slope is rise over run. The change in y goes on top: 6 divided by 2 is 3.' }
    ],
    ask: { q: 'A line goes 8 up for every 2 across. Its slope is…', options: ['4', '1/4', '8'], correct: '4' }
  },
  'concept-direct-proportion': {
    title: 'Direct proportion: y = k × x',
    visual: [
      { do: 'say', text: 'Direct proportion means one quantity is a fixed multiple of another.' },
      { do: 'actor', id: 'a1', kind: 'apple', x: 260, y: 220, size: 70, from: 'top' },
      { do: 'actor', id: 'c1', kind: 'coin', x: 380, y: 220, size: 60, from: 'top' },
      { do: 'actor', id: 'c2', kind: 'coin', x: 450, y: 220, size: 60, from: 'top' },
      { do: 'say', text: 'If one apple costs 2 coins, then 3 apples cost 6 coins. The constant is 2.' },
      { do: 'clear' },
      { do: 'table', x: 150, y: 140, rows: [['Maths', 'y = k × x'], ['Physics', 'F = m × a, V = I × R'], ['Chemistry', 'n = M × V']] },
      { do: 'say', text: 'The same idea appears in Physics and Chemistry. Only the names and the units change.' }
    ],
    ask: { q: 'In y = k × x, if x doubles, y…', options: ['doubles', 'halves', 'stays the same'], correct: 'doubles' }
  },
  'concept-slope': {
    title: 'Slope: how fast one thing changes',
    visual: [
      { do: 'graph', id: 'g', x: 170, y: 90, w: 520, h: 340, xMax: 5, yMax: 10, xLabel: 'x', yLabel: 'y', points: [[0, 0], [5, 10]] },
      { do: 'riseRun', graph: 'g', from: [1, 2], to: [4, 8], rise: '6', run: '3' },
      { do: 'say', text: 'Slope is rise over run. Here, 6 up for 3 across, so the slope is 2.' },
      { do: 'say', text: 'In Physics the same slope is a velocity. In Chemistry it is a rate of reaction.' }
    ],
    ask: { q: 'Rise 10, run 5. Slope?', options: ['2', '50', '1/2'], correct: '2' }
  },
  'concept-ratio': {
    title: 'Ratio: equal parts of a whole',
    visual: [
      { do: 'bars', id: 'r', x: 160, y: 200, w: 640, h: 90, parts: [3, 1], labels: ['3 parts', '1 part'], colors: ['#8FA8FF', '#3B4A80'] },
      { do: 'say', text: 'A ratio of 3 to 1 splits the whole into 4 equal parts.' },
      { do: 'say', text: 'In Chemistry it is the moles in a balanced equation. In Physics it is force ratios. In Maths it is a probability.' }
    ],
    ask: { q: 'A 2 : 3 ratio has how many equal parts?', options: ['5', '6', '1'], correct: '5' }
  },
  'cluster-proportion': {
    title: 'One idea, three subjects',
    visual: [
      { do: 'hub', core: 'y = k × x', members: [
        { label: 'Maths', formula: 'y = m × x', note: 'k is the slope', color: '#8FA8FF' },
        { label: 'Physics', formula: 'F = m × a', note: 'k is the mass', color: '#FF9A3D' },
        { label: 'Chemistry', formula: 'n = M × V', note: 'k is the molarity', color: '#FF5FD2' }
      ] },
      { do: 'say', text: 'Straight lines, laws of motion and molarity are all the same idea: y equals k times x.' },
      { do: 'say', text: 'In Maths, k is the slope. A line with slope 5 at x equals 2 gives y equals 10.' },
      { do: 'say', text: 'In Physics, k is the mass. Push a 5 kilogram trolley at 2 metres per second squared and it takes 10 newtons.' },
      { do: 'say', text: 'In Chemistry, k is the molarity. 2 litres of a 5 molar solution hold 10 moles.' },
      { do: 'say', text: 'Five times two is ten every time. Learn it once, and use it in three subjects.' }
    ],
    ask: { q: 'In F = m × a, which letter plays the part of k?', options: ['m', 'F', 'a'], correct: 'm' }
  },
  p10e: {
    title: 'Voltage, current and resistance',
    visual: [
      { do: 'say', text: 'A resistor is like a narrow section of pipe. Current is the water flow.' },
      { do: 'actor', id: 'res', kind: 'block', x: 400, y: 320, size: 100, label: '10 Ω' },
      { do: 'arrow', id: 'cur', x1: 150, y1: 320, x2: 320, y2: 320, color: '#4DE8FF', label: '2 A' },
      { do: 'say', text: 'Push 2 amps of current through 10 ohms of resistance.' },
      { do: 'eq', x: 300, y: 180, text: 'V = I × R = 2 × 10 = 20 V', size: 24 },
      { do: 'say', text: 'V equals I times R. Two times ten is twenty volts.' },
      { do: 'clear' },
      { do: 'table', x: 180, y: 150, rows: [['Earlier', 'y = k × x'], ['Now', 'V = I × R'], ['The constant k', 'R, resistance in ohms']] },
      { do: 'say', text: 'V equals I times R is the same pattern as y equals k times x. The resistance R is the constant.' }
    ],
    ask: { q: 'Same current, but the resistance doubles. The voltage…', options: ['doubles', 'halves', 'stays the same'], correct: 'doubles' }
  },
  p9w: {
    title: 'Work equals force times distance',
    visual: [
      { do: 'say', text: 'Imagine pushing a heavy box across a room.' },
      { do: 'actor', id: 'box', kind: 'block', x: 200, y: 340, size: 100, label: 'box' },
      { do: 'arrow', id: 'f', x1: 80, y1: 340, x2: 170, y2: 340, color: '#FF9A3D', label: '50 N' },
      { do: 'say', text: 'You push with 50 newtons of force.' },
      { do: 'move', id: 'box', x: 700, y: 340, ms: 2000, ease: 'linear' },
      { do: 'bars', x: 160, y: 180, items: [{ label: '4 m', value: 4, max: 10, color: '#3DDC97' }] },
      { do: 'say', text: 'The box moves 4 metres.' },
      { do: 'eq', x: 250, y: 120, text: 'W = F × d = 50 × 4 = 200 J', size: 24 },
      { do: 'say', text: 'Work equals force times distance. 50 times 4 is 200 joules of energy transferred.' },
      { do: 'clear' },
      { do: 'table', x: 180, y: 150, rows: [['Pattern', 'y = k × x'], ['Here', 'W = F × d'], ['The constant', 'F, the force']] },
      { do: 'say', text: 'Push harder or push further, and you do more work. Same direct proportion pattern.' }
    ],
    ask: { q: 'Same force, but double the distance. The work done…', options: ['doubles', 'halves', 'stays the same'], correct: 'doubles' }
  },
  m8r: {
    title: 'Solving linear equations by balancing',
    visual: [
      { do: 'say', text: 'An equation is a balance. Both sides must stay equal.' },
      { do: 'eq', x: 300, y: 160, text: '3x + 5 = 20', size: 28 },
      { do: 'say', text: 'Three x plus five equals twenty. We want x alone.' },
      { do: 'eq', x: 250, y: 240, text: '3x + 5 − 5 = 20 − 5', size: 22 },
      { do: 'say', text: 'Subtract 5 from both sides to undo the plus 5.' },
      { do: 'eq', x: 300, y: 310, text: '3x = 15', size: 28 },
      { do: 'say', text: 'Three x equals fifteen.' },
      { do: 'eq', x: 280, y: 380, text: 'x = 15 ÷ 3 = 5', size: 24 },
      { do: 'say', text: 'Divide both sides by 3. x equals 5.' },
      { do: 'clear' },
      { do: 'table', x: 160, y: 160, rows: [['Maths', '3x + 5 = 20 → x = 5'], ['Physics', 'F = m × a → a = F ÷ m'], ['Same idea', 'undo the operation on both sides']] },
      { do: 'say', text: 'Rearranging a science formula is the same skill. What you do to one side, you do to the other.' }
    ],
    ask: { q: 'Solve 2x + 4 = 12. x equals…', options: ['4', '8', '6'], correct: '4' }
  },
  m9p: {
    title: 'Probability as a ratio',
    visual: [
      { do: 'say', text: 'A bag has 3 red marbles and 7 blue marbles.' },
      { do: 'actor', id: 'r1', kind: 'ball', x: 250, y: 300, size: 40, color: '#FF5C7A', label: 'R' },
      { do: 'actor', id: 'r2', kind: 'ball', x: 310, y: 300, size: 40, color: '#FF5C7A', label: 'R' },
      { do: 'actor', id: 'r3', kind: 'ball', x: 370, y: 300, size: 40, color: '#FF5C7A', label: 'R' },
      { do: 'actor', id: 'b1', kind: 'ball', x: 450, y: 300, size: 40, color: '#8FA8FF', label: 'B' },
      { do: 'actor', id: 'b2', kind: 'ball', x: 510, y: 300, size: 40, color: '#8FA8FF', label: 'B' },
      { do: 'say', text: 'Three red out of ten total. The probability of red is three tenths.' },
      { do: 'eq', x: 250, y: 180, text: 'P(red) = 3 ÷ 10 = 3/10', size: 24 },
      { do: 'say', text: 'Favourable outcomes on top, total outcomes on the bottom.' },
      { do: 'clear' },
      { do: 'table', x: 160, y: 160, rows: [['Maths', 'P = favourable ÷ total'], ['Chemistry', 'mole ratio 2:1 → fraction = 2/3'], ['Same idea', 'part over whole, as a fraction']] },
      { do: 'say', text: 'Probability and chemical ratios are the same fraction idea. Part over whole.' }
    ],
    ask: { q: '5 red and 15 blue. P(red) = …', options: ['5/20', '5/15', '15/20'], correct: '5/20' }
  }
};
