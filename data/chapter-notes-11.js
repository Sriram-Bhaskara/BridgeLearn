window.BL_CHAPTER_NOTES = window.BL_CHAPTER_NOTES || {};
(() => {
  const put = (id, o) => { window.BL_CHAPTER_NOTES['cbse-11-' + id] = o; };

  put('maths-sets', {
    a: 'A set is a well-defined collection of objects. This chapter gives the language used in every later topic: functions, probability and relations.',
    t: ['Roster and set-builder form', 'Empty, finite and infinite sets', 'Subsets and power set', 'Universal set and Venn diagrams', 'Union, intersection, difference, complement', 'Counting with n(A ∪ B)'],
    k: [['Subset', 'A ⊆ B means every element of A is also in B.'], ['Power set', 'P(A) is the set of all subsets of A. If n(A) = m, then n(P(A)) = 2ᵐ.'], ['Complement', 'A′ is everything in the universal set U that is not in A.']],
    f: [['n(A ∪ B) = n(A) + n(B) − n(A ∩ B)', 'Subtract the overlap once, because it was counted twice.'], ['(A ∪ B)′ = A′ ∩ B′', 'De Morgan’s law: the complement of a union is the intersection of complements.'], ['n(P(A)) = 2ⁿ', 'Each of the n elements is either in or out of a subset.']],
    m: ['Writing {∅} for the empty set. {∅} has one element; ∅ has none.', 'Forgetting to subtract n(A ∩ B) when counting a union.'],
    x: ['In a class of 40, 25 play cricket, 20 play football and 10 play both. How many play at least one?', '35', ['n(C ∪ F) = n(C) + n(F) − n(C ∩ F)', '= 25 + 20 − 10 = 35']]
  });
  put('maths-relations-and-functions', {
    a: 'Ordered pairs and Cartesian products build relations. A function is a special relation where every input has exactly one output.',
    t: ['Ordered pairs and A × B', 'Relations, domain, codomain, range', 'Functions as special relations', 'Identity, constant, polynomial, modulus, signum, greatest integer functions', 'Algebra of functions'],
    k: [['Cartesian product', 'A × B is the set of all ordered pairs (a, b) with a ∈ A, b ∈ B.'], ['Function', 'A relation from A to B in which each element of A has exactly one image.'], ['Range', 'The set of outputs actually reached, a subset of the codomain.']],
    f: [['n(A × B) = n(A) × n(B)', 'Every element of A pairs with every element of B.'], ['Number of relations = 2^(pq)', 'p = n(A), q = n(B). Each pair is in or out.'], ['|x| = x if x ≥ 0, −x if x < 0', 'Modulus function: distance from zero.']],
    m: ['Thinking (a, b) = (b, a). Order matters in ordered pairs.', 'Using the codomain as the range.'],
    x: ['If A = {1, 2} and B = {3, 4, 5}, how many relations are there from A to B?', '64', ['n(A × B) = 2 × 3 = 6', 'Relations = 2⁶ = 64']]
  });
  put('maths-trigonometric-functions', {
    a: 'Angles are measured in radians and trigonometric ratios become functions of any real angle, with graphs, signs in each quadrant and identities.',
    t: ['Degree and radian measure', 'Trig functions of any angle', 'Signs in the four quadrants (ASTC)', 'Graphs and periods', 'Compound angles: sin(A ± B), cos(A ± B)', 'Double and triple angle formulas'],
    k: [['Radian', 'The angle subtended at the centre by an arc equal to the radius. π rad = 180°.'], ['Period', 'The smallest interval after which a function repeats. sin and cos: 2π; tan: π.'], ['ASTC', 'All positive in Q1, Sin in Q2, Tan in Q3, Cos in Q4.']],
    f: [['l = r θ', 'Arc length = radius × angle in radians.'], ['sin²x + cos²x = 1', 'The Pythagorean identity.'], ['sin(A + B) = sin A cos B + cos A sin B', 'Compound angle; also cos(A + B) = cos A cos B − sin A sin B.']],
    m: ['Using degrees in l = rθ. θ must be in radians.', 'Writing sin(A + B) = sin A + sin B.'],
    x: ['Find sin 75°.', '(√6 + √2) ÷ 4', ['sin 75° = sin(45° + 30°) = sin45 cos30 + cos45 sin30', '= (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4']]
  });
  put('maths-complex-numbers-and-quadratic-equations', {
    a: 'Introduces i = √−1 so every quadratic equation has roots. Complex numbers are added, multiplied, conjugated and plotted on the Argand plane.',
    t: ['The imaginary unit i', 'Algebra of complex numbers', 'Modulus and conjugate', 'Argand plane and polar form', 'Quadratics with negative discriminant'],
    k: [['Complex number', 'z = a + ib, where a is the real part and b the imaginary part.'], ['Conjugate', 'z̄ = a − ib. z × z̄ = a² + b².'], ['Modulus', '|z| = √(a² + b²), the distance of z from the origin.']],
    f: [['i² = −1', 'Powers of i repeat in fours: i, −1, −i, 1.'], ['x = (−b ± √(b² − 4ac)) ÷ 2a', 'If b² − 4ac < 0, the roots are complex conjugates.'], ['1/z = z̄ ÷ |z|²', 'Divide by multiplying top and bottom by the conjugate.']],
    m: ['Writing √−4 × √−9 = √36 = 6. The correct value is 2i × 3i = −6.', 'Forgetting that i² = −1 when expanding.'],
    x: ['Solve x² + x + 1 = 0.', 'x = (−1 ± i√3) ÷ 2', ['D = 1 − 4 = −3', 'x = (−1 ± √−3)/2 = (−1 ± i√3)/2']]
  });
  put('maths-linear-inequalities', {
    a: 'Solving inequalities in one variable and showing their solutions on a number line, then graphing inequalities in two variables as half-planes.',
    t: ['Rules for solving inequalities', 'Solutions on the number line', 'Interval notation', 'Graph of an inequality in two variables', 'Systems of inequalities'],
    k: [['Half-plane', 'The region on one side of a line ax + by = c.'], ['Strict inequality', '< or >: the boundary is not included (dotted line, open circle).'], ['Solution set', 'All values that make the inequality true.']],
    f: [['If a < b and k < 0, then ka > kb', 'Multiplying or dividing by a negative number flips the sign.'], ['a < x < b ⇒ x ∈ (a, b)', 'Open interval; use [ ] when ends are included.'], ['Test point (0, 0)', 'Substitute to decide which side of the line to shade.']],
    m: ['Not flipping the sign after dividing by a negative number.', 'Drawing a solid line for a strict inequality.'],
    x: ['Solve −3x + 5 > 11.', 'x < −2', ['−3x > 6', 'Divide by −3 and flip: x < −2']]
  });
  put('maths-permutations-and-combinations', {
    a: 'Counting without listing. Permutations count arrangements where order matters; combinations count selections where it does not.',
    t: ['Fundamental principle of counting', 'Factorial notation', 'Permutations nPr', 'Permutations with repeated objects', 'Combinations nCr and its properties'],
    k: [['Permutation', 'An ordered arrangement of r objects from n.'], ['Combination', 'An unordered selection of r objects from n.'], ['Factorial', 'n! = n × (n − 1) × … × 1, and 0! = 1.']],
    f: [['nPr = n! ÷ (n − r)!', 'Order matters.'], ['nCr = n! ÷ (r! (n − r)!)', 'Order does not matter. nCr = nPr ÷ r!.'], ['n! ÷ (p! q! …)', 'Arrangements when some objects repeat p, q, … times.']],
    m: ['Using nPr for a committee (order does not matter, so use nCr).', 'Forgetting to divide by repeats, as in the letters of BANANA.'],
    x: ['How many ways can a committee of 3 be chosen from 7 people?', '35', ['Order does not matter: 7C3', '= 7! ÷ (3! × 4!) = 35']]
  });
  put('maths-binomial-theorem', {
    a: 'Expands (a + b)ⁿ for any positive integer n using binomial coefficients and Pascal’s triangle, and finds any particular term.',
    t: ['Pascal’s triangle', 'Binomial theorem for positive integer n', 'General term', 'Middle term', 'Sum of coefficients'],
    k: [['Binomial coefficient', 'nCr, the number in row n, position r of Pascal’s triangle.'], ['General term', 'T(r+1) = nCr aⁿ⁻ʳ bʳ.'], ['Middle term', 'If n is even there is one middle term, T(n/2 + 1).']],
    f: [['(a + b)ⁿ = Σ nCr aⁿ⁻ʳ bʳ', 'There are n + 1 terms.'], ['T(r+1) = nCr aⁿ⁻ʳ bʳ', 'Counting starts at r = 0.'], ['Σ nCr = 2ⁿ', 'Put a = b = 1.']],
    m: ['Calling nCr aⁿ⁻ʳ bʳ the r-th term. It is the (r + 1)-th.', 'Losing the sign when b is negative, as in (x − 2)⁵.'],
    x: ['Find the coefficient of x³ in (1 + x)⁵.', '10', ['T(r+1) = 5Cr xʳ, so r = 3', '5C3 = 10']]
  });
  put('maths-sequence-and-series', {
    a: 'Patterns of numbers. Arithmetic progressions add a fixed difference, geometric progressions multiply by a fixed ratio, and the AM–GM inequality links them.',
    t: ['Sequences and series', 'Arithmetic progression (AP)', 'Geometric progression (GP)', 'Sum of n terms of a GP', 'Infinite GP', 'AM and GM, AM ≥ GM'],
    k: [['Common ratio', 'r = each term ÷ the term before it, in a GP.'], ['Arithmetic mean', '(a + b) ÷ 2.'], ['Geometric mean', '√(ab) for positive a, b.']],
    f: [['aₙ = a rⁿ⁻¹', 'n-th term of a GP.'], ['Sₙ = a (rⁿ − 1) ÷ (r − 1)', 'Sum of n terms of a GP, r ≠ 1.'], ['S∞ = a ÷ (1 − r)', 'Only when |r| < 1.']],
    m: ['Using S∞ when |r| ≥ 1. The series does not converge.', 'Using rⁿ instead of rⁿ⁻¹ for the n-th term.'],
    x: ['Find the sum to infinity of 8 + 4 + 2 + …', '16', ['a = 8, r = ½', 'S∞ = 8 ÷ (1 − ½) = 16']]
  });
  put('maths-straight-lines', {
    a: 'The slope of a line and the different equations of a line: point–slope, slope–intercept, intercept and normal forms, plus distances.',
    t: ['Slope of a line', 'Parallel and perpendicular lines', 'Angle between two lines', 'Forms of the equation of a line', 'Distance of a point from a line', 'Distance between parallel lines'],
    k: [['Slope', 'm = tan θ = (y₂ − y₁) ÷ (x₂ − x₁).'], ['Perpendicular lines', 'm₁ × m₂ = −1.'], ['Intercept', 'Where the line crosses an axis.']],
    f: [['y − y₁ = m (x − x₁)', 'Point–slope form.'], ['y = mx + c', 'Slope–intercept form; c is the y-intercept.'], ['d = |ax₁ + by₁ + c| ÷ √(a² + b²)', 'Distance of (x₁, y₁) from ax + by + c = 0.']],
    m: ['Swapping rise and run when finding the slope.', 'Forgetting the modulus in the distance formula.'],
    x: ['Find the line through (2, 3) with slope 4.', 'y = 4x − 5', ['y − 3 = 4(x − 2)', 'y = 4x − 5']]
  });
  put('maths-conic-sections', {
    a: 'Curves cut from a double cone: circle, parabola, ellipse and hyperbola, in their standard forms with foci, axes and eccentricity.',
    t: ['Sections of a cone', 'Circle', 'Parabola y² = 4ax and its focus, directrix, latus rectum', 'Ellipse', 'Hyperbola', 'Eccentricity'],
    k: [['Focus', 'A fixed point used to define the conic.'], ['Eccentricity', 'e = distance to focus ÷ distance to directrix. Ellipse e < 1, parabola e = 1, hyperbola e > 1.'], ['Latus rectum', 'The chord through the focus perpendicular to the axis.']],
    f: [['(x − h)² + (y − k)² = r²', 'Circle with centre (h, k), radius r.'], ['y² = 4ax', 'Parabola: focus (a, 0), directrix x = −a, latus rectum 4a.'], ['x²/a² + y²/b² = 1, c² = a² − b²', 'Ellipse (a > b); for a hyperbola x²/a² − y²/b² = 1, c² = a² + b².']],
    m: ['Using c² = a² − b² for a hyperbola. It is c² = a² + b².', 'Reading a from y² = 8x as 8. Here 4a = 8, so a = 2.'],
    x: ['Find the focus of y² = 12x.', '(3, 0)', ['4a = 12, so a = 3', 'Focus (a, 0) = (3, 0)']]
  });
  put('maths-introduction-to-3d-geometry', {
    a: 'Extends coordinates to three axes: octants, the distance between two points in space, and the section formula.',
    t: ['Axes and coordinate planes', 'Octants', 'Coordinates of a point in space', 'Distance formula', 'Section formula'],
    k: [['Octant', 'One of the eight regions the three coordinate planes divide space into.'], ['Coordinate plane', 'The XY, YZ and ZX planes.'], ['Origin', '(0, 0, 0).']],
    f: [['d = √((x₂−x₁)² + (y₂−y₁)² + (z₂−z₁)²)', 'Distance between two points in space.'], ['((mx₂ + nx₁)/(m + n), …)', 'Point dividing the join in ratio m : n internally.'], ['((x₁+x₂)/2, (y₁+y₂)/2, (z₁+z₂)/2)', 'Midpoint.']],
    m: ['Dropping the z-term in the distance formula.', 'Mixing up the order of m and n in the section formula.'],
    x: ['Find the distance between (1, 2, 3) and (4, 6, 3).', '5', ['Differences: 3, 4, 0', 'd = √(9 + 16 + 0) = 5']]
  });
  put('maths-limits-and-derivatives', {
    a: 'The limit describes what a function approaches. The derivative is the limit of the slope of a chord, giving the instantaneous rate of change.',
    t: ['Intuitive idea of a limit', 'Algebra of limits', 'Standard limits', 'Derivative from first principles', 'Derivatives of polynomials and trig functions', 'Product and quotient rules'],
    k: [['Limit', 'The value f(x) approaches as x approaches a.'], ['Derivative', 'f′(x) = lim h→0 [f(x + h) − f(x)] ÷ h.'], ['Rate of change', 'How fast one quantity changes per unit change of another.']],
    f: [['lim x→a (xⁿ − aⁿ)/(x − a) = n aⁿ⁻¹', 'Standard limit.'], ['lim x→0 sin x / x = 1', 'x in radians.'], ['d/dx (xⁿ) = n xⁿ⁻¹', 'Power rule; (uv)′ = u′v + uv′.']],
    m: ['Writing (uv)′ = u′v′.', 'Using degrees in lim sin x / x.'],
    x: ['Differentiate x³ + 2x.', '3x² + 2', ['d/dx x³ = 3x²', 'd/dx 2x = 2, so f′ = 3x² + 2']]
  });
  put('maths-statistics', {
    a: 'Measures of spread: range, mean deviation, variance and standard deviation for ungrouped and grouped data.',
    t: ['Measures of dispersion', 'Range', 'Mean deviation about mean and median', 'Variance and standard deviation', 'Grouped frequency data'],
    k: [['Dispersion', 'How spread out the data is around a central value.'], ['Variance', 'The mean of the squared deviations from the mean.'], ['Standard deviation', 'σ = √variance, in the same units as the data.']],
    f: [['M.D. = Σ |xᵢ − x̄| ÷ n', 'Mean deviation about the mean.'], ['σ² = Σ (xᵢ − x̄)² ÷ n', 'Variance.'], ['σ² = Σxᵢ²/n − x̄²', 'Short-cut form.']],
    m: ['Forgetting the square root when asked for standard deviation.', 'Dropping the modulus in mean deviation, which makes the sum zero.'],
    x: ['Find the variance of 2, 4, 6.', '8/3', ['Mean = 4', 'σ² = (4 + 0 + 4) ÷ 3 = 8/3']]
  });
  put('maths-probability', {
    a: 'Probability built on random experiments, sample spaces and events, with the axioms and the addition rule.',
    t: ['Random experiments and outcomes', 'Sample space', 'Types of events', 'Axiomatic probability', 'P(A or B)', 'Complementary events'],
    k: [['Sample space', 'The set of all possible outcomes.'], ['Mutually exclusive', 'Events that cannot happen together: A ∩ B = ∅.'], ['Complement', 'A′, the event that A does not happen.']],
    f: [['P(A) = n(A) ÷ n(S)', 'For equally likely outcomes.'], ['P(A ∪ B) = P(A) + P(B) − P(A ∩ B)', 'Addition rule.'], ['P(A′) = 1 − P(A)', 'Complement rule.']],
    m: ['Adding P(A) + P(B) for events that can happen together.', 'Getting a probability above 1. Check that 0 ≤ P ≤ 1.'],
    x: ['Two coins are tossed. Find P(at least one head).', '3/4', ['P(no head) = P(TT) = 1/4', 'P(at least one) = 1 − 1/4 = 3/4']]
  });

  put('physics-units-and-measurements', {
    a: 'SI units, significant figures, errors in measurement and dimensional analysis, the toolkit used in every physics chapter.',
    t: ['SI base units', 'Significant figures and rounding', 'Errors: absolute, relative, percentage', 'Combination of errors', 'Dimensions of physical quantities', 'Dimensional analysis'],
    k: [['Dimensional formula', 'A quantity written in powers of M, L, T. Force: [M L T⁻²].'], ['Significant figures', 'The reliable digits plus the first uncertain one.'], ['Relative error', 'Δa ÷ a, the error compared with the value.']],
    f: [['Z = A × B ⇒ ΔZ/Z = ΔA/A + ΔB/B', 'Relative errors add in products and quotients.'], ['Z = Aⁿ ⇒ ΔZ/Z = n ΔA/A', 'Powers multiply the relative error.'], ['[F] = [M L T⁻²]', 'Check that both sides of an equation have the same dimensions.']],
    m: ['Subtracting errors when dividing. Relative errors always add.', 'Thinking a dimensionally correct formula must be right. Constants like ½ cannot be checked.'],
    x: ['Check v = u + at dimensionally.', 'Correct', ['[v] = [L T⁻¹]', '[at] = [L T⁻²][T] = [L T⁻¹], so every term matches']]
  });
  put('physics-motion-in-a-straight-line', {
    a: 'Describes motion along a line using position, velocity and acceleration, with graphs and the equations of uniformly accelerated motion.',
    t: ['Position, path length, displacement', 'Average and instantaneous velocity', 'Acceleration', 'Position–time and velocity–time graphs', 'Equations of motion', 'Relative velocity in one dimension'],
    k: [['Displacement', 'Change in position, with direction.'], ['Instantaneous velocity', 'v = dx/dt, the slope of the x–t graph.'], ['Acceleration', 'a = dv/dt, the slope of the v–t graph.']],
    f: [['v = u + at', 'Velocity after time t.'], ['s = ut + ½ at²', 'Displacement after time t.'], ['v² = u² + 2as', 'Links speeds and displacement without time.']],
    m: ['Mixing distance and displacement.', 'Using the equations when the acceleration is not constant.'],
    x: ['A car starts from rest and accelerates at 2 m/s² for 5 s. How far does it go?', '25 m', ['s = ut + ½at² = 0 + ½ × 2 × 25', 's = 25 m']]
  });
  put('physics-motion-in-a-plane', {
    a: 'Vectors make two-dimensional motion simple: projectile motion and uniform circular motion are both studied by splitting into components.',
    t: ['Scalars and vectors', 'Vector addition and resolution', 'Motion in a plane with constant acceleration', 'Projectile motion', 'Uniform circular motion'],
    k: [['Resolution', 'Splitting a vector into perpendicular components: A cos θ and A sin θ.'], ['Projectile', 'A body moving under gravity alone after launch.'], ['Centripetal acceleration', 'Acceleration towards the centre in circular motion.']],
    f: [['R = u² sin 2θ ÷ g', 'Horizontal range; maximum at 45°.'], ['H = u² sin²θ ÷ 2g', 'Maximum height.'], ['a = v² ÷ r = ω² r', 'Centripetal acceleration.']],
    m: ['Applying g to the horizontal motion. Horizontal velocity stays constant.', 'Thinking uniform circular motion has zero acceleration.'],
    x: ['A ball is thrown at 20 m/s at 45°. Find its range (g = 10).', '40 m', ['R = u² sin 2θ ÷ g = 400 × sin 90° ÷ 10', 'R = 40 m']]
  });
  put('physics-laws-of-motion', {
    a: 'Newton’s three laws connect force and motion. Momentum, impulse, friction and circular motion dynamics all follow from F = ma.',
    t: ['Inertia and Newton’s first law', 'Momentum and the second law', 'Impulse', 'Third law and action–reaction pairs', 'Conservation of momentum', 'Friction', 'Free-body diagrams', 'Dynamics of circular motion'],
    k: [['Inertia', 'The tendency of a body to resist a change in its state of motion.'], ['Momentum', 'p = mv, a vector.'], ['Impulse', 'J = F Δt = Δp, the change in momentum.']],
    f: [['F = dp/dt = ma', 'Net force = rate of change of momentum. Unit: newton (N).'], ['m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂', 'Momentum is conserved when no external force acts.'], ['f ≤ μN', 'Friction; on a banked road v_max² = rg (μ + tan θ) ÷ (1 − μ tan θ).']],
    m: ['Putting action and reaction on the same body. They act on different bodies.', 'Using the applied force instead of the net force in F = ma.'],
    x: ['A 5 kg body gets a net force of 20 N. Find its acceleration.', '4 m/s²', ['a = F ÷ m', '= 20 ÷ 5 = 4 m/s²']]
  });
  put('physics-work-energy-and-power', {
    a: 'Work transfers energy. The work–energy theorem, kinetic and potential energy, conservation of energy, power and collisions.',
    t: ['Work done by a constant and a variable force', 'Kinetic energy and the work–energy theorem', 'Potential energy of a spring', 'Conservation of mechanical energy', 'Power', 'Elastic and inelastic collisions'],
    k: [['Work', 'W = F·d = Fd cos θ.'], ['Conservative force', 'A force whose work does not depend on the path, like gravity.'], ['Power', 'The rate of doing work, P = W ÷ t.']],
    f: [['W = ΔK', 'Work–energy theorem: net work = change in kinetic energy.'], ['K = ½ mv², U = mgh, U = ½ kx²', 'Kinetic, gravitational and spring potential energy.'], ['P = F v', 'Instantaneous power. Unit: watt (W).']],
    m: ['Ignoring cos θ: a force at right angles to the motion does no work.', 'Assuming kinetic energy is conserved in every collision. Only in elastic ones.'],
    x: ['A 2 kg ball falls from 5 m. Find its speed just before landing (g = 10).', '10 m/s', ['mgh = ½mv²', 'v = √(2gh) = √100 = 10 m/s']]
  });
  put('physics-system-of-particles-and-rotational-motion', {
    a: 'Rotation mirrors linear motion: torque for force, moment of inertia for mass and angular momentum for momentum.',
    t: ['Centre of mass', 'Torque and angular momentum', 'Equilibrium of a rigid body', 'Moment of inertia', 'Parallel and perpendicular axis theorems', 'Rolling motion'],
    k: [['Torque', 'τ = r × F, the turning effect of a force.'], ['Moment of inertia', 'I = Σ mr², resistance to change in rotation.'], ['Angular momentum', 'L = I ω, conserved when net torque is zero.']],
    f: [['τ = I α', 'The rotational form of F = ma.'], ['I = I_cm + M d²', 'Parallel axis theorem.'], ['K = ½ I ω²', 'Rotational kinetic energy; rolling adds ½ M v².']],
    m: ['Using the same I for every axis. I depends on the axis.', 'Forgetting rotational energy in rolling problems.'],
    x: ['A skater with I = 4 kg m² spins at 2 rad/s and pulls in her arms to I = 2 kg m². New ω?', '4 rad/s', ['I₁ω₁ = I₂ω₂', 'ω₂ = 4 × 2 ÷ 2 = 4 rad/s']]
  });
  put('physics-gravitation', {
    a: 'Newton’s law of gravitation explains falling bodies, planetary orbits and satellites, with Kepler’s laws, g and escape speed.',
    t: ['Kepler’s laws', 'Universal law of gravitation', 'Acceleration due to gravity and its variation', 'Gravitational potential energy', 'Escape speed', 'Earth satellites and orbital speed'],
    k: [['G', 'The universal gravitational constant, 6.67 × 10⁻¹¹ N m² kg⁻².'], ['Escape speed', 'The least launch speed needed to leave the planet’s gravity.'], ['Geostationary satellite', 'Orbits with a 24-hour period above the equator.']],
    f: [['F = G m₁ m₂ ÷ r²', 'Inverse-square law.'], ['g = GM ÷ R²', 'Surface gravity; g falls with height and depth.'], ['vₑ = √(2GM/R), v₀ = √(GM/r)', 'Escape speed and orbital speed; vₑ = √2 v₀ near the surface.']],
    m: ['Mixing up G and g.', 'Thinking escape speed depends on the mass of the object.'],
    x: ['If the distance between two masses doubles, what happens to the force?', 'It becomes one quarter', ['F ∝ 1/r²', '(1/2)² = 1/4']]
  });
  put('physics-mechanical-properties-of-solids', {
    a: 'How solids deform under force: stress, strain, Hooke’s law and the elastic moduli.',
    t: ['Elastic behaviour', 'Stress and strain', 'Hooke’s law', 'Stress–strain curve', 'Young’s, bulk and shear modulus', 'Applications of elasticity'],
    k: [['Stress', 'Restoring force per unit area, F ÷ A.'], ['Strain', 'Fractional change in size, such as ΔL ÷ L. It has no unit.'], ['Elastic limit', 'The largest stress after which the body still returns to its shape.']],
    f: [['Stress = k × strain', 'Hooke’s law, within the elastic limit.'], ['Y = (F/A) ÷ (ΔL/L)', 'Young’s modulus. Unit: Pa.'], ['B = −p ÷ (ΔV/V)', 'Bulk modulus; shear modulus G = shear stress ÷ shear strain.']],
    m: ['Giving strain a unit. It is a ratio.', 'Thinking a larger Young’s modulus means more stretchy. It means stiffer.'],
    x: ['A wire 2 m long stretches 1 mm under stress 2 × 10⁸ Pa. Find Y.', '4 × 10¹¹ Pa', ['Strain = 0.001 ÷ 2 = 5 × 10⁻⁴', 'Y = 2 × 10⁸ ÷ 5 × 10⁻⁴ = 4 × 10¹¹ Pa']]
  });
  put('physics-mechanical-properties-of-fluids', {
    a: 'Pressure in fluids, Pascal’s law, Bernoulli’s principle, viscosity and surface tension.',
    t: ['Pressure and Pascal’s law', 'Variation of pressure with depth', 'Streamline flow and continuity', 'Bernoulli’s principle', 'Viscosity and terminal velocity', 'Surface tension and capillarity'],
    k: [['Pascal’s law', 'Pressure applied to an enclosed fluid is transmitted equally in all directions.'], ['Viscosity', 'Internal friction between fluid layers.'], ['Surface tension', 'Force per unit length on the surface of a liquid.']],
    f: [['P = P₀ + ρ g h', 'Pressure at depth h.'], ['A₁v₁ = A₂v₂', 'Equation of continuity.'], ['P + ½ρv² + ρgh = constant', 'Bernoulli’s principle; Stokes’ law F = 6πηrv.']],
    m: ['Thinking pressure depends on the shape of the container. It depends only on depth.', 'Assuming faster flow means higher pressure. Bernoulli says lower.'],
    x: ['Water flows through a pipe whose area halves. What happens to the speed?', 'It doubles', ['A₁v₁ = A₂v₂', 'A₂ = A₁/2, so v₂ = 2v₁']]
  });
  put('physics-thermal-properties-of-matter', {
    a: 'Temperature, thermal expansion, specific heat, calorimetry, change of state and the three ways heat moves.',
    t: ['Temperature scales', 'Thermal expansion', 'Specific heat capacity', 'Calorimetry', 'Change of state and latent heat', 'Conduction, convection, radiation', 'Newton’s law of cooling'],
    k: [['Specific heat', 'Heat needed to raise 1 kg by 1 K.'], ['Latent heat', 'Heat absorbed or released during a change of state at constant temperature.'], ['Thermal conductivity', 'How well a material conducts heat.']],
    f: [['Q = m c ΔT', 'Heat to change temperature.'], ['Q = m L', 'Heat to change state.'], ['ΔL = α L ΔT', 'Linear expansion; β = 2α, γ = 3α.']],
    m: ['Using Q = mcΔT during melting or boiling, when the temperature does not change.', 'Mixing °C and K. A change of 1 °C equals a change of 1 K.'],
    x: ['How much heat raises 2 kg of water by 10 °C? (c = 4200 J/kg K)', '84 000 J', ['Q = mcΔT', '= 2 × 4200 × 10 = 84 000 J']]
  });
  put('physics-thermodynamics', {
    a: 'Heat, work and internal energy. The first law is conservation of energy; the second law sets the limits on heat engines.',
    t: ['Thermal equilibrium and the zeroth law', 'Internal energy, heat and work', 'First law of thermodynamics', 'Isothermal and adiabatic processes', 'Heat engines and refrigerators', 'Second law and the Carnot engine'],
    k: [['Internal energy', 'The total energy of the molecules of a system.'], ['Adiabatic process', 'No heat enters or leaves: Q = 0.'], ['Isothermal process', 'Temperature stays constant: ΔU = 0 for an ideal gas.']],
    f: [['ΔQ = ΔU + ΔW', 'First law: heat in = rise in internal energy + work done by the gas.'], ['W = p ΔV', 'Work at constant pressure.'], ['η = 1 − T₂ ÷ T₁', 'Carnot efficiency, temperatures in kelvin.']],
    m: ['Getting the sign of W wrong. Here W is work done by the gas.', 'Using °C in the Carnot formula instead of K.'],
    x: ['A gas absorbs 500 J and does 200 J of work. Find ΔU.', '300 J', ['ΔU = ΔQ − ΔW', '= 500 − 200 = 300 J']]
  });
  put('physics-kinetic-theory', {
    a: 'Explains gas pressure and temperature from moving molecules: the ideal gas equation, rms speed, equipartition and mean free path.',
    t: ['Molecular nature of matter', 'Ideal gas equation', 'Pressure from kinetic theory', 'Kinetic interpretation of temperature', 'Law of equipartition of energy', 'Specific heats of gases', 'Mean free path'],
    k: [['Ideal gas', 'Molecules of negligible size with no forces between them except during collisions.'], ['rms speed', 'The square root of the mean of the squared speeds.'], ['Degrees of freedom', 'Independent ways a molecule can store energy.']],
    f: [['PV = nRT', 'Ideal gas equation.'], ['P = ⅓ ρ v²_rms', 'Pressure from kinetic theory.'], ['v_rms = √(3RT/M)', 'Average KE per molecule = (3/2) k_B T.']],
    m: ['Using temperature in °C in PV = nRT.', 'Using molar mass in g/mol instead of kg/mol in v_rms.'],
    x: ['If the kelvin temperature of a gas is made four times, v_rms becomes?', 'Twice', ['v_rms ∝ √T', '√4 = 2']]
  });
  put('physics-oscillations', {
    a: 'Periodic motion and simple harmonic motion: displacement, velocity, energy, springs and pendulums.',
    t: ['Periodic and oscillatory motion', 'Simple harmonic motion', 'Velocity and acceleration in SHM', 'Force law for SHM', 'Energy in SHM', 'Spring and simple pendulum'],
    k: [['SHM', 'Motion where acceleration ∝ −displacement.'], ['Amplitude', 'The largest displacement from the mean position.'], ['Time period', 'The time for one complete oscillation.']],
    f: [['x = A cos(ωt + φ)', 'Displacement in SHM.'], ['a = −ω² x', 'Defining condition of SHM.'], ['T = 2π√(m/k), T = 2π√(l/g)', 'Spring and simple pendulum periods.']],
    m: ['Thinking the period of a pendulum depends on its mass.', 'Thinking speed is greatest at the extremes. It is greatest at the mean position.'],
    x: ['A pendulum’s length is made four times. What happens to the period?', 'It doubles', ['T ∝ √l', '√4 = 2']]
  });
  put('physics-waves', {
    a: 'Transverse and longitudinal waves, wave speed, superposition, standing waves in strings and pipes, and beats.',
    t: ['Transverse and longitudinal waves', 'Displacement relation of a progressive wave', 'Speed of a travelling wave', 'Principle of superposition', 'Reflection and standing waves', 'Beats'],
    k: [['Wavelength', 'The distance between two consecutive crests.'], ['Node', 'A point of zero displacement in a standing wave.'], ['Beats', 'Periodic rise and fall in loudness when two close frequencies combine.']],
    f: [['v = f λ', 'Wave speed = frequency × wavelength.'], ['v = √(T/μ)', 'Wave speed on a stretched string.'], ['fₙ = n v ÷ 2L', 'Harmonics of a string fixed at both ends; beat frequency = |f₁ − f₂|.']],
    m: ['Thinking the frequency changes when a wave enters a new medium. The wavelength changes.', 'Using the open-pipe formula for a closed pipe (only odd harmonics there).'],
    x: ['A wave has frequency 50 Hz and wavelength 4 m. Find its speed.', '200 m/s', ['v = fλ', '= 50 × 4 = 200 m/s']]
  });

  put('chemistry-some-basic-concepts-of-chemistry', {
    a: 'The mole connects the mass you weigh to the number of particles. Laws of combination, empirical formulas, stoichiometry and concentration.',
    t: ['Laws of chemical combination', 'Atomic and molecular mass', 'The mole and Avogadro number', 'Percentage composition', 'Empirical and molecular formula', 'Stoichiometry and limiting reagent', 'Molarity and molality'],
    k: [['Mole', 'The amount containing 6.022 × 10²³ particles.'], ['Limiting reagent', 'The reactant used up first; it decides how much product forms.'], ['Molarity', 'Moles of solute per litre of solution.']],
    f: [['n = m ÷ M', 'Moles = mass ÷ molar mass.'], ['N = n × Nₐ', 'Number of particles.'], ['M = n ÷ V(L)', 'Molarity; molality m = n ÷ kg of solvent.']],
    m: ['Using millilitres instead of litres in molarity.', 'Using the mass of solution instead of solvent in molality.'],
    x: ['How many moles are in 36 g of water?', '2 mol', ['M(H₂O) = 18 g/mol', 'n = 36 ÷ 18 = 2 mol']]
  });
  put('chemistry-structure-of-atom', {
    a: 'From the discovery of subatomic particles to the quantum model: Bohr’s model, the dual nature of electrons, quantum numbers and orbitals.',
    t: ['Electron, proton and neutron', 'Atomic models: Thomson, Rutherford', 'Electromagnetic radiation and Planck’s theory', 'Bohr’s model of hydrogen', 'Dual nature and Heisenberg’s principle', 'Quantum numbers and orbitals', 'Aufbau, Pauli and Hund’s rules'],
    k: [['Orbital', 'A region where the probability of finding an electron is high.'], ['Quantum numbers', 'n (shell), l (subshell), mₗ (orientation), mₛ (spin).'], ['Aufbau principle', 'Electrons fill orbitals in order of increasing energy.']],
    f: [['E = h ν', 'Energy of a photon.'], ['λ = h ÷ mv', 'de Broglie wavelength.'], ['Eₙ = −2.18 × 10⁻¹⁸ ÷ n² J', 'Energy of the n-th Bohr orbit of hydrogen.']],
    m: ['Filling 3d before 4s.', 'Putting two electrons in one orbital before each orbital has one (breaks Hund’s rule).'],
    x: ['How many orbitals are there in the n = 3 shell?', '9', ['Number of orbitals = n²', '3² = 9']]
  });
  put('chemistry-classification-of-elements-and-periodicity', {
    a: 'How the modern periodic table is built on atomic number, and how size, ionisation enthalpy, electron gain enthalpy and electronegativity change across it.',
    t: ['Mendeleev and the modern periodic law', 's, p, d and f blocks', 'Atomic and ionic radius', 'Ionisation enthalpy', 'Electron gain enthalpy', 'Electronegativity', 'Valence and reactivity'],
    k: [['Periodic law', 'Properties are a periodic function of atomic number.'], ['Ionisation enthalpy', 'Energy to remove the outermost electron from a gaseous atom.'], ['Electronegativity', 'The tendency of an atom in a bond to attract the shared electrons.']],
    f: [['Across a period: radius ↓', 'Nuclear charge rises while the shell stays the same.'], ['Down a group: radius ↑', 'A new shell is added each step.'], ['Ionisation enthalpy ↑ across, ↓ down', 'The opposite trend to atomic size.']],
    m: ['Saying atoms get bigger across a period.', 'Forgetting exceptions: N has a higher ionisation enthalpy than O.'],
    x: ['Which is larger, Na or Mg?', 'Na', ['Same period, Mg has one more proton', 'Higher nuclear charge pulls the shell in, so Na is larger']]
  });
  put('chemistry-chemical-bonding-and-molecular-structure', {
    a: 'Why atoms bond and what shapes molecules take: ionic and covalent bonds, VSEPR, hybridisation, molecular orbitals and hydrogen bonding.',
    t: ['Octet rule and Lewis structures', 'Ionic and covalent bonds', 'Formal charge and resonance', 'VSEPR theory and shapes', 'Hybridisation', 'Molecular orbital theory', 'Hydrogen bonding'],
    k: [['Hybridisation', 'Mixing atomic orbitals to form equivalent hybrid orbitals.'], ['Bond order', 'Half the difference between bonding and antibonding electrons.'], ['Dipole moment', 'μ = charge × distance; measures bond polarity.']],
    f: [['Bond order = (N_b − N_a) ÷ 2', 'Higher bond order means a shorter, stronger bond.'], ['sp³: 109.5°, sp²: 120°, sp: 180°', 'Hybridisation sets the bond angle.'], ['Formal charge = V − L − ½B', 'Valence electrons − lone-pair electrons − half the bonding electrons.']],
    m: ['Ignoring lone pairs when predicting shape (NH₃ is pyramidal, not trigonal planar).', 'Calling O₂ diamagnetic. MO theory shows two unpaired electrons.'],
    x: ['Find the bond order of O₂.', '2', ['N_b = 10, N_a = 6', 'Bond order = (10 − 6) ÷ 2 = 2']]
  });
  put('chemistry-chemical-thermodynamics', {
    a: 'Energy changes in chemical reactions. Internal energy and enthalpy, Hess’s law, entropy and Gibbs energy decide whether a reaction is spontaneous.',
    t: ['System, surroundings and state functions', 'First law: ΔU = q + w', 'Enthalpy and ΔH = ΔU + Δn_g RT', 'Enthalpies of formation, combustion, bond dissociation', 'Hess’s law', 'Entropy and the second law', 'Gibbs energy and spontaneity'],
    k: [['Enthalpy', 'H = U + PV; ΔH is the heat at constant pressure.'], ['Entropy', 'A measure of the disorder or spread of energy in a system.'], ['Spontaneous', 'A process that can happen on its own without outside work.']],
    f: [['ΔU = q + w', 'First law in chemistry: w is work done on the system.'], ['ΔH = ΔU + Δn_g RT', 'Links enthalpy and internal energy for gases.'], ['ΔG = ΔH − TΔS', 'ΔG < 0 means spontaneous.']],
    m: ['Mixing the sign conventions: in chemistry w is work done on the system.', 'Using °C instead of K in ΔG = ΔH − TΔS.'],
    x: ['For a reaction ΔH = −40 kJ and ΔS = −0.1 kJ/K. Is it spontaneous at 300 K?', 'Yes, ΔG = −10 kJ', ['ΔG = ΔH − TΔS = −40 − 300 × (−0.1)', '= −40 + 30 = −10 kJ, which is negative']]
  });
  put('chemistry-equilibrium', {
    a: 'Reversible reactions settle at a dynamic equilibrium. Kc, Kp, Le Chatelier’s principle, acids and bases, pH, buffers and solubility product.',
    t: ['Dynamic equilibrium', 'Law of mass action, Kc and Kp', 'Le Chatelier’s principle', 'Ionic equilibrium, acids and bases', 'pH scale', 'Buffer solutions', 'Solubility product Ksp'],
    k: [['Dynamic equilibrium', 'Forward and backward rates are equal, so concentrations stay constant.'], ['Le Chatelier’s principle', 'A system at equilibrium shifts to oppose any change.'], ['Buffer', 'A solution that resists change in pH.']],
    f: [['Kc = [C]ᶜ[D]ᵈ ÷ [A]ᵃ[B]ᵇ', 'For aA + bB ⇌ cC + dD.'], ['Kp = Kc (RT)^Δn', 'Δn = moles of gaseous products − reactants.'], ['pH = −log[H⁺]', 'At 25 °C, pH + pOH = 14.']],
    m: ['Including solids and pure liquids in K.', 'Thinking a catalyst shifts the equilibrium. It only speeds up reaching it.'],
    x: ['Find the pH of 0.001 M HCl.', '3', ['[H⁺] = 10⁻³ M', 'pH = −log 10⁻³ = 3']]
  });
  put('chemistry-redox-reactions', {
    a: 'Oxidation and reduction as electron transfer, oxidation numbers, balancing redox equations and an introduction to electrode processes.',
    t: ['Oxidation and reduction', 'Oxidation number rules', 'Types of redox reactions', 'Balancing by the oxidation number method', 'Balancing by the half-reaction method', 'Redox and electrode processes'],
    k: [['Oxidation', 'Loss of electrons; the oxidation number rises.'], ['Reducing agent', 'The substance that gets oxidised and reduces another.'], ['Disproportionation', 'One element is both oxidised and reduced.']],
    f: [['OIL RIG', 'Oxidation Is Loss, Reduction Is Gain (of electrons).'], ['Σ oxidation numbers = charge', 'Zero for a neutral molecule.'], ['Electrons lost = electrons gained', 'The rule used to balance redox equations.']],
    m: ['Calling the oxidising agent the substance that is oxidised. It is reduced.', 'Giving O −2 in peroxides, where it is −1.'],
    x: ['Find the oxidation number of Mn in KMnO₄.', '+7', ['+1 + x + 4(−2) = 0', 'x = +7']]
  });
  put('chemistry-organic-chemistry-basic-principles', {
    a: 'The language of organic chemistry: IUPAC names, isomerism, electron displacement effects, reaction intermediates, and purifying and analysing compounds.',
    t: ['Tetravalence and hybridisation of carbon', 'Structural formulas', 'IUPAC nomenclature', 'Isomerism', 'Inductive, resonance and hyperconjugation effects', 'Carbocations, carbanions, free radicals', 'Purification and analysis'],
    k: [['Functional group', 'The atom or group that decides a compound’s characteristic reactions.'], ['Inductive effect', 'Permanent shift of σ electrons along a chain due to electronegativity.'], ['Electrophile', 'An electron-loving species, like H⁺ or NO₂⁺.']],
    f: [['Carbocation stability: 3° > 2° > 1° > CH₃⁺', 'Hyperconjugation and +I effect stabilise them.'], ['Prefix + root + suffix', 'IUPAC name parts: substituents, chain length, functional group.'], ['%C = 12 × mass of CO₂ × 100 ÷ (44 × mass of compound)', 'Carbon estimation.']],
    m: ['Numbering the chain so the functional group gets a higher number.', 'Confusing electrophiles and nucleophiles.'],
    x: ['Name CH₃–CH₂–CH₂–OH.', 'Propan-1-ol', ['Three carbons: propane', 'OH on carbon 1: propan-1-ol']]
  });
  put('chemistry-hydrocarbons', {
    a: 'Alkanes, alkenes, alkynes and aromatic hydrocarbons: their preparation, properties, reactions and conformations.',
    t: ['Classification of hydrocarbons', 'Alkanes: preparation, conformations, halogenation', 'Alkenes: geometrical isomerism, addition reactions, Markovnikov’s rule', 'Alkynes: acidity, addition reactions', 'Aromatic hydrocarbons and benzene', 'Electrophilic substitution', 'Carcinogenicity and toxicity'],
    k: [['Markovnikov’s rule', 'In adding HX to an unsymmetrical alkene, H goes to the carbon that already has more hydrogens.'], ['Aromaticity', 'A planar, cyclic, conjugated ring with (4n + 2) π electrons (Hückel’s rule).'], ['Conformations', 'Shapes from rotation about a C–C single bond: staggered and eclipsed.']],
    f: [['CₙH₂ₙ₊₂, CₙH₂ₙ, CₙH₂ₙ₋₂', 'Alkanes, alkenes, alkynes.'], ['(4n + 2) π electrons', 'Hückel’s rule; benzene has 6 (n = 1).'], ['CH₂=CH₂ + HBr → CH₃CH₂Br', 'Electrophilic addition across the double bond.']],
    m: ['Applying Markovnikov’s rule with peroxide present. HBr then adds anti-Markovnikov.', 'Expecting benzene to do addition easily. It prefers substitution to keep aromaticity.'],
    x: ['What is the major product when HBr adds to propene?', '2-bromopropane', ['H adds to the CH₂ end (more H atoms)', 'Br goes to the middle carbon: CH₃CHBrCH₃']]
  });
})();
