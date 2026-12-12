(() => {
  const VIEWS = ['view-welcome', 'view-auth'];
  const HORIZON = 0.68;
  const CELL = 64;
  const STAR_COUNT = 180;
  const STAR_AREA = 1280 * 720;
  const FLOOR_ROWS = 44;
  const ROW_DEPTH = 0.32;
  const SCROLL_SPEED = 0.55;
  const LANES = 24;
  const BLUE = '#3b82f6';

  const canvas = document.createElement('canvas');
  canvas.id = 'arcade-bg';
  canvas.className = 'off';
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  document.body.prepend(canvas);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let calm = reducedMotion.matches;

  let W = 0, H = 0, dpr = 1, horizon = 0, laneGap = 0;
  let base = null, overlay = null;
  let stars = [], glitches = [];
  let scroll = 0, last = 0, raf = 0, nextGlitch = 0, pendingResize = 0, on = false;

  const rand = (a, b) => a + Math.random() * (b - a);
  const snap = v => Math.round(v * dpr) / dpr;
  const pixelRatio = () => Math.min(window.devicePixelRatio || 1, 2);
  const starTarget = () => Math.round(STAR_COUNT * Math.min(1, Math.max(0.3, (W * H) / STAR_AREA)));

  function makeLayer() {
    const c = document.createElement('canvas');
    c.width = canvas.width;
    c.height = canvas.height;
    const g = c.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    return [c, g];
  }

  function makeStars() {
    stars = [];
    const count = starTarget();
    for (let i = 0; i < count; i++) {
      const dash = Math.random() < 0.2;
      const size = 2 + Math.floor(Math.random() * 3);
      const pick = Math.random();
      stars.push({
        x: Math.random() * W,
        y: Math.random(),
        w: dash ? 8 : size,
        h: dash ? 3 : size,
        color: pick < 0.6 ? '#ffffff' : pick < 0.8 ? '#3b82f6' : '#38bdf8',
        speed: rand(0.5, 2.5),
        phase: rand(0, Math.PI * 2),
        drift: rand(0.05, 0.2)
      });
    }
  }

  function buildBase() {
    const [c, g] = makeLayer();

    const sky = g.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#01030f');
    sky.addColorStop(0.6, '#04102e');
    sky.addColorStop(1, '#0a1a4a');
    g.fillStyle = sky;
    g.fillRect(0, 0, W, H);

    const rx = Math.max(W, H) * 0.75;
    g.save();
    g.translate(W / 2, horizon);
    g.scale(1, 0.2);
    const glow = g.createRadialGradient(0, 0, 0, 0, 0, rx);
    glow.addColorStop(0, 'rgba(37, 99, 235, 0.25)');
    glow.addColorStop(1, 'rgba(37, 99, 235, 0)');
    g.fillStyle = glow;
    g.fillRect(-rx, -rx, rx * 2, rx * 2);
    g.restore();

    g.strokeStyle = 'rgba(59, 130, 246, 0.05)';
    g.lineWidth = 1;
    g.beginPath();
    for (let x = 0; x <= W; x += CELL) { g.moveTo(x + 0.5, 0); g.lineTo(x + 0.5, H); }
    for (let y = 0; y <= H; y += CELL) { g.moveTo(0, y + 0.5); g.lineTo(W, y + 0.5); }
    g.stroke();

    const fade = g.createLinearGradient(0, horizon, 0, H);
    fade.addColorStop(0, 'rgba(59, 130, 246, 0)');
    fade.addColorStop(0.3, 'rgba(59, 130, 246, 0.05)');
    fade.addColorStop(1, 'rgba(59, 130, 246, 0.22)');
    g.strokeStyle = fade;
    g.beginPath();
    for (let j = -LANES; j <= LANES; j++) {
      g.moveTo(W / 2, horizon);
      g.lineTo(W / 2 + j * laneGap, H);
    }
    g.stroke();

    base = c;
  }

  function buildOverlay() {
    const [c, g] = makeLayer();
    g.fillStyle = 'rgba(0, 0, 0, 0.08)';
    for (let y = 0; y < H; y += 3) g.fillRect(0, y, W, 1);
    const vignette = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.hypot(W, H) / 2);
    vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vignette.addColorStop(1, 'rgba(0, 0, 0, 0.6)');
    g.fillStyle = vignette;
    g.fillRect(0, 0, W, H);
    overlay = c;
  }

  function drawFloor(dt) {
    scroll = (scroll + dt * SCROLL_SPEED) % 1;
    const depth = H - horizon;
    const cx = W / 2;
    const rows = [];
    for (let k = 0; k < FLOOR_ROWS; k++) {
      const z = 1 + (k - scroll) * ROW_DEPTH;
      if (z <= 0) continue;
      const y = horizon + depth / z;
      if (y > H + 2) continue;
      const near = (y - horizon) / depth;
      const fade = Math.pow(Math.min(1, Math.max(0, (near - 0.05) / 0.45)), 1.5);
      if (fade > 0.004) rows.push([y, near, fade]);
    }

    ctx.save();
    ctx.lineWidth = 2;
    ctx.shadowColor = BLUE;
    ctx.shadowBlur = 8;
    for (const [y, near, fade] of rows) {
      ctx.strokeStyle = `rgba(59, 130, 246, ${((0.5 + 0.4 * near) * fade).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    ctx.restore();

    ctx.fillStyle = 'rgb(96, 165, 250)';
    for (const [y, near, fade] of rows) {
      ctx.globalAlpha = 0.35 * fade;
      const gap = laneGap * near;
      const from = Math.max(-LANES, Math.ceil(-cx / gap));
      const to = Math.min(LANES, Math.floor((W - cx) / gap));
      for (let j = from; j <= to; j++) ctx.fillRect(snap(cx + j * gap) - 1, snap(y) - 1, 2, 2);
    }
    ctx.globalAlpha = 1;

    ctx.save();
    ctx.strokeStyle = BLUE;
    ctx.lineWidth = 2;
    ctx.shadowColor = BLUE;
    ctx.shadowBlur = 20;
    ctx.beginPath();
    ctx.moveTo(0, horizon);
    ctx.lineTo(W, horizon);
    ctx.stroke();
    ctx.stroke();
    ctx.restore();
  }

  function drawStars(now, dt) {
    const sky = horizon - 10;
    const frames = dt * 60;
    const t = now / 1000;
    for (const s of stars) {
      s.x -= s.drift * frames;
      if (s.x < -s.w) s.x += W + s.w;
      ctx.globalAlpha = 0.2 + 0.8 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
      ctx.fillStyle = s.color;
      ctx.fillRect(snap(s.x), snap(s.y * sky), s.w, s.h);
    }

    if (!calm) {
      if (now >= nextGlitch) {
        const count = 2 + Math.floor(Math.random() * 4);
        for (let i = 0; i < count; i++) {
          glitches.push({ x: rand(0, W - 12), y: rand(0, sky), w: Math.random() < 0.5 ? 8 : 12, start: now, life: rand(350, 700), rate: rand(170, 220) });
        }
        nextGlitch = now + rand(2000, 4000);
      }
      glitches = glitches.filter(g => now - g.start < g.life);
      ctx.fillStyle = '#ffffff';
      ctx.globalAlpha = 0.9;
      for (const g of glitches) {
        if (Math.floor((now - g.start) / g.rate) % 2 === 0) ctx.fillRect(snap(g.x), snap(g.y), g.w, 3);
      }
    }
    ctx.globalAlpha = 1;
  }

  function render(now, dt) {
    if (!base) return;
    ctx.drawImage(base, 0, 0, W, H);
    drawFloor(dt);
    drawStars(now, dt);
    ctx.drawImage(overlay, 0, 0, W, H);
  }

  function resize() {
    const prevW = W;
    dpr = pixelRatio();
    W = canvas.clientWidth || window.innerWidth;
    H = canvas.clientHeight || window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    horizon = Math.round(H * HORIZON);
    laneGap = Math.max(W / 10, 80);
    const target = starTarget();
    if (!stars.length || Math.abs(stars.length - target) > target * 0.25) makeStars();
    else if (prevW && prevW !== W) stars.forEach(s => { s.x = (s.x / prevW) * W; });
    buildBase();
    buildOverlay();
  }

  function frame(now) {
    if (pixelRatio() !== dpr) resize();
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60;
    last = now;
    render(now, dt);
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
  }

  function start() {
    stop();
    last = 0;
    glitches = [];
    if (!on) return;
    if (calm) {
      render(performance.now(), 0);
      return;
    }
    nextGlitch = performance.now() + rand(2000, 4000);
    raf = requestAnimationFrame(frame);
  }

  function active() {
    if (document.body.classList.contains('high-contrast')) return false;
    return VIEWS.some(id => {
      const v = document.getElementById(id);
      return v && !v.classList.contains('hidden');
    });
  }

  function sync() {
    const want = active();
    if (want === on) return;
    on = want;
    canvas.classList.toggle('off', !on);
    if (on) resize();
    start();
  }

  window.addEventListener('resize', () => {
    if (!on || pendingResize) return;
    pendingResize = requestAnimationFrame(() => {
      pendingResize = 0;
      if (!on) return;
      resize();
      render(performance.now(), 0);
    });
  });
  const onMotionChange = e => { calm = e.matches; start(); };
  if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', onMotionChange);
  else if (reducedMotion.addListener) reducedMotion.addListener(onMotionChange);

  const watcher = new MutationObserver(sync);
  watcher.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  VIEWS.forEach(id => {
    const v = document.getElementById(id);
    if (v) watcher.observe(v, { attributes: true, attributeFilter: ['class'] });
  });

  sync();
})();
