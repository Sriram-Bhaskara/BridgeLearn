window.BL_EXPLAINERS = [
  {
    id: 'p11-orbit-escape',
    subject: 'physics',
    cls: 11,
    chapter: 'Gravitation',
    title: 'Orbital and Escape Velocity',
    scene: 'orbit',
    set: { r0: 1.7 },
    terms: ['orbit', 'orbital velocity', 'escape velocity', 'gravity', 'centripetal force', 'kinetic energy', 'potential energy', 'total energy', 'ellipse', 'parabola', 'hyperbola', 'root two'],
    beats: [
      { say: 'Fire a cannonball sideways from a very tall mountain. Throw it faster and it lands further away. Throw it fast enough and the Earth curves away as fast as the ball falls. It never lands. That is an orbit.' },
      { say: 'Gravity always points to the centre of the Earth. The velocity always points sideways, along the path. Gravity supplies exactly the centripetal force, so the satellite keeps falling around the Earth instead of into it.' },
      {
        say: 'Set gravity equal to the centripetal force. The mass of the satellite cancels, so orbital velocity is the square root of G M over r. To escape, kinetic energy must cancel the negative potential energy. That gives escape velocity, root two times the orbital velocity.',
        eq: ['GMm / r² = mv² / r', { s: 'GMm / r² = mv² / r', x: 'm' }, 'v₀ = √(GM / r)', '½mvₑ² − GMm / R = 0', 'vₑ = √(2GM / R) = √2 · v₀']
      },
      { say: 'Now speed it up. Above orbital velocity the circle stretches into an ellipse. At root two times orbital velocity the total energy reaches zero and the path opens into a parabola. Any faster and the satellite escapes on a hyperbola.', p: { v: [1, 1.6] } },
      { say: 'Orbital velocity is the square root of G M over r. Escape velocity is root two times larger, about eleven point two kilometres per second for Earth. Neither depends on the mass of the satellite.' }
    ],
    recap: { f: 'vₑ = √(2GM / R) = √2 · v₀', s: 'v₀ = √(GM / r)', u: 'm s⁻¹ · Earth: v₀ ≈ 7.9 km/s, vₑ ≈ 11.2 km/s', tip: 'Neither speed depends on the mass of the object. Escape velocity does not depend on the direction of launch either.' }
  },
  {
    id: 'c11-vsepr-sp3',
    subject: 'chemistry',
    cls: 11,
    chapter: 'Chemical Bonding and Molecular Structure',
    title: 'VSEPR and sp³ Tetrahedral Shape',
    scene: 'vsepr',
    terms: ['electron pairs', 'repel', 'repulsion', 'tetrahedron', 'tetrahedral', 'sp3', 'bonding pairs', 'lone pair', 'lone pairs', 'methane', 'ammonia', 'water', 'degrees'],
    beats: [
      { say: 'Why is methane not flat? If its four hydrogens sat in a square, each bond would be ninety degrees from its neighbours. But electron pairs repel. They push apart until they are as far from each other as possible.' },
      { say: 'Carbon uses four sp3 hybrid orbitals, so it has four bonding pairs. Each pair repels the other three equally. The only shape that keeps all four equally far apart is a tetrahedron, with carbon at the centre.' },
      {
        say: 'Place the four bonds on alternate corners of a cube. Take two of them, one one one, and one minus one minus one. Their dot product is minus one, and each has length root three. So three cos theta is minus one, and theta is one hundred and nine point five degrees.',
        eq: ['a = (1, 1, 1),  b = (1, −1, −1)', 'a · b = 1 − 1 − 1 = −1', '|a| |b| cos θ = a · b', '3 cos θ = −1', 'θ = cos⁻¹(−⅓) ≈ 109.5°']
      },
      { say: 'Now swap bonds for lone pairs. A lone pair is held by one nucleus only, so it spreads wider and pushes harder. One lone pair squeezes ammonia to one hundred and seven degrees. Two lone pairs squeeze water to one hundred and four point five.', p: { lone: [0, 2] } },
      { say: 'Four electron pairs means sp3 and a tetrahedral arrangement at one hundred and nine point five degrees. Lone pairs shrink the angle, because lone pair repulsion is stronger than bond pair repulsion.' }
    ],
    recap: { f: 'θ = cos⁻¹(−⅓) ≈ 109.5°', s: 'CH₄ 109.5° · NH₃ 107° · H₂O 104.5°', u: 'sp³ · 4 electron pairs · tetrahedral arrangement', tip: 'Repulsion order: lone–lone > lone–bond > bond–bond. The shape name counts atoms only, so NH₃ is pyramidal and H₂O is bent.' }
  },
  {
    id: 'm12-riemann-area',
    subject: 'maths',
    cls: 12,
    chapter: 'Applications of the Integrals',
    title: 'Area Under a Curve',
    scene: 'riemann',
    set: { f: [1, 0, 0.5], a: 0, b: 2 },
    terms: ['area', 'rectangles', 'strips', 'delta x', 'riemann sum', 'definite integral', 'limit', 'infinity', 'antiderivative', 'ten over three'],
    beats: [
      { say: 'How much land lies under a curved road? Rectangles are easy to measure, curves are not. So cut the region into thin strips, and pretend each strip is a rectangle.' },
      { say: 'Split the interval from a to b into n strips, each delta x wide. Each rectangle takes its height from the curve. Add up height times width and you get an estimate of the area. With four strips, the error is still large.' },
      {
        say: 'The estimate is the sum of f of x times delta x, where delta x is b minus a over n. Let n go to infinity and the estimate becomes exact. That limit is the definite integral of f from a to b. Here the area comes out to ten over three.',
        eq: ['Area ≈ Σ f(xᵢ) Δx', 'Δx = (b − a) / n', 'Area = lim n→∞ Σ f(xᵢ) Δx', 'Area = ∫ₐᵇ f(x) dx', '∫₀² (½x² + 1) dx = [x³/6 + x]₀² = 10/3']
      },
      { say: 'Watch n grow. Four strips, then eight, sixteen, and sixty four. The jagged tops shrink, the error shrinks, and the sum closes in on ten over three, about three point three three.', p: { n: [4, 64] } },
      { say: 'Area under a curve is the limit of a Riemann sum, which is the definite integral. Find the antiderivative, then subtract its value at a from its value at b.' }
    ],
    recap: { f: '∫ₐᵇ f(x) dx = F(b) − F(a)', s: '= lim n→∞ Σ f(xᵢ) Δx', u: 'square units', tip: 'If the curve dips below the x-axis, that part of the integral is negative. For area, add the absolute value of each part.' }
  }
];
