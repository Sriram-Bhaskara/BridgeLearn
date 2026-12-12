const BLFlow = (() => {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let walkTimer = 0;
  let order = 0;

  function node(kind, o) {
    const i = order++;
    const more = o.more ? `<span class="fl-more">${o.more}</span>` : '';
    return `<div class="fl-cell"><button type="button" class="fl-node k-${kind}" style="--i:${i}${o.tc ? `;--tc:${o.tc}` : ''}" ${o.more ? 'aria-expanded="false"' : kind === 'topic' ? 'aria-pressed="false"' : ''} data-kind="${kind}"${o.fn ? ` data-fn="${o.fn}"` : ''}>
      ${o.k ? `<span class="fl-k">${o.k}</span>` : ''}
      <span class="fl-ttl">${o.t}</span>
      ${o.f ? `<span class="fl-f">${o.f}</span>` : ''}
      ${o.s ? `<span class="fl-s">${o.s}</span>` : ''}
      ${more}
      ${o.hint ? `<span class="fl-hint">${o.hint}</span>` : ''}
    </button></div>`;
  }

  function row(build, bus) {
    const first = order;
    const cells = build();
    const n = cells.length;
    if (!n) return '';
    return `<div class="fl-row ${n > 1 ? bus || '' : ''}" style="--n:${n};--i:${bus === 'bus-top' ? first : order - 1}">${cells.join('')}</div>`;
  }

  function line() { return `<div class="fl-line" style="--i:${order++}" aria-hidden="true"></div>`; }

  function html(sp) {
    order = 0;
    const parts = [];
    const src = (sp.sources || []).slice(0, 3);
    if (src.length) {
      parts.push(row(() => src.map(s => node('src', { k: esc(s.tag), t: esc(s.title), f: s.form ? esc(s.form) : '', s: esc(s.type), tc: s.color, more: s.more ? esc(s.more) : '' })), 'bus-bot'));
      parts.push(line());
    }
    if (sp.idea) {
      parts.push(row(() => [node('idea', { k: 'The idea you already know', t: esc(sp.idea.name), f: sp.idea.form ? esc(sp.idea.form) : '', more: esc(sp.idea.text) })]));
      parts.push(line());
    }
    parts.push(row(() => [node('chap', { k: esc(sp.tag), t: esc(sp.chapter), s: sp.about ? esc(sp.about) : '' })]));
    const topics = (sp.topics || []).slice(0, 8);
    if (topics.length) {
      parts.push(line());
      parts.push(`<div class="fl-group"><p class="fl-gt"><span>Topics, in order</span><span class="fl-count" aria-live="polite">Tap a topic once you understand it</span></p><ol class="fl-chain">${topics.map((t, i) => `<li style="--i:${order}">${node('topic', { k: `${i + 1}`, t: esc(t), hint: '✓ Got it' })}</li>`).join('')}</ol></div>`);
    }
    const forms = (sp.formulas || []).filter(f => f && f[0]).slice(0, 3);
    if (forms.length) {
      parts.push(line());
      parts.push(row(() => forms.map(f => node('form', { k: 'ƒ Formula', t: esc(f[0]), more: f[1] ? esc(f[1]) : '', hint: f[1] ? 'Tap for meaning' : '' })), 'bus-top'));
    }
    const tail = () => {
      const out = [];
      if (sp.mistakes && sp.mistakes.length) out.push(node('warn', { k: '⚠ Watch out', t: esc(sp.mistakes[0]), more: sp.mistakes[1] ? esc(sp.mistakes[1]) : '', hint: sp.mistakes[1] ? 'Tap for one more' : '' }));
      if (sp.example && sp.example[0]) {
        const steps = (sp.example[2] || []).map(x => `<span class="fl-step">${esc(x)}</span>`).join('');
        out.push(node('try', { k: '✎ Try it', t: esc(sp.example[0]), more: `${steps}<b class="fl-ans">Answer: ${esc(sp.example[1])}</b>`, hint: 'Think, then tap for the answer' }));
      }
      return out;
    };
    if ((sp.mistakes && sp.mistakes.length) || (sp.example && sp.example[0])) {
      parts.push(line());
      parts.push(row(tail, 'bus-top'));
    }
    parts.push(line());
    parts.push(row(() => [node('end', { k: '✓ Done', t: esc(sp.end || `You can now explain ${sp.chapter}`), fn: /^[a-zA-Z]+$/.test(sp.endFn || '') ? sp.endFn : '' })]));
    return `<div class="flow go" style="--c:${sp.color || 'var(--accent)'}" data-flow>
      <div class="fl-head">
        <div><p class="fl-t">Flowchart · ${esc(sp.chapter)}</p><p class="fl-sub">Read it top to bottom. Tap any box to open it.</p></div>
        <div class="fl-ctl"><button type="button" class="btn" data-fl="walk">▶ Walk me through</button><button type="button" class="btn" data-fl="replay">↻ Replay</button></div>
      </div>
      <div class="fl-body">${parts.join('')}</div>
    </div>`;
  }

  function stopWalk(root) {
    clearTimeout(walkTimer);
    walkTimer = 0;
    if (root) {
      root.classList.remove('walking');
      root.querySelectorAll('.fl-node.now').forEach(n => n.classList.remove('now'));
      const b = root.querySelector('[data-fl="walk"]');
      if (b) b.textContent = '▶ Walk me through';
    }
  }

  function open(n, on) {
    n.classList.toggle('open', on);
    n.setAttribute('aria-expanded', String(on));
  }

  function walk(root) {
    if (root.classList.contains('walking')) { stopWalk(root); return; }
    stopWalk(document.querySelector('.flow.walking'));
    const nodes = [...root.querySelectorAll('.fl-node')];
    root.classList.add('walking');
    root.querySelector('[data-fl="walk"]').textContent = '❚❚ Stop';
    let i = 0;
    const step = () => {
      if (!root.isConnected) { stopWalk(null); return; }
      nodes.forEach(n => n.classList.remove('now'));
      if (i >= nodes.length) { stopWalk(root); return; }
      const n = nodes[i++];
      n.classList.add('now');
      if (n.querySelector('.fl-more') && n.dataset.kind !== 'try') open(n, true);
      const r = n.getBoundingClientRect();
      if (r.top < 70 || r.bottom > window.innerHeight - 20) n.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      walkTimer = setTimeout(step, n.dataset.kind === 'topic' ? 1300 : 2100);
    };
    step();
  }

  function replay(root) {
    stopWalk(root);
    root.querySelectorAll('.fl-node').forEach(n => { open(n, false); n.classList.remove('done'); });
    count(root);
    root.classList.remove('go');
    void root.offsetWidth;
    root.classList.add('go');
  }

  function count(root) {
    const all = root.querySelectorAll('.k-topic').length;
    const done = root.querySelectorAll('.k-topic.done').length;
    const c = root.querySelector('.fl-count');
    if (c) c.textContent = done ? `${done} of ${all} understood${done === all ? ' · nice' : ''}` : 'Tap a topic once you understand it';
  }

  document.addEventListener('click', e => {
    const root = e.target.closest && e.target.closest('[data-flow]');
    if (!root) return;
    const ctl = e.target.closest('[data-fl]');
    if (ctl) { if (ctl.dataset.fl === 'walk') walk(root); else replay(root); return; }
    const n = e.target.closest('.fl-node');
    if (!n) return;
    if (root.classList.contains('walking')) stopWalk(root);
    if (n.dataset.fn && typeof window[n.dataset.fn] === 'function') { stopWalk(root); window[n.dataset.fn](); return; }
    if (n.dataset.kind === 'topic') { n.classList.toggle('done'); n.setAttribute('aria-pressed', String(n.classList.contains('done'))); count(root); return; }
    if (n.querySelector('.fl-more')) open(n, !n.classList.contains('open'));
  });

  return { html, stop: () => stopWalk(document.querySelector('.flow.walking')) };
})();
