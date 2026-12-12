window.BL_CHAPTER_NOTES = window.BL_CHAPTER_NOTES || {};
(() => {
  const put = (id, o) => { window.BL_CHAPTER_NOTES['cbse-12-' + id] = o; };

  put('maths-relations-and-functions', {
    a: 'Types of relations (reflexive, symmetric, transitive, equivalence) and types of functions (one-one, onto, bijective), with composition and inverses.',
    t: ['Reflexive, symmetric and transitive relations', 'Equivalence relations and classes', 'One-one (injective) functions', 'Onto (surjective) functions', 'Bijections', 'Composition and invertible functions'],
    k: [['Equivalence relation', 'A relation that is reflexive, symmetric and transitive.'], ['One-one', 'Different inputs always give different outputs.'], ['Onto', 'Every element of the codomain is an output.']],
    f: [['f(x₁) = f(x₂) ⇒ x₁ = x₂', 'Test for one-one.'], ['Range = codomain', 'Test for onto.'], ['(g∘f)(x) = g(f(x))', 'Composition; f is invertible exactly when it is a bijection.']],
    m: ['Thinking a relation that is symmetric must be reflexive.', 'Writing g∘f as g(x) × f(x).'],
    x: ['Is f(x) = 2x + 3 from ℝ to ℝ one-one?', 'Yes', ['2x₁ + 3 = 2x₂ + 3', 'gives x₁ = x₂']]
  });
  put('maths-inverse-trigonometric-functions', {
    a: 'Inverse trig functions need restricted domains to be functions. Their principal value branches, graphs and key properties.',
    t: ['Restricting domains', 'Principal value branches', 'Graphs of inverse trig functions', 'Properties and identities', 'Simplifying expressions'],
    k: [['Principal value', 'The value of the inverse function in its principal branch.'], ['sin⁻¹ range', '[−π/2, π/2].'], ['cos⁻¹ range', '[0, π].']],
    f: [['sin⁻¹x + cos⁻¹x = π/2', 'For x in [−1, 1].'], ['tan⁻¹x + cot⁻¹x = π/2', 'For every real x.'], ['sin⁻¹(−x) = −sin⁻¹x, cos⁻¹(−x) = π − cos⁻¹x', 'Odd and supplementary properties.']],
    m: ['Writing sin⁻¹x = 1/sin x.', 'Giving a value outside the principal range, such as cos⁻¹(−½) = −π/3.'],
    x: ['Find cos⁻¹(−½).', '2π/3', ['cos⁻¹(−x) = π − cos⁻¹x', 'π − π/3 = 2π/3']]
  });
  put('maths-matrices', {
    a: 'Matrices as rectangular arrays: types, operations, transpose, symmetric and skew-symmetric matrices, and the idea of an inverse.',
    t: ['Order and types of matrices', 'Addition and scalar multiplication', 'Matrix multiplication', 'Transpose', 'Symmetric and skew-symmetric matrices', 'Invertible matrices'],
    k: [['Symmetric matrix', 'Aᵀ = A.'], ['Skew-symmetric matrix', 'Aᵀ = −A; its diagonal entries are zero.'], ['Identity matrix', 'I, with AI = IA = A.']],
    f: [['(AB)ᵀ = BᵀAᵀ', 'The order reverses.'], ['A = ½(A + Aᵀ) + ½(A − Aᵀ)', 'Any square matrix = symmetric + skew-symmetric.'], ['(m × n)(n × p) = (m × p)', 'Inner orders must match for AB to exist.']],
    m: ['Assuming AB = BA. Matrix multiplication is not commutative.', 'Writing (AB)ᵀ = AᵀBᵀ.'],
    x: ['A is 2 × 3 and B is 3 × 4. What is the order of AB?', '2 × 4', ['Inner orders 3 and 3 match', 'AB has the outer orders: 2 × 4']]
  });
  put('maths-determinants', {
    a: 'Determinants of square matrices, their properties, minors and cofactors, the adjoint, the inverse and solving linear equations.',
    t: ['Determinant of 2 × 2 and 3 × 3 matrices', 'Area of a triangle', 'Minors and cofactors', 'Adjoint and inverse', 'Solving equations by the matrix method', 'Consistency of a system'],
    k: [['Cofactor', 'Aᵢⱼ = (−1)ⁱ⁺ʲ Mᵢⱼ.'], ['Singular matrix', '|A| = 0; it has no inverse.'], ['Adjoint', 'The transpose of the cofactor matrix.']],
    f: [['A⁻¹ = adj A ÷ |A|', 'Exists only when |A| ≠ 0.'], ['|kA| = kⁿ|A|', 'For an n × n matrix.'], ['X = A⁻¹B', 'Solution of AX = B.']],
    m: ['Writing |kA| = k|A| for a 3 × 3 matrix. It is k³|A|.', 'Forgetting the (−1)ⁱ⁺ʲ sign in cofactors.'],
    x: ['If A is 3 × 3 with |A| = 4, find |2A|.', '32', ['|kA| = k³|A|', '8 × 4 = 32']]
  });
  put('maths-continuity-and-differentiability', {
    a: 'When a function is continuous and differentiable, and the full toolkit of differentiation: chain rule, implicit, inverse trig, exponential, logarithmic and parametric.',
    t: ['Continuity at a point', 'Differentiability', 'Chain rule', 'Implicit differentiation', 'Derivatives of inverse trig functions', 'Exponential and logarithmic differentiation', 'Parametric forms and second derivatives'],
    k: [['Continuous at a', 'lim x→a f(x) = f(a).'], ['Differentiable', 'The derivative exists; differentiable implies continuous.'], ['Chain rule', 'Differentiate the outer function, then multiply by the derivative of the inner one.']],
    f: [['d/dx f(g(x)) = f′(g(x)) g′(x)', 'Chain rule.'], ['d/dx eˣ = eˣ, d/dx ln x = 1/x', 'Exponential and log.'], ['dy/dx = (dy/dt) ÷ (dx/dt)', 'Parametric differentiation.']],
    m: ['Thinking continuous implies differentiable. |x| at 0 is a counter-example.', 'Forgetting to multiply by the inner derivative in the chain rule.'],
    x: ['Differentiate sin(x²).', '2x cos(x²)', ['Outer: cos(x²)', 'Inner: 2x, so dy/dx = 2x cos(x²)']]
  });
  put('maths-applications-of-derivatives', {
    a: 'Using derivatives for rates of change, increasing and decreasing functions, and finding maxima and minima.',
    t: ['Rate of change of quantities', 'Increasing and decreasing functions', 'Critical points', 'First derivative test', 'Second derivative test', 'Absolute maxima and minima'],
    k: [['Critical point', 'Where f′(x) = 0 or f′ does not exist.'], ['Local maximum', 'A point higher than all nearby points.'], ['Increasing', 'f′(x) > 0 on an interval.']],
    f: [['dA/dt = (dA/dr)(dr/dt)', 'Related rates.'], ['f′(c) = 0 and f″(c) < 0 ⇒ maximum', 'Second derivative test; f″(c) > 0 gives a minimum.'], ['Check endpoints too', 'Absolute extremes on [a, b] can be at the ends.']],
    m: ['Forgetting to check endpoints for absolute extremes.', 'Thinking f′(c) = 0 always means a maximum or minimum. x³ at 0 is neither.'],
    x: ['The radius of a circle grows at 2 cm/s. How fast does the area grow when r = 5 cm?', '20π cm²/s', ['A = πr², dA/dt = 2πr dr/dt', '= 2π × 5 × 2 = 20π']]
  });
  put('maths-integrals', {
    a: 'Integration as anti-differentiation and as a limit of sums: substitution, partial fractions, by parts, definite integrals and their properties.',
    t: ['Integration as the inverse of differentiation', 'Standard integrals', 'Integration by substitution', 'Partial fractions', 'Integration by parts', 'Definite integrals and the fundamental theorem', 'Properties of definite integrals'],
    k: [['Antiderivative', 'F with F′(x) = f(x).'], ['Definite integral', '∫ₐᵇ f(x) dx = F(b) − F(a).'], ['Constant of integration', 'C, added to every indefinite integral.']],
    f: [['∫ xⁿ dx = xⁿ⁺¹ ÷ (n + 1) + C', 'For n ≠ −1; ∫ 1/x dx = ln|x| + C.'], ['∫ u v dx = u∫v dx − ∫(u′ ∫v dx) dx', 'By parts; choose u with ILATE.'], ['∫ₐᵇ f(x) dx = ∫ₐᵇ f(a + b − x) dx', 'A key property of definite integrals.']],
    m: ['Forgetting + C on indefinite integrals.', 'Using the power rule for ∫ 1/x dx.'],
    x: ['Evaluate ∫₀² x² dx.', '8/3', ['Antiderivative x³/3', '8/3 − 0 = 8/3']]
  });
  put('maths-applications-of-the-integrals', {
    a: 'Using definite integrals to find the area under simple curves and between a curve and a line.',
    t: ['Area under a curve', 'Area bounded by a curve and the x-axis', 'Area bounded by a curve and the y-axis', 'Area between a curve and a line', 'Circles, parabolas and ellipses'],
    k: [['Area element', 'A thin strip of width dx and height y.'], ['Bounded region', 'The region enclosed by the given curves.'], ['Symmetry', 'Find one part and multiply when the region is symmetric.']],
    f: [['A = ∫ₐᵇ y dx', 'Area between y = f(x) and the x-axis from a to b.'], ['A = ∫ₐᵇ (f − g) dx', 'Area between two curves, f above g.'], ['Area of ellipse = π a b', 'From x²/a² + y²/b² = 1.']],
    m: ['Letting the parts below the axis cancel. Take the modulus of each part.', 'Using wrong limits. Find the intersection points first.'],
    x: ['Find the area under y = 2x from x = 0 to x = 3.', '9 square units', ['A = ∫₀³ 2x dx = [x²]₀³', '= 9']]
  });
  put('maths-differential-equations', {
    a: 'Equations involving derivatives: order, degree, forming them, and solving variable separable, homogeneous and linear first-order equations.',
    t: ['Order and degree', 'General and particular solutions', 'Variable separable equations', 'Homogeneous equations', 'Linear first-order equations', 'Integrating factor'],
    k: [['Order', 'The highest derivative present.'], ['Degree', 'The power of the highest derivative, once it is a polynomial in derivatives.'], ['Particular solution', 'The general solution with the constant fixed by a condition.']],
    f: [['dy/dx = g(x) h(y) ⇒ ∫dy/h(y) = ∫g(x) dx', 'Variable separable.'], ['dy/dx + Py = Q', 'Linear form.'], ['IF = e^(∫P dx), y × IF = ∫Q × IF dx + C', 'Integrating factor method.']],
    m: ['Stating the degree when the equation is not a polynomial in derivatives (then it is not defined).', 'Forgetting the constant after integrating.'],
    x: ['Solve dy/dx = 2x.', 'y = x² + C', ['dy = 2x dx', 'Integrate: y = x² + C']]
  });
  put('maths-vectors', {
    a: 'Vectors as quantities with magnitude and direction: components, addition, section formula, and the dot and cross products.',
    t: ['Types of vectors', 'Addition and scalar multiplication', 'Components and unit vectors', 'Section formula', 'Scalar (dot) product', 'Vector (cross) product', 'Projection of a vector'],
    k: [['Unit vector', 'A vector of length 1: â = a ÷ |a|.'], ['Dot product', 'a·b = |a||b| cos θ, a scalar.'], ['Cross product', 'a × b = |a||b| sin θ n̂, a vector perpendicular to both.']],
    f: [['a·b = a₁b₁ + a₂b₂ + a₃b₃', 'Zero when the vectors are perpendicular.'], ['|a × b| = area of parallelogram', 'Half of it is the area of the triangle.'], ['Projection of a on b = a·b ÷ |b|', 'The shadow of a along b.']],
    m: ['Writing a × b = b × a. It equals −(b × a).', 'Treating the dot product as a vector.'],
    x: ['Find a·b for a = i + 2j + 3k and b = 4i − j + 2k.', '8', ['4 − 2 + 6', '= 8']]
  });
  put('maths-three-dimensional-geometry', {
    a: 'Lines in space: direction cosines and ratios, vector and Cartesian equations, the angle between lines and the shortest distance.',
    t: ['Direction cosines and ratios', 'Equation of a line in space', 'Angle between two lines', 'Skew lines', 'Shortest distance between lines'],
    k: [['Direction cosines', 'l, m, n, the cosines of the angles a line makes with the axes.'], ['Skew lines', 'Lines that are neither parallel nor intersecting.'], ['Direction ratios', 'Any numbers proportional to l, m, n.']],
    f: [['l² + m² + n² = 1', 'Direction cosines.'], ['(x − x₁)/a = (y − y₁)/b = (z − z₁)/c', 'Cartesian equation of a line.'], ['d = |(a₂ − a₁)·(b₁ × b₂)| ÷ |b₁ × b₂|', 'Shortest distance between skew lines.']],
    m: ['Treating direction ratios as direction cosines without normalising.', 'Missing the modulus in the distance formula.'],
    x: ['Find the direction cosines of the line with ratios 2, 3, 6.', '2/7, 3/7, 6/7', ['√(4 + 9 + 36) = 7', 'Divide each ratio by 7']]
  });
  put('maths-linear-programming', {
    a: 'Maximising or minimising a linear objective function under linear constraints, solved graphically using the corner point method.',
    t: ['Objective function and constraints', 'Formulating an LPP', 'Feasible region', 'Corner point method', 'Bounded and unbounded regions'],
    k: [['Feasible region', 'The set of points satisfying every constraint.'], ['Objective function', 'Z = ax + by, to be maximised or minimised.'], ['Optimal solution', 'A feasible point giving the best value of Z.']],
    f: [['Z = ax + by', 'Linear objective function.'], ['x ≥ 0, y ≥ 0', 'Non-negativity constraints.'], ['Optimum occurs at a corner point', 'Evaluate Z at every corner of the feasible region.']],
    m: ['Testing only some corner points.', 'In unbounded regions, not checking whether the optimum actually exists.'],
    x: ['Maximise Z = 3x + 2y at corners (0, 0), (4, 0), (0, 3), (2, 2).', '12 at (4, 0)', ['Z values: 0, 12, 6, 10', 'Largest is 12 at (4, 0)']]
  });
  put('maths-probability', {
    a: 'Conditional probability, the multiplication rule, independent events, total probability, Bayes’ theorem and random variables.',
    t: ['Conditional probability', 'Multiplication theorem', 'Independent events', 'Theorem of total probability', 'Bayes’ theorem', 'Random variables and their distributions', 'Mean of a random variable'],
    k: [['Conditional probability', 'P(A|B), the probability of A given B has happened.'], ['Independent events', 'P(A ∩ B) = P(A) P(B).'], ['Random variable', 'A function giving a real number for each outcome.']],
    f: [['P(A|B) = P(A ∩ B) ÷ P(B)', 'Conditional probability.'], ['P(Eᵢ|A) = P(Eᵢ)P(A|Eᵢ) ÷ Σ P(Eⱼ)P(A|Eⱼ)', 'Bayes’ theorem.'], ['E(X) = Σ xᵢ pᵢ', 'Mean (expected value).']],
    m: ['Confusing P(A|B) with P(B|A).', 'Assuming mutually exclusive events are independent.'],
    x: ['A die is rolled. Given the result is even, find P(it is 6).', '1/3', ['Even outcomes: 2, 4, 6', 'P = 1/3']]
  });

  put('physics-electric-charges-and-fields', {
    a: 'Electric charge, Coulomb’s law, electric field and field lines, dipoles, electric flux and Gauss’s law.',
    t: ['Charge and its quantisation', 'Coulomb’s law', 'Superposition of forces', 'Electric field and field lines', 'Electric dipole', 'Electric flux', 'Gauss’s law and its applications'],
    k: [['Quantisation', 'Charge comes in whole multiples of e = 1.6 × 10⁻¹⁹ C.'], ['Electric field', 'Force per unit positive charge, E = F ÷ q.'], ['Electric flux', 'Φ = E·A, the field passing through a surface.']],
    f: [['F = k q₁q₂ ÷ r²', 'k = 9 × 10⁹ N m² C⁻².'], ['E = k q ÷ r²', 'Field of a point charge.'], ['Φ = q_enclosed ÷ ε₀', 'Gauss’s law.']],
    m: ['Forgetting that force is a vector when adding forces from several charges.', 'Counting charges outside the surface in Gauss’s law.'],
    x: ['Two charges are moved to three times the distance. The force becomes?', '1/9 of the original', ['F ∝ 1/r²', '(1/3)² = 1/9']]
  });
  put('physics-electrostatic-potential-and-capacitance', {
    a: 'Electric potential and potential energy, equipotential surfaces, capacitors, dielectrics and energy stored in a capacitor.',
    t: ['Electric potential', 'Potential due to a point charge and a dipole', 'Equipotential surfaces', 'Potential energy of a system of charges', 'Capacitors and capacitance', 'Series and parallel combinations', 'Dielectrics and energy stored'],
    k: [['Potential', 'Work done per unit charge to bring it from infinity.'], ['Capacitance', 'C = Q ÷ V, charge stored per volt.'], ['Dielectric', 'An insulator that raises capacitance by a factor K.']],
    f: [['V = k q ÷ r', 'Potential of a point charge.'], ['C = ε₀ A ÷ d', 'Parallel-plate capacitor; with a dielectric C = K ε₀ A ÷ d.'], ['U = ½ C V²', 'Energy stored in a capacitor.']],
    m: ['Mixing up the series and parallel formulas for capacitors (they are the opposite of resistors).', 'Treating potential as a vector.'],
    x: ['Two 4 μF capacitors are in series. Find the equivalent capacitance.', '2 μF', ['1/C = 1/4 + 1/4 = 1/2', 'C = 2 μF']]
  });
  put('physics-current-electricity', {
    a: 'Electric current, drift velocity, Ohm’s law, resistivity, cells, Kirchhoff’s rules, the Wheatstone bridge and meter bridge.',
    t: ['Electric current and drift velocity', 'Ohm’s law and resistivity', 'Temperature dependence of resistance', 'Electrical energy and power', 'Cells, emf and internal resistance', 'Kirchhoff’s rules', 'Wheatstone bridge'],
    k: [['Drift velocity', 'The average velocity of electrons under an electric field.'], ['emf', 'The energy given per unit charge by a cell.'], ['Internal resistance', 'The resistance inside the cell itself.']],
    f: [['V = I R', 'Ohm’s law.'], ['R = ρ L ÷ A', 'Resistance from resistivity.'], ['V = E − I r', 'Terminal voltage; P = VI = I²R.']],
    m: ['Thinking resistivity changes when a wire is stretched. Resistance changes; resistivity is a material property.', 'Forgetting internal resistance in cell problems.'],
    x: ['A wire is stretched to twice its length. Its resistance becomes?', '4 times', ['Length doubles and area halves', 'R ∝ L/A, so R × 2 × 2 = 4R']]
  });
  put('physics-moving-charges-and-magnetism', {
    a: 'Moving charges create magnetic fields and feel magnetic forces. Biot–Savart and Ampere’s laws, the Lorentz force, solenoids and the galvanometer.',
    t: ['Magnetic force on a moving charge', 'Motion in a magnetic field', 'Biot–Savart law', 'Field on the axis of a circular loop', 'Ampere’s circuital law', 'Solenoid', 'Force between parallel currents', 'Torque on a loop and the galvanometer'],
    k: [['Lorentz force', 'F = q(E + v × B).'], ['Tesla', 'The SI unit of magnetic field.'], ['Galvanometer', 'A device that detects small currents.']],
    f: [['F = q v B sin θ', 'Magnetic force on a moving charge.'], ['B = μ₀ I ÷ 2πr', 'Field of a long straight wire.'], ['B = μ₀ n I', 'Field inside a long solenoid; r = mv ÷ qB for circular motion.']],
    m: ['Thinking the magnetic force does work. It is always perpendicular to velocity.', 'Using the wrong hand rule for the direction.'],
    x: ['A charge moves parallel to a magnetic field. What is the force on it?', 'Zero', ['F = qvB sin θ', 'θ = 0, so sin θ = 0']]
  });
  put('physics-magnetism-and-matter', {
    a: 'Bar magnets, magnetic dipoles, the Earth’s magnetism and how materials respond to magnetic fields: dia, para and ferromagnetism.',
    t: ['Bar magnet and field lines', 'Magnetic dipole in a uniform field', 'Gauss’s law for magnetism', 'Magnetisation and intensity', 'Magnetic susceptibility', 'Dia-, para- and ferromagnetic materials'],
    k: [['Magnetic moment', 'm, the strength of a magnetic dipole.'], ['Susceptibility', 'χ = M ÷ H, how easily a material is magnetised.'], ['Hysteresis', 'The lag of magnetisation behind the applied field in ferromagnets.']],
    f: [['τ = m × B', 'Torque on a dipole.'], ['U = −m·B', 'Potential energy of a dipole.'], ['μᵣ = 1 + χ', 'Relative permeability.']],
    m: ['Thinking isolated magnetic poles exist. Net magnetic flux through any closed surface is zero.', 'Mixing dia (χ < 0) and para (χ > 0).'],
    x: ['A material has small negative susceptibility. What kind is it?', 'Diamagnetic', ['χ < 0 and small', 'That is diamagnetism']]
  });
  put('physics-electromagnetic-induction', {
    a: 'Changing magnetic flux induces an emf. Faraday’s and Lenz’s laws, motional emf, eddy currents, self and mutual inductance.',
    t: ['Magnetic flux', 'Faraday’s law', 'Lenz’s law and energy conservation', 'Motional emf', 'Eddy currents', 'Self and mutual inductance', 'AC generator'],
    k: [['Magnetic flux', 'Φ = B·A, field through an area.'], ['Lenz’s law', 'The induced current opposes the change that produced it.'], ['Self-inductance', 'L, the emf induced per unit rate of change of current in the same coil.']],
    f: [['ε = −dΦ/dt', 'Faraday’s law; N turns give ε = −N dΦ/dt.'], ['ε = B l v', 'Motional emf.'], ['U = ½ L I²', 'Energy stored in an inductor.']],
    m: ['Thinking a steady field induces emf. Only a changing flux does.', 'Ignoring the minus sign that Lenz’s law gives.'],
    x: ['A 0.5 m rod moves at 4 m/s across a 0.2 T field. Find the emf.', '0.4 V', ['ε = Blv', '= 0.2 × 0.5 × 4 = 0.4 V']]
  });
  put('physics-alternating-current', {
    a: 'AC voltage and current, rms values, reactance, impedance, LCR circuits, resonance, power factor and transformers.',
    t: ['AC applied to a resistor', 'rms values', 'Inductive and capacitive reactance', 'LCR series circuit and impedance', 'Resonance', 'Power and power factor', 'Transformers'],
    k: [['rms value', 'The steady value that gives the same heating effect.'], ['Impedance', 'Z, the total opposition to AC in a circuit.'], ['Resonance', 'X_L = X_C, so current is greatest.']],
    f: [['I_rms = I₀ ÷ √2', 'Same for voltage.'], ['Z = √(R² + (X_L − X_C)²)', 'X_L = ωL, X_C = 1/ωC.'], ['P = V_rms I_rms cos φ', 'Average power; transformer: Vs/Vp = Ns/Np.']],
    m: ['Using peak values where rms values are needed.', 'Adding R, X_L and X_C directly instead of as vectors.'],
    x: ['Peak voltage is 311 V. Find the rms voltage.', 'About 220 V', ['V_rms = V₀ ÷ √2', '311 ÷ 1.414 ≈ 220 V']]
  });
  put('physics-electromagnetic-waves', {
    a: 'Displacement current completes Ampere’s law, and Maxwell’s equations predict electromagnetic waves. The electromagnetic spectrum and its uses.',
    t: ['Displacement current', 'Maxwell’s equations', 'Nature of EM waves', 'Speed of light', 'The electromagnetic spectrum', 'Uses of each region'],
    k: [['Displacement current', 'I_d = ε₀ dΦ_E/dt, from a changing electric field.'], ['Transverse wave', 'E and B oscillate perpendicular to each other and to the direction of travel.'], ['Spectrum', 'Radio, micro, IR, visible, UV, X-ray, gamma, in decreasing wavelength.']],
    f: [['c = 1 ÷ √(μ₀ε₀)', 'Speed of EM waves in vacuum, 3 × 10⁸ m/s.'], ['E₀ ÷ B₀ = c', 'Ratio of field amplitudes.'], ['c = f λ', 'Wave relation.']],
    m: ['Thinking EM waves need a medium.', 'Getting the order of the spectrum wrong.'],
    x: ['Find the wavelength of a 100 MHz radio wave.', '3 m', ['λ = c ÷ f', '3 × 10⁸ ÷ 10⁸ = 3 m']]
  });
  put('physics-ray-optics-and-optical-instruments', {
    a: 'Reflection and refraction of light, mirrors, lenses, total internal reflection, prisms and optical instruments.',
    t: ['Reflection by spherical mirrors', 'Refraction and Snell’s law', 'Total internal reflection', 'Refraction at spherical surfaces and lenses', 'Power of a lens', 'Refraction through a prism', 'Microscope and telescope'],
    k: [['Refractive index', 'n = c ÷ v.'], ['Critical angle', 'The angle of incidence giving a 90° refraction angle.'], ['Power of a lens', 'P = 1 ÷ f (in metres), unit dioptre.']],
    f: [['1/v + 1/u = 1/f', 'Mirror formula.'], ['1/v − 1/u = 1/f', 'Lens formula.'], ['n₁ sin i = n₂ sin r', 'Snell’s law; sin C = 1/n.']],
    m: ['Ignoring the sign convention for u, v and f.', 'Using the mirror formula for a lens.'],
    x: ['A convex lens has f = 20 cm. Object at u = −30 cm. Find v.', '60 cm', ['1/v = 1/f + 1/u = 1/20 − 1/30', '= 1/60, so v = 60 cm']]
  });
  put('physics-wave-optics', {
    a: 'Light as a wave: Huygens’ principle, interference in Young’s double slit, diffraction at a single slit and polarisation.',
    t: ['Huygens’ principle', 'Refraction and reflection using wavefronts', 'Coherent sources and interference', 'Young’s double-slit experiment', 'Diffraction at a single slit', 'Polarisation and Malus’ law'],
    k: [['Wavefront', 'A surface of points vibrating in the same phase.'], ['Coherent sources', 'Sources with a constant phase difference.'], ['Polarisation', 'Restricting the vibrations of light to one plane.']],
    f: [['β = λ D ÷ d', 'Fringe width in Young’s experiment.'], ['Path difference = nλ (bright)', 'And (n + ½)λ for dark fringes.'], ['I = I₀ cos²θ', 'Malus’ law.']],
    m: ['Mixing D (slit-to-screen distance) and d (slit separation).', 'Thinking sound can be polarised. Only transverse waves can.'],
    x: ['λ = 600 nm, D = 1 m, d = 1 mm. Find the fringe width.', '0.6 mm', ['β = λD ÷ d = 600 × 10⁻⁹ × 1 ÷ 10⁻³', '= 6 × 10⁻⁴ m = 0.6 mm']]
  });
  put('physics-dual-nature-of-radiation-and-matter', {
    a: 'Light behaves as particles in the photoelectric effect, and particles behave as waves (de Broglie).',
    t: ['Electron emission', 'Photoelectric effect and its laws', 'Einstein’s photoelectric equation', 'Photon picture of light', 'Wave nature of matter', 'de Broglie wavelength'],
    k: [['Work function', 'φ₀, the least energy needed to free an electron from a metal.'], ['Threshold frequency', 'ν₀, below which no emission happens.'], ['Stopping potential', 'The reverse voltage that stops the fastest photoelectrons.']],
    f: [['K_max = hν − φ₀', 'Einstein’s photoelectric equation.'], ['e V₀ = K_max', 'Stopping potential.'], ['λ = h ÷ p = h ÷ √(2mK)', 'de Broglie wavelength.']],
    m: ['Thinking brighter light gives faster electrons. Intensity changes the number, frequency changes the energy.', 'Mixing eV and J without converting (1 eV = 1.6 × 10⁻¹⁹ J).'],
    x: ['Light of energy 5 eV falls on a metal with φ₀ = 2 eV. Find the stopping potential.', '3 V', ['K_max = 5 − 2 = 3 eV', 'V₀ = 3 V']]
  });
  put('physics-atoms', {
    a: 'Rutherford’s nuclear model, atomic spectra and the Bohr model of hydrogen with its energy levels.',
    t: ['Alpha-particle scattering', 'Rutherford’s nuclear model', 'Atomic spectra', 'Bohr’s postulates', 'Energy levels of hydrogen', 'Line spectra and series'],
    k: [['Distance of closest approach', 'Where the alpha particle’s KE is fully turned into PE.'], ['Ground state', 'The lowest energy level, n = 1.'], ['Ionisation energy', '13.6 eV for hydrogen.']],
    f: [['Eₙ = −13.6 ÷ n² eV', 'Energy levels of hydrogen.'], ['rₙ ∝ n², rₙ = 0.53 n² Å', 'Orbit radius.'], ['1/λ = R (1/n₁² − 1/n₂²)', 'Rydberg formula.']],
    m: ['Forgetting the negative sign on energy levels.', 'Mixing up the series: Lyman ends at n = 1, Balmer at n = 2.'],
    x: ['Find the energy needed to take a hydrogen electron from n = 1 to n = 2.', '10.2 eV', ['E₁ = −13.6, E₂ = −3.4 eV', 'ΔE = 10.2 eV']]
  });
  put('physics-nuclei', {
    a: 'The nucleus: size, mass defect, binding energy, nuclear force, radioactivity, and fission and fusion.',
    t: ['Atomic masses and composition of the nucleus', 'Size of the nucleus', 'Mass–energy equivalence', 'Mass defect and binding energy', 'Nuclear force', 'Nuclear fission and fusion'],
    k: [['Mass defect', 'Δm, the mass of the parts minus the mass of the nucleus.'], ['Binding energy', 'Δm c², the energy that holds the nucleus together.'], ['Isotopes', 'Same Z, different A.']],
    f: [['E = Δm c²', 'Mass–energy relation; 1 u = 931.5 MeV.'], ['R = R₀ A^(1/3)', 'Nuclear radius.'], ['N = N₀ e^(−λt), T½ = 0.693 ÷ λ', 'Radioactive decay law.']],
    m: ['Thinking a heavier nucleus is always more stable. Binding energy per nucleon peaks near iron.', 'Mixing the half-life and the mean life.'],
    x: ['A sample has 800 nuclei and a half-life of 2 h. How many remain after 6 h?', '100', ['6 h = 3 half-lives', '800 → 400 → 200 → 100']]
  });
  put('physics-semiconductor-electronics', {
    a: 'Energy bands, intrinsic and extrinsic semiconductors, the p–n junction diode, rectifiers and special diodes.',
    t: ['Classification by energy bands', 'Intrinsic semiconductors', 'n-type and p-type doping', 'p–n junction and depletion layer', 'Forward and reverse bias', 'Half-wave and full-wave rectifiers'],
    k: [['Band gap', 'The energy gap between valence and conduction bands.'], ['Depletion region', 'The zone near the junction with no free carriers.'], ['Doping', 'Adding impurity atoms to change conductivity.']],
    f: [['nₑ nₕ = nᵢ²', 'Mass-action law for carriers.'], ['n-type: pentavalent dopant', 'Electrons are majority carriers.'], ['p-type: trivalent dopant', 'Holes are majority carriers.']],
    m: ['Thinking n-type material is negatively charged. It is neutral overall.', 'Expecting large current in reverse bias.'],
    x: ['Silicon is doped with phosphorus. What type is it?', 'n-type', ['Phosphorus has 5 valence electrons', 'The extra electron makes it n-type']]
  });

  put('chemistry-solutions', {
    a: 'Types of solutions, ways to express concentration, Henry’s and Raoult’s laws, ideal and non-ideal solutions, and colligative properties.',
    t: ['Types of solutions', 'Concentration: mole fraction, molarity, molality', 'Solubility and Henry’s law', 'Vapour pressure and Raoult’s law', 'Ideal and non-ideal solutions', 'Colligative properties', 'Van’t Hoff factor'],
    k: [['Colligative property', 'Depends only on the number of solute particles, not their nature.'], ['Azeotrope', 'A mixture that boils at constant composition.'], ['Van’t Hoff factor', 'i, the ratio of particles after to before dissolving.']],
    f: [['p = x p°', 'Raoult’s law.'], ['ΔT_b = i K_b m, ΔT_f = i K_f m', 'Elevation of boiling point and depression of freezing point.'], ['π = i C R T', 'Osmotic pressure.']],
    m: ['Using molarity where molality is needed.', 'Forgetting i for electrolytes (NaCl gives i ≈ 2).'],
    x: ['Find ΔT_f for 0.5 molal glucose in water (K_f = 1.86 K kg/mol).', '0.93 K', ['Glucose does not dissociate: i = 1', 'ΔT_f = 1.86 × 0.5 = 0.93 K']]
  });
  put('chemistry-electrochemistry', {
    a: 'Electrochemical cells turn chemical energy into electricity. Electrode potentials, the Nernst equation, conductance, electrolysis and batteries.',
    t: ['Galvanic cells', 'Standard electrode potential', 'Nernst equation', 'Gibbs energy and emf', 'Conductance and molar conductivity', 'Kohlrausch’s law', 'Electrolysis and Faraday’s laws', 'Batteries, fuel cells and corrosion'],
    k: [['Anode', 'The electrode where oxidation happens.'], ['Standard electrode potential', 'E° measured against the standard hydrogen electrode.'], ['Molar conductivity', 'Λm = κ × 1000 ÷ M.']],
    f: [['E°cell = E°cathode − E°anode', 'Standard cell emf.'], ['E = E° − (0.059/n) log Q', 'Nernst equation at 298 K.'], ['ΔG° = −n F E°', 'F = 96 500 C/mol.']],
    m: ['Thinking the anode is always positive. In a galvanic cell it is negative.', 'Using E° values with the sign of the half reaction reversed.'],
    x: ['E°(Cu²⁺/Cu) = +0.34 V, E°(Zn²⁺/Zn) = −0.76 V. Find E°cell.', '1.10 V', ['Cu is the cathode, Zn the anode', '0.34 − (−0.76) = 1.10 V']]
  });
  put('chemistry-chemical-kinetics', {
    a: 'How fast reactions go: rate laws, order and molecularity, integrated rate equations, half-life, and the effect of temperature.',
    t: ['Rate of reaction', 'Factors affecting rate', 'Rate law and rate constant', 'Order and molecularity', 'Zero and first-order integrated equations', 'Half-life', 'Arrhenius equation and activation energy'],
    k: [['Order', 'The sum of the powers of concentrations in the rate law.'], ['Molecularity', 'The number of species colliding in an elementary step.'], ['Activation energy', 'The least energy colliding molecules need to react.']],
    f: [['k = (2.303/t) log([R]₀/[R])', 'First-order integrated rate equation.'], ['t½ = 0.693 ÷ k', 'First-order half-life; independent of concentration.'], ['k = A e^(−Ea/RT)', 'Arrhenius equation.']],
    m: ['Reading order from the balanced equation. It is found by experiment.', 'Thinking a catalyst changes ΔH. It lowers Ea only.'],
    x: ['A first-order reaction has k = 0.0693 min⁻¹. Find its half-life.', '10 min', ['t½ = 0.693 ÷ k', '= 0.693 ÷ 0.0693 = 10 min']]
  });
  put('chemistry-d-and-f-block-elements', {
    a: 'Transition elements and inner transition elements: electronic configurations, variable oxidation states, colour, magnetism, KMnO₄, K₂Cr₂O₇ and the lanthanoid contraction.',
    t: ['Position in the periodic table', 'Electronic configurations', 'Variable oxidation states', 'Colour and magnetic properties', 'Catalytic properties and alloys', 'KMnO₄ and K₂Cr₂O₇', 'Lanthanoids and actinoids, lanthanoid contraction'],
    k: [['Transition element', 'Has an incomplete d subshell in the atom or a common ion.'], ['Lanthanoid contraction', 'The steady fall in size across the lanthanoids due to poor shielding by 4f electrons.'], ['Paramagnetism', 'Attraction to a magnet due to unpaired electrons.']],
    f: [['μ = √(n(n + 2)) BM', 'Spin-only magnetic moment, n = unpaired electrons.'], ['(n − 1)d¹⁻¹⁰ ns¹⁻²', 'General configuration of d-block elements.'], ['MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O', 'Permanganate as an oxidising agent in acid.']],
    m: ['Calling Zn a typical transition element. Its d subshell is full.', 'Removing 3d electrons before 4s when forming ions.'],
    x: ['Find the spin-only magnetic moment of Fe³⁺ (3d⁵).', '5.92 BM', ['n = 5 unpaired electrons', 'μ = √(5 × 7) = √35 ≈ 5.92 BM']]
  });
  put('chemistry-coordination-compounds', {
    a: 'Complexes of metals with ligands: Werner’s theory, naming, isomerism, valence bond theory and crystal field theory.',
    t: ['Werner’s theory', 'Ligands, coordination number, denticity', 'IUPAC naming of complexes', 'Structural and stereo isomerism', 'Valence bond theory', 'Crystal field theory and colour', 'Uses of complexes'],
    k: [['Ligand', 'An ion or molecule that donates an electron pair to the metal.'], ['Coordination number', 'The number of donor atoms bonded to the metal.'], ['Chelate', 'A ring formed when a ligand binds through two or more atoms.']],
    f: [['Oxidation state + Σ ligand charges = complex charge', 'Finding the metal’s oxidation state.'], ['Δₒ vs pairing energy', 'Strong-field ligands give low-spin complexes.'], ['Spectrochemical series: I⁻ < Cl⁻ < H₂O < NH₃ < en < CN⁻ < CO', 'Weak to strong field.']],
    m: ['Getting the oxidation state wrong by ignoring ligand charges.', 'Naming the ligands after the metal. Ligands come first, alphabetically.'],
    x: ['Find the oxidation state of Fe in [Fe(CN)₆]³⁻.', '+3', ['x + 6(−1) = −3', 'x = +3']]
  });
  put('chemistry-haloalkanes-and-haloarenes', {
    a: 'Organic halogen compounds: naming, preparation, SN1 and SN2 substitution, elimination, and reactions of haloarenes.',
    t: ['Classification and naming', 'Preparation of haloalkanes', 'Physical properties', 'SN2 and SN1 mechanisms', 'Elimination reactions', 'Haloarenes and their reactions', 'Polyhalogen compounds'],
    k: [['SN2', 'One-step substitution with inversion of configuration; rate depends on both reactants.'], ['SN1', 'Two-step substitution via a carbocation; gives racemisation.'], ['Chirality', 'A molecule not superimposable on its mirror image.']],
    f: [['SN2 rate = k[RX][Nu⁻]', 'Fastest for 1° halides.'], ['SN1 rate = k[RX]', 'Fastest for 3° halides.'], ['Saytzeff rule', 'Elimination gives the more substituted alkene as the major product.']],
    m: ['Expecting SN2 at a 3° carbon. Crowding blocks the back attack.', 'Thinking haloarenes do nucleophilic substitution easily.'],
    x: ['Which reacts fastest by SN1: 1°, 2° or 3° bromide?', '3° bromide', ['SN1 goes through a carbocation', '3° carbocations are the most stable']]
  });
  put('chemistry-alcohols-phenols-and-ethers', {
    a: 'Compounds with C–O bonds: naming, preparation, acidity, reactions of alcohols and phenols, and ethers.',
    t: ['Classification and naming', 'Preparation of alcohols and phenols', 'Physical properties and hydrogen bonding', 'Acidity of alcohols and phenols', 'Reactions of alcohols', 'Reactions of phenols', 'Ethers: preparation and reactions'],
    k: [['Phenol', 'An OH group bonded directly to a benzene ring.'], ['Williamson synthesis', 'RO⁻Na⁺ + R′X → R–O–R′, a way to make ethers.'], ['Lucas test', 'Tells 1°, 2° and 3° alcohols apart by the speed of cloudiness.']],
    f: [['R–OH, Ar–OH, R–O–R′', 'Alcohols, phenols, ethers.'], ['Acidity: phenol > water > alcohol', 'The phenoxide ion is resonance stabilised.'], ['1° alcohol → aldehyde → acid', 'Oxidation; 2° alcohol → ketone.']],
    m: ['Thinking alcohols are more acidic than phenols.', 'Using a 3° halide in Williamson synthesis (it eliminates instead).'],
    x: ['What forms when a secondary alcohol is oxidised?', 'A ketone', ['R₂CHOH loses 2 H', 'giving R₂C=O']]
  });
  put('chemistry-aldehydes-ketones-and-carboxylic-acids', {
    a: 'Carbonyl compounds and carboxylic acids: naming, preparation, nucleophilic addition, tests to tell them apart, and the acidity of acids.',
    t: ['Nature of the carbonyl group', 'Naming aldehydes, ketones and acids', 'Preparation', 'Nucleophilic addition reactions', 'Tollens’ and Fehling’s tests', 'Aldol and Cannizzaro reactions', 'Acidity of carboxylic acids'],
    k: [['Carbonyl group', 'C=O, polar, with a partial positive carbon.'], ['Aldol condensation', 'Aldehydes or ketones with α-H combine in dilute base.'], ['Cannizzaro reaction', 'Aldehydes without α-H disproportionate in strong base.']],
    f: [['R–CHO, R–CO–R′, R–COOH', 'Aldehyde, ketone, carboxylic acid.'], ['Reactivity: HCHO > RCHO > RCOR′', 'Toward nucleophilic addition.'], ['Electron-withdrawing groups raise acidity', 'Cl–CH₂COOH is stronger than CH₃COOH.']],
    m: ['Expecting ketones to give the Tollens’ test.', 'Doing Cannizzaro with an aldehyde that has α-hydrogens.'],
    x: ['Which gives a silver mirror with Tollens’ reagent: propanal or propanone?', 'Propanal', ['Tollens’ oxidises aldehydes', 'Ketones are not oxidised']]
  });
  put('chemistry-amines', {
    a: 'Organic derivatives of ammonia: classification, naming, preparation, basicity, reactions and diazonium salts.',
    t: ['Classification and naming', 'Preparation of amines', 'Basic character', 'Reactions of amines', 'Hinsberg test', 'Diazonium salts and their uses'],
    k: [['Primary amine', 'R–NH₂, one carbon on the nitrogen.'], ['Basicity', 'The lone pair on nitrogen accepts a proton.'], ['Diazonium salt', 'Ar–N₂⁺X⁻, made from aniline with HNO₂ at 0–5 °C.']],
    f: [['R–NH₂, R₂NH, R₃N', 'Primary, secondary, tertiary.'], ['pK_b: lower means more basic', 'Aliphatic amines are more basic than aniline.'], ['Ar–NH₂ + HNO₂ → Ar–N₂⁺', 'Diazotisation at 0–5 °C.']],
    m: ['Thinking aniline is more basic than methylamine. Its lone pair is spread into the ring.', 'Doing diazotisation at room temperature, where the salt breaks down.'],
    x: ['Which is more basic, CH₃NH₂ or C₆H₅NH₂?', 'CH₃NH₂', ['The methyl group pushes electrons to N', 'In aniline the lone pair is delocalised into the ring']]
  });
  put('chemistry-biomolecules', {
    a: 'The molecules of life: carbohydrates, proteins, enzymes, vitamins, nucleic acids and hormones.',
    t: ['Carbohydrates: monosaccharides, disaccharides, polysaccharides', 'Glucose structure', 'Proteins and amino acids', 'Structure of proteins and denaturation', 'Enzymes', 'Vitamins', 'Nucleic acids: DNA and RNA'],
    k: [['Peptide bond', '–CO–NH–, linking amino acids.'], ['Denaturation', 'Loss of a protein’s shape, and so its function, by heat or pH.'], ['Nucleotide', 'Base + sugar + phosphate.']],
    f: [['C₆H₁₂O₆', 'Glucose, an aldohexose.'], ['A = T, G ≡ C', 'Base pairing in DNA (U replaces T in RNA).'], ['NH₂–CHR–COOH', 'General amino acid.']],
    m: ['Saying RNA contains thymine.', 'Thinking denaturation breaks peptide bonds. It disturbs the higher structure.'],
    x: ['Which base pairs with guanine in DNA?', 'Cytosine', ['G pairs with C', 'through three hydrogen bonds']]
  });
})();
