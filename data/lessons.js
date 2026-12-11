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
  b10: {
    title: 'A 3 : 1 ratio means 4 equal parts',
    visual: [
      { do: 'say', text: 'Mendel crossed pea plants and got tall and short plants in the ratio 3 to 1.' },
      { do: 'bars', id: 'r', x: 160, y: 200, w: 640, h: 90, parts: [3, 1], labels: ['tall', 'short'], colors: ['#3DDC97', '#1E6E4C'] },
      { do: 'say', text: 'Three plus one makes four equal parts. Three parts are tall. One part is short.' },
      { do: 'say', text: 'With 400 plants, each part is 400 divided by 4, which is 100 plants.' },
      { do: 'bars', id: 'r2', x: 160, y: 340, w: 640, h: 70, parts: [3, 1], labels: ['300 tall', '100 short'], colors: ['#3DDC97', '#1E6E4C'] },
      { do: 'say', text: 'So 300 tall plants and 100 short plants. Short is the recessive trait: it is the 1 part.' }
    ],
    ask: { q: '80 plants in a 3 : 1 ratio. How many in the smaller group?', options: ['20', '60', '27'], correct: '20' }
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
      { do: 'say', text: 'In Biology it is tall to short plants. In Chemistry it is the moles in a balanced equation. In Maths it is a probability.' }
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
  }
};
