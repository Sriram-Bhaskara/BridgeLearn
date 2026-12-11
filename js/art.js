function easeOutBack(t) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}
function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

const ACTOR_ART = {
  apple(ctx, s) {
    const g = ctx.createRadialGradient(-s*0.12, -s*0.12, s*0.08, 0, 0, s*0.46);
    g.addColorStop(0, '#FF9A8B'); g.addColorStop(1, '#D63B2E');
    ctx.fillStyle = g; ctx.strokeStyle = '#7A1E16'; ctx.lineWidth = s*0.04;
    ctx.beginPath();
    ctx.ellipse(0, s*0.05, s*0.42, s*0.44, 0, 0, Math.PI*2);
    ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -s*0.38); ctx.quadraticCurveTo(s*0.02, -s*0.5, s*0.08, -s*0.46);
    ctx.strokeStyle = '#5C3A1E'; ctx.lineWidth = s*0.06; ctx.stroke();
    ctx.fillStyle = '#5BAE4A'; ctx.beginPath();
    ctx.ellipse(s*0.14, -s*0.42, s*0.12, s*0.06, -0.5, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.beginPath(); ctx.ellipse(-s*0.14, -s*0.1, s*0.08, s*0.12, -0.3, 0, Math.PI*2); ctx.fill();
  },
  star(ctx, s) {
    const spikes = 5, outer = s*0.46, inner = s*0.2;
    ctx.beginPath();
    for (let i = 0; i < spikes*2; i++) {
      const r = i % 2 === 0 ? outer : inner;
      const a = (i * Math.PI) / spikes - Math.PI/2;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    const g = ctx.createRadialGradient(0, 0, s*0.08, 0, 0, outer);
    g.addColorStop(0, '#FFF3A8'); g.addColorStop(1, '#F3B800');
    ctx.fillStyle = g; ctx.strokeStyle = '#8A6600'; ctx.lineWidth = s*0.04;
    ctx.fill(); ctx.stroke();
  },
  heart(ctx, s) {
    ctx.beginPath();
    ctx.moveTo(0, s*0.36);
    ctx.bezierCurveTo(s*0.5, s*0.02, s*0.42, -s*0.32, 0, -s*0.08);
    ctx.bezierCurveTo(-s*0.42, -s*0.32, -s*0.5, s*0.02, 0, s*0.36);
    ctx.closePath();
    ctx.fillStyle = '#FF5B7A'; ctx.strokeStyle = '#8C1A3A'; ctx.lineWidth = s*0.04;
    ctx.fill(); ctx.stroke();
  },
  cookie(ctx, s) {
    ctx.fillStyle = '#C98A4B'; ctx.strokeStyle = '#6B3F1A'; ctx.lineWidth = s*0.04;
    ctx.beginPath(); ctx.arc(0, 0, s*0.44, 0, Math.PI*2); ctx.fill(); ctx.stroke();
    const chips = [[-s*0.18,-s*0.12],[s*0.14,-s*0.18],[s*0.22,s*0.1],[-s*0.1,s*0.2],[s*0.0,s*0.0]];
    ctx.fillStyle = '#3A1F10';
    chips.forEach(p => { ctx.beginPath(); ctx.arc(p[0], p[1], s*0.06, 0, Math.PI*2); ctx.fill(); });
  },
  block(ctx, s) {
    ctx.fillStyle = '#4DB8FF'; ctx.strokeStyle = '#0F4C7A'; ctx.lineWidth = s*0.04;
    ctx.beginPath();
    ctx.rect(-s*0.36, -s*0.36, s*0.72, s*0.72);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fillRect(-s*0.3, -s*0.3, s*0.6, s*0.12);
  },
  coin(ctx, s) {
    ctx.fillStyle = '#F3B800'; ctx.strokeStyle = '#8A6600'; ctx.lineWidth = s*0.04;
    ctx.beginPath(); ctx.arc(0, 0, s*0.42, 0, Math.PI*2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFF3A8'; ctx.beginPath(); ctx.arc(0, 0, s*0.32, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = '#8A6600'; ctx.font = `900 ${s*0.42}px 'Space Grotesk', sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('★', 0, 0);
  },
  flower(ctx, s) {
    const petals = 6;
    for (let i = 0; i < petals; i++) {
      const a = (i * Math.PI * 2) / petals;
      ctx.save();
      ctx.rotate(a);
      ctx.fillStyle = '#FF7AB6'; ctx.strokeStyle = '#8C1A6A'; ctx.lineWidth = s*0.03;
      ctx.beginPath();
      ctx.ellipse(0, -s*0.26, s*0.14, s*0.22, 0, 0, Math.PI*2);
      ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = '#FFD93D'; ctx.strokeStyle = '#8A6600'; ctx.lineWidth = s*0.03;
    ctx.beginPath(); ctx.arc(0, 0, s*0.14, 0, Math.PI*2); ctx.fill(); ctx.stroke();
  },
  basket(ctx, s) {
    ctx.fillStyle = '#B07A3A'; ctx.strokeStyle = '#5B3A18'; ctx.lineWidth = s*0.04;
    ctx.beginPath();
    ctx.moveTo(-s*0.44, -s*0.1);
    ctx.lineTo(s*0.44, -s*0.1);
    ctx.lineTo(s*0.34, s*0.4);
    ctx.lineTo(-s*0.34, s*0.4);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#5B3A18'; ctx.lineWidth = s*0.035;
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath();
      ctx.moveTo(i*s*0.1, -s*0.08);
      ctx.lineTo(i*s*0.09, s*0.38);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(0, -s*0.1, s*0.44, Math.PI*1.05, Math.PI*1.95, true);
    ctx.lineWidth = s*0.06; ctx.stroke();
  },
  balloon(ctx, s) {
    const g = ctx.createRadialGradient(-s*0.1, -s*0.15, s*0.05, 0, 0, s*0.42);
    g.addColorStop(0, '#FFE6B0'); g.addColorStop(1, '#FF7A6B');
    ctx.fillStyle = g; ctx.strokeStyle = '#8C1A1A'; ctx.lineWidth = s*0.035;
    ctx.beginPath();
    ctx.ellipse(0, -s*0.05, s*0.34, s*0.42, 0, 0, Math.PI*2);
    ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, s*0.38);
    ctx.quadraticCurveTo(s*0.08, s*0.5, 0, s*0.6);
    ctx.quadraticCurveTo(-s*0.06, s*0.72, s*0.02, s*0.84);
    ctx.strokeStyle = '#6B4EC7'; ctx.lineWidth = s*0.025; ctx.stroke();
  },
  panda(ctx, s) {
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#0F172A'; ctx.lineWidth = s*0.035;
    ctx.beginPath(); ctx.arc(0, 0, s*0.42, 0, Math.PI*2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#0F172A';
    [[-s*0.3,-s*0.3],[s*0.3,-s*0.3]].forEach(p => {
      ctx.beginPath(); ctx.ellipse(p[0], p[1], s*0.14, s*0.18, 0, 0, Math.PI*2); ctx.fill();
    });
    [[-s*0.18,-s*0.05],[s*0.18,-s*0.05]].forEach(p => {
      ctx.beginPath(); ctx.ellipse(p[0], p[1], s*0.08, s*0.1, 0, 0, Math.PI*2); ctx.fill();
    });
    ctx.fillStyle = '#FFFFFF';
    [[-s*0.16,-s*0.06],[s*0.2,-s*0.06]].forEach(p => {
      ctx.beginPath(); ctx.arc(p[0], p[1], s*0.025, 0, Math.PI*2); ctx.fill();
    });
    ctx.fillStyle = '#0F172A';
    ctx.beginPath(); ctx.ellipse(0, s*0.1, s*0.06, s*0.045, 0, 0, Math.PI*2); ctx.fill();
    ctx.strokeStyle = '#0F172A'; ctx.lineWidth = s*0.025; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-s*0.06, s*0.2); ctx.quadraticCurveTo(0, s*0.28, s*0.06, s*0.2); ctx.stroke();
  },
  leaf(ctx, s) {
    ctx.fillStyle = '#5BAE4A'; ctx.strokeStyle = '#1F5B22'; ctx.lineWidth = s*0.035;
    ctx.beginPath();
    ctx.moveTo(-s*0.4, s*0.3);
    ctx.quadraticCurveTo(-s*0.3, -s*0.42, s*0.4, -s*0.3);
    ctx.quadraticCurveTo(s*0.1, s*0.1, -s*0.4, s*0.3);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-s*0.3, s*0.22); ctx.lineTo(s*0.25, -s*0.2); ctx.stroke();
  },
  cloud(ctx, s) {
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#A8B5C8'; ctx.lineWidth = s*0.03;
    ctx.beginPath();
    ctx.arc(-s*0.2, s*0.05, s*0.2, 0, Math.PI*2);
    ctx.arc(0, -s*0.08, s*0.24, 0, Math.PI*2);
    ctx.arc(s*0.2, s*0.05, s*0.2, 0, Math.PI*2);
    ctx.arc(0, s*0.15, s*0.22, 0, Math.PI*2);
    ctx.fill(); ctx.stroke();
  },
  sun(ctx, s) {
    ctx.strokeStyle = '#F3B800'; ctx.lineWidth = s*0.05; ctx.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI * 2) / 8;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * s*0.3, Math.sin(a) * s*0.3);
      ctx.lineTo(Math.cos(a) * s*0.46, Math.sin(a) * s*0.46);
      ctx.stroke();
    }
    const g = ctx.createRadialGradient(0, 0, s*0.05, 0, 0, s*0.28);
    g.addColorStop(0, '#FFF3A8'); g.addColorStop(1, '#F3B800');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, s*0.28, 0, Math.PI*2); ctx.fill();
  },
  moon(ctx, s) {
    ctx.fillStyle = '#FFF8D6'; ctx.strokeStyle = '#B09A40'; ctx.lineWidth = s*0.03;
    ctx.beginPath(); ctx.arc(0, 0, s*0.4, 0, Math.PI*2); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath(); ctx.arc(s*0.18, -s*0.12, s*0.3, 0, Math.PI*2); ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#FFF8D6'; ctx.strokeStyle = '#B09A40'; ctx.lineWidth = s*0.03;
    ctx.beginPath(); ctx.arc(0, 0, s*0.4, 0, Math.PI*2); ctx.stroke();
  },
  drop(ctx, s) {
    ctx.fillStyle = '#5BC8F5'; ctx.strokeStyle = '#1A6D99'; ctx.lineWidth = s*0.035;
    ctx.beginPath(); ctx.moveTo(0, -s*0.42);
    ctx.bezierCurveTo(s*0.3, 0, s*0.34, s*0.26, 0, s*0.42);
    ctx.bezierCurveTo(-s*0.34, s*0.26, -s*0.3, 0, 0, -s*0.42);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.beginPath(); ctx.ellipse(-s*0.08, -s*0.04, s*0.06, s*0.1, -0.4, 0, Math.PI*2); ctx.fill();
  },
  clock(ctx, s) {
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#0F172A'; ctx.lineWidth = s*0.04;
    ctx.beginPath(); ctx.arc(0, 0, s*0.42, 0, Math.PI*2); ctx.fill(); ctx.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12 - Math.PI/2;
      ctx.beginPath(); ctx.moveTo(Math.cos(a)*s*0.34, Math.sin(a)*s*0.34);
      ctx.lineTo(Math.cos(a)*s*0.4, Math.sin(a)*s*0.4); ctx.stroke();
    }
    ctx.strokeStyle = '#0F172A'; ctx.lineWidth = s*0.05; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(0, -s*0.24); ctx.stroke();
    ctx.lineWidth = s*0.035;
    ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(s*0.18, 0); ctx.stroke();
    ctx.fillStyle = '#FF7A6B'; ctx.beginPath(); ctx.arc(0, 0, s*0.04, 0, Math.PI*2); ctx.fill();
  },
  pizza(ctx, s) {
    ctx.fillStyle = '#F5C842'; ctx.strokeStyle = '#8A5A00'; ctx.lineWidth = s*0.04;
    ctx.beginPath(); ctx.moveTo(0, -s*0.1);
    ctx.arc(0, -s*0.1, s*0.42, 0.3, Math.PI-0.3);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#DC2626';
    [[-s*0.08,s*0.08],[s*0.1,0],[-s*0.14,s*0.2],[s*0.06,s*0.18],[0,-0.02*s]].forEach(p=>{
      ctx.beginPath(); ctx.arc(p[0], p[1], s*0.05, 0, Math.PI*2); ctx.fill();
    });
  },
  cake(ctx, s) {
    ctx.fillStyle = '#F5B8D6'; ctx.strokeStyle = '#8C1A6A'; ctx.lineWidth = s*0.03;
    ctx.beginPath(); ctx.ellipse(0, s*0.08, s*0.4, s*0.3, 0, 0, Math.PI); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#F5D6E8'; ctx.beginPath(); ctx.ellipse(0, -s*0.1, s*0.4, s*0.14, 0, 0, Math.PI*2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FF7A6B'; ctx.beginPath(); ctx.arc(0, -s*0.24, s*0.06, 0, Math.PI*2); ctx.fill();
    ctx.strokeStyle = '#F3B800'; ctx.lineWidth = s*0.03; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, -s*0.3); ctx.lineTo(0, -s*0.42); ctx.stroke();
    ctx.fillStyle = '#FFD93D'; ctx.beginPath(); ctx.arc(0, -s*0.44, s*0.04, 0, Math.PI*2); ctx.fill();
  },
  ruler(ctx, s) {
    ctx.fillStyle = '#FFE9A8'; ctx.strokeStyle = '#8A6600'; ctx.lineWidth = s*0.03;
    ctx.beginPath(); ctx.rect(-s*0.42, -s*0.12, s*0.84, s*0.24); ctx.fill(); ctx.stroke();
    for (let i = 0; i <= 8; i++) {
      const x = -s*0.38 + i * s*0.095;
      const h = i % 2 === 0 ? s*0.1 : s*0.06;
      ctx.beginPath(); ctx.moveTo(x, -s*0.12); ctx.lineTo(x, -s*0.12 + h); ctx.stroke();
    }
  },
  money(ctx, s) {
    ctx.fillStyle = '#A8E6A8'; ctx.strokeStyle = '#1B5B2F'; ctx.lineWidth = s*0.035;
    ctx.beginPath(); ctx.rect(-s*0.42, -s*0.22, s*0.84, s*0.44); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1B5B2F'; ctx.font = `900 ${s*0.26}px 'Space Grotesk', sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('₹', 0, 0);
  },
  magnet(ctx, s) {
    ctx.fillStyle = '#DC2626'; ctx.strokeStyle = '#7E2A1F'; ctx.lineWidth = s*0.035;
    ctx.beginPath(); ctx.arc(0, -s*0.1, s*0.3, Math.PI, 0); ctx.lineTo(s*0.3, s*0.2);
    ctx.lineTo(s*0.16, s*0.2); ctx.lineTo(s*0.16, s*0.02);
    ctx.arc(0, -s*0.1, s*0.16, 0, Math.PI, true);
    ctx.lineTo(-s*0.16, s*0.02); ctx.lineTo(-s*0.16, s*0.2); ctx.lineTo(-s*0.3, s*0.2);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFFFFF'; ctx.font = `900 ${s*0.14}px 'Space Grotesk', sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('N', -s*0.23, s*0.12); ctx.fillText('S', s*0.23, s*0.12);
  },
  flask(ctx, s) {
    ctx.fillStyle = '#D6E8FF'; ctx.strokeStyle = '#1A6D99'; ctx.lineWidth = s*0.035;
    ctx.beginPath();
    ctx.moveTo(-s*0.1, -s*0.4); ctx.lineTo(s*0.1, -s*0.4);
    ctx.lineTo(s*0.1, -s*0.14); ctx.lineTo(s*0.36, s*0.34);
    ctx.lineTo(-s*0.36, s*0.34); ctx.lineTo(-s*0.1, -s*0.14);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#5BC8F5';
    ctx.beginPath();
    ctx.moveTo(-s*0.26, s*0.16); ctx.lineTo(s*0.26, s*0.16);
    ctx.lineTo(s*0.34, s*0.32); ctx.lineTo(-s*0.34, s*0.32);
    ctx.closePath(); ctx.fill();
  },
  atom(ctx, s) {
    ctx.strokeStyle = '#6B4EC7'; ctx.lineWidth = s*0.025; ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      ctx.save(); ctx.rotate(i * Math.PI / 3);
      ctx.beginPath(); ctx.ellipse(0, 0, s*0.4, s*0.16, 0, 0, Math.PI*2); ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = '#FF7A6B'; ctx.beginPath(); ctx.arc(0, 0, s*0.08, 0, Math.PI*2); ctx.fill();
  },
  dna(ctx, s) {
    ctx.strokeStyle = '#6B4EC7'; ctx.lineWidth = s*0.04; ctx.lineCap = 'round';
    for (let i = -4; i <= 4; i++) {
      const y = i * s*0.1;
      const x1 = Math.sin(i*0.8) * s*0.2;
      const x2 = -x1;
      ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y);
      ctx.strokeStyle = i % 2 === 0 ? '#FF7A6B' : '#4DB8FF'; ctx.stroke();
    }
    ctx.strokeStyle = '#6B4EC7'; ctx.lineWidth = s*0.03;
    ctx.beginPath();
    for (let i = -4; i <= 4; i++) { const y = i*s*0.1; const x = Math.sin(i*0.8)*s*0.2; if(i===-4)ctx.moveTo(x,y);else ctx.lineTo(x,y); }
    ctx.stroke();
    ctx.beginPath();
    for (let i = -4; i <= 4; i++) { const y = i*s*0.1; const x = -Math.sin(i*0.8)*s*0.2; if(i===-4)ctx.moveTo(x,y);else ctx.lineTo(x,y); }
    ctx.stroke();
  },
  shield(ctx, s) {
    ctx.fillStyle = '#4DB8FF'; ctx.strokeStyle = '#0F4C7A'; ctx.lineWidth = s*0.04;
    ctx.beginPath(); ctx.moveTo(0, -s*0.42);
    ctx.lineTo(s*0.36, -s*0.26); ctx.lineTo(s*0.36, s*0.1);
    ctx.quadraticCurveTo(s*0.3, s*0.38, 0, s*0.46);
    ctx.quadraticCurveTo(-s*0.3, s*0.38, -s*0.36, s*0.1);
    ctx.lineTo(-s*0.36, -s*0.26); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFD93D'; ctx.beginPath();
    ACTOR_ART.star(ctx, s*0.4);
  },
  tree(ctx, s) {
    ctx.fillStyle = '#6B3F1A'; ctx.beginPath(); ctx.rect(-s*0.06, s*0.1, s*0.12, s*0.34); ctx.fill();
    ctx.fillStyle = '#5BAE4A'; ctx.strokeStyle = '#1F5B22'; ctx.lineWidth = s*0.025;
    ctx.beginPath(); ctx.arc(0, -s*0.08, s*0.3, 0, Math.PI*2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(-s*0.16, s*0.04, s*0.2, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(s*0.16, s*0.04, s*0.2, 0, Math.PI*2); ctx.fill();
  },
  microscope(ctx, s) {
    ctx.fillStyle = '#0F172A'; ctx.strokeStyle = '#4B5563'; ctx.lineWidth = s*0.03;
    ctx.beginPath(); ctx.rect(-s*0.3, s*0.3, s*0.6, s*0.08); ctx.fill();
    ctx.beginPath(); ctx.rect(-s*0.04, -s*0.1, s*0.08, s*0.44); ctx.fill();
    ctx.save(); ctx.translate(0, -s*0.1); ctx.rotate(-0.3);
    ctx.beginPath(); ctx.rect(-s*0.04, -s*0.34, s*0.08, s*0.34); ctx.fill();
    ctx.fillStyle = '#6B4EC7'; ctx.beginPath(); ctx.arc(0, -s*0.34, s*0.07, 0, Math.PI*2); ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#94A3B8'; ctx.beginPath(); ctx.rect(-s*0.16, s*0.08, s*0.32, s*0.04); ctx.fill();
  },
  bell(ctx, s) {
    ctx.fillStyle = '#F3B800'; ctx.strokeStyle = '#8A6600'; ctx.lineWidth = s*0.035;
    ctx.beginPath(); ctx.moveTo(-s*0.32, s*0.2);
    ctx.quadraticCurveTo(-s*0.32, -s*0.3, 0, -s*0.38);
    ctx.quadraticCurveTo(s*0.32, -s*0.3, s*0.32, s*0.2);
    ctx.lineTo(-s*0.32, s*0.2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#8A6600'; ctx.beginPath(); ctx.arc(0, s*0.26, s*0.08, 0, Math.PI*2); ctx.fill();
  },
  bolt(ctx, s) {
    ctx.fillStyle = '#FFD93D'; ctx.strokeStyle = '#8A6600'; ctx.lineWidth = s*0.03;
    ctx.beginPath(); ctx.moveTo(s*0.08, -s*0.44);
    ctx.lineTo(-s*0.18, -s*0.02); ctx.lineTo(s*0.02, -s*0.02);
    ctx.lineTo(-s*0.08, s*0.44); ctx.lineTo(s*0.18, s*0.02);
    ctx.lineTo(-s*0.02, s*0.02); ctx.closePath(); ctx.fill(); ctx.stroke();
  },
  book(ctx, s) {
    ctx.fillStyle = '#4DB8FF'; ctx.strokeStyle = '#0F4C7A'; ctx.lineWidth = s*0.03;
    ctx.beginPath(); ctx.rect(-s*0.34, -s*0.4, s*0.68, s*0.8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.rect(-s*0.02, -s*0.4, s*0.04, s*0.8); ctx.fill();
    ctx.fillStyle = '#FFD93D';
    ctx.font = `900 ${s*0.18}px 'Space Grotesk', sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('B', -s*0.18, 0);
  },
  eye(ctx, s) {
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#0F172A'; ctx.lineWidth = s*0.035;
    ctx.beginPath();
    ctx.moveTo(-s*0.42, 0);
    ctx.quadraticCurveTo(0, -s*0.34, s*0.42, 0);
    ctx.quadraticCurveTo(0, s*0.34, -s*0.42, 0);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#5B8C3A'; ctx.beginPath(); ctx.arc(0, 0, s*0.14, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(0, 0, s*0.07, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.arc(-s*0.03, -s*0.03, s*0.025, 0, Math.PI*2); ctx.fill();
  },
  ear(ctx, s) {
    ctx.fillStyle = '#F4C19A'; ctx.strokeStyle = '#8A5A30'; ctx.lineWidth = s*0.04;
    ctx.beginPath();
    ctx.moveTo(0, -s*0.4);
    ctx.bezierCurveTo(s*0.34, -s*0.38, s*0.38, s*0.1, s*0.2, s*0.36);
    ctx.bezierCurveTo(s*0.08, s*0.44, -s*0.06, s*0.38, -s*0.04, s*0.24);
    ctx.bezierCurveTo(0, s*0.1, -s*0.1, -s*0.1, -s*0.08, -s*0.24);
    ctx.bezierCurveTo(-s*0.06, -s*0.34, s*0.04, -s*0.38, 0, -s*0.4);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
};
function drawActorArt(ctx, kind, size) {
  const fn = ACTOR_ART[kind];
  if (!fn) return false;
  fn(ctx, size);
  return true;
}
