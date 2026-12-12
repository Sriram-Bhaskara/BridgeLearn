const BLExplain = (() => {
  const COLORS = { physics: '#E2683C', chemistry: '#FF2E63', maths: '#2979FF' };
  const NAMES = { physics: 'Physics', chemistry: 'Chemistry', maths: 'Mathematics' };
  const BEAT_NAMES = ['Hook', 'Breakdown', 'Derivation', 'What if', 'Recap'];
  const SPEEDS = [0.75, 1, 1.25, 1.5];
  const SCENE_LIST = ['orbit', 'vsepr', 'riemann', 'graph', 'inverse', 'forces', 'energy', 'beaker', 'bars', 'board'];
  const WPS = 2.55;
  const STORE = 'bl-explain-scripts';
  const PREFS = 'bl-explain-prefs';
  const tts = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  const calm = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ease = x => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const norm = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

  let prefs = { voice: true, cc: true, size: 'M', speed: 1, voiceName: '' };
  try { Object.assign(prefs, JSON.parse(localStorage.getItem(PREFS) || '{}')); } catch (e) { }
  const savePrefs = () => { try { localStorage.setItem(PREFS, JSON.stringify(prefs)); } catch (e) { } };

  const X = { s: null, beats: [], total: 0, t: 0, playing: false, raf: 0, last: 0, holdSince: 0, token: 0, speaking: false, spoken: { bi: -1, idx: 0, live: false }, cam: { yaw: 0, pitch: 0, zoom: 1, drag: null }, keys: {}, el: {}, open: false, enclave: false, filter: 'physics' };

  const str = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
  const nums = (a, n) => (Array.isArray(a) ? a.slice(0, n).map(Number).filter(Number.isFinite) : null);

  function cleanP(p) {
    if (!p || typeof p !== 'object') return null;
    const out = {};
    ['v', 'lone', 'n'].forEach(k => { const a = nums(p[k], 2); if (a && a.length === 2) out[k] = a; });
    return Object.keys(out).length ? out : null;
  }

  function cleanSet(s) {
    const out = {};
    if (!s || typeof s !== 'object') return out;
    const f = nums(s.f, 4);
    if (f && f.length) out.f = f;
    ['a', 'b', 'r0', 'k', 'c'].forEach(k => { const v = Number(s[k]); if (s[k] != null && Number.isFinite(v)) out[k] = v; });
    ['xl', 'yl', 'lab'].forEach(k => { const v = str(s[k], 40); if (v) out[k] = v; });
    return out;
  }

  function cleanEq(e) {
    if (typeof e === 'string') return str(e, 90);
    if (e && typeof e === 'object' && str(e.s, 90)) return { s: str(e.s, 90), x: str(e.x, 20) };
    return '';
  }

  function clean(o) {
    if (!o || typeof o !== 'object') return null;
    const subject = NAMES[o.subject] ? o.subject : null;
    const cls = Number(o.cls);
    const beats = (Array.isArray(o.beats) ? o.beats : []).slice(0, 7).map(b => (b && typeof b === 'object' ? {
      say: str(b.say, 700).replace(/\s+/g, ' '),
      eq: Array.isArray(b.eq) ? b.eq.slice(0, 8).map(cleanEq).filter(Boolean) : null,
      p: cleanP(b.p)
    } : null)).filter(b => b && b.say);
    const title = str(o.title, 90);
    if (!subject || (cls !== 11 && cls !== 12) || beats.length < 3 || !title) return null;
    const r = o.recap && typeof o.recap === 'object' ? o.recap : {};
    return {
      id: str(o.id, 60).toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '') || 'script',
      subject, cls, title,
      chapter: str(o.chapter, 90),
      scene: SCENE_LIST.includes(o.scene) ? o.scene : 'board',
      set: cleanSet(o.set),
      terms: (Array.isArray(o.terms) ? o.terms : []).slice(0, 24).map(t => str(t, 40)).filter(Boolean),
      beats,
      recap: { f: str(r.f, 90), s: str(r.s, 120), u: str(r.u, 120), tip: str(r.tip, 240) },
      custom: !!o.custom
    };
  }

  function custom() {
    try {
      const a = JSON.parse(localStorage.getItem(STORE) || '[]');
      return Array.isArray(a) ? a.map(clean).filter(Boolean) : [];
    } catch (e) { return []; }
  }

  function all() { return [...(window.BL_EXPLAINERS || []).map(clean).filter(Boolean), ...custom()]; }
  function byId(id) { return all().find(s => s.id === id) || null; }

  function keyWords(words, terms) {
    const norm1 = w => w.toLowerCase().replace(/[^a-z0-9]/g, '');
    const toks = words.map(norm1);
    const key = new Set();
    terms.map(t => t.toLowerCase().split(/\s+/).map(norm1).filter(Boolean)).forEach(tt => {
      if (!tt.length) return;
      for (let i = 0; i + tt.length <= toks.length; i++) {
        if (tt.every((x, j) => toks[i + j] === x)) for (let j = 0; j < tt.length; j++) key.add(i + j);
      }
    });
    words.forEach((w, i) => { if (/\d/.test(w)) key.add(i); });
    return key;
  }

  function prepare(s) {
    let at = 0;
    const beats = s.beats.map((b, i) => {
      const words = b.say.split(' ').filter(Boolean);
      const est = words.length / WPS;
      const dur = Math.max(6, est + 1.6);
      const sentences = [];
      let st = 0;
      words.forEach((w, k) => { if (/[.!?]["”’]?$/.test(w) || k === words.length - 1) { sentences.push([st, k + 1]); st = k + 1; } });
      const cum = [];
      let c = 0;
      words.forEach(w => { c += w.length + 1; cum.push(c); });
      const beat = { ...b, i, words, est, dur, start: at, sentences, cum: cum.map(x => x / c), key: keyWords(words, s.terms) };
      at += dur;
      return beat;
    });
    return { beats, total: at };
  }

  function beatAt(t) {
    for (let i = X.beats.length - 1; i >= 0; i--) if (t >= X.beats[i].start - 1e-6) return i;
    return 0;
  }

  function timerIdx(bi) {
    const b = X.beats[bi];
    const f = (X.t - b.start) / b.est;
    if (f >= 1) return b.words.length - 1;
    let k = 0;
    while (k < b.words.length - 1 && b.cum[k] < f) k++;
    return k;
  }

  function wordIdx(bi) {
    if (prefs.voice && tts && X.spoken.bi === bi && X.spoken.live) return X.spoken.idx;
    return timerIdx(bi);
  }

  function voices() { return tts ? window.speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang || '')) : []; }

  function rank(v) {
    const n = v.name.toLowerCase();
    let s = 0;
    if (/natural|online|neural/.test(n)) s += 10;
    if (n.includes('google')) s += 8;
    if (/aria|guy|jenny|sonia|ryan|neerja|prabhat/.test(n)) s += 6;
    if (/samantha|daniel|karen|moira/.test(n)) s += 5;
    if (/en-(us|gb|in)/i.test(v.lang || '')) s += 2;
    if (/espeak|mbrola/.test(n)) s -= 10;
    return s;
  }

  function pickVoice() {
    const list = voices();
    return list.find(v => v.name === prefs.voiceName) || list.sort((a, b) => rank(b) - rank(a))[0] || null;
  }

  function hush() {
    X.token++;
    X.speaking = false;
    X.spoken.live = false;
    if (tts) window.speechSynthesis.cancel();
  }

  function narrate(bi, from) {
    hush();
    if (!prefs.voice || !tts || !X.playing) return;
    const b = X.beats[bi];
    const token = X.token;
    const chunks = b.sentences.filter(([, z]) => z > from).map(([a, z]) => [Math.max(a, from), z]);
    if (!chunks.length) return;
    X.spoken = { bi, idx: from, live: false };
    X.speaking = true;
    setTimeout(() => {
      if (token !== X.token) return;
      const voice = pickVoice();
      chunks.forEach(([a, z], ci) => {
        const ws = b.words.slice(a, z);
        const offs = [];
        let o = 0;
        ws.forEach(w => { offs.push(o); o += w.length + 1; });
        const u = new SpeechSynthesisUtterance(ws.join(' '));
        u.rate = clamp(prefs.speed, 0.5, 2);
        u.pitch = 1;
        if (voice) { u.voice = voice; u.lang = voice.lang; }
        u.onstart = () => { if (token === X.token) X.spoken = { bi, idx: a, live: X.spoken.live }; };
        u.onboundary = e => {
          if (token !== X.token || (e.name && e.name !== 'word')) return;
          let k = 0;
          while (k + 1 < offs.length && offs[k + 1] <= e.charIndex) k++;
          X.spoken = { bi, idx: a + k, live: true };
        };
        u.onend = u.onerror = () => { if (token === X.token && ci === chunks.length - 1) X.speaking = false; };
        window.speechSynthesis.speak(u);
      });
    }, 70);
  }

  function canvasCtx(g, alpha) { g.ctx.globalAlpha = alpha == null ? 1 : alpha; return g.ctx; }

  function makeG(ctx, W, H, yaw, pitch, zoom, unit) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const D = 7;
    const P = v => {
      const x = v[0] * cy - v[2] * sy, z = v[0] * sy + v[2] * cy, y = v[1];
      const y2 = y * cp - z * sp, z2 = y * sp + z * cp;
      const f = (D / (D - z2)) * zoom;
      return [W / 2 + x * unit * f, H / 2 - y2 * unit * f, f, z2];
    };
    return { ctx, W, H, P, unit };
  }

  function glow(ctx, col, blur) { ctx.shadowColor = col; ctx.shadowBlur = blur; }
  function noGlow(ctx) { ctx.shadowBlur = 0; ctx.shadowColor = 'transparent'; }

  function poly(g, pts, col, w, alpha, blur) {
    if (pts.length < 2) return;
    const ctx = canvasCtx(g, alpha);
    ctx.strokeStyle = col;
    ctx.lineWidth = w;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    if (blur) glow(ctx, col, blur);
    ctx.beginPath();
    pts.forEach((v, i) => { const p = g.P(v); if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); });
    ctx.stroke();
    noGlow(ctx);
    ctx.globalAlpha = 1;
  }

  function label(g, txt, x, y, col, size, align, alpha) {
    const ctx = canvasCtx(g, alpha);
    ctx.font = `600 ${size}px 'JetBrains Mono', ui-monospace, monospace`;
    ctx.textAlign = align || 'left';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(6,8,13,0.85)';
    ctx.strokeText(txt, x, y);
    ctx.fillStyle = col;
    ctx.fillText(txt, x, y);
    ctx.globalAlpha = 1;
  }

  function arrow2(g, x1, y1, x2, y2, col, w, alpha) {
    const ctx = canvasCtx(g, alpha);
    const a = Math.atan2(y2 - y1, x2 - x1), h = 7 + w * 2;
    ctx.strokeStyle = col;
    ctx.fillStyle = col;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    glow(ctx, col, 10);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2 - Math.cos(a) * h * 0.6, y2 - Math.sin(a) * h * 0.6);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - Math.cos(a - 0.45) * h, y2 - Math.sin(a - 0.45) * h);
    ctx.lineTo(x2 - Math.cos(a + 0.45) * h, y2 - Math.sin(a + 0.45) * h);
    ctx.closePath();
    ctx.fill();
    noGlow(ctx);
    ctx.globalAlpha = 1;
  }

  function arrow3(g, a, b, col, w, alpha) {
    const p = g.P(a), q = g.P(b);
    arrow2(g, p[0], p[1], q[0], q[1], col, w, alpha);
    return q;
  }

  function ball(g, c, r, light, dark, alpha) {
    const p = g.P(c);
    const rr = r * g.unit * p[2];
    const ctx = canvasCtx(g, alpha);
    const grd = ctx.createRadialGradient(p[0] - rr * 0.35, p[1] - rr * 0.35, rr * 0.1, p[0], p[1], rr);
    grd.addColorStop(0, light);
    grd.addColorStop(1, dark);
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(p[0], p[1], rr, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    return p;
  }

  function stars(g, t, col) {
    const ctx = g.ctx;
    let seed = 7;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < 110; i++) {
      const th = rnd() * Math.PI * 2, ph = Math.acos(2 * rnd() - 1), r = 9;
      const p = g.P([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph), r * Math.sin(ph) * Math.sin(th)]);
      if (p[2] <= 0) continue;
      ctx.globalAlpha = 0.25 + 0.5 * rnd();
      ctx.fillStyle = i % 9 ? '#C9D4FF' : col;
      ctx.fillRect(p[0], p[1], 1.6, 1.6);
    }
    ctx.globalAlpha = 1;
  }

  function earth(g, t) {
    const ctx = g.ctx;
    const c = g.P([0, 0, 0]);
    const rr = g.unit * c[2];
    const halo = ctx.createRadialGradient(c[0], c[1], rr * 0.9, c[0], c[1], rr * 1.35);
    halo.addColorStop(0, 'rgba(90,170,255,0.35)');
    halo.addColorStop(1, 'rgba(90,170,255,0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(c[0], c[1], rr * 1.35, 0, Math.PI * 2);
    ctx.fill();
    ball(g, [0, 0, 0], 1, '#2F7FD8', '#061428');
    const spin = t * 0.25;
    ctx.lineWidth = 1;
    const seg = (pts) => {
      for (let i = 1; i < pts.length; i++) {
        const a = g.P(pts[i - 1]), b = g.P(pts[i]);
        if (a[3] < 0 || b[3] < 0) continue;
        ctx.globalAlpha = 0.18 + 0.25 * Math.min(a[3], 1);
        ctx.strokeStyle = '#8FD3FF';
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.stroke();
      }
    };
    for (let j = 0; j < 6; j++) {
      const ph = (j * Math.PI) / 6 + spin;
      const pts = [];
      for (let k = 0; k <= 40; k++) { const a = (k / 40) * Math.PI * 2; pts.push([Math.cos(ph) * Math.sin(a), Math.cos(a), Math.sin(ph) * Math.sin(a)]); }
      seg(pts);
    }
    [-0.5, 0, 0.5].forEach(y => {
      const r = Math.sqrt(1 - y * y), pts = [];
      for (let k = 0; k <= 48; k++) { const a = (k / 48) * Math.PI * 2; pts.push([r * Math.cos(a), y, r * Math.sin(a)]); }
      seg(pts);
    });
    ctx.globalAlpha = 1;
  }

  function conic(r0, k, maxR, stopR) {
    const e = k * k - 1;
    const lim = e >= 1 ? Math.acos(-1 / e) * 0.995 : Math.PI * 2;
    const pts = [];
    for (let i = 0; i <= 240; i++) {
      const th = (i / 240) * lim;
      const r = (r0 * k * k) / (1 + e * Math.cos(th));
      if (r > maxR || (stopR && r < stopR)) { if (stopR && r < stopR) pts.push(mul([Math.cos(th), 0, -Math.sin(th)], stopR)); break; }
      pts.push([r * Math.cos(th), 0, -r * Math.sin(th)]);
    }
    return pts;
  }

  function thetaAt(r0, k, time, stopR) {
    const e = k * k - 1, h = (r0 * k) / Math.sqrt(r0);
    let th = 0;
    for (let s = 0; s < time; s += 0.01) {
      const r = (r0 * k * k) / (1 + e * Math.cos(th));
      if (r < stopR) return { th, landed: true };
      th += (h / (r * r)) * 0.01;
    }
    return { th, landed: false };
  }

  function posAt(r0, k, th) {
    const e = k * k - 1;
    const r = (r0 * k * k) / (1 + e * Math.cos(th));
    return [r * Math.cos(th), 0, -r * Math.sin(th)];
  }

  function energyBars(g, k, col) {
    const ctx = g.ctx;
    const x0 = g.W * 0.84, base = g.H * 0.5, sc = g.H * 0.16, bw = g.W * 0.022;
    const vals = [['KE', (k * k) / 2, col], ['PE', -1, '#B388FF'], ['E', (k * k) / 2 - 1, '#FFFFFF']];
    ctx.globalAlpha = 0.5;
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x0 - bw, base);
    ctx.lineTo(x0 + bw * 5, base);
    ctx.stroke();
    ctx.globalAlpha = 1;
    vals.forEach(([n, v, c], i) => {
      const x = x0 + i * bw * 1.8;
      ctx.fillStyle = c;
      ctx.globalAlpha = 0.85;
      glow(ctx, c, 8);
      ctx.fillRect(x, v > 0 ? base - v * sc : base, bw, Math.abs(v) * sc);
      noGlow(ctx);
      label(g, n, x + bw / 2, base + (v > 0 ? 14 : -14), '#DDE3F0', Math.max(10, g.W * 0.011), 'center', 0.9);
    });
    label(g, 'energy', x0 + bw * 2.3, base - sc * 1.5, '#9AA3B8', Math.max(10, g.W * 0.011), 'center', 0.8);
  }

  const SCENES = {
    orbit: {
      threeD: true, yaw: 0.35, pitch: 0.5,
      unit: g => g.H / 6.2,
      draw(g, s) {
        const { bi, lt, b, t, col, last } = s;
        const r0 = clamp(s.set.r0 || 1.7, 1.3, 2.6);
        const sim = 1.7;
        stars(g, t, col);
        earth(g, t);
        const fs = Math.max(11, g.W * 0.013);
        if (bi === 0) {
          const shots = [0.72, 0.86, 0.95, 1];
          const mr = 1.12;
          poly(g, [[1, 0, 0], [mr, 0, 0]], '#C8B49A', 6, 0.9);
          shots.forEach((k, i) => {
            const start = 2.5 + i * 2.7;
            if (lt < start) return;
            const run = thetaAt(mr, k, (lt - start) * sim, 1);
            const end = Math.min(run.th, Math.PI * 2);
            const pts = [];
            for (let j = 0; j <= 80; j++) pts.push(posAt(mr, k, (end * j) / 80));
            const live = i === shots.length - 1 || lt < 2.5 + (i + 1) * 2.7;
            poly(g, pts, k === 1 ? col : '#FFD166', 2.2, live ? 0.95 : 0.35, live ? 10 : 0);
            if (live) { const p = posAt(mr, k, run.th); ball(g, p, 0.05, '#FFFFFF', '#FFD166'); }
          });
          return;
        }
        if (bi === 1 || bi === 2 || (bi !== 3 && !last)) {
          const th = lt * sim * (1 / Math.pow(r0, 1.5));
          poly(g, conic(r0, 1, 9), col, 2, 0.75, 8);
          const sat = posAt(r0, 1, th);
          const tang = norm([-Math.sin(th), 0, -Math.cos(th)]);
          if (bi === 1) {
            const fa = clamp((lt - 1.5) / 1.2, 0, 1), va = clamp((lt - 4) / 1.2, 0, 1), ra = clamp((lt - 7) / 1.2, 0, 1);
            const c0 = g.P([0, 0, 0]), ps = g.P(sat);
            if (ra) {
              const ctx = canvasCtx(g, 0.6 * ra);
              ctx.setLineDash([5, 6]);
              ctx.strokeStyle = '#DDE3F0';
              ctx.lineWidth = 1.2;
              ctx.beginPath();
              ctx.moveTo(c0[0], c0[1]);
              ctx.lineTo(ps[0], ps[1]);
              ctx.stroke();
              ctx.setLineDash([]);
              label(g, 'r', (c0[0] + ps[0]) / 2 + 8, (c0[1] + ps[1]) / 2 - 10, '#DDE3F0', fs, 'left', ra);
            }
            if (fa) { const q = arrow3(g, sat, add(sat, mul(norm(mul(sat, -1)), 0.6 * fa)), '#FFD166', 3, fa); label(g, 'F = GMm/r²', q[0] + 10, q[1] + 16, '#FFD166', fs, 'left', fa); }
            if (va) { const q = arrow3(g, sat, add(sat, mul(tang, 0.75 * va)), '#4DD0E1', 3, va); label(g, 'v', q[0] + 10, q[1] - 10, '#4DD0E1', fs * 1.1, 'left', va); }
            energyBars(g, 1, col);
          }
          ball(g, sat, 0.07, '#FFFFFF', col);
          return;
        }
        if (bi === 3) {
          const p = (b.p && b.p.v) || [1, 1.6];
          const q = ease(clamp(lt / (b.dur * 0.8), 0, 1));
          const k = clamp(p[0] + (p[1] - p[0]) * q, 0.4, 2);
          poly(g, conic(r0, 1, 9), '#FFFFFF', 1, 0.18);
          const open = k >= Math.SQRT2 - 0.005;
          const path = conic(r0, k, 9);
          poly(g, path, open ? '#FFD166' : col, 2.4, 0.95, 12);
          const f = (lt * 0.22) % 1;
          const sat = path[Math.min(path.length - 1, Math.floor(f * path.length))];
          ball(g, sat, 0.07, '#FFFFFF', open ? '#FFD166' : col);
          energyBars(g, k, col);
          const kind = Math.abs(k - 1) < 0.01 ? 'circle' : k < 1 ? 'ellipse · falls inward' : k < Math.SQRT2 - 0.01 ? 'ellipse · still bound' : Math.abs(k - Math.SQRT2) < 0.01 ? 'parabola · escape speed' : 'hyperbola · escapes';
          s.readout = `v = ${k.toFixed(2)} v₀   ·   ${kind}`;
          return;
        }
        poly(g, conic(r0, 1, 9), col, 2, 0.5, 6);
        poly(g, conic(r0, 1.5, 9), '#FFD166', 1.6, 0.45, 6);
      }
    },
    vsepr: {
      threeD: true, yaw: 0.55, pitch: 0.32,
      unit: g => g.H / 4.6,
      draw(g, s) {
        const { bi, lt, b, t, col } = s;
        let morph = 1, ell = 0, cube = 0;
        if (bi === 0) morph = ease(clamp((lt - 3) / 5, 0, 1));
        if (bi === 2) cube = clamp((lt - 1) / 1.5, 0, 1);
        if (bi === 3) {
          const p = (b.p && b.p.lone) || [0, 2];
          const a0 = clamp(Math.round(p[0]), 0, 2), a1 = clamp(Math.round(p[1]), 0, 2);
          const n = Math.abs(a1 - a0);
          const q = clamp(lt / (b.dur * 0.85), 0, 1) * (n + 0.35);
          const st = n ? Math.min(n, Math.floor(q) + ease(clamp((q % 1 - 0.25) / 0.6, 0, 1))) : 0;
          ell = a0 + Math.sign(a1 - a0) * (Math.floor(q) >= n ? n : st);
        }
        const geo = geometry(morph, ell);
        const L = 1.25;
        const items = [];
        const fs = Math.max(11, g.W * 0.013);
        if (cube) {
          const c = L / Math.sqrt(3);
          const V = [];
          for (let i = 0; i < 8; i++) V.push([(i & 1 ? 1 : -1) * c, (i & 2 ? 1 : -1) * c, (i & 4 ? 1 : -1) * c]);
          for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) { const d = i ^ j; if (d === 1 || d === 2 || d === 4) poly(g, [V[i], V[j]], '#8FA2C8', 1, 0.35 * cube); }
        }
        geo.dirs.forEach((d, i) => {
          const w = geo.w[i];
          const tip = mul(d, L);
          items.push({ z: g.P(mul(d, 0.6))[3], f: () => lobe(g, d, 0.95 - 0.1 * w, 0.26 + 0.12 * w + (bi === 1 ? 0.02 * Math.sin(t * 2 + i) : 0), w > 0.5 ? '#B388FF' : col) });
          if (w < 1) {
            items.push({ z: g.P(mul(d, 0.5))[3] - 0.01, f: () => poly(g, [mul(d, 0.25), mul(d, L - 0.18)], '#E8ECF5', 4, 0.85 * (1 - w)) });
            items.push({ z: g.P(tip)[3], f: () => ball(g, tip, 0.2, '#FFFFFF', '#9AA6BF', 1 - w) });
          }
          if (w > 0.05) {
            items.push({
              z: g.P(mul(d, 0.7))[3] + 0.01, f: () => {
                const off = norm([d[1] - d[2], d[2] - d[0], d[0] - d[1]]);
                ball(g, add(mul(d, 0.62), mul(off, 0.08)), 0.045, '#FFFFFF', '#B388FF', w);
                ball(g, add(mul(d, 0.62), mul(off, -0.08)), 0.045, '#FFFFFF', '#B388FF', w);
              }
            });
          }
        });
        const centre = ell < 0.5 ? ['C', '#596273', '#1B1F27'] : ell < 1.5 ? ['N', '#5B7CFF', '#14204D'] : ['O', '#FF5A5A', '#4D1010'];
        items.push({ z: 0, f: () => { const p = ball(g, [0, 0, 0], 0.36, centre[1], centre[2]); label(g, centre[0], p[0], p[1], '#FFFFFF', fs * 1.25, 'center'); } });
        items.sort((a, c) => a.z - c.z).forEach(it => it.f());
        const b0 = geo.dirs[0], b1 = geo.dirs[1];
        const ang = (Math.acos(clamp(dot(b0, b1), -1, 1)) * 180) / Math.PI;
        const showArc = bi !== 1 || lt > 6;
        if (showArc) {
          const arc = [];
          for (let i = 0; i <= 24; i++) arc.push(mul(norm(add(mul(b0, 1 - i / 24), mul(b1, i / 24))), 0.62));
          poly(g, arc, '#FFD166', 2.5, 0.95, 10);
          const m = g.P(mul(norm(add(b0, b1)), 0.95));
          label(g, `${ang.toFixed(1)}°`, m[0], m[1], '#FFD166', fs * 1.15, 'center');
        }
        if (bi === 1) {
          const a = clamp((lt - 2) / 1.5, 0, 1);
          [[0, 1], [0, 2], [0, 3]].forEach(([i, j]) => {
            const m = mul(norm(add(geo.dirs[i], geo.dirs[j])), 0.98);
            const dv = norm(sub(geo.dirs[i], geo.dirs[j]));
            arrow3(g, m, add(m, mul(dv, 0.22)), '#FFFFFF', 1.6, 0.7 * a);
            arrow3(g, m, add(m, mul(dv, -0.22)), '#FFFFFF', 1.6, 0.7 * a);
          });
          label(g, 'bond pairs repel', g.W * 0.06, g.H * 0.12, '#FFFFFF', fs * 1.1, 'left', a);
          label(g, 'sp³ · 4 electron pairs', g.W * 0.06, g.H * 0.12 + fs * 1.8, col, fs, 'left', a);
        }
        if (bi === 2 && cube) {
          const p0 = g.P(mul(b0, L + 0.32)), p1 = g.P(mul(b1, L + 0.32));
          label(g, '(1, 1, 1)', p0[0], p0[1], '#FFFFFF', fs, 'center', cube);
          label(g, '(1, −1, −1)', p1[0], p1[1], '#FFFFFF', fs, 'center', cube);
        }
        if (bi === 3) {
          const names = ['CH₄ · 0 lone pairs', 'NH₃ · 1 lone pair', 'H₂O · 2 lone pairs'];
          s.readout = `${names[clamp(Math.round(ell), 0, 2)]}   ·   ${ang.toFixed(1)}°`;
        }
      }
    },
    riemann: {
      threeD: false,
      draw(g, s) {
        const { bi, lt, b, col, last } = s;
        const cf = s.set.f && s.set.f.length ? s.set.f : [1, 0, 0.5];
        const a = s.set.a != null ? s.set.a : 0;
        const bb = s.set.b != null && s.set.b > a ? s.set.b : a + 2;
        const f = x => cf.reduce((acc, c, i) => acc + c * Math.pow(x, i), 0);
        const F = x => cf.reduce((acc, c, i) => acc + (c * Math.pow(x, i + 1)) / (i + 1), 0);
        const exact = F(bb) - F(a);
        const span = bb - a;
        const xmin = Math.min(0, a - span * 0.15), xmax = bb + span * 0.3;
        let ymax = 0, ymin = 0;
        for (let i = 0; i <= 60; i++) { const y = f(xmin + ((xmax - xmin) * i) / 60); ymax = Math.max(ymax, y); ymin = Math.min(ymin, y); }
        ymax = ymax * 1.15 || 1;
        const L = g.W * 0.12, R = g.W * 0.8, T = g.H * 0.16, B = g.H * 0.8;
        const X0 = x => L + ((x - xmin) / (xmax - xmin)) * (R - L);
        const Y0 = y => B - ((y - ymin) / (ymax - ymin)) * (B - T);
        const ctx = g.ctx;
        const fs = Math.max(11, g.W * 0.013);
        ctx.globalAlpha = bi === 0 ? clamp(lt / 1.2, 0, 1) : 1;
        ctx.strokeStyle = 'rgba(255,255,255,0.07)';
        ctx.lineWidth = 1;
        for (let i = 0; i <= 10; i++) { const x = L + ((R - L) * i) / 10; ctx.beginPath(); ctx.moveTo(x, T); ctx.lineTo(x, B); ctx.stroke(); }
        for (let i = 0; i <= 6; i++) { const y = T + ((B - T) * i) / 6; ctx.beginPath(); ctx.moveTo(L, y); ctx.lineTo(R, y); ctx.stroke(); }
        ctx.strokeStyle = 'rgba(220,228,245,0.7)';
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(L, Y0(0)); ctx.lineTo(R + 10, Y0(0)); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(X0(0), B + 6); ctx.lineTo(X0(0), T - 10); ctx.stroke();
        ctx.globalAlpha = 1;
        label(g, 'x', R + 18, Y0(0), '#C7CFDF', fs, 'left');
        label(g, 'y', X0(0), T - 22, '#C7CFDF', fs, 'center');
        [[a, 'a'], [bb, 'b']].forEach(([v, n]) => label(g, `${n} = ${+v.toFixed(2)}`, X0(v), Y0(0) + fs * 1.4, '#DDE3F0', fs, 'center'));
        const region = alpha => {
          const grd = ctx.createLinearGradient(0, T, 0, B);
          grd.addColorStop(0, col);
          grd.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.globalAlpha = alpha;
          ctx.fillStyle = grd;
          ctx.beginPath();
          ctx.moveTo(X0(a), Y0(0));
          for (let i = 0; i <= 80; i++) { const x = a + (span * i) / 80; ctx.lineTo(X0(x), Y0(f(x))); }
          ctx.lineTo(X0(bb), Y0(0));
          ctx.closePath();
          ctx.fill();
          ctx.globalAlpha = 1;
        };
        const rects = (n, grow, alpha) => {
          const dx = span / n;
          let sum = 0;
          for (let i = 1; i <= n; i++) {
            const x = a + i * dx, h = f(x);
            sum += h * dx;
            const gg = grow == null ? 1 : ease(clamp(grow * n - (i - 1), 0, 1));
            const x1 = X0(x - dx), x2 = X0(x), y1 = Y0(h * gg), y0 = Y0(0);
            ctx.globalAlpha = 0.28 * alpha;
            ctx.fillStyle = col;
            ctx.fillRect(x1, Math.min(y0, y1), x2 - x1, Math.abs(y0 - y1));
            ctx.globalAlpha = 0.9 * alpha;
            ctx.strokeStyle = col;
            ctx.lineWidth = n > 40 ? 0.6 : 1.4;
            ctx.strokeRect(x1, Math.min(y0, y1), x2 - x1, Math.abs(y0 - y1));
          }
          ctx.globalAlpha = 1;
          return sum;
        };
        let drawTo = 1;
        if (bi === 0) drawTo = clamp((lt - 1.5) / 4, 0, 1);
        if (bi === 0) region(0.35 * clamp((lt - 6) / 1.5, 0, 1));
        if (bi === 1) {
          const sum = rects(4, clamp((lt - 1) / 5, 0, 1), 1);
          const ca = clamp((lt - 6) / 1.2, 0, 1);
          if (ca) {
            const dx = span / 4;
            const xa = X0(a + dx), xb = X0(a + 2 * dx), y = Y0(0) + fs * 2.8;
            ctx.globalAlpha = ca;
            ctx.strokeStyle = '#FFD166';
            ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.moveTo(xa, y - 5); ctx.lineTo(xa, y); ctx.lineTo(xb, y); ctx.lineTo(xb, y - 5); ctx.stroke();
            ctx.globalAlpha = 1;
            label(g, 'Δx', (xa + xb) / 2, y + fs, '#FFD166', fs, 'center', ca);
            const xr = a + 3 * dx;
            arrow2(g, X0(xr) + 14, Y0(0), X0(xr) + 14, Y0(f(xr)), '#4DD0E1', 1.6, ca);
            label(g, 'f(xᵢ)', X0(xr) + 20, (Y0(0) + Y0(f(xr))) / 2, '#4DD0E1', fs, 'left', ca);
            s.readout = `n = 4   ·   Σ f(xᵢ)Δx = ${sum.toFixed(3)}`;
          }
        }
        if (bi === 2) { region(0.3); rects(4, null, 0.4); }
        if (bi === 3) {
          const p = (b.p && b.p.n) || [4, 64];
          const n0 = clamp(Math.round(p[0]), 1, 400), n1 = clamp(Math.round(p[1]), 1, 400);
          const q = ease(clamp(lt / (b.dur * 0.85), 0, 1));
          const n = Math.max(1, Math.round(n0 * Math.pow(n1 / n0, q)));
          const sum = rects(n, null, 1);
          s.readout = `n = ${n}   ·   Σ = ${sum.toFixed(4)}   ·   exact ${exact.toFixed(4)}   ·   error ${Math.abs(sum - exact).toFixed(4)}`;
        }
        if (last || (bi > 3)) {
          region(0.55);
          const m = (a + bb) / 2;
          label(g, `∫ f(x) dx = ${exact.toFixed(3)}`, X0(m), Y0(f(m) * 0.45), '#FFFFFF', fs * 1.2, 'center');
        }
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 3;
        glow(ctx, col, 14);
        ctx.beginPath();
        for (let i = 0; i <= 160 * drawTo; i++) { const x = xmin + ((xmax - xmin) * i) / 160; const y = Y0(f(x)); if (i) ctx.lineTo(X0(x), y); else ctx.moveTo(X0(x), y); }
        ctx.stroke();
        noGlow(ctx);
        if (drawTo >= 1) label(g, 'y = f(x)', X0(xmax) - 6, Y0(f(xmax)) - fs * 1.2, '#FFFFFF', fs, 'right');
      }
    },
    graph: {
      threeD: false,
      draw(g, s) {
        const { bi, lt, b, col, last } = s;
        const k = s.set.k || 2, c = s.set.c || 0;
        let kk = k;
        if (bi === 3) kk = k * (1 + ease(clamp(lt / (b.dur * 0.7), 0, 1)));
        const ymax = Math.ceil((k * 2 * 5 + c) / 5) * 5;
        const ax = plot(g, 5, ymax, s.set.xl || 'x', s.set.yl || 'y', bi === 0 ? clamp(lt / 1.2, 0, 1) : 1);
        const { X0, Y0, fs, ctx } = ax;
        const grow = bi === 0 ? clamp((lt - 1.5) / 3, 0, 1) : 1;
        if (bi === 3) { ctx.setLineDash([6, 6]); poly2(g, [[X0(0), Y0(c)], [X0(5), Y0(k * 5 + c)]], '#FFFFFF', 1.5, 0.35); ctx.setLineDash([]); }
        poly2(g, [[X0(0), Y0(c)], [X0(5 * grow), Y0(kk * 5 * grow + c)]], col, 3.5, 1, 14);
        for (let x = 1; x <= 5 * grow + 1e-6; x++) dot2(g, X0(x), Y0(kk * x + c), '#FFFFFF', col);
        const tri = bi === 1 || bi === 2 || last ? clamp((lt - 1.2) / 1.2, 0, 1) : bi === 3 ? 1 : 0;
        if (tri) {
          const x1 = 1, x2 = 3, y1 = kk * x1 + c, y2 = kk * x2 + c;
          poly2(g, [[X0(x1), Y0(y1)], [X0(x2), Y0(y1)]], '#FFD166', 2.5, tri);
          poly2(g, [[X0(x2), Y0(y1)], [X0(x2), Y0(y2)]], '#4DD0E1', 2.5, tri);
          label(g, `run ${x2 - x1}`, (X0(x1) + X0(x2)) / 2, Y0(y1) + fs * 1.2, '#FFD166', fs, 'center', tri);
          label(g, `rise ${+(y2 - y1).toFixed(1)}`, X0(x2) + 10, (Y0(y1) + Y0(y2)) / 2, '#4DD0E1', fs, 'left', tri);
          s.readout = `slope = rise ÷ run = ${+(y2 - y1).toFixed(1)} ÷ ${x2 - x1} = ${+kk.toFixed(2)}`;
        }
        if (bi === 3) s.readout = `k: ${k} → ${+kk.toFixed(2)}   ·   bigger k, steeper line, y grows faster`;
        if (c && grow >= 1) label(g, `starts at ${c}`, X0(0) + 10, Y0(c) - fs, '#DDE3F0', fs, 'left', 0.85);
        if (s.set.lab) label(g, s.set.lab, ax.L, ax.T - fs * 1.8, '#FFFFFF', fs * 1.15, 'left', grow);
      }
    },
    inverse: {
      threeD: false,
      draw(g, s) {
        const { bi, lt, col } = s;
        const k = s.set.k || 12;
        const ax = plot(g, 6, k, s.set.xl || 'x', s.set.yl || 'y', bi === 0 ? clamp(lt / 1.2, 0, 1) : 1);
        const { X0, Y0, fs, ctx } = ax;
        const grow = bi === 0 ? clamp((lt - 1.5) / 3, 0, 1) : 1;
        const pts = [];
        for (let i = 0; i <= 120 * grow; i++) { const x = 1 + (5 * i) / 120; pts.push([X0(x), Y0(k / x)]); }
        poly2(g, pts, col, 3.5, 1, 14);
        if (bi === 0 && grow < 1) return;
        const x = bi === 3 ? 2 + 2 * ease(clamp(lt / 4, 0, 1)) : 1.6 + 3 * (0.5 - 0.5 * Math.cos(lt * 0.5));
        const y = k / x;
        ctx.globalAlpha = 0.22;
        ctx.fillStyle = col;
        ctx.fillRect(X0(0), Y0(y), X0(x) - X0(0), Y0(0) - Y0(y));
        ctx.globalAlpha = 0.9;
        ctx.strokeStyle = col;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(X0(0), Y0(y), X0(x) - X0(0), Y0(0) - Y0(y));
        ctx.globalAlpha = 1;
        if (bi === 3) { const x0 = 2, y0 = k / 2; ctx.setLineDash([5, 5]); ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.strokeRect(X0(0), Y0(y0), X0(x0) - X0(0), Y0(0) - Y0(y0)); ctx.setLineDash([]); }
        dot2(g, X0(x), Y0(y), '#FFFFFF', col);
        label(g, `area = ${k}`, (X0(0) + X0(x)) / 2, (Y0(0) + Y0(y)) / 2, '#FFFFFF', fs, 'center', 0.9);
        s.readout = bi === 3 ? `x doubles 2 → ${x.toFixed(1)}   ·   y halves ${(k / 2).toFixed(1)} → ${y.toFixed(1)}   ·   x × y still ${k}` : `x × y = ${x.toFixed(2)} × ${y.toFixed(2)} = ${k}`;
        if (s.set.lab) label(g, s.set.lab, ax.L, ax.T - fs * 1.8, '#FFFFFF', fs * 1.15, 'left');
      }
    },
    forces: {
      threeD: false,
      draw(g, s) {
        const { bi, lt, col } = s;
        const ctx = g.ctx, W = g.W, H = g.H, fs = Math.max(11, W * 0.013);
        const F = s.set.k || 10;
        const m = bi === 3 ? (ease(clamp(lt / 3, 0, 1)) + 1) * 2 : 2;
        const a = F / m;
        const gy = H * 0.68;
        ctx.strokeStyle = 'rgba(220,228,245,0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(W * 0.06, gy); ctx.lineTo(W * 0.94, gy); ctx.stroke();
        for (let i = 0; i < 30; i++) { const x = W * 0.06 + i * W * 0.03; ctx.globalAlpha = 0.25; ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x - 10, gy + 10); ctx.stroke(); }
        ctx.globalAlpha = 1;
        const moving = bi === 1 || bi === 3 || bi === 4;
        const run = moving ? (calm() ? 0.4 : ((0.5 * a * Math.pow(lt % 4, 2)) / 40) % 1) : 0;
        const size = Math.max(H * 0.14, fs * 3.4) * Math.sqrt(m / 2);
        ctx.font = `600 ${fs}px 'JetBrains Mono', ui-monospace, monospace`;
        const bw = Math.max(size * 1.3, ctx.measureText(`m = ${m.toFixed(1)} kg`).width + 16);
        const bx = W * 0.18 + run * W * 0.36, by = gy - size;
        const grd = ctx.createLinearGradient(bx, by, bx, gy);
        grd.addColorStop(0, '#2A3550');
        grd.addColorStop(1, '#141A28');
        ctx.fillStyle = grd;
        glow(ctx, col, 12);
        ctx.fillRect(bx, by, bw, size);
        noGlow(ctx);
        ctx.strokeStyle = col;
        ctx.lineWidth = 2;
        ctx.strokeRect(bx, by, bw, size);
        label(g, `m = ${m.toFixed(1)} kg`, bx + bw / 2, by + size / 2, '#FFFFFF', fs, 'center');
        const cx = bx + bw / 2, cy = by + size / 2;
        const fa = bi === 0 ? clamp((lt - 1.5) / 1.5, 0, 1) : 1;
        const len = W * 0.12;
        arrow2(g, bx + bw, cy, bx + bw + len * fa, cy, '#FF9A3D', 4, fa);
        label(g, `F = ${F} N`, bx + bw + len * fa + 8, cy, '#FF9A3D', fs, 'left', fa);
        const vf = bi === 0 ? clamp((lt - 4) / 1.2, 0, 1) : 1;
        arrow2(g, cx, by, cx, by - H * 0.12, '#4DD0E1', 3, vf);
        label(g, 'N', cx + 10, by - H * 0.1, '#4DD0E1', fs, 'left', vf);
        arrow2(g, cx, gy, cx, gy + H * 0.12, '#B388FF', 3, vf);
        label(g, 'mg', cx + 10, gy + H * 0.1, '#B388FF', fs, 'left', vf);
        if (moving && !calm()) for (let i = 1; i <= 3; i++) { ctx.globalAlpha = 0.12 * (4 - i); ctx.fillStyle = col; ctx.fillRect(bx - i * 14, by + size * 0.15, 6, size * 0.7); }
        ctx.globalAlpha = 1;
        if (bi >= 1) s.readout = `N and mg cancel   ·   net force ${F} N   ·   a = F ÷ m = ${F} ÷ ${m.toFixed(1)} = ${a.toFixed(2)} m/s²`;
        if (bi === 3) s.readout = `same push, mass ${m.toFixed(1)} kg   ·   a = ${a.toFixed(2)} m/s²   ·   double the mass, half the acceleration`;
        if (s.set.lab) label(g, s.set.lab, W * 0.06, H * 0.12, '#FFFFFF', fs * 1.15, 'left');
      }
    },
    energy: {
      threeD: false,
      draw(g, s) {
        const { bi, lt, col } = s;
        const ctx = g.ctx, W = g.W, H = g.H, fs = Math.max(11, W * 0.013);
        const L = W * 0.1, R = W * 0.66, T = H * 0.22, B = H * 0.78;
        const cx = (L + R) / 2, hw = (R - L) / 2;
        const Yt = u => B - (B - T) * u * u;
        ctx.strokeStyle = 'rgba(220,228,245,0.7)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) { const u = -1 + (2 * i) / 80; const x = cx + u * hw, y = Yt(u); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
        ctx.stroke();
        const fric = bi === 3;
        const amp = fric ? Math.max(0.15, Math.exp(-lt * 0.12)) : 0.92;
        const start = bi === 0 ? clamp((lt - 1.5) / 2, 0, 1) : 1;
        const u = start < 1 ? -0.92 : -amp * Math.cos(calm() ? 0 : lt * 1.4);
        const x = cx + u * hw, y = Yt(u);
        const r = H * 0.035;
        ctx.fillStyle = '#FFFFFF';
        glow(ctx, col, 16);
        ctx.beginPath(); ctx.arc(x, y - r, r, 0, Math.PI * 2); ctx.fill();
        noGlow(ctx);
        const total = 0.92 * 0.92, pe = u * u, ke = Math.max(0, amp * amp - u * u), heat = total - amp * amp;
        const bars = [['PE', pe, '#B388FF'], ['KE', ke, col], ...(fric ? [['heat', heat, '#FF5A5A']] : []), ['total', total, '#FFFFFF']];
        const bx = W * 0.74, bw = W * 0.03, base = H * 0.78, sc = (H * 0.5) / total;
        bars.forEach(([n, v, c], i) => {
          const xx = bx + i * bw * 1.6;
          ctx.globalAlpha = 0.85;
          ctx.fillStyle = c;
          glow(ctx, c, 8);
          ctx.fillRect(xx, base - v * sc, bw, v * sc);
          noGlow(ctx);
          ctx.globalAlpha = 1;
          label(g, n, xx + bw / 2, base + 14, '#DDE3F0', fs * 0.9, 'center');
        });
        s.readout = fric ? 'friction turns some energy into heat   ·   PE + KE + heat stays the same' : `PE ${Math.round((pe / total) * 100)}%  +  KE ${Math.round((ke / total) * 100)}%  =  100%   ·   total stays the same`;
        if (s.set.lab) label(g, s.set.lab, W * 0.06, H * 0.12, '#FFFFFF', fs * 1.15, 'left');
      }
    },
    beaker: {
      threeD: false,
      draw(g, s) {
        const { bi, lt, col, t } = s;
        const ctx = g.ctx, W = g.W, H = g.H, fs = Math.max(11, W * 0.013);
        const c = s.set.k || 3;
        const V = bi === 3 ? 1 + ease(clamp(lt / 3, 0, 1)) : 1;
        const bx = W * 0.32, bw = W * 0.26, bt = H * 0.18, bb = H * 0.8;
        const fill = bi === 0 ? clamp((lt - 1) / 2.5, 0, 1) : 1;
        const level = bb - (bb - bt) * 0.38 * V * fill;
        ctx.globalAlpha = 0.25;
        ctx.fillStyle = col;
        ctx.fillRect(bx, level, bw, bb - level);
        ctx.globalAlpha = 1;
        ctx.strokeStyle = 'rgba(220,228,245,0.85)';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(bx - 8, bt); ctx.lineTo(bx, bt + 6); ctx.lineTo(bx, bb); ctx.lineTo(bx + bw, bb); ctx.lineTo(bx + bw, bt + 6); ctx.lineTo(bx + bw + 8, bt); ctx.stroke();
        for (let i = 1; i <= 4; i++) { const y = bb - (bb - bt) * 0.19 * i; ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(bx + bw - 18, y); ctx.lineTo(bx + bw, y); ctx.stroke(); label(g, `${(i * 0.5).toFixed(1)} L`, bx + bw + 14, y, '#9AA3B8', fs * 0.85, 'left', 0.8); }
        ctx.globalAlpha = 1;
        const n = Math.round(c * V * 6 * fill);
        let seed = 3;
        const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
        for (let i = 0; i < n; i++) {
          const px = bx + 10 + rnd() * (bw - 20) + (calm() ? 0 : Math.sin(t * 0.9 + i) * 4);
          const py = level + 10 + rnd() * Math.max(1, bb - level - 20) + (calm() ? 0 : Math.cos(t * 0.7 + i * 1.3) * 3);
          ctx.fillStyle = i % 6 ? col : '#FFFFFF';
          ctx.beginPath(); ctx.arc(px, py, 4, 0, Math.PI * 2); ctx.fill();
        }
        label(g, '6 dots = 1 mol', bx, bb + fs * 1.8, '#9AA3B8', fs * 0.9, 'left', 0.85);
        if (bi >= 1) s.readout = `n = c × V = ${c} mol/L × ${V.toFixed(2)} L = ${(c * V).toFixed(2)} mol`;
        if (bi === 3) s.readout = `same strength, ${V.toFixed(2)} L   ·   n = ${(c * V).toFixed(2)} mol   ·   double the volume, double the moles`;
        if (s.set.lab) label(g, s.set.lab, W * 0.06, H * 0.1, '#FFFFFF', fs * 1.15, 'left');
      }
    },
    bars: {
      threeD: false,
      draw(g, s) {
        const { bi, lt, col } = s;
        const ctx = g.ctx, W = g.W, H = g.H, fs = Math.max(11, W * 0.013);
        const parts = s.set.f && s.set.f.length >= 2 ? s.set.f.slice(0, 2).map(v => Math.max(1, Math.round(v))) : [2, 3];
        const total = parts[0] + parts[1];
        const scale = bi === 3 ? 1 + ease(clamp(lt / 3, 0, 1)) : 1;
        const n = total * (bi === 3 ? 2 : 1);
        const L = W * 0.1, R = W * 0.9, y = H * 0.42, h = H * 0.14;
        const cw = (R - L) / n;
        const shown = bi === 0 ? Math.floor(clamp((lt - 1) / 4, 0, 1) * n) : n;
        for (let i = 0; i < shown; i++) {
          const first = (i % total) < parts[0];
          const c = first ? col : '#B388FF';
          ctx.globalAlpha = 0.8;
          ctx.fillStyle = c;
          glow(ctx, c, 8);
          ctx.fillRect(L + i * cw + 3, y, cw - 6, h);
          noGlow(ctx);
          ctx.globalAlpha = 1;
        }
        label(g, `${parts[0] * (bi === 3 ? 2 : 1)} parts`, L + (parts[0] * cw * (bi === 3 ? 2 : 1)) / 2, y + h + fs * 1.6, col, fs, 'center', shown >= n ? 1 : 0);
        label(g, `${parts[1] * (bi === 3 ? 2 : 1)} parts`, R - (parts[1] * cw * (bi === 3 ? 2 : 1)) / 2, y + h + fs * 1.6, '#B388FF', fs, 'center', shown >= n ? 1 : 0);
        label(g, `the whole: ${n} equal parts`, (L + R) / 2, y - fs * 1.8, '#DDE3F0', fs, 'center', shown >= n ? 1 : 0);
        const p = parts[0] / total;
        s.readout = bi === 3 ? `double the whole (×${scale.toFixed(1)})   ·   the share stays ${parts[0]}/${total}` : `${parts[0]} : ${parts[1]}   ·   share of the first = ${parts[0]}/${total} = ${(p * 100).toFixed(0)}%`;
        if (s.set.lab) label(g, s.set.lab, L, H * 0.14, '#FFFFFF', fs * 1.15, 'left');
      }
    },
    board: {
      threeD: false,
      draw(g, s) {
        const { t, col } = s;
        const gg = makeG(g.ctx, g.W, g.H, t * 0.02, 0.2, 1, g.H / 5);
        stars(gg, t, col);
      }
    }
  };

  function plot(g, xmax, ymax, xl, yl, alpha) {
    const ctx = g.ctx;
    const L = g.W * 0.14, R = g.W * 0.8, T = g.H * 0.18, B = g.H * 0.8;
    const X0 = x => L + (x / xmax) * (R - L);
    const Y0 = y => B - (y / ymax) * (B - T);
    const fs = Math.max(11, g.W * 0.013);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = 'rgba(255,255,255,0.07)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 10; i++) { const x = L + ((R - L) * i) / 10; ctx.beginPath(); ctx.moveTo(x, T); ctx.lineTo(x, B); ctx.stroke(); }
    for (let i = 0; i <= 6; i++) { const y = T + ((B - T) * i) / 6; ctx.beginPath(); ctx.moveTo(L, y); ctx.lineTo(R, y); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(220,228,245,0.7)';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(L, B); ctx.lineTo(R + 10, B); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(L, B + 6); ctx.lineTo(L, T - 10); ctx.stroke();
    ctx.globalAlpha = 1;
    for (let i = 1; i <= xmax; i++) label(g, String(i), X0(i), B + fs * 1.1, '#9AA3B8', fs * 0.85, 'center', alpha * 0.8);
    label(g, String(ymax), L - 8, T, '#9AA3B8', fs * 0.85, 'right', alpha * 0.8);
    label(g, xl, R + 14, B, '#C7CFDF', fs, 'left', alpha);
    label(g, yl, L, T - fs * 0.6 - 4, '#C7CFDF', fs, 'center', alpha);
    return { X0, Y0, L, R, T, B, fs, ctx };
  }

  function poly2(g, pts, col, w, alpha, blur) {
    const ctx = canvasCtx(g, alpha);
    ctx.strokeStyle = col;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (blur) glow(ctx, col, blur);
    ctx.beginPath();
    pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.stroke();
    noGlow(ctx);
    ctx.globalAlpha = 1;
  }

  function dot2(g, x, y, fill, col) {
    const ctx = g.ctx;
    ctx.fillStyle = fill;
    glow(ctx, col, 10);
    ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
    noGlow(ctx);
  }

  function geometry(morph, ell) {
    const CUBE = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]];
    const d = CUBE.map(c => norm([c[0], c[1] * Math.max(morph, 0.001), c[2]]));
    const w = [0, 0, clamp(ell - 1, 0, 1), clamp(ell, 0, 1)];
    if (ell < 0.001) return { dirs: d, w };
    const target = ((ell <= 1 ? 109.47 + (107 - 109.47) * ell : 107 + (104.5 - 107) * (ell - 1)) * Math.PI) / 180;
    let m = [0, 0, 0];
    d.forEach((v, i) => { m = add(m, mul(v, 1 - w[i])); });
    m = norm(m);
    const squeeze = lam => d.map((v, i) => {
      if (w[i] > 0.5) return v;
      const an = Math.acos(clamp(dot(v, m), -1, 1));
      const u = norm(sub(v, mul(m, Math.cos(an))));
      return add(mul(m, Math.cos(an * lam)), mul(u, Math.sin(an * lam)));
    });
    let lo = 0.6, hi = 1.15;
    for (let k = 0; k < 28; k++) {
      const mid = (lo + hi) / 2;
      const dd = squeeze(mid);
      if (Math.acos(clamp(dot(dd[0], dd[1]), -1, 1)) > target) hi = mid; else lo = mid;
    }
    return { dirs: squeeze((lo + hi) / 2), w };
  }

  function lobe(g, dir, len, width, col) {
    const ctx = g.ctx;
    const a = g.P(mul(dir, 0.15)), b = g.P(mul(dir, len));
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    const half = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2;
    const rw = width * g.unit * b[2];
    const rx = Math.max(half, rw * 0.9);
    ctx.save();
    ctx.translate(mx, my);
    ctx.rotate(Math.atan2(b[1] - a[1], b[0] - a[0]));
    const grd = ctx.createRadialGradient(rx * 0.35, 0, 0, 0, 0, rx);
    grd.addColorStop(0, col);
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, rw, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 0.55;
    ctx.strokeStyle = col;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  function scene() { return SCENES[X.s.scene] || SCENES.board; }

  function draw() {
    const { ctx, W, H } = X;
    if (!ctx || !W) return;
    ctx.setTransform(X.dpr, 0, 0, X.dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const bg = ctx.createRadialGradient(W / 2, H * 0.45, H * 0.1, W / 2, H / 2, W * 0.75);
    bg.addColorStop(0, '#0C1120');
    bg.addColorStop(1, '#06080D');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    const bi = beatAt(X.t);
    const b = X.beats[bi];
    const lt = X.t - b.start;
    const sc = scene();
    const col = COLORS[X.s.subject];
    const auto = sc.threeD && !calm() ? X.t * 0.12 : 0;
    const g = makeG(ctx, W, H, (sc.yaw || 0) + auto + X.cam.yaw, clamp((sc.pitch || 0) + X.cam.pitch, -1.3, 1.3), X.cam.zoom, sc.unit ? sc.unit({ W, H }) : 1);
    const st = { bi, lt, b, t: X.t, col, set: X.s.set || {}, last: bi === X.beats.length - 1 && bi >= 4, readout: '' };
    sc.draw(g, st);
    if (b.eq && b.eq.length) {
      ctx.globalAlpha = 0.6;
      ctx.fillStyle = '#06080D';
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
    }
    if (sc === SCENES.board) guy(ctx, W, H, X.t, col, X.playing);
    hud(bi, b, lt, st.readout);
  }

  function guy(ctx, W, H, t, col, talk) {
    const still = calm();
    const s = H / 380;
    const walk = still ? 0 : Math.sin(t * 0.45) * W * 0.014;
    const bob = still || !talk ? 0 : Math.abs(Math.sin(t * 1.8)) * 2 * s;
    const step = still || !talk ? 0 : Math.sin(t * 0.9) * 0.14;
    const wave = talk && !still ? Math.sin(t * 3.2) : 0;
    const skin = '#F2C59B';
    ctx.save();
    ctx.globalAlpha = 1;
    ctx.translate(W * 0.915 + walk, H * 0.8 - bob);
    ctx.scale(s, s);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.beginPath(); ctx.ellipse(0, 2, 17, 3.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#2B3245';
    ctx.lineWidth = 6;
    [[-4, step], [4, -step]].forEach(([lx, a]) => {
      const fx = lx + Math.sin(a) * 28;
      ctx.beginPath(); ctx.moveTo(lx, -30); ctx.lineTo(fx, -3); ctx.stroke();
      ctx.fillStyle = '#10141F';
      ctx.beginPath(); ctx.ellipse(fx - 3, -1, 6, 3, 0, 0, Math.PI * 2); ctx.fill();
    });
    const arm = (sx, a1, a2) => {
      const ex = sx + Math.cos(a1) * 14, ey = -55 + Math.sin(a1) * 14;
      const hx = ex + Math.cos(a2) * 13, hy = ey + Math.sin(a2) * 13;
      ctx.strokeStyle = col;
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(sx, -55); ctx.lineTo(ex, ey); ctx.lineTo(hx, hy); ctx.stroke();
      ctx.fillStyle = skin;
      ctx.beginPath(); ctx.arc(hx, hy, 3.2, 0, Math.PI * 2); ctx.fill();
    };
    arm(7, Math.PI / 2 - 0.15, Math.PI / 2 - 0.05);
    ctx.fillStyle = col;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(-11, -62, 22, 34, 8); else ctx.rect(-11, -62, 22, 34);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    ctx.fillRect(-1, -60, 2, 30);
    if (talk) arm(-7, Math.PI + 0.35 + 0.12 * wave, Math.PI + 0.15 + 0.3 * wave);
    else arm(-7, Math.PI / 2 + 0.15, Math.PI / 2 + 0.05);
    const nod = talk && !still ? Math.sin(t * 5) * 0.8 : 0;
    ctx.fillStyle = skin;
    ctx.fillRect(-3, -67, 6, 6);
    ctx.beginPath(); ctx.arc(0, -77 + nod, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2A1D14';
    ctx.beginPath(); ctx.arc(0, -79 + nod, 12.6, Math.PI * 1.02, Math.PI * 1.98); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.ellipse(6, -84 + nod, 7, 4, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1A1A22';
    const blink = !still && t % 4.2 < 0.12;
    [-6, 1].forEach(ex => {
      if (blink) ctx.fillRect(ex - 1.8, -77 + nod, 3.6, 0.9);
      else { ctx.beginPath(); ctx.arc(ex, -77 + nod, 1.6, 0, Math.PI * 2); ctx.fill(); }
    });
    ctx.fillStyle = '#6B2E2E';
    const open = talk && !still ? 0.8 + Math.abs(Math.sin(t * 11)) * 2.2 : 0.8;
    ctx.beginPath(); ctx.ellipse(-3, -70 + nod, 2.6, open, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function setKey(k, v) { if (X.keys[k] === v) return false; X.keys[k] = v; return true; }

  function eqHTML(e) {
    if (typeof e === 'string') return esc(e);
    if (!e.x) return esc(e.s);
    return e.s.split(e.x).map(esc).join(`<span class="xp-cancel">${esc(e.x)}</span>`);
  }

  function hud(bi, b, lt, readout) {
    const el = X.el;
    const idx = wordIdx(bi);
    const titleOn = bi === 0 && lt < 4.8;
    if (setKey('title', titleOn)) el.title.classList.toggle('hidden', !titleOn);
    if (titleOn) {
      el.title.style.setProperty('--tt', calm() ? 1 : clamp(lt / 1.6, 0, 1).toFixed(3));
      el.title.style.opacity = String(clamp((4.8 - lt) / 0.8, 0, 1));
    }
    const steps = b.eq || [];
    const k = steps.length ? Math.min(steps.length, Math.floor(idx / (b.words.length / steps.length)) + 1) : 0;
    if (setKey('hud', `${bi}:${k}`)) {
      el.hud.classList.toggle('hidden', !k);
      const from = Math.max(0, k - 4);
      el.hud.innerHTML = steps.slice(from, k).map((e, i) => `<div class="xp-eq ${from + i === k - 1 ? 'now' : 'old'}">${eqHTML(e)}</div>`).join('');
    }
    const recapOn = bi === X.beats.length - 1 && lt > 0.4 && !!X.s.recap.f;
    if (setKey('recap', recapOn)) el.recap.classList.toggle('hidden', !recapOn);
    if (setKey('read', readout)) { el.read.textContent = readout; el.read.classList.toggle('hidden', !readout); }
    const hint = !X.playing && scene().threeD && X.t > 0;
    if (setKey('hint', hint)) el.hint.classList.toggle('hidden', !hint);
    cc(bi, idx);
    if (setKey('beat', bi)) [...el.chips.children].forEach((c, i) => { c.classList.toggle('on', i === bi); c.setAttribute('aria-current', i === bi ? 'step' : 'false'); });
    const tt = Math.floor(X.t * 4);
    if (setKey('time', tt)) {
      el.time.textContent = `${fmt(X.t)} / ${fmt(X.total)}`;
      el.scrub.value = String(Math.round(X.t * 1000));
      el.scrub.setAttribute('aria-valuetext', `${fmt(X.t)} of ${fmt(X.total)}, beat ${bi + 1} of ${X.beats.length}`);
    }
    if (setKey('wave', X.speaking && X.playing)) el.wave.classList.toggle('on', X.speaking && X.playing);
    const big = !X.playing && (X.t === 0 || X.t >= X.total - 0.05);
    if (setKey('big', big)) { el.big.classList.toggle('hidden', !big); el.big.textContent = X.t > 0 ? '↻' : '▶'; el.big.setAttribute('aria-label', X.t > 0 ? 'Replay' : 'Play'); }
  }

  function cc(bi, idx) {
    const el = X.el.cc;
    if (!prefs.cc) { if (setKey('cc', 'off')) { el.innerHTML = ''; el.classList.add('hidden'); } return; }
    if (!setKey('cc', `${bi}:${idx}`)) return;
    const b = X.beats[bi];
    const sen = b.sentences.find(([, z]) => idx < z) || b.sentences[b.sentences.length - 1];
    el.classList.remove('hidden');
    el.innerHTML = b.words.slice(sen[0], sen[1]).map((w, j) => {
      const k = sen[0] + j;
      const c = [k < idx ? 'past' : k === idx ? 'now' : '', b.key.has(k) ? 'key' : ''].filter(Boolean).join(' ');
      return `<span${c ? ` class="${c}"` : ''}>${esc(w)}</span>`;
    }).join(' ');
  }

  function frame(now) {
    if (!X.open) return;
    const dt = X.last ? Math.min(0.1, (now - X.last) / 1000) : 0;
    X.last = now;
    if (X.playing) advance(dt);
    draw();
    X.raf = requestAnimationFrame(frame);
  }

  function advance(dt) {
    const bi = beatAt(X.t);
    const b = X.beats[bi];
    const end = b.start + b.dur;
    const nt = X.t + dt * prefs.speed;
    if (nt >= end - 0.03 && X.speaking && X.spoken.bi === bi) {
      if (!X.holdSince) X.holdSince = performance.now();
      if (performance.now() - X.holdSince < 9000) { X.t = Math.min(nt, end - 0.03); return; }
    }
    X.holdSince = 0;
    if (nt >= X.total) {
      X.t = X.total;
      pause();
      if (X.onDone && X.el.back) { X.el.back.className = 'btn btn-green'; X.el.back.textContent = 'Continue →'; X.el.back.focus({ preventScroll: true }); }
      ended();
      return;
    }
    X.t = nt;
    const nb = beatAt(X.t);
    if (nb !== bi) narrate(nb, 0);
  }

  function syncUI() {
    const el = X.el;
    if (!el.play) return;
    el.play.textContent = X.playing ? '❚❚' : '▶';
    el.play.setAttribute('aria-label', X.playing ? 'Pause' : 'Play');
    el.stage.classList.toggle('paused', !X.playing);
    el.voice.setAttribute('aria-pressed', String(prefs.voice));
    el.voice.querySelector('.lbl').textContent = `Read aloud: ${prefs.voice ? 'ON' : 'OFF'}`;
    el.ccBtn.setAttribute('aria-pressed', String(prefs.cc));
    el.ccBtn.textContent = `CC: ${prefs.cc ? 'ON' : 'OFF'}`;
    el.cc.dataset.size = prefs.size;
    [...el.sizes.children].forEach(c => c.setAttribute('aria-pressed', String(c.dataset.size === prefs.size)));
    el.speed.value = String(prefs.speed);
    el.enc.setAttribute('aria-pressed', String(X.enclave));
    el.enc.textContent = X.enclave ? '⤡ Exit enclave' : '⤢ Enclave';
    X.keys = {};
  }

  function play() {
    if (X.t >= X.total - 0.05) X.t = 0;
    X.playing = true;
    X.holdSince = 0;
    const bi = beatAt(X.t);
    narrate(bi, timerIdx(bi));
    syncUI();
  }

  function pause() {
    X.playing = false;
    hush();
    syncUI();
  }

  function seek(t) {
    X.t = clamp(t, 0, X.total);
    X.holdSince = 0;
    X.keys = {};
    if (X.playing) { const bi = beatAt(X.t); narrate(bi, timerIdx(bi)); } else hush();
  }

  function doubtCtx(s) {
    const row = chapterRows().find(r => r.cls === s.cls && r.strand === s.subject && r.chapter.toLowerCase() === String(s.chapter).toLowerCase());
    const n = row ? (window.BL_CHAPTER_NOTES || {})[row.id] : null;
    const r = s.recap || {};
    return {
      cls: s.cls, subject: s.label || NAMES[s.subject], chapter: s.chapter, topic: s.title,
      about: n ? n.a : '',
      points: [...s.beats.map(b => b.say), ...(r.tip ? [`Exam tip: ${r.tip}`] : [])],
      terms: n ? n.k : [],
      formulas: [...(r.f ? [[r.f, [r.s, r.u].filter(Boolean).join('. ')]] : []), ...(n ? n.f : [])],
      mistakes: n ? n.m : [],
      topics: n ? n.t : [],
      example: n ? n.x : null,
      onReplay: () => { seek(0); play(); }
    };
  }

  function ended() {
    if (typeof BLDoubt === 'undefined' || !X.el.root || !X.s) return;
    if (X.enclave) toggleEnclave(false);
    const slot = X.el.root.querySelector('.xp-doubt');
    if (!slot || slot.firstElementChild) return;
    X.doubt = BLDoubt.mount(slot, doubtCtx(X.s), {
      speak: prefs.voice && tts,
      speakGreeting: true,
      title: 'The explanation is done. Any doubts?',
      greet: `That’s the end of the explanation of ${X.s.title}. Do you have a doubt? Tap the mic and ask me out loud, or type it.`
    });
    if (!X.onDone) setTimeout(() => slot.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }), 60);
  }

  function toggleEnclave(on) {
    X.enclave = on == null ? !X.enclave : on;
    document.body.classList.toggle('xp-enclave', X.enclave);
    syncUI();
    setTimeout(resize, 30);
  }

  function resize() {
    const c = X.canvas;
    if (!c) return;
    const r = c.parentElement.getBoundingClientRect();
    X.dpr = Math.min(window.devicePixelRatio || 1, 2);
    X.W = r.width;
    X.H = r.height;
    c.width = Math.round(r.width * X.dpr);
    c.height = Math.round(r.height * X.dpr);
  }

  function populateVoices() {
    const sel = X.el.voicePick;
    if (!sel) return;
    const list = voices().sort((a, b) => rank(b) - rank(a));
    const cur = pickVoice();
    sel.innerHTML = list.length ? list.map(v => `<option value="${esc(v.name)}">${esc(v.name.replace(/^Microsoft |^Google /, ''))} · ${esc(v.lang)}</option>`).join('') : `<option value="">${tts ? 'Default voice' : 'Not available'}</option>`;
    if (cur) sel.value = cur.name;
    sel.disabled = !tts;
  }

  function player(s) {
    if (X.doubt && typeof BLDoubt !== 'undefined') BLDoubt.close(X.doubt);
    X.doubt = null;
    X.s = s;
    const prep = prepare(s);
    X.beats = prep.beats;
    X.total = prep.total;
    X.t = 0;
    X.playing = false;
    X.cam = { yaw: 0, pitch: 0, zoom: 1, drag: null };
    X.keys = {};
    const col = COLORS[s.subject];
    const root = document.getElementById('watch-body');
    const letters = [...s.title].map((ch, i) => `<span class="l" style="--i:${i}">${ch === ' ' ? '&nbsp;' : esc(ch)}</span>`).join('');
    const r = s.recap;
    root.innerHTML = `<div class="xp" style="--xc:${col}">
      <div class="xp-top">
        <button class="a11y-btn" type="button" data-act="back">${X.onDone ? 'Skip video →' : '← All videos'}</button>
        <div class="xp-top-t"><h2 tabindex="-1">${esc(s.title)}</h2><span class="xp-meta">Class ${s.cls} · ${esc(s.label || NAMES[s.subject])} · ${esc(s.chapter)}${s.custom ? ' · your script' : ''}</span></div>
      </div>
      <div class="xp-stage" id="xp-stage">
        <canvas aria-label="${esc(s.title)} animation" role="img"></canvas>
        <div class="xp-title hidden" aria-hidden="true"><div class="xp-title-w">${letters}</div><div class="xp-title-s">Class ${s.cls} · ${esc(s.label || NAMES[s.subject])}</div></div>
        <div class="xp-hud hidden" aria-live="polite"></div>
        <div class="xp-read hidden"></div>
        <div class="xp-hint hidden">Drag to rotate · scroll to zoom</div>
        <div class="xp-recap hidden"><span class="xp-rk">Formula recap</span><div class="xp-rf">${esc(r.f)}</div>${r.s ? `<div class="xp-rs">${esc(r.s)}</div>` : ''}${r.u ? `<div class="xp-ru">${esc(r.u)}</div>` : ''}${r.tip ? `<div class="xp-rt"><b>Exam tip</b> ${esc(r.tip)}</div>` : ''}</div>
        <div class="xp-cc hidden" data-size="M"></div>
        <button class="xp-big" type="button" data-act="toggle" aria-label="Play">▶</button>
      </div>
      <div class="xp-bar">
        <div class="xp-track">
          <input class="xp-scrub" type="range" min="0" max="${Math.round(X.total * 1000)}" step="10" value="0" aria-label="Timeline">
          <div class="xp-chips">${X.beats.map((b, i) => `<button type="button" class="xp-chip" style="flex-grow:${b.dur.toFixed(2)}" data-act="beat" data-i="${i}"><b>${i + 1}</b> ${esc(X.beats.length === 5 ? BEAT_NAMES[i] : `Beat ${i + 1}`)}</button>`).join('')}</div>
        </div>
        <div class="xp-ctrl">
          <button class="xp-btn xp-play" type="button" data-act="toggle" aria-label="Play">▶</button>
          <span class="xp-time">0:00 / ${fmt(X.total)}</span>
          <label class="xp-sel"><span class="sr-only">Speed</span><select class="xp-speed" aria-label="Playback speed">${SPEEDS.map(v => `<option value="${v}">${v}×</option>`).join('')}</select></label>
          <span class="xp-spacer"></span>
          <button class="xp-btn xp-voice" type="button" data-act="voice" aria-pressed="true"><span aria-hidden="true">🔊</span><span class="xp-wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="lbl">Read aloud: ON</span></button>
          <label class="xp-sel"><span class="sr-only">Voice</span><select class="xp-voicepick" aria-label="Narration voice"></select></label>
          <button class="xp-btn xp-ccbtn" type="button" data-act="cc" aria-pressed="true">CC: ON</button>
          <span class="xp-sizes" role="group" aria-label="Caption size"><button type="button" class="xp-btn" data-act="size" data-size="S">S</button><button type="button" class="xp-btn" data-act="size" data-size="M">M</button><button type="button" class="xp-btn" data-act="size" data-size="L">L</button></span>
          <button class="xp-btn xp-enc" type="button" data-act="enclave" aria-pressed="false">⤢ Enclave</button>
        </div>
      </div>
      <p class="xp-note">${tts ? '' : 'Read aloud is not available in this browser, so follow the captions. '}Space plays or pauses · ← → skip 5 s · F for enclave · C for captions · M mutes.</p>
      <div class="xp-doubt"></div>
    </div>`;
    const q = sel => root.querySelector(sel);
    X.el = {
      root: q('.xp'), back: q('[data-act="back"]'), stage: q('.xp-stage'), title: q('.xp-title'), hud: q('.xp-hud'), read: q('.xp-read'), hint: q('.xp-hint'), recap: q('.xp-recap'), cc: q('.xp-cc'), big: q('.xp-big'),
      scrub: q('.xp-scrub'), chips: q('.xp-chips'), play: q('.xp-play'), time: q('.xp-time'), speed: q('.xp-speed'), voice: q('.xp-voice'), wave: q('.xp-wave'), voicePick: q('.xp-voicepick'), ccBtn: q('.xp-ccbtn'), sizes: q('.xp-sizes'), enc: q('.xp-enc')
    };
    X.canvas = q('canvas');
    X.ctx = X.canvas.getContext('2d');
    wire(X.el.root);
    populateVoices();
    syncUI();
    X.open = true;
    resize();
    cancelAnimationFrame(X.raf);
    X.last = 0;
    X.raf = requestAnimationFrame(frame);
    if (typeof BLKinetic !== 'undefined') BLKinetic.subject(s.subject);
  }

  function act(a, node) {
    if (a === 'back') {
      if (X.onDone) { const f = X.onDone; X.onDone = null; f(); return; }
      if (window.openWatch) window.openWatch(null);
      return;
    }
    if (a === 'toggle') { if (X.playing) pause(); else play(); return; }
    if (a === 'beat') { seek(X.beats[Number(node.dataset.i)].start + 0.01); return; }
    if (a === 'voice') {
      prefs.voice = !prefs.voice;
      savePrefs();
      if (prefs.voice && X.playing) { const bi = beatAt(X.t); narrate(bi, timerIdx(bi)); } else hush();
      syncUI();
      return;
    }
    if (a === 'cc') { prefs.cc = !prefs.cc; savePrefs(); syncUI(); return; }
    if (a === 'size') { prefs.size = node.dataset.size; savePrefs(); syncUI(); return; }
    if (a === 'enclave') toggleEnclave();
  }

  function wire(root) {
    root.addEventListener('click', e => { const n = e.target.closest('[data-act]'); if (n) act(n.dataset.act, n); });
    const el = X.el;
    el.scrub.addEventListener('input', () => seek(Number(el.scrub.value) / 1000));
    el.speed.addEventListener('change', () => {
      prefs.speed = Number(el.speed.value) || 1;
      savePrefs();
      if (X.playing) { const bi = beatAt(X.t); narrate(bi, wordIdx(bi)); }
    });
    el.voicePick.addEventListener('change', () => {
      prefs.voiceName = el.voicePick.value;
      savePrefs();
      if (X.playing) { const bi = beatAt(X.t); narrate(bi, wordIdx(bi)); }
    });
    const cv = X.canvas;
    cv.addEventListener('pointerdown', e => {
      if (X.playing || !scene().threeD) return;
      X.cam.drag = { x: e.clientX, y: e.clientY, yaw: X.cam.yaw, pitch: X.cam.pitch };
      cv.setPointerCapture(e.pointerId);
    });
    cv.addEventListener('pointermove', e => {
      const d = X.cam.drag;
      if (!d) return;
      X.cam.yaw = d.yaw + (e.clientX - d.x) * 0.01;
      X.cam.pitch = clamp(d.pitch + (e.clientY - d.y) * 0.008, -1.2, 1.2);
    });
    const end = () => { X.cam.drag = null; };
    cv.addEventListener('pointerup', end);
    cv.addEventListener('pointercancel', end);
    cv.addEventListener('wheel', e => {
      if (X.playing || !scene().threeD) return;
      e.preventDefault();
      X.cam.zoom = clamp(X.cam.zoom * (1 - e.deltaY * 0.001), 0.6, 1.9);
    }, { passive: false });
    cv.addEventListener('dblclick', () => { X.cam.yaw = 0; X.cam.pitch = 0; X.cam.zoom = 1; });
  }

  let uiTimer = 0;
  function showUI() {
    if (!X.enclave || !X.el.root) return;
    X.el.root.classList.add('show-ui');
    clearTimeout(uiTimer);
    uiTimer = setTimeout(() => X.el.root && X.el.root.classList.remove('show-ui'), 2600);
  }

  function onKey(e) {
    if (!X.open || !X.s) return;
    if (e.target.closest && e.target.closest('input, select, textarea, .xp-modal, .dq')) return;
    const k = e.key;
    if ((k === ' ' || k === 'Enter') && e.target.closest && e.target.closest('button')) return;
    if (k === ' ' || k === 'k') { e.preventDefault(); act('toggle'); }
    else if (k === 'ArrowRight') { e.preventDefault(); seek(X.t + 5); }
    else if (k === 'ArrowLeft') { e.preventDefault(); seek(X.t - 5); }
    else if (k === 'f' || k === 'F') act('enclave');
    else if (k === 'c' || k === 'C') act('cc');
    else if (k === 'm' || k === 'M') act('voice');
    else if (k === 'Escape' && X.enclave) toggleEnclave(false);
    showUI();
  }

  function promptFor(row, focus) {
    const subj = NAMES[row.strand] || 'Physics';
    return `Write one BridgeLearn explainer script as JSON only, with no other text.
Topic: Class ${row.cls} ${subj}, chapter "${row.chapter}"${focus ? `, focus: ${focus}` : ''}. CBSE/NCERT level.
Shape: {"id":"short-kebab-id","subject":"${row.strand}","cls":${row.cls},"chapter":"${row.chapter}","title":"under 40 chars","scene":"orbit|vsepr|riemann|board","set":{},"terms":["key terms to highlight"],"beats":[5 × {"say":"30–50 spoken words, plain English, no symbols","eq":["optional steps"],"p":{}}],"recap":{"f":"main formula","s":"second line","u":"units or key facts","tip":"one exam tip"}}
Beats in order: 1 real-world hook, 2 the core idea, 3 derivation (4–5 steps in eq, with {"s":"step","x":"term"} to cancel a term), 4 what-if, 5 recap.
Scenes: orbit = gravitation, p.v = speed as multiple of orbital speed e.g. [1,1.6]; vsepr = molecular shape, p.lone = lone pairs e.g. [0,2]; riemann = area under a curve, set {"f":[c0,c1,c2,c3],"a":0,"b":2}, p.n = strips e.g. [4,64]; board = anything else.
Write maths in Unicode (², √, θ, Σ, ∫, ₀), never LaTeX.`;
  }

  function modal(row) {
    closeModal();
    const rows = chapterRows();
    const pick = row || rows.find(r => r.strand === X.filter) || rows[0];
    const m = document.createElement('div');
    m.className = 'xp-modal';
    m.setAttribute('role', 'dialog');
    m.setAttribute('aria-modal', 'true');
    m.setAttribute('aria-labelledby', 'xp-m-h');
    m.innerHTML = `<div class="xp-m-card">
      <div class="xp-m-head"><h3 id="xp-m-h">Make a new explainer</h3><button class="a11y-btn" type="button" data-m="close" aria-label="Close">✕</button></div>
      <div class="seg" role="tablist"><button type="button" class="seg-btn" role="tab" data-m="tab" data-tab="gen" aria-selected="true">1 · Get the prompt</button><button type="button" class="seg-btn" role="tab" data-m="tab" data-tab="paste" aria-selected="false">2 · Paste the script</button></div>
      <div class="xp-m-pane" data-pane="gen">
        <label class="xp-m-l">Chapter<select class="xp-m-ch">${rows.map((r, i) => `<option value="${i}"${r === pick ? ' selected' : ''}>Class ${r.cls} · ${esc(NAMES[r.strand])} · ${esc(r.chapter)}</option>`).join('')}</select></label>
        <label class="xp-m-l">Focus (optional)<input class="xp-m-focus" type="text" maxlength="80" placeholder="e.g. Kepler's third law"></label>
        <textarea class="xp-m-out" rows="9" readonly aria-label="Prompt to copy"></textarea>
        <div class="actions"><button class="btn btn-blue" type="button" data-m="copy">Copy prompt</button></div>
        <p class="muted">Paste it into any AI chat. It answers with a short JSON script, about 250 tokens. Then paste that script in step 2. BridgeLearn never sends anything to an AI itself.</p>
      </div>
      <div class="xp-m-pane hidden" data-pane="paste">
        <textarea class="xp-m-in" rows="11" aria-label="Script JSON" placeholder='{"id": "...", "subject": "physics", ...}'></textarea>
        <p class="xp-m-err" role="alert"></p>
        <div class="actions"><button class="btn btn-green" type="button" data-m="load">Load and play →</button></div>
      </div>
    </div>`;
    document.body.appendChild(m);
    const q = s => m.querySelector(s);
    const upd = () => { q('.xp-m-out').value = promptFor(rows[Number(q('.xp-m-ch').value)], q('.xp-m-focus').value.trim()); };
    upd();
    q('.xp-m-ch').addEventListener('change', upd);
    q('.xp-m-focus').addEventListener('input', upd);
    m.addEventListener('click', e => {
      if (e.target === m) return closeModal();
      const n = e.target.closest('[data-m]');
      if (!n) return;
      const k = n.dataset.m;
      if (k === 'close') closeModal();
      if (k === 'tab') {
        m.querySelectorAll('[data-m="tab"]').forEach(b => b.setAttribute('aria-selected', String(b === n)));
        m.querySelectorAll('[data-pane]').forEach(p => p.classList.toggle('hidden', p.dataset.pane !== n.dataset.tab));
      }
      if (k === 'copy') {
        const ta = q('.xp-m-out');
        const done = () => { n.textContent = 'Copied ✓'; setTimeout(() => { n.textContent = 'Copy prompt'; }, 1600); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ta.value).then(done, () => { ta.select(); document.execCommand('copy'); done(); });
        else { ta.select(); document.execCommand('copy'); done(); }
      }
      if (k === 'load') {
        const err = q('.xp-m-err');
        let raw = q('.xp-m-in').value.trim().replace(/^```(json)?/i, '').replace(/```$/, '').trim();
        let obj;
        try { obj = JSON.parse(raw); } catch (ex) { err.textContent = 'That is not valid JSON. Copy only the script, from { to }.'; return; }
        const c = clean({ ...obj, custom: true });
        if (!c) { err.textContent = 'The script needs subject (physics, chemistry or maths), cls 11 or 12, a title, and at least 3 beats with "say" text.'; return; }
        c.id = `my-${c.id}`.slice(0, 64);
        const list = custom().filter(x => x.id !== c.id);
        list.push(c);
        try { localStorage.setItem(STORE, JSON.stringify(list)); } catch (ex) { err.textContent = 'Could not save the script in this browser.'; return; }
        closeModal();
        if (window.openWatch) window.openWatch(c.id);
      }
    });
    m.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
    setTimeout(() => q('.xp-m-ch').focus(), 30);
  }

  function closeModal() { document.querySelectorAll('.xp-modal').forEach(n => n.remove()); }

  function chapterRows() {
    const board = typeof App !== 'undefined' && App.board && BLEngine.chapters(App.board, 11, 'physics').length ? App.board : 'CBSE';
    const out = [];
    [11, 12].forEach(cls => ['physics', 'chemistry', 'maths'].forEach(st => BLEngine.chapters(board, cls, st).forEach(r => out.push(r))));
    return out;
  }

  function directory() {
    stop();
    const root = document.getElementById('watch-body');
    const list = all();
    const rows = chapterRows();
    const matches = r => list.filter(s => s.subject === r.strand && s.cls === r.cls && s.chapter.toLowerCase() === r.chapter.toLowerCase());
    const card = s => {
      const d = prepare(s).total;
      return `<button type="button" class="xp-card" style="--xc:${COLORS[s.subject]}" data-play="${esc(s.id)}">
        <span class="xp-card-k">Class ${s.cls} · ${NAMES[s.subject]}${s.custom ? ' · yours' : ''}</span>
        <span class="xp-card-t">${esc(s.title)}</span>
        <span class="xp-card-c">${esc(s.chapter)}</span>
        <span class="xp-card-f">▶ ${fmt(d)} · narrated · captions</span>
      </button>`;
    };
    const tabs = ['physics', 'chemistry', 'maths'].map(st => `<button type="button" class="strand-tab ${X.filter === st ? 'active' : ''}" style="--c:${COLORS[st]}" aria-pressed="${X.filter === st}" data-filter="${st}">${NAMES[st]}</button>`).join('');
    const col = cls => `<div class="xp-col"><h4>Class ${cls}</h4>${rows.filter(r => r.cls === cls && r.strand === X.filter).map(r => {
      const m = matches(r);
      return `<div class="xp-row"><span class="xp-row-t">${esc(r.chapter)}</span><span class="xp-row-a">${m.length ? m.map(s => `<button type="button" class="xp-mini on" data-play="${esc(s.id)}">▶ ${esc(s.title)}</button>`).join('') : `<button type="button" class="xp-mini" data-gen="${esc(r.id)}">✦ Script prompt</button>`}</span></div>`;
    }).join('')}</div>`;
    root.innerHTML = `<div class="xp-dir">
      <div class="xp-dir-head">
        <div><h2 tabindex="-1">Explainer videos</h2><p class="muted">Class 11 and 12 Physics, Chemistry and Maths. Animated scenes, read aloud, with word-by-word captions. Nothing to download.</p></div>
        <button class="btn" type="button" data-new="1">✦ Make a new explainer</button>
      </div>
      <div class="xp-feat">${list.map(card).join('')}</div>
      <div class="strand-tabs">${tabs}</div>
      <div class="xp-cols">${col(11)}${col(12)}</div>
    </div>`;
    root.querySelector('.xp-dir').addEventListener('click', e => {
      const p = e.target.closest('[data-play]');
      if (p) { if (window.openWatch) window.openWatch(p.dataset.play); return; }
      const g = e.target.closest('[data-gen]');
      if (g) { modal(rows.find(r => r.id === g.dataset.gen)); return; }
      const f = e.target.closest('[data-filter]');
      if (f) { X.filter = f.dataset.filter; directory(); return; }
      if (e.target.closest('[data-new]')) modal(null);
    });
  }

  function stop() {
    X.open = false;
    X.playing = false;
    cancelAnimationFrame(X.raf);
    hush();
    if (X.enclave) toggleEnclave(false);
    closeModal();
    if (X.doubt && typeof BLDoubt !== 'undefined') BLDoubt.close(X.doubt);
    X.doubt = null;
  }

  function show(id) {
    X.onDone = null;
    const s = id ? byId(id) : null;
    if (s) player(s); else directory();
  }

  function run(o, onDone) {
    const s = clean({ ...o, cls: 11, subject: NAMES[o.subject] ? o.subject : 'physics' });
    if (!s) return false;
    s.cls = o.cls;
    s.label = str(o.label, 30);
    X.onDone = onDone || null;
    player(s);
    play();
    return true;
  }

  window.addEventListener('keydown', onKey);
  window.addEventListener('mousemove', showUI);
  window.addEventListener('resize', () => { if (X.open) resize(); });
  if (tts && window.speechSynthesis.addEventListener) window.speechSynthesis.addEventListener('voiceschanged', populateVoices);

  return { show, run, leave: stop, scripts: all, clean, prepare, _x: X };
})();
