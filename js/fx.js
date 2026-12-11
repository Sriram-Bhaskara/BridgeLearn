const fx = {
  calm() {
    return (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  },
  rectOf(container) {
    return container.getBoundingClientRect();
  },
  burst(container, x, y, count) {
    if (!container || fx.calm()) return;
    const live = container.querySelectorAll('.confetti-bit').length;
    const n = Math.min(count || 16, Math.max(0, 60 - live));
    const colors = ['#FFD93D', '#4DB8FF', '#FF7A6B', '#6BCB77', '#A78BFA'];
    for (let i = 0; i < n; i++) {
      const bit = document.createElement('span');
      bit.className = 'confetti-bit';
      bit.style.left = `${x}px`;
      bit.style.top = `${y}px`;
      bit.style.background = colors[i % colors.length];
      const angle = Math.random() * Math.PI * 2;
      const dist = 55 + Math.random() * 140;
      bit.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      bit.style.setProperty('--dy', `${Math.sin(angle) * dist + 70}px`);
      bit.style.setProperty('--rot', `${Math.random() * 720 - 360}deg`);
      container.appendChild(bit);
      setTimeout(() => bit.remove(), 1100);
    }
  },
  float(container, x, y, text, tone) {
    if (!container) return;
    const node = document.createElement('span');
    node.className = 'fx-float';
    node.textContent = text;
    if (tone === 'soft') node.style.color = '#B45309';
    node.style.left = `${x}px`;
    node.style.top = `${y}px`;
    if (fx.calm()) node.style.animation = 'none';
    container.appendChild(node);
    setTimeout(() => node.remove(), fx.calm() ? 700 : 1100);
  },
  ring(container, x, y, color) {
    if (!container || fx.calm()) return;
    const node = document.createElement('span');
    node.className = 'fx-ring';
    if (color) node.style.borderColor = color;
    node.style.left = `${x}px`;
    node.style.top = `${y}px`;
    container.appendChild(node);
    setTimeout(() => node.remove(), 700);
  },
  whoosh() {
    if (!isAudioOn || fx.calm()) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    try {
      const dur = 0.32;
      const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        const t = i / data.length;
        data[i] = (Math.random() * 2 - 1) * (1 - t) * 0.5;
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(420, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(2400, ctx.currentTime + dur);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start();
    } catch (e) {}
  },
  shake(stage) {
    if (!stage || fx.calm()) return;
    stage.classList.remove('shake');
    void stage.offsetWidth;
    stage.classList.add('shake');
    setTimeout(() => stage.classList.remove('shake'), 500);
  },
  streakBanner(container, text, tone) {
    if (!container) return;
    const node = document.createElement('div');
    node.className = 'streak-banner';
    node.textContent = text;
    if (tone === 'fire') {
      node.style.background = 'linear-gradient(135deg, #FF7A6B, #FFD93D 70%)';
    } else if (tone === 'ice') {
      node.style.background = 'linear-gradient(135deg, #4DB8FF, #A78BFA)';
    } else if (tone === 'gold') {
      node.style.background = 'linear-gradient(135deg, #FFD93D, #F59E0B)';
    }
    container.appendChild(node);
    setTimeout(() => node.remove(), 1400);
  },
  sparkleTrail(container, x, y, count) {
    if (!container || fx.calm()) return;
    const symbols = ['✨', '⭐', '💫', '🌟'];
    const n = count || 6;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'sparkle-trail';
      s.textContent = symbols[i % symbols.length];
      s.style.left = `${x}px`;
      s.style.top = `${y}px`;
      s.style.setProperty('--sx', `${(Math.random() - 0.5) * 120}px`);
      s.style.animationDelay = `${i * 60}ms`;
      container.appendChild(s);
      setTimeout(() => s.remove(), 1100);
    }
  },
  combo(container, x, y, text) {
    if (!container) return;
    const node = document.createElement('div');
    node.className = 'combo-popup';
    node.textContent = text;
    node.style.left = `${x}px`;
    node.style.top = `${y}px`;
    container.appendChild(node);
    setTimeout(() => node.remove(), 1050);
  },
  stageGlow(container, tone) {
    if (!container || fx.calm()) return;
    let glow = container.querySelector('.stage-glow');
    if (!glow) {
      glow = document.createElement('div');
      glow.className = 'stage-glow';
      container.appendChild(glow);
    }
    glow.classList.remove('fire', 'ice');
    if (tone) glow.classList.add(tone);
    setTimeout(() => glow.classList.remove('fire', 'ice'), 800);
  },
  starRain(container, count) {
    if (!container || fx.calm()) return;
    const symbols = ['⭐', '🌟', '✨', '💫', '🎉'];
    const w = container.clientWidth || 600;
    const h = container.clientHeight || 400;
    const n = count || 30;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'star-rain-bit';
      s.textContent = symbols[i % symbols.length];
      s.style.left = `${Math.random() * w}px`;
      s.style.setProperty('--d', `${1.6 + Math.random() * 1.6}s`);
      s.style.setProperty('--fall', `${h + 60}px`);
      s.style.setProperty('--spin', `${Math.random() * 720 - 360}deg`);
      s.style.animationDelay = `${Math.random() * 400}ms`;
      container.appendChild(s);
      setTimeout(() => s.remove(), 3400);
    }
  },
  chord(baseHz) {
    if (!isAudioOn || fx.calm()) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const ratios = [1, 1.26, 1.5, 2];
      ratios.forEach((r, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime((baseHz || 440) * r, now + i * 0.06);
        g.gain.setValueAtTime(0, now + i * 0.06);
        g.gain.linearRampToValueAtTime(0.08, now + i * 0.06 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.06 + 0.38);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(now + i * 0.06);
        osc.stop(now + i * 0.06 + 0.4);
      });
    } catch (e) {}
  }
};
