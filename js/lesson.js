const BLLesson = (() => {
  const W = 960, H = 540;
  const CANCEL = { cancelled: true };
  let canvas = null, ctx = null, raf = 0;
  let runId = 0, paused = false, playing = false;
  let ents = new Map();
  let current = null;
  let stageAt = [];
  const cam = { x: 480, y: 270, z: 1 };

  const calm = () => (typeof fx !== 'undefined' && fx.calm && fx.calm());
  const now = () => performance.now();
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  const easeIn = t => t * t;
  const easeInOut = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const easeBack = t => { const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
  const PAIR = ['#D4FF3F', '#4DE8FF', '#FF9A3D', '#FF5FD2', '#A78BFA'];
  const clamp01 = t => Math.max(0, Math.min(1, t));

  function el(id) { return document.getElementById(id); }

  function init() {
    canvas = el('lesson-canvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    resize();
    window.addEventListener('resize', resize);
    if (typeof tutorInit === 'function') tutorInit();
  }

  function resize() {
    if (!canvas) return;
    const r = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(320, r.width || 960);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(w * (H / W) * dpr);
  }

  function loop() {
    draw();
    raf = requestAnimationFrame(loop);
  }

  function tween(ent, key, to, ms, ease) {
    const from = ent[key];
    if (calm() || !ms) { ent[key] = to; return; }
    ent.tweens = ent.tweens || {};
    ent.tweens[key] = { from, to, start: now(), ms, ease: ease || easeOut };
  }

  function stepTweens(ent, t) {
    if (!ent.tweens) return;
    Object.entries(ent.tweens).forEach(([key, tw]) => {
      const p = clamp01((t - tw.start) / tw.ms);
      ent[key] = tw.from + (tw.to - tw.from) * tw.ease(p);
      if (p >= 1) delete ent.tweens[key];
    });
  }

  function grow(ent, t) {
    if (calm()) return 1;
    return clamp01((t - ent.born) / (ent.growMs || 700));
  }

  function rr(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  const T = { ink: '#F4F4F6', sub: '#A1A1B5', faint: '#6E6E85', card: '#1A1A25', cardHi: '#262040', line: '#30303F', accent: '#D4FF3F', violet: '#A78BFA', pink: '#FF5FD2', orange: '#FF9A3D', cyan: '#4DE8FF' };
  const SANS = "'Space Grotesk', system-ui, sans-serif";
  const MONO = "'JetBrains Mono', ui-monospace, Consolas, monospace";

  function boost(size) {
    const shown = canvas.getBoundingClientRect().width || W;
    const k = Math.min(1.3, Math.max(1, 620 / shown));
    return size < 30 ? Math.min(size * k, 32) : size;
  }

  function text(str, x, y, size, color, align, weight, family) {
    ctx.font = `${weight || 700} ${boost(size)}px ${family || SANS}`;
    ctx.fillStyle = color || T.ink;
    ctx.textAlign = align || 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(str, x, y);
  }

  function fitText(str, x, y, maxW, size, color, align, weight, family, maxLines) {
    str = String(str);
    maxLines = maxLines || 2;
    let s = size;
    const setFont = () => { ctx.font = `${weight || 700} ${boost(s)}px ${family || SANS}`; };
    setFont();
    while (ctx.measureText(str).width > maxW && s > size * 0.72) { s -= 1; setFont(); }
    let lines = [str];
    if (ctx.measureText(str).width > maxW) {
      lines = [];
      let cur = '';
      str.split(' ').forEach(w => {
        const trial = cur ? `${cur} ${w}` : w;
        if (!cur || ctx.measureText(trial).width <= maxW) cur = trial;
        else { lines.push(cur); cur = w; }
      });
      lines.push(cur);
      if (lines.length > maxLines) {
        lines = lines.slice(0, maxLines);
        let l = lines[maxLines - 1];
        while (l.length > 1 && ctx.measureText(`${l}…`).width > maxW) l = l.slice(0, -1);
        lines[maxLines - 1] = `${l}…`;
      }
    }
    const lh = boost(s) * 1.2;
    ctx.fillStyle = color || T.ink;
    ctx.textAlign = align || 'center';
    ctx.textBaseline = 'middle';
    lines.forEach((l, i) => ctx.fillText(l, x, y + (i - (lines.length - 1) / 2) * lh));
  }

  function drawBackground() {
    ctx.fillStyle = '#0E0E16';
    ctx.fillRect(0, 0, W, H);
    const g = ctx.createRadialGradient(W * 0.85, H * 0.1, 10, W * 0.85, H * 0.1, W * 0.7);
    g.addColorStop(0, 'rgba(167,139,250,0.22)');
    g.addColorStop(1, 'rgba(167,139,250,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    const g2 = ctx.createRadialGradient(W * 0.1, H, 10, W * 0.1, H, W * 0.5);
    g2.addColorStop(0, 'rgba(212,255,63,0.10)');
    g2.addColorStop(1, 'rgba(212,255,63,0)');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    for (let x = 24; x < W; x += 32) for (let y = 24; y < H; y += 32) ctx.fillRect(x, y, 2, 2);
  }

  const painters = {
    title(e, t) {
      const p = grow(e, t);
      ctx.globalAlpha = p;
      text(e.text, W / 2, H / 2 - 30, 48, T.ink, 'center', 700);
      if (e.sub) text(e.sub, W / 2, H / 2 + 30, 24, T.accent, 'center', 500);
      ctx.globalAlpha = 1;
    },
    actor(e) {
      ctx.save();
      ctx.translate(e.x, e.y);
      const ok = typeof drawActorArt === 'function' && drawActorArt(ctx, e.kind, e.size);
      if (!ok) { ctx.fillStyle = T.violet; rr(-e.size / 2, -e.size / 2, e.size, e.size, 12); ctx.fill(); }
      ctx.restore();
      if (e.label) text(e.label, e.x, e.y + e.size / 2 + 22, 22, T.ink);
    },
    arrow(e, t) {
      const p = grow(e, t);
      const x2 = e.x1 + (e.x2 - e.x1) * p, y2 = e.y1 + (e.y2 - e.y1) * p;
      ctx.strokeStyle = e.color; ctx.fillStyle = e.color; ctx.lineWidth = 10; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(e.x1, e.y1); ctx.lineTo(x2, y2); ctx.stroke();
      const ang = Math.atan2(e.y2 - e.y1, e.x2 - e.x1);
      ctx.beginPath();
      ctx.moveTo(x2 + Math.cos(ang) * 14, y2 + Math.sin(ang) * 14);
      ctx.lineTo(x2 + Math.cos(ang + 2.4) * 18, y2 + Math.sin(ang + 2.4) * 18);
      ctx.lineTo(x2 + Math.cos(ang - 2.4) * 18, y2 + Math.sin(ang - 2.4) * 18);
      ctx.closePath(); ctx.fill();
      if (e.label && p > 0.6) text(e.label, (e.x1 + e.x2) / 2, e.y1 - 28, 24, e.color);
    },
    table(e, t) {
      const rowH = 70, colW = [240, 380];
      e.rows.forEach((row, i) => {
        const p = calm() ? 1 : clamp01((t - e.born - i * 450) / 450);
        if (p <= 0) return;
        ctx.globalAlpha = p;
        const y = e.y + i * (rowH + 12);
        ctx.fillStyle = i === 0 ? T.cardHi : T.card;
        rr(e.x, y, colW[0] + colW[1], rowH, 16); ctx.fill();
        ctx.strokeStyle = i === 0 ? T.violet : T.line; ctx.lineWidth = 2; ctx.stroke();
        fitText(row[0], e.x + 24, y + rowH / 2, colW[0] - 40, 20, T.sub, 'left', 500, SANS, 2);
        fitText(row[1], e.x + colW[0] + 20, y + rowH / 2, colW[1] - 40, 28, i === 0 ? T.accent : T.ink, 'left', 700, MONO, 2);
        ctx.globalAlpha = 1;
      });
    },
    bridge(e, t) {
      const n = e.sources.length;
      const cardH = 104, gap = 18;
      const top = H / 2 - (n * cardH + (n - 1) * gap) / 2 + 24;
      const sx = 36, sw = 292, chipX = 384, chipW = 192, tx = 632, tw = 292;
      const midY = H / 2 + 24, chipH = 124;
      const prog = (delay, ms) => calm() ? 1 : clamp01((t - e.born - delay) / ms);
      const linesP = prog(n * 450, 600);
      const chipP = prog(n * 450 + 350, 450);
      const outP = prog(n * 450 + 800, 600);
      const tgtP = prog(n * 450 + 1200, 450);
      text('YOU HAVE MET THIS IDEA BEFORE', W / 2, 40, 18, T.accent, 'center', 700);
      const pulse = (x1, y1, x2, y2, color) => {
        if (calm()) return;
        const f = ((t - e.born) % 2200) / 2200;
        ctx.fillStyle = color;
        ctx.beginPath(); ctx.arc(x1 + (x2 - x1) * f, y1 + (y2 - y1) * f, 6, 0, Math.PI * 2); ctx.fill();
      };
      e.sources.forEach((s, i) => {
        const p = prog(i * 450, 450);
        const y = top + i * (cardH + gap);
        const ly = y + cardH / 2;
        if (linesP > 0) {
          ctx.strokeStyle = s.color; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.globalAlpha = 0.9;
          ctx.beginPath(); ctx.moveTo(sx + sw, ly); ctx.lineTo(sx + sw + (chipX - sx - sw) * linesP, ly + (midY - ly) * linesP); ctx.stroke();
          ctx.globalAlpha = 1;
          if (linesP >= 1) pulse(sx + sw, ly, chipX, midY, s.color);
        }
        if (p <= 0) return;
        ctx.globalAlpha = p;
        const dx = (1 - p) * -50;
        ctx.fillStyle = T.card; rr(sx + dx, y, sw, cardH, 18); ctx.fill();
        ctx.strokeStyle = s.color; ctx.lineWidth = 2; ctx.stroke();
        text(s.tag.toUpperCase(), sx + dx + 18, y + 24, 15, s.color, 'left', 700);
        fitText(s.title, sx + dx + 18, y + 66, sw - 36, 22, T.ink, 'left', 700, SANS, 2);
        ctx.globalAlpha = 1;
      });
      if (chipP > 0) {
        ctx.globalAlpha = chipP;
        ctx.fillStyle = T.accent; rr(chipX, midY - chipH / 2, chipW, chipH, 22); ctx.fill();
        text('SAME IDEA', chipX + chipW / 2, midY - chipH / 2 + 22, 14, '#0E0E16', 'center', 700);
        fitText(e.concept.name, chipX + chipW / 2, midY - 10, chipW - 24, 20, '#0E0E16', 'center', 700, SANS, 2);
        fitText(e.concept.form, chipX + chipW / 2, midY + 32, chipW - 24, 20, '#0E0E16', 'center', 700, MONO, 2);
        ctx.globalAlpha = 1;
      }
      if (outP > 0) {
        ctx.strokeStyle = e.target.color; ctx.lineWidth = 4; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(chipX + chipW, midY); ctx.lineTo(chipX + chipW + (tx - chipX - chipW) * outP, midY); ctx.stroke();
        if (outP >= 1) pulse(chipX + chipW, midY, tx, midY, e.target.color);
      }
      if (tgtP > 0) {
        ctx.globalAlpha = tgtP;
        const th = 150;
        ctx.fillStyle = T.cardHi; rr(tx, midY - th / 2, tw, th, 20); ctx.fill();
        ctx.strokeStyle = e.target.color; ctx.lineWidth = 3; ctx.stroke();
        text(e.target.tag.toUpperCase(), tx + 18, midY - th / 2 + 26, 15, e.target.color, 'left', 700);
        fitText(e.target.title, tx + 18, midY + 14, tw - 36, 26, T.ink, 'left', 700, SANS, 3);
        ctx.globalAlpha = 1;
      }
    },
    graph(e, t) {
      const p = calm() ? 1 : clamp01((t - e.born) / 1200);
      ctx.strokeStyle = T.sub; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(e.x, e.y); ctx.lineTo(e.x, e.y + e.h); ctx.lineTo(e.x + e.w, e.y + e.h); ctx.stroke();
      text(e.xLabel, e.x + e.w / 2, e.y + e.h + 34, 22, T.sub, 'center', 500);
      ctx.save(); ctx.translate(e.x - 46, e.y + e.h / 2); ctx.rotate(-Math.PI / 2);
      text(e.yLabel, 0, 0, 22, T.sub, 'center', 500); ctx.restore();
      for (let i = 0; i <= e.xMax; i++) text(String(i), e.px(i), e.y + e.h + 14, 16, T.faint, 'center', 500, MONO);
      const ySteps = 5;
      for (let i = 0; i <= ySteps; i++) {
        const v = Math.round((e.yMax / ySteps) * i);
        text(String(v), e.x - 18, e.py(v), 16, T.faint, 'right', 500, MONO);
      }
      const [a, b] = e.points;
      const xa = e.px(a[0]), ya = e.py(a[1]), xb = e.px(b[0]), yb = e.py(b[1]);
      ctx.strokeStyle = T.accent; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(xa, ya); ctx.lineTo(xa + (xb - xa) * p, ya + (yb - ya) * p); ctx.stroke();
      ctx.fillStyle = T.accent;
      [[xa, ya], [xb, yb]].forEach(([x, y], i) => { if (i === 0 || p >= 1) { ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI * 2); ctx.fill(); } });
    },
    riseRun(e, t) {
      const g = ents.get(e.graph);
      if (!g) return;
      const p = calm() ? 1 : clamp01((t - e.born) / 900);
      const x1 = g.px(e.from[0]), y1 = g.py(e.from[1]), x2 = g.px(e.to[0]), y2 = g.py(e.to[1]);
      ctx.setLineDash([10, 8]); ctx.lineWidth = 4;
      ctx.strokeStyle = T.orange;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 + (x2 - x1) * Math.min(1, p * 2), y1); ctx.stroke();
      if (p > 0.5) {
        ctx.strokeStyle = T.pink;
        const q = (p - 0.5) * 2;
        ctx.beginPath(); ctx.moveTo(x2, y1); ctx.lineTo(x2, y1 + (y2 - y1) * q); ctx.stroke();
      }
      ctx.setLineDash([]);
      if (p > 0.4) text(`run = ${e.run}`, (x1 + x2) / 2, y1 + 26, 22, T.orange, 'center', 600, MONO);
      if (p > 0.9) text(`rise = ${e.rise}`, x2 + 16, (y1 + y2) / 2, 22, T.pink, 'left', 600, MONO);
    },
    beaker(e, t) {
      const p = grow(e, t);
      const bw = 170, bh = 210, x = e.x - bw / 2, y = e.y - bh;
      ctx.lineWidth = 5; ctx.strokeStyle = T.sub;
      const level = bh * Math.min(1, e.litres) * 0.85 * p;
      ctx.fillStyle = 'rgba(77,232,255,0.22)';
      ctx.fillRect(x + 4, e.y - level, bw - 8, level);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, e.y); ctx.lineTo(x + bw, e.y); ctx.lineTo(x + bw, y); ctx.stroke();
      const dots = Math.round(e.litres * e.perLitre);
      for (let i = 0; i < dots; i++) {
        const dp = calm() ? 1 : clamp01((t - e.born - 500 - i * 350) / 300);
        if (dp <= 0) continue;
        ctx.fillStyle = T.pink;
        ctx.beginPath(); ctx.arc(x + bw / 2 + (i - (dots - 1) / 2) * 44, e.y - level / 2, 14 * dp, 0, Math.PI * 2); ctx.fill();
      }
      text(e.label, e.x, e.y + 32, 24, T.ink);
      if (p >= 1) text(`${dots} mol`, e.x, y - 22, 26, T.pink, 'center', 700, MONO);
    },
    bars(e, t) {
      const total = e.parts.reduce((a, b) => a + b, 0);
      const unit = e.w / total;
      let cx = e.x;
      let n = 0;
      e.parts.forEach((part, gi) => {
        for (let k = 0; k < part; k++) {
          const p = calm() ? 1 : clamp01((t - e.born - n * 220) / 260);
          n++;
          if (p > 0) {
            ctx.globalAlpha = p;
            ctx.fillStyle = e.colors[gi % e.colors.length];
            rr(cx + 4, e.y, unit - 8, e.h, 14); ctx.fill();
            ctx.globalAlpha = 1;
          }
          cx += unit;
        }
      });
      let lx = e.x;
      e.parts.forEach((part, gi) => {
        text(e.labels[gi] || '', lx + (part * unit) / 2, e.y + e.h + 26, 22, T.ink, 'center', 500);
        lx += part * unit;
      });
    },
    hub(e, t) {
      const p = grow(e, t);
      const cx = W / 2, cy = 120;
      const xs = [190, 480, 770], y = 380;
      e.members.forEach((m, i) => {
        const mp = calm() ? 1 : clamp01((t - e.born - 400 - i * 400) / 500);
        if (mp <= 0) return;
        ctx.strokeStyle = m.color; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(cx, cy + 60);
        ctx.bezierCurveTo(cx, cy + 140, xs[i], y - 160, xs[i], y - 80 + (1 - mp) * 40);
        ctx.stroke();
        ctx.globalAlpha = mp;
        ctx.fillStyle = T.card; rr(xs[i] - 130, y - 70, 260, 150, 20); ctx.fill();
        ctx.strokeStyle = m.color; ctx.lineWidth = 2; ctx.stroke();
        text(m.label.toUpperCase(), xs[i], y - 38, 18, m.color, 'center', 700);
        text(m.formula, xs[i], y + 6, 30, T.ink, 'center', 700, MONO);
        text(m.note, xs[i], y + 48, 19, T.sub, 'center', 500);
        ctx.globalAlpha = 1;
      });
      ctx.globalAlpha = p;
      ctx.fillStyle = T.accent; rr(cx - 170, cy - 60, 340, 120, 24); ctx.fill();
      text('CORE IDEA', cx, cy - 28, 16, '#0E0E16', 'center', 700);
      text(e.core, cx, cy + 14, 38, '#0E0E16', 'center', 700, MONO);
      ctx.globalAlpha = 1;
    },
    eq(e, t) {
      const step = Math.min(92, (H - e.y - 16) / Math.max(1, e.lines.length));
      const bh = step - 14;
      e.lines.forEach((line, i) => {
        if (i >= e.shown) return;
        const p = calm() ? 1 : easeOut(clamp01((t - (e.times[i] || 0)) / 500));
        ctx.globalAlpha = p;
        const cur = i === e.shown - 1;
        const y = e.y + i * step + (1 - p) * 18;
        ctx.fillStyle = cur ? T.cardHi : T.card;
        rr(80, y, W - 160, bh, 18); ctx.fill();
        if (cur) { ctx.strokeStyle = T.violet; ctx.lineWidth = 2; ctx.stroke(); }
        text(String(i + 1).padStart(2, '0'), 122, y + bh / 2, 24, cur ? T.accent : T.faint, 'center', 700, MONO);
        fitText(line, 160, y + bh / 2, W - 280, 24, cur ? T.ink : T.sub, 'left', 500, SANS, 2);
        ctx.globalAlpha = 1;
      });
    },
    scene(e, t) {
      const p = calm() ? 1 : easeBack(clamp01((t - e.born) / 800));
      const fl = calm() ? 0 : Math.sin((t - e.born) / 900) * 6;
      const g = ctx.createRadialGradient(W / 2, 210, 10, W / 2, 210, 190);
      g.addColorStop(0, 'rgba(212,255,63,0.25)'); g.addColorStop(1, 'rgba(212,255,63,0)');
      ctx.globalAlpha = clamp01(p);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(W / 2, 210, 190, 0, Math.PI * 2); ctx.fill();
      ctx.save(); ctx.translate(W / 2, 210 + fl); ctx.scale(Math.max(0.01, p), Math.max(0.01, p));
      ctx.font = `120px ${SANS}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(e.icon || '💡', 0, 0);
      ctx.restore();
      const q = calm() ? 1 : clamp01((t - e.born - 500) / 600);
      ctx.globalAlpha = q;
      fitText(e.line, W / 2, 400 + (1 - q) * 16, W - 160, 30, T.ink, 'center', 700, SANS, 2);
      if (e.tag) text(e.tag.toUpperCase(), W / 2, 60, 16, T.accent, 'center', 700);
      ctx.globalAlpha = 1;
    },
    morph(e, t) {
      const a = String(e.from).split(' '), b = String(e.to).split(' ');
      const size = 54;
      ctx.font = `700 ${boost(size)}px ${MONO}`;
      const lay = toks => { const ws = toks.map(x => ctx.measureText(x).width); const gap = 22; const tot = ws.reduce((s, w) => s + w, 0) + gap * (toks.length - 1); let x = W / 2 - tot / 2; return ws.map(w => { const c = x + w / 2; x += w + gap; return c; }); };
      const head = calm() ? 1 : clamp01((t - e.born) / 500);
      ctx.globalAlpha = head;
      text(e.fromTag ? e.fromTag.toUpperCase() : 'WHAT YOU KNEW', W / 2, 92, 16, T.cyan, 'center', 700);
      fitText(e.from, W / 2, 130, W - 200, 28, T.sub, 'center', 600, MONO, 1);
      ctx.globalAlpha = 1;
      const same = a.length === b.length;
      const la = lay(a), lb = lay(b);
      const n = same ? a.length : 1;
      let pair = 0, done = true;
      for (let i = 0; i < n; i++) {
        const pi = calm() ? 1 : easeInOut(clamp01((t - e.born - 900 - i * 420) / 700));
        if (pi < 1) done = false;
        if (!same) {
          ctx.globalAlpha = 1 - pi; text(e.from, W / 2, 270 - pi * 24, size, T.ink, 'center', 700, MONO);
          ctx.globalAlpha = pi; text(e.to, W / 2, 270 + (1 - pi) * 24, size, T.accent, 'center', 700, MONO);
          continue;
        }
        const x = la[i] + (lb[i] - la[i]) * pi;
        if (a[i] === b[i]) { ctx.globalAlpha = 1; text(b[i], x, 270, size, T.ink, 'center', 700, MONO); continue; }
        const col = PAIR[pair++ % PAIR.length];
        ctx.globalAlpha = 1 - pi; text(a[i], x, 270 - pi * 34, size, T.sub, 'center', 700, MONO);
        ctx.globalAlpha = pi; text(b[i], x, 270 + (1 - pi) * 34, size, col, 'center', 700, MONO);
        if (pi > 0.6) {
          ctx.globalAlpha = (pi - 0.6) / 0.4;
          ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.lineCap = 'round';
          const w = ctx.measureText(b[i]).width;
          ctx.beginPath(); ctx.moveTo(x - w / 2, 306); ctx.lineTo(x + w / 2, 306); ctx.stroke();
          text(`${a[i]} → ${b[i]}`, x, 334, 18, col, 'center', 600, MONO);
        }
      }
      ctx.globalAlpha = 1;
      if (done && e.note) {
        const q = calm() ? 1 : clamp01((t - (e.doneAt = e.doneAt || t)) / 500);
        ctx.globalAlpha = q;
        ctx.fillStyle = T.card; rr(120, 384, W - 240, 84, 18); ctx.fill();
        ctx.strokeStyle = T.violet; ctx.lineWidth = 2; ctx.stroke();
        fitText(e.note, W / 2, 426, W - 290, 22, T.ink, 'center', 500, SANS, 2);
        ctx.globalAlpha = 1;
      }
      text(e.toTag ? e.toTag.toUpperCase() : 'NOW', W / 2, 210, 16, T.accent, 'center', 700);
    },
    fbd(e, t) {
      const cx = e.x || W / 2, cy = e.y || 300;
      const sz = Math.min(170, 90 + (e.mass || 2) * 10);
      const p = calm() ? 1 : easeBack(clamp01((t - e.born) / 600));
      ctx.save(); ctx.translate(cx, cy); ctx.scale(Math.max(0.01, p), Math.max(0.01, p));
      ctx.fillStyle = T.cardHi; rr(-sz / 2, -sz / 2, sz, sz, 16); ctx.fill();
      ctx.strokeStyle = T.violet; ctx.lineWidth = 3; ctx.stroke();
      text(`${e.mass} kg`, 0, 0, 30, T.ink, 'center', 700, MONO);
      ctx.restore();
      ctx.strokeStyle = T.line; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx - 300, cy + sz / 2); ctx.lineTo(cx + 300, cy + sz / 2); ctx.stroke();
      const dirs = { right: [1, 0], left: [-1, 0], up: [0, -1], down: [0, 1] };
      (e.forces || []).forEach((f, i) => {
        const q = calm() ? 1 : easeInOut(clamp01((t - e.born - 600 - i * 500) / 600));
        if (q <= 0) return;
        const [dx, dy] = dirs[f.dir] || [1, 0];
        const len = 40 + (f.mag || 1) * 12;
        const x1 = cx + dx * sz / 2, y1 = cy + dy * sz / 2;
        const x2 = x1 + dx * len * q, y2 = y1 + dy * len * q;
        ctx.strokeStyle = f.color || T.orange; ctx.fillStyle = f.color || T.orange; ctx.lineWidth = 8; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        const ang = Math.atan2(dy, dx);
        ctx.beginPath(); ctx.moveTo(x2 + Math.cos(ang) * 14, y2 + Math.sin(ang) * 14);
        ctx.lineTo(x2 + Math.cos(ang + 2.4) * 16, y2 + Math.sin(ang + 2.4) * 16);
        ctx.lineTo(x2 + Math.cos(ang - 2.4) * 16, y2 + Math.sin(ang - 2.4) * 16); ctx.closePath(); ctx.fill();
        if (q > 0.7) text(f.label, x2 + dx * 46 + (dy ? 60 : 0), y2 + dy * 26 - (dx ? 24 : 0), 20, f.color || T.orange, 'center', 700, MONO);
      });
      if (e.caption) { const q = calm() ? 1 : clamp01((t - e.born - 600 - (e.forces || []).length * 500) / 500); ctx.globalAlpha = q; fitText(e.caption, W / 2, 70, W - 160, 26, T.accent, 'center', 700, MONO, 1); ctx.globalAlpha = 1; }
    },
    energyBars(e, t) {
      const n = e.labels.length, bw = 120, gap = 90, maxH = 260, base = 430;
      const total = e.total || Math.max(...e.from.map((v, i) => v + (e.to[i] || 0)), 1);
      const x0 = W / 2 - (n * bw + (n - 1) * gap) / 2;
      const p = calm() ? 1 : easeInOut(clamp01((t - e.born - 700) / (e.ms || 2200)));
      const appear = calm() ? 1 : clamp01((t - e.born) / 500);
      ctx.globalAlpha = appear;
      e.labels.forEach((lab, i) => {
        const v = e.from[i] + (e.to[i] - e.from[i]) * p;
        const h = (v / total) * maxH;
        const x = x0 + i * (bw + gap);
        ctx.strokeStyle = T.line; ctx.lineWidth = 2; rr(x, base - maxH, bw, maxH, 14); ctx.stroke();
        ctx.fillStyle = PAIR[(i + 1) % PAIR.length];
        if (h > 1) { rr(x + 4, base - h, bw - 8, h - 4, 10); ctx.fill(); }
        text(lab, x + bw / 2, base + 28, 22, T.ink, 'center', 700);
        text(`${Math.round(v)}${e.unit ? ' ' + e.unit : ''}`, x + bw / 2, base - Math.max(h, 0) - 20, 22, T.ink, 'center', 700, MONO);
      });
      text(e.title || `Total stays ${total}${e.unit ? ' ' + e.unit : ''}`, W / 2, 80, 26, T.accent, 'center', 700, MONO);
      ctx.globalAlpha = 1;
    },
    curve(e, t) {
      const x = e.x || 160, y = e.y || 90, w = e.w || 640, h = e.h || 340;
      const px = v => x + ((v - e.x0) / (e.x1 - e.x0)) * w, py = v => y + h - (v / e.yMax) * h;
      ctx.strokeStyle = T.sub; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.stroke();
      if (e.xLabel) text(e.xLabel, x + w / 2, y + h + 34, 20, T.sub, 'center', 500);
      if (e.yLabel) { ctx.save(); ctx.translate(x - 44, y + h / 2); ctx.rotate(-Math.PI / 2); text(e.yLabel, 0, 0, 20, T.sub, 'center', 500); ctx.restore(); }
      const fn = typeof e.fn === 'function' ? e.fn : (v => v);
      const p = calm() ? 1 : easeInOut(clamp01((t - e.born) / 1500));
      const xe = e.x0 + (e.x1 - e.x0) * p;
      if (e.shade && p >= 1) {
        const q = calm() ? 1 : clamp01((t - e.born - 1500) / 700);
        ctx.fillStyle = `rgba(167,139,250,${0.35 * q})`;
        ctx.beginPath(); ctx.moveTo(px(e.shade[0]), py(0));
        for (let v = e.shade[0]; v <= e.shade[1] + 1e-9; v += (e.shade[1] - e.shade[0]) / 60) ctx.lineTo(px(v), py(Math.min(e.yMax, fn(v))));
        ctx.lineTo(px(e.shade[1]), py(0)); ctx.closePath(); ctx.fill();
      }
      ctx.strokeStyle = T.accent; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath();
      for (let v = e.x0, k = 0; v <= xe + 1e-9; v += (e.x1 - e.x0) / 120, k++) { const yy = py(Math.min(e.yMax, fn(v))); if (k) ctx.lineTo(px(v), yy); else ctx.moveTo(px(v), yy); }
      ctx.stroke();
      (e.dots || []).forEach((d, i) => {
        const q = calm() ? 1 : clamp01((t - e.born - 1500 - i * 450) / 400);
        if (q <= 0) return;
        ctx.globalAlpha = q; ctx.fillStyle = T.pink;
        ctx.beginPath(); ctx.arc(px(d[0]), py(d[1]), 8, 0, Math.PI * 2); ctx.fill();
        if (d[2]) text(d[2], px(d[0]) + 14, py(d[1]) - 22, 18, T.ink, 'left', 600, MONO);
        ctx.globalAlpha = 1;
      });
      if (e.caption && p >= 1) { const q = calm() ? 1 : clamp01((t - e.born - 1700) / 500); ctx.globalAlpha = q; fitText(e.caption, x + w / 2, y - 30, w, 24, T.accent, 'center', 700, MONO, 1); ctx.globalAlpha = 1; }
    },
    qhead(e, t) {
      const p = calm() ? 1 : clamp01((t - e.born) / 500);
      ctx.globalAlpha = p;
      ctx.fillStyle = T.card; rr(60, 24, W - 120, 92, 18); ctx.fill();
      ctx.strokeStyle = T.cyan; ctx.lineWidth = 2; ctx.stroke();
      text(e.tag || 'THE QUESTION', 84, 44, 14, T.cyan, 'left', 700);
      fitText(e.text, W / 2, 80, W - 180, 21, T.ink, 'center', 600, SANS, 2);
      ctx.globalAlpha = 1;
    },
    strike(e, t) {
      const rows = [[e.wrong, false], [e.right, true]].filter(r => r[0]);
      rows.forEach(([label, ok], i) => {
        const p = calm() ? 1 : clamp01((t - e.born - 300 - i * 1100) / 500);
        if (p <= 0) return;
        const y = 190 + i * 130;
        ctx.globalAlpha = p;
        ctx.fillStyle = ok ? 'rgba(212,255,63,0.12)' : 'rgba(255,107,107,0.10)';
        rr(140, y, W - 280, 96, 20); ctx.fill();
        ctx.strokeStyle = ok ? T.accent : '#C76B6B'; ctx.lineWidth = 2; ctx.stroke();
        text(ok ? 'THE RIGHT PATH' : 'THE SLIP', 166, y + 22, 14, ok ? T.accent : '#E08A8A', 'left', 700);
        fitText(label, W / 2, y + 56, W - 360, 26, ok ? T.ink : '#C9A5A5', 'center', 700, MONO, 1);
        text(ok ? '✓' : '✗', W - 180, y + 52, 36, ok ? T.accent : '#E08A8A', 'center', 700);
        if (!ok) {
          const s = calm() ? 1 : easeInOut(clamp01((t - e.born - 900) / 600));
          ctx.font = `700 ${boost(26)}px ${MONO}`;
          const w = Math.min(W - 360, ctx.measureText(label).width);
          ctx.strokeStyle = '#E08A8A'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(W / 2 - w / 2 - 10, y + 56); ctx.lineTo(W / 2 - w / 2 - 10 + (w + 20) * s, y + 56); ctx.stroke();
        }
        ctx.globalAlpha = 1;
      });
      if (e.tip) { const q = calm() ? 1 : clamp01((t - e.born - 2500) / 500); ctx.globalAlpha = q; fitText(e.tip, W / 2, 470, W - 200, 22, T.sub, 'center', 500, SANS, 2); ctx.globalAlpha = 1; }
    },
    recap(e, t) {
      text('REMEMBER', W / 2, 70, 18, T.accent, 'center', 700);
      e.items.forEach((it, i) => {
        const p = calm() ? 1 : easeBack(clamp01((t - e.born - 300 - i * 700) / 600));
        if (p <= 0) return;
        const y = 130 + i * 112;
        ctx.globalAlpha = clamp01(p);
        ctx.fillStyle = T.card; rr(100 + (1 - p) * -40, y, W - 200, 92, 18); ctx.fill();
        ctx.strokeStyle = PAIR[i % PAIR.length]; ctx.lineWidth = 2; ctx.stroke();
        text(String(i + 1), 146, y + 46, 30, PAIR[i % PAIR.length], 'center', 700, MONO);
        fitText(it, 190, y + 46, W - 340, 23, T.ink, 'left', 600, SANS, 2);
        ctx.globalAlpha = 1;
      });
    },
    ring(e, t) {
      const p = clamp01((t - e.born) / 900);
      ctx.strokeStyle = `rgba(212,255,63,${1 - p})`; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(e.x, e.y, e.r + p * 30, 0, Math.PI * 2); ctx.stroke();
      if (p >= 1) ents.delete(e.id);
    }
  };

  function draw() {
    if (!ctx) return;
    const s = canvas.width / W;
    ctx.setTransform(s, 0, 0, s, 0, 0);
    drawBackground();
    const t = now();
    stepTweens(cam, t);
    ctx.translate(W / 2, H / 2); ctx.scale(cam.z, cam.z); ctx.translate(-cam.x, -cam.y);
    ents.forEach(e => {
      stepTweens(e, t);
      const fn = painters[e.type];
      if (fn) { ctx.save(); fn(e, t); ctx.restore(); }
    });
  }

  function add(ent) {
    ent.born = now();
    ent.id = ent.id || `e${Math.random().toString(36).slice(2, 7)}`;
    ents.set(ent.id, ent);
    return ent;
  }

  async function sleep(ms) {
    const id = runId;
    let left = calm() ? Math.min(ms, 250) : ms;
    while (left > 0) {
      if (id !== runId) throw CANCEL;
      await new Promise(r => setTimeout(r, 50));
      if (!paused) left -= 50;
    }
    if (id !== runId) throw CANCEL;
  }

  function setCaption(str) {
    const box = el('lesson-caption');
    if (!box) return;
    box.innerHTML = '';
    String(str).split(/\s+/).forEach((w, i) => {
      const span = document.createElement('span');
      span.className = 'cap-word';
      span.dataset.i = i;
      span.textContent = w + ' ';
      box.appendChild(span);
    });
  }

  function litWord(fraction) {
    const words = document.querySelectorAll('#lesson-caption .cap-word');
    const idx = Math.min(words.length - 1, Math.floor(fraction * words.length));
    words.forEach((w, i) => w.classList.toggle('lit', i <= idx));
  }

  function say(str) {
    const id = runId;
    setCaption(str);
    const words = String(str).split(/\s+/).length;
    const est = (words * 420) / (speechRate || 1) + 800;
    return new Promise((resolve, reject) => {
      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        if (typeof tutorSpeakingState === 'function') tutorSpeakingState(false);
        litWord(1);
        if (id !== runId) reject(CANCEL); else setTimeout(resolve, 250);
      };
      if (typeof tutorSpeakingState === 'function') tutorSpeakingState(true);
      if (isVoiceOn && 'speechSynthesis' in window) {
        const cleanLen = cleanTextForSpeech(str).length || 1;
        const utt = speak(str, finish);
        if (utt) utt.onboundary = ev => litWord(ev.charIndex / cleanLen);
        const guard = async () => {
          try { await sleep(est * 2 + 2500); finish(); } catch (e) { finish(); }
        };
        guard();
      } else {
        const start = now();
        const tick = setInterval(() => litWord((now() - start) / est), 120);
        sleep(est).then(() => { clearInterval(tick); finish(); }).catch(() => { clearInterval(tick); finish(); });
      }
    });
  }

  function ask(spec) {
    const id = runId;
    const box = el('lesson-ask');
    return new Promise((resolve, reject) => {
      if (!box) return resolve();
      let misses = 0;
      box.innerHTML = '';
      const q = document.createElement('p');
      q.className = 'ask-q';
      q.textContent = spec.q;
      const row = document.createElement('div');
      row.className = 'ask-row';
      const fb = document.createElement('p');
      fb.className = 'ask-fb';
      fb.setAttribute('aria-live', 'polite');
      spec.options.forEach(opt => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'btn ask-opt';
        b.textContent = opt;
        b.dataset.option = opt;
        b.onclick = () => {
          if (id !== runId) { box.classList.add('hidden'); return reject(CANCEL); }
          if (opt === spec.correct) {
            b.classList.add('ask-right');
            fb.textContent = 'Yes! That is it.';
            playCorrectSound();
            if (typeof tutorGesture === 'function') tutorGesture('cheer');
            setTimeout(() => { box.classList.add('hidden'); resolve(); }, 900);
          } else {
            misses++;
            playGentleTrySound();
            if (typeof tutorGesture === 'function') tutorGesture('puzzled');
            b.disabled = true;
            fb.textContent = misses >= 2 ? 'Look at the glowing answer.' : 'Good try. Think about the idea once more.';
            if (misses >= 2) row.querySelectorAll('[data-option]').forEach(x => { if (x.dataset.option === spec.correct) x.classList.add('hint-glow'); });
          }
        };
        row.appendChild(b);
      });
      box.append(q, row, fb);
      box.classList.remove('hidden');
      speak(spec.q);
    });
  }

  async function run(action) {
    switch (action.do) {
      case 'title': {
        add({ type: 'title', id: 'title', text: action.text, sub: action.sub });
        await sleep(action.ms || 2200);
        ents.delete('title');
        return;
      }
      case 'say': return say(action.text);
      case 'clear': ents.clear(); resetCam(); return sleep(200);
      case 'camera': {
        const ms = action.ms || 1100;
        tween(cam, 'x', action.x == null ? W / 2 : action.x, ms, easeInOut);
        tween(cam, 'y', action.y == null ? H / 2 : action.y, ms, easeInOut);
        tween(cam, 'z', action.z || 1, ms, easeInOut);
        return sleep(action.wait == null ? ms : action.wait);
      }
      case 'scene': add({ type: 'scene', id: 'scene', ...action }); return sleep(action.ms || 1200);
      case 'morph': {
        const e = add({ type: 'morph', id: 'morph', ...action });
        const n = String(e.from).split(' ').length === String(e.to).split(' ').length ? String(e.to).split(' ').length : 1;
        return sleep(900 + n * 420 + 900);
      }
      case 'fbd': add({ type: 'fbd', id: action.id || 'fbd', ...action }); return sleep(800 + (action.forces || []).length * 500 + 600);
      case 'energyBars': add({ type: 'energyBars', id: 'ebars', ...action }); return sleep(900 + (action.ms || 2200));
      case 'curve': add({ type: 'curve', id: action.id || 'curve', ...action }); return sleep(1700 + (action.dots || []).length * 450 + (action.shade ? 700 : 0));
      case 'qhead': add({ type: 'qhead', id: 'qhead', ...action }); return sleep(500);
      case 'strike': add({ type: 'strike', id: 'strike', ...action }); return sleep(action.tip ? 3000 : 2400);
      case 'recap': add({ type: 'recap', id: 'recap', ...action }); return sleep(400 + action.items.length * 700);
      case 'wait': return sleep(action.ms || 800);
      case 'actor': {
        const e = add({ type: 'actor', id: action.id, kind: action.kind, x: action.x, y: action.y, size: action.size || 80, label: action.label });
        const off = { left: [-120, action.y], right: [W + 120, action.y], top: [action.x, -120], bottom: [action.x, H + 120] }[action.from];
        if (off) { e.x = off[0]; e.y = off[1]; tween(e, 'x', action.x, 700); tween(e, 'y', action.y, 700); }
        return sleep(700);
      }
      case 'move': {
        const e = ents.get(action.id);
        if (!e) return;
        const ease = action.ease === 'in' ? easeIn : action.ease === 'out' ? easeOut : easeInOut;
        tween(e, 'x', action.x, action.ms || 900, ease);
        tween(e, 'y', action.y, action.ms || 900, ease);
        if (typeof fx !== 'undefined' && fx.whoosh) fx.whoosh();
        return sleep(action.ms || 900);
      }
      case 'arrow': add({ type: 'arrow', ...action }); return sleep(600);
      case 'table': {
        add({ type: 'table', id: action.id || 'table', x: action.x, y: action.y, rows: action.rows });
        return sleep(action.rows.length * 450 + 300);
      }
      case 'graph': {
        const g = add({ type: 'graph', ...action });
        g.px = v => g.x + (v / g.xMax) * g.w;
        g.py = v => g.y + g.h - (v / g.yMax) * g.h;
        return sleep(1300);
      }
      case 'riseRun': add({ type: 'riseRun', ...action, id: action.id || `rr-${action.graph}` }); return sleep(1000);
      case 'beaker': add({ type: 'beaker', ...action }); return sleep(800 + action.litres * action.perLitre * 350);
      case 'bars': add({ type: 'bars', ...action }); return sleep(action.parts.reduce((a, b) => a + b, 0) * 220 + 400);
      case 'stage': { markStage(action.n); return; }
      case 'bridge': add({ type: 'bridge', id: 'bridge', ...action }); return sleep(action.sources.length * 450 + 1800);
      case 'hub': add({ type: 'hub', id: 'hub', ...action }); return sleep(1800);
      case 'eq': {
        if (!action.steps) {
          let line = ents.get('eq');
          if (!line) line = add({ type: 'eq', id: 'eq', lines: [], shown: 0, times: [], y: 110 });
          line.lines.push(action.text);
          line.shown = line.lines.length;
          line.times[line.lines.length - 1] = now();
          return sleep(1200);
        }
        const e = add({ type: 'eq', id: 'eq', lines: action.steps.map(s => s.text || s), shown: 0, times: [], y: action.y || 120 });
        for (let i = 0; i < e.lines.length; i++) {
          e.shown = i + 1;
          e.times[i] = now();
          const s = action.steps[i];
          await say(typeof s === 'string' ? s : (s.say || s.text));
        }
        return;
      }
      case 'highlight': {
        const t = ents.get(action.id);
        if (t) add({ type: 'ring', x: t.x, y: t.y, r: (t.size || 80) / 2 + 10 });
        return sleep(700);
      }
      case 'ask': return ask(action);
      case 'cheer': {
        if (typeof tutorGesture === 'function') tutorGesture('cheer');
        playJingleSound();
        const wrap = el('lesson-stage');
        if (wrap && typeof fx !== 'undefined') fx.burst(wrap, wrap.clientWidth / 2, wrap.clientHeight / 2, 30);
        return sleep(900);
      }
      default: return;
    }
  }

  function resetCam() { delete cam.tweens; cam.x = W / 2; cam.y = H / 2; cam.z = 1; }

  function markStage(n) {
    const box = el('lesson-stages');
    if (!box) return;
    box.classList.remove('hidden');
    box.querySelectorAll('li').forEach(li => {
      const k = Number(li.dataset.n);
      li.classList.toggle('done', k < n);
      li.classList.toggle('now', k === n);
      if (k === n) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    });
  }

  function renderStages(spec) {
    const box = el('lesson-stages');
    if (!box) return;
    const names = spec.stages || ['What you already know', 'The bridge', 'What’s actually new'];
    stageAt = [];
    spec.actions.forEach((a, i) => { if (a.do === 'stage' && stageAt[a.n] == null) stageAt[a.n] = i; });
    box.innerHTML = names.map((nm, i) => `<li data-n="${i + 1}"><button type="button" ${stageAt[i + 1] == null ? 'disabled' : ''} onclick="BLLesson.jump(${i + 1})"><span>${i + 1}</span>${nm}</button></li>`).join('');
    box.classList.add('hidden');
  }

  function jump(n) {
    if (!current || stageAt[n] == null) return;
    play(current, stageAt[n]);
  }

  function setProgress(i, n) {
    const bar = el('lesson-progress-fill');
    if (bar) bar.style.width = `${Math.round((i / Math.max(1, n)) * 100)}%`;
  }

  async function play(spec, from) {
    stop();
    const fresh = current !== spec;
    current = spec;
    const id = ++runId;
    paused = false;
    playing = true;
    ents.clear();
    resetCam();
    el('lesson-ask') && el('lesson-ask').classList.add('hidden');
    const stages = el('lesson-stages');
    if (fresh || !from) renderStages(spec);
    setCaption('');
    const t = el('lesson-title');
    if (t) t.textContent = spec.title || 'Lesson';
    updatePauseBtn();
    if (!raf) loop();
    try {
      for (let i = from || 0; i < spec.actions.length; i++) {
        if (id !== runId) return;
        setProgress(i, spec.actions.length);
        await run(spec.actions[i]);
      }
      setProgress(1, 1);
      if (stages) stages.querySelectorAll('li').forEach(li => { li.classList.add('done'); li.classList.remove('now'); });
      playing = false;
      if (id === runId && spec.onDone) spec.onDone();
    } catch (e) {
      if (e !== CANCEL) console.error(e);
    }
  }

  function stop() {
    runId++;
    playing = false;
    paused = false;
    stopSpeech();
    if (typeof tutorSpeakingState === 'function') tutorSpeakingState(false);
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
  }

  function togglePause() {
    if (!playing) return;
    paused = !paused;
    if ('speechSynthesis' in window) { if (paused) window.speechSynthesis.pause(); else window.speechSynthesis.resume(); }
    updatePauseBtn();
  }

  function updatePauseBtn() {
    const b = el('lesson-btn-pause');
    if (b) b.textContent = paused ? '▶ Resume' : '⏸ Pause';
  }

  function replay() { if (current) play(current); }

  function skip() {
    const spec = current;
    stop();
    if (spec && spec.onDone) spec.onDone();
  }

  return { init, play, stop, togglePause, replay, skip, resize, jump };
})();

function stopLessonPlayback() { BLLesson.stop(); }
