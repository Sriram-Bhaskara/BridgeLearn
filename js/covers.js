const BLCovers = (() => {
  const FALLBACK = {
    maths: ['π r²', 'f(x)', 'x² + y²', 'Σ n', '√x', '∫ f(x) dx', 'sin θ', 'dy ÷ dx'],
    physics: ['F = m × a', 'v = u + at', 'E = m c²', 'P = W ÷ t', 'λ = v ÷ f', 'V = I × R'],
    chemistry: ['H₂O', 'n = m ÷ M', 'CO₂', 'pH = 7', 'NaCl', 'e⁻'],
    science: ['H₂O', 'O₂', 'CO₂', 'g = 9.8 m/s²', '1 kg = 1000 g', '100 °C']
  };
  const CURVES = {
    maths: 'M0 42 C 22 6, 44 6, 66 30 S 110 62, 134 34 S 178 4, 200 20',
    physics: 'M0 58 Q 100 -34 200 58',
    chemistry: 'M0 6 C 36 46, 84 56, 200 58',
    science: 'M0 46 C 30 46, 40 18, 62 18 S 96 50, 124 40 S 170 14, 200 22'
  };
  const SLOTS = ['cf-a', 'cf-b'];
  const words = /^[a-z\s]+$/i;
  const escHtml = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function seeded(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
    let a = h >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const GENERIC = new Set(['rearranging', 'units', 'balance', 'scientific-notation']);
  const clean = f => String(f || '').trim();
  const usable = (f, max) => f && f.length <= max && !words.test(f);

  function formulas(row, rnd) {
    const curated = (window.BL_COVER_FORMULAS || {})[`${row.strand}|${row.chapter}`];
    if (curated && curated.length) return curated.slice(0, 3);
    const as = window.BL_CONCEPT_AS || {};
    const cons = window.BL_CONCEPTS || {};
    const specific = [];
    const generic = [];
    (row.concepts || []).forEach(c => {
      const forms = as[c] || {};
      const own = forms[row.strand] || (row.strand === 'science' ? forms.physics : null);
      const list = GENERIC.has(c) ? generic : specific;
      if (own) list.push(clean(own.f));
      list.push(clean((cons[c] || {}).form));
    });
    const pool = (FALLBACK[row.strand] || FALLBACK.maths).slice();
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const hero = [clean(row.f), ...specific, ...pool].find(f => usable(f, 18));
    const floats = [];
    [...specific, ...pool, ...generic].forEach(f => {
      if (floats.length < 2 && usable(f, 14) && f !== hero && !floats.includes(f)) floats.push(f);
    });
    return [hero, ...floats];
  }

  function cover(row, labelHtml) {
    const rnd = seeded(row.id);
    const [hero, ...rest] = formulas(row, rnd);
    const floats = rest.map((f, i) => {
      const dx = Math.round(4 + rnd() * 8) * (rnd() > 0.5 ? 1 : -1);
      const dy = Math.round(4 + rnd() * 7) * (rnd() > 0.5 ? 1 : -1);
      const dur = (8 + rnd() * 6).toFixed(1);
      const delay = (-rnd() * 10).toFixed(1);
      const depth = Math.round(8 + rnd() * 10);
      return `<span class="cover-f ${SLOTS[i]}" style="--dx:${dx}px;--dy:${dy}px;--dur:${dur}s;--delay:${delay}s;--depth:${depth}px">${escHtml(f)}</span>`;
    }).join('');
    const path = CURVES[row.strand] || CURVES.maths;
    return `<span class="cover">
      <span class="cover-art" aria-hidden="true">
        <svg class="cover-curve" viewBox="0 0 200 60" preserveAspectRatio="none"><path d="${path}" pathLength="1"/></svg>
        ${floats}
        <span class="cover-hero${hero && hero.length > 17 ? ' xlong' : hero && hero.length > 13 ? ' long' : ''}">${escHtml(hero || row.chapter)}</span>
      </span>
      ${labelHtml || ''}
    </span>`;
  }

  function reset(card) {
    card.classList.remove('tilt');
    ['--rx', '--ry', '--px', '--py', '--mx', '--my'].forEach(k => card.style.removeProperty(k));
  }

  function bind(grid) {
    if (!grid || grid.dataset.coverBound) return;
    grid.dataset.coverBound = '1';
    let raf = 0;
    let last = null;
    grid.addEventListener('pointermove', e => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      if (typeof fx !== 'undefined' && fx.calm && fx.calm()) return;
      const card = e.target.closest('.chapter-card');
      if (!card) return;
      last = { card, x: e.clientX, y: e.clientY };
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const { card: c, x, y } = last;
        const r = c.getBoundingClientRect();
        const px = Math.max(-0.5, Math.min(0.5, (x - r.left) / r.width - 0.5));
        const py = Math.max(-0.5, Math.min(0.5, (y - r.top) / r.height - 0.5));
        c.style.setProperty('--rx', `${(-py * 8).toFixed(2)}deg`);
        c.style.setProperty('--ry', `${(px * 10).toFixed(2)}deg`);
        c.style.setProperty('--px', px.toFixed(3));
        c.style.setProperty('--py', py.toFixed(3));
        const cv = c.querySelector('.cover');
        if (cv) {
          const cr = cv.getBoundingClientRect();
          c.style.setProperty('--mx', `${(((x - cr.left) / cr.width) * 100).toFixed(1)}%`);
          c.style.setProperty('--my', `${(((y - cr.top) / cr.height) * 100).toFixed(1)}%`);
        }
        c.classList.add('tilt');
      });
    });
    grid.addEventListener('pointerout', e => {
      const card = e.target.closest('.chapter-card');
      if (card && !card.contains(e.relatedTarget)) reset(card);
    });
  }

  return { cover, bind };
})();
