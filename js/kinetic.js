const BLKinetic = (() => {
  const WORDS = {
    physics: { word: 'Physics', fill: '#C2603A', core: '#C14A22', bloom: '#7A2410', shift: '#E8794A', angle: 28, path: 'slide' },
    chemistry: { word: 'Chemistry', fill: '#FF4F7B', core: '#FF2E63', bloom: '#C2124A', shift: '#FF8FB1', angle: -28, path: 'fall' },
    maths: { word: 'Mathematics', core: '#2962FF', bloom: '#00B0FF', shift: '#B388FF', angle: 24, path: 'sweep' },
    science: { word: 'Science', core: '#2BFF88', bloom: '#00E676', shift: '#00E5FF', angle: 28, path: 'rise' }
  };
  const IN = 'cubic-bezier(0.16, 1, 0.3, 1)';
  const OUT = 'cubic-bezier(0.7, 0, 0.84, 0)';
  let live = null;

  const reduced = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const lerp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];

  function stop() {
    if (!live) return;
    clearTimeout(live.timer);
    live.anims.forEach(a => a.cancel());
    live.el.remove();
    live = null;
  }

  function tf(pt, r, skew = 0, sx = 1, s = 1) {
    return `translate(-50%, -50%) translate3d(${pt[0].toFixed(1)}px, ${pt[1].toFixed(1)}px, 0) rotate(${-r}deg) skewX(${skew}deg) scale(${sx * s}, ${s})`;
  }

  function route(cfg, W, H, lane) {
    const a = cfg.angle * Math.PI / 180;
    const ux = Math.cos(a), uy = -Math.sin(a);
    const far = Math.hypot(W, H) * 0.9;
    const drift = Math.min(W, 1400) * 0.05;
    const at = (f, d) => [f[0] + ux * d, f[1] + uy * d];
    if (cfg.path === 'slide') { const f = [0, (lane ?? 0) * H], x = W * 0.5 + Math.min(W, 1400) * 0.55; return { a: [x, f[1]], b: [drift, f[1]], c: [-drift, f[1]], d: [-x, f[1]], dir: -1 }; }
    if (cfg.path === 'rise') { const f = [0, (lane ?? -0.1) * H]; return { a: at(f, -far), b: at(f, -drift), c: at(f, drift), d: at(f, far), dir: 1 }; }
    if (cfg.path === 'fall') { const f = [0, (lane ?? 0.04) * H]; return { a: at(f, far), b: at(f, drift), c: at(f, -drift), d: at(f, -far), dir: -1 }; }
    const f = [0, (lane ?? 0.08) * H];
    return { a: at(f, -0.42 * W), b: at(f, -drift), c: at(f, drift), d: at(f, far), dir: 1 };
  }

  function wordFrames(cfg, p) {
    const r = cfg.angle;
    if (cfg.path === 'sweep') return [
      { offset: 0, transform: tf(p.a, r, 0, 1, 0.85), opacity: 0, easing: IN },
      { offset: 0.22, transform: tf(p.b, r, 0, 1, 1.05), opacity: 1, easing: 'ease-out' },
      { offset: 0.32, transform: tf(lerp(p.b, p.c, 0.25), r), opacity: 1, easing: 'linear' },
      { offset: 0.7, transform: tf(p.c, r), opacity: 1, easing: OUT },
      { offset: 1, transform: tf(p.d, r, 0, 1.2), opacity: 1 }
    ];
    const skew = cfg.path === 'fall' ? 10 : 0;
    return [
      { offset: 0, transform: tf(p.a, r, skew, 1.15), easing: IN },
      { offset: 0.3, transform: tf(p.b, r), easing: 'linear' },
      { offset: 0.68, transform: tf(p.c, r), easing: OUT },
      { offset: 1, transform: tf(p.d, r, skew, 1.15) }
    ];
  }

  function ghostFrames(cfg, p, len, alpha) {
    const hold = cfg.path === 'sweep' ? [0.22, 0.7] : [0.3, 0.68];
    const fast = `translateX(${(-p.dir * len).toFixed(2)}em) scaleX(1.25)`;
    return [
      { offset: 0, transform: fast, opacity: alpha },
      { offset: hold[0], transform: 'none', opacity: 0 },
      { offset: hold[1], transform: 'none', opacity: 0 },
      { offset: 1, transform: fast, opacity: alpha }
    ];
  }

  function accentFrames(cfg) {
    if (cfg.path === 'sweep') return [
      { offset: 0, transform: 'scaleX(0)', opacity: 0 },
      { offset: 0.22, transform: 'scaleX(0)', opacity: 0, easing: IN },
      { offset: 0.5, transform: 'scaleX(1)', opacity: 1 },
      { offset: 0.7, transform: 'scaleX(1)', opacity: 1 },
      { offset: 1, transform: 'scaleX(1)', opacity: 0 }
    ];
    return [
      { offset: 0, transform: 'scaleX(0.3)', opacity: 0, easing: IN },
      { offset: 0.3, transform: 'scaleX(1)', opacity: 1 },
      { offset: 0.68, transform: 'scaleX(0.85)', opacity: 0.85, easing: OUT },
      { offset: 1, transform: 'scaleX(1.4)', opacity: 0 }
    ];
  }

  function letterFrames(cfg) {
    if (cfg.path === 'fall') return [{ transform: 'translateY(-0.55em) rotate(-14deg) scale(0.6)', opacity: 0 }, { transform: 'none', opacity: 1 }];
    return [{ transform: 'translateY(0.55em) scale(0.6)', opacity: 0 }, { transform: 'none', opacity: 1 }];
  }

  function build(cfg) {
    const w = document.createElement('div');
    w.className = `kt-word kt-${cfg.path}`;
    w.style.setProperty('--core', cfg.core);
    w.style.setProperty('--bloom', cfg.bloom);
    w.style.setProperty('--shift', cfg.shift);
    if (cfg.fill) w.style.setProperty('--fill', cfg.fill);
    const letters = [...cfg.word].map(ch => `<span class="kt-l">${ch}</span>`).join('');
    w.innerHTML = `<span class="kt-ghost kt-g1">${cfg.word}</span><span class="kt-ghost kt-g2">${cfg.word}</span><span class="kt-text">${letters}</span><span class="kt-acc"></span>`;
    return w;
  }

  function play(ids, opts = {}) {
    const list = ids.map(id => WORDS[id]).filter(Boolean);
    if (!list.length || !document.body.animate) return;
    stop();
    const calm = reduced();
    const T = calm ? 900 : (opts.dur || 1600);
    const gap = calm ? T : (opts.gap || 0);
    const total = T + gap * (list.length - 1);
    const W = window.innerWidth, H = window.innerHeight;
    const el = document.createElement('div');
    el.className = `kt-overlay${list.length > 1 ? ' kt-trio' : ''}`;
    el.setAttribute('aria-hidden', 'true');
    document.body.appendChild(el);
    const anims = [];
    const run = (node, frames, delay, dur = T) => anims.push(node.animate(frames, { duration: dur, delay, fill: 'both' }));
    list.forEach((cfg, k) => {
      const w = build(cfg);
      el.appendChild(w);
      const delay = k * gap;
      const p = route(cfg, W, H, opts.lanes ? opts.lanes[k] : undefined);
      if (calm) {
        const mid = lerp(p.b, p.c, 0.5);
        run(w, [{ transform: tf(mid, cfg.angle), opacity: 0 }, { transform: tf(mid, cfg.angle), opacity: 1, offset: 0.25 }, { transform: tf(mid, cfg.angle), opacity: 1, offset: 0.75 }, { transform: tf(mid, cfg.angle), opacity: 0 }], delay);
        return;
      }
      run(w, wordFrames(cfg, p), delay);
      run(w.querySelector('.kt-g1'), ghostFrames(cfg, p, 0.35, 0.8), delay);
      run(w.querySelector('.kt-g2'), ghostFrames(cfg, p, 0.18, 0.55), delay);
      run(w.querySelector('.kt-acc'), accentFrames(cfg), delay);
      if (cfg.path !== 'sweep') {
        const ls = [...w.querySelectorAll('.kt-l')];
        const lf = letterFrames(cfg);
        ls.forEach((l, i) => {
          const order = cfg.path === 'fall' ? ls.length - 1 - i : i;
          anims.push(l.animate(lf, { duration: 420, delay: delay + order * 25, easing: IN, fill: 'backwards' }));
        });
      }
    });
    anims.push(el.animate([{ opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 1, offset: 0.86 }, { opacity: 0 }], { duration: total, fill: 'both' }));
    live = { el, anims, timer: setTimeout(stop, total + 60) };
  }

  return {
    play,
    stop,
    login: () => play(['physics', 'chemistry', 'maths'], { dur: 1100, gap: 850 }),
    subject: id => play([id])
  };
})();
