(function () {
  const rows = [
    [6, 'Mathematics', 'maths', 'Ratio and Proportion', 'a : b', ['ratio', 'direct-proportion']],
    [6, 'Mathematics', 'maths', 'Algebra', 'use of letters', ['rearranging']],
    [6, 'Science', 'physics', 'Motion and Measurement of Distances', 'SI units', ['units']],
    [7, 'Mathematics', 'maths', 'Simple Equations', 'LHS = RHS', ['rearranging', 'balance']],
    [7, 'Mathematics', 'maths', 'Comparing Quantities', 'percentages', ['percentage', 'ratio']],
    [7, 'Science', 'physics', 'Motion and Time', 'speed = distance ÷ time', ['linear-graphs', 'slope-rate']],
    [8, 'Mathematics', 'maths', 'Linear Equations in One Variable', 'solve for x', ['rearranging', 'balance'], 'm8r'],
    [8, 'Mathematics', 'maths', 'Direct and Inverse Proportions', 'y = k × x', ['direct-proportion', 'inverse-proportion']],
    [8, 'Mathematics', 'maths', 'Exponents and Powers', 'a × 10ⁿ', ['scientific-notation']],
    [8, 'Science', 'physics', 'Force and Pressure', 'push or pull', ['newton-laws']],
    [9, 'Mathematics', 'maths', 'Linear Equations in Two Variables', 'y = mx + c', ['linear-graphs', 'slope-rate']],
    [9, 'Mathematics', 'maths', 'Probability', 'favourable ÷ total', ['probability', 'ratio'], 'm9p'],
    [9, 'Science', 'physics', 'Motion', 'distance–time graphs', ['linear-graphs', 'slope-rate', 'area-under-graph']],
    [9, 'Science', 'physics', 'Force and Laws of Motion', 'F = m × a', ['direct-proportion', 'newton-laws']],
    [9, 'Science', 'physics', 'Work and Energy', 'W = F × s', ['energy-conservation', 'direct-proportion'], 'p9w'],
    [9, 'Science', 'chemistry', 'Atoms and Molecules', 'the mole', ['mole', 'ratio', 'scientific-notation']],
    [10, 'Mathematics', 'maths', 'Pair of Linear Equations in Two Variables', 'two lines', ['linear-graphs', 'rearranging']],
    [10, 'Mathematics', 'maths', 'Quadratic Equations', 'ax² + bx + c = 0', ['rearranging']],
    [10, 'Mathematics', 'maths', 'Probability', 'favourable ÷ total', ['probability', 'ratio']],
    [10, 'Science', 'physics', 'Electricity', 'V = I × R', ['direct-proportion', 'rearranging'], 'p10e'],
    [10, 'Science', 'chemistry', 'Chemical Reactions and Equations', 'balancing', ['balance']],
    [11, 'Mathematics', 'maths', 'Straight Lines', 'slope m', ['slope-rate', 'linear-graphs', 'direct-proportion'], 'm11'],
    [11, 'Mathematics', 'maths', 'Probability', 'P(E)', ['probability', 'ratio']],
    [11, 'Physics', 'physics', 'Motion in a Straight Line', 'v = Δx ÷ Δt', ['slope-rate', 'linear-graphs', 'area-under-graph'], 'p11a'],
    [11, 'Physics', 'physics', 'Laws of Motion', 'F = m × a, as vectors', ['direct-proportion', 'newton-laws'], 'p11b'],
    [11, 'Physics', 'physics', 'Work, Energy and Power', 'W = F × s', ['energy-conservation', 'area-under-graph']],
    [11, 'Physics', 'physics', 'Kinetic Theory', 'P × V = constant', ['inverse-proportion']],
    [11, 'Chemistry', 'chemistry', 'Some Basic Concepts of Chemistry', 'n = M × V', ['mole', 'concentration', 'direct-proportion'], 'c11'],
    [11, 'Chemistry', 'chemistry', 'Redox Reactions', 'balancing electrons', ['balance']],
    [12, 'Mathematics', 'maths', 'Application of Derivatives', 'dy ÷ dx', ['slope-rate']],
    [12, 'Mathematics', 'maths', 'Integrals', 'area under a curve', ['area-under-graph']],
    [12, 'Physics', 'physics', 'Current Electricity', 'V = I × R', ['direct-proportion', 'rearranging']],
    [12, 'Physics', 'physics', 'Nuclei', 'radioactive decay', ['exponential']],
    [12, 'Chemistry', 'chemistry', 'Solutions', 'molarity, molality', ['concentration', 'mole']],
    [12, 'Chemistry', 'chemistry', 'Chemical Kinetics', 'rate = Δ[R] ÷ Δt', ['slope-rate', 'exponential']],
  ];
  window.BL_SYLLABUS = window.BL_SYLLABUS || {};
  window.BL_SYLLABUS.CBSE = {
    board: 'CBSE',
    source: 'Sample rows from NCERT chapter names. Replace with the official syllabus using scripts/build-syllabus.js.',
    isSample: true,
    rows: rows.map(([cls, subject, strand, chapter, f, concepts, journey]) => ({
      id: `cbse-${cls}-${strand}-${chapter.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`,
      board: 'CBSE', cls, subject, strand, chapter, f, concepts, journey: journey || null
    }))
  };
})();
