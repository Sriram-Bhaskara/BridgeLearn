(function () {
  const rows = [
    [6, 'Mathematics', 'maths', 'Ratio', 'a : b', ['ratio']],
    [7, 'Mathematics', 'maths', 'Ratio and Proportion', 'a : b = c : d', ['ratio', 'direct-proportion']],
    [7, 'Mathematics', 'maths', 'Percent and Percentage', 'part ÷ whole × 100', ['percentage']],
    [8, 'Mathematics', 'maths', 'Direct and Inverse Variations', 'y = k × x', ['direct-proportion', 'inverse-proportion']],
    [8, 'Mathematics', 'maths', 'Linear Equations in One Variable', 'solve for x', ['rearranging', 'balance']],
    [8, 'Physics', 'physics', 'Force and Pressure', 'push or pull', ['newton-laws']],
    [8, 'Biology', 'biology', 'Transportation in Plants and Animals', 'osmosis', ['concentration']],
    [9, 'Mathematics', 'maths', 'Coordinate Geometry', 'plotting y = mx + c', ['linear-graphs', 'slope-rate']],
    [9, 'Physics', 'physics', 'Motion in One Dimension', 'distance–time graphs', ['linear-graphs', 'slope-rate', 'area-under-graph']],
    [9, 'Physics', 'physics', 'Laws of Motion', 'F = m × a', ['direct-proportion', 'newton-laws'], 'p11b'],
    [9, 'Chemistry', 'chemistry', 'The Language of Chemistry', 'balancing', ['balance']],
    [9, 'Chemistry', 'chemistry', 'Study of Gas Laws', 'P × V = k', ['inverse-proportion', 'direct-proportion']],
    [9, 'Biology', 'biology', 'Cell: The Unit of Life', 'cell parts', ['cell']],
    [10, 'Mathematics', 'maths', 'Ratio and Proportion', 'a : b = c : d', ['ratio', 'direct-proportion']],
    [10, 'Mathematics', 'maths', 'Equation of a Line', 'slope m', ['slope-rate', 'linear-graphs'], 'm11'],
    [10, 'Mathematics', 'maths', 'Probability', 'favourable ÷ total', ['probability', 'ratio']],
    [10, 'Physics', 'physics', 'Current Electricity', 'V = I × R', ['direct-proportion', 'rearranging']],
    [10, 'Physics', 'physics', 'Work, Energy and Power', 'W = F × s', ['energy-conservation']],
    [10, 'Chemistry', 'chemistry', 'Mole Concept and Stoichiometry', 'moles and ratios', ['mole', 'ratio', 'concentration']],
    [10, 'Biology', 'biology', 'Genetics', '3 : 1 ratio', ['ratio', 'probability'], 'b10'],
    [10, 'Biology', 'biology', 'Photosynthesis', '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂', ['photosynthesis-respiration', 'balance']],
    [11, 'Mathematics', 'maths', 'Straight Lines', 'slope m', ['slope-rate', 'linear-graphs', 'direct-proportion'], 'm11'],
    [11, 'Physics', 'physics', 'Motion in One Dimension', 'v = Δx ÷ Δt', ['slope-rate', 'linear-graphs'], 'p11a'],
    [11, 'Physics', 'physics', 'Laws of Motion', 'F = m × a, as vectors', ['direct-proportion', 'newton-laws'], 'p11b'],
    [11, 'Chemistry', 'chemistry', 'Some Basic Concepts of Chemistry', 'n = M × V', ['mole', 'concentration', 'direct-proportion'], 'c11'],
    [12, 'Chemistry', 'chemistry', 'Chemical Kinetics', 'rate = Δ[R] ÷ Δt', ['slope-rate', 'exponential']],
    [12, 'Biology', 'biology', 'Genetics and Inheritance', '9 : 3 : 3 : 1', ['ratio', 'probability']]
  ];
  window.BL_SYLLABUS = window.BL_SYLLABUS || {};
  window.BL_SYLLABUS.ICSE = {
    board: 'ICSE',
    source: 'Sample rows (ICSE for Classes 6–10, ISC for 11–12). Replace with the official syllabus using scripts/build-syllabus.js.',
    isSample: true,
    rows: rows.map(([cls, subject, strand, chapter, f, concepts, journey]) => ({
      id: `icse-${cls}-${strand}-${chapter.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`,
      board: 'ICSE', cls, subject, strand, chapter, f, concepts, journey: journey || null
    }))
  };
})();
