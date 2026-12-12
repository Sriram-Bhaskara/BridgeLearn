const BLCards = (() => {
  const KIND = {
    about: ['📘', 'Chapter brief'],
    topic: ['🧭', 'Important topic'],
    topics: ['🗂️', 'Important topics'],
    term: ['🔤', 'Key term'],
    formula: ['➗', 'Formula'],
    bridge: ['🌉', 'You already know this'],
    example: ['✍️', 'Worked example'],
    mistake: ['⚠️', 'Common mistake'],
    summary: ['✅', 'Remember'],
    answer: ['🎯', 'Your answer'],
    why: ['🔍', 'What went wrong'],
    step: ['👣', 'Step'],
    alt: ['🔀', 'Without the bridge'],
    done: ['🏁', 'All done']
  };
  let cur = null;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function cardHTML(c, i, n) {
    const [icon, label] = KIND[c.kind] || KIND.about;
    const done = c.kind === 'done';
    return `<article class="fc-card k-${esc(c.kind)}" data-i="${i}" style="${c.color ? `--kc:${c.color}` : ''}">
      <p class="fc-kind"><span>${icon}</span>${esc(c.label || label)}${c.ai ? '<span class="fc-ai">AI notes · check with your textbook</span>' : ''}</p>
      <h4 class="fc-head">${esc(c.headline)}</h4>
      ${c.body ? `<p class="fc-body">${esc(c.body)}</p>` : ''}
      ${c.points && c.points.length ? `<ul class="fc-points">${c.points.filter(Boolean).map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
      ${done ? `<button class="btn btn-green fc-done" type="button">${esc(c.doneLabel || 'Done')}</button>` : `<p class="fc-tap">${i < n - 1 ? 'Tap the card for the next one →' : ''}</p>`}
    </article>`;
  }

  function layout() {
    if (!cur) return;
    const { root, cards } = cur;
    const els = root.querySelectorAll('.fc-card');
    els.forEach((el, k) => {
      const d = k - cur.i;
      el.className = el.className.replace(/\s?pos-\S+/g, '');
      el.classList.add(d < 0 ? 'pos-gone' : d > 2 ? 'pos-hide' : `pos-${d}`);
      el.setAttribute('aria-hidden', String(d !== 0));
      el.tabIndex = d === 0 ? 0 : -1;
    });
    root.querySelector('.fc-n').textContent = `${Math.min(cur.i + 1, cards.length)} / ${cards.length}`;
    root.querySelector('.fc-bar span').style.width = `${((cur.i + 1) / cards.length) * 100}%`;
    root.querySelector('.fc-prev').disabled = cur.i === 0;
    const top = els[cur.i];
    if (top && document.activeElement && root.contains(document.activeElement)) top.focus({ preventScroll: true });
  }

  function go(d) {
    if (!cur) return;
    const n = cur.cards.length;
    const next = Math.max(0, Math.min(n - 1, cur.i + d));
    if (next === cur.i) return;
    cur.i = next;
    if (typeof playTone === 'function' && d > 0) { try { playTone(660, 0.05); } catch (e) {} }
    layout();
  }

  function render() {
    const { root, cards } = cur;
    const stack = root.querySelector('.fc-stack');
    stack.innerHTML = cards.map((c, i) => cardHTML(c, i, cards.length)).join('');
    stack.querySelectorAll('.fc-card').forEach(el => {
      el.addEventListener('click', ev => {
        if (ev.target.closest('.fc-done')) { finish(); return; }
        if (Number(el.dataset.i) === cur.i) go(1);
      });
    });
    layout();
  }

  function withDone(cards, opts) {
    const list = cards.filter(Boolean);
    list.push({ kind: 'done', headline: opts.doneTitle || 'That’s the whole deck', body: opts.doneBody || 'Go back through any card with ← Back, or carry on.', doneLabel: opts.doneLabel || 'Done' });
    return list;
  }

  function finish() {
    const done = cur && cur.opts.onDone;
    close(true);
    if (done) done();
  }

  function close(silent) {
    if (!cur) return;
    const { root, prevFocus, opts } = cur;
    document.removeEventListener('keydown', onKey, true);
    root.remove();
    document.body.classList.remove('fc-open');
    cur = null;
    if (prevFocus && prevFocus.focus) prevFocus.focus({ preventScroll: true });
    if (!silent && opts.onClose) opts.onClose();
  }

  function onKey(e) {
    if (!cur) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key === 'ArrowRight' || ((e.key === ' ' || e.key === 'Enter') && e.target.classList && e.target.classList.contains('fc-card'))) {
      e.preventDefault();
      if (cur.cards[cur.i].kind === 'done') finish(); else go(1);
      return;
    }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); return; }
    if (e.key === 'Tab') {
      const f = Array.from(cur.root.querySelectorAll('button:not([disabled]), .fc-card[tabindex="0"]'));
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }

  function open(opts) {
    if (cur) close(true);
    const root = document.createElement('div');
    root.className = 'fc-overlay';
    root.innerHTML = `<div class="fc-dialog" role="dialog" aria-modal="true" aria-labelledby="fc-title">
      <header class="fc-top">
        <div><p class="fc-eyebrow">${esc(opts.eyebrow || 'Flash cards')}</p><h3 id="fc-title">${esc(opts.title || '')}</h3></div>
        <button class="fc-x" type="button" aria-label="Close flash cards">✕</button>
      </header>
      <div class="fc-bar" aria-hidden="true"><span></span></div>
      <div class="fc-stack" aria-live="polite"></div>
      <footer class="fc-foot">
        <button class="btn fc-prev" type="button">← Back</button>
        <span class="fc-n"></span>
        <span class="fc-status">${esc(opts.status || '')}</span>
      </footer>
    </div>`;
    document.body.appendChild(root);
    document.body.classList.add('fc-open');
    cur = { root, opts, cards: withDone(opts.cards, opts), i: 0, prevFocus: document.activeElement, raw: opts.cards.filter(Boolean) };
    root.querySelector('.fc-x').onclick = () => close();
    root.querySelector('.fc-prev').onclick = () => go(-1);
    root.addEventListener('click', e => { if (e.target === root) close(); });
    let sx = null;
    const stack = root.querySelector('.fc-stack');
    stack.addEventListener('pointerdown', e => { sx = e.clientX; });
    stack.addEventListener('pointerup', e => {
      if (sx == null) return;
      const dx = e.clientX - sx; sx = null;
      if (Math.abs(dx) > 60) { e.stopPropagation(); go(dx < 0 ? 1 : -1); }
    });
    document.addEventListener('keydown', onKey, true);
    render();
    setTimeout(() => { const top = root.querySelector('.fc-card.pos-0'); if (top) top.focus({ preventScroll: true }); }, 30);
    return { token: cur };
  }

  function isOpen(h) { return !!cur && (!h || h.token === cur); }

  function append(h, cards, status) {
    if (!isOpen(h) || !cards.length) return;
    cur.raw = cur.raw.concat(cards);
    cur.cards = withDone(cur.raw, cur.opts);
    render();
    if (status != null) cur.root.querySelector('.fc-status').textContent = status;
  }

  function replace(h, cards, status) {
    if (!isOpen(h) || !cards.length) return;
    cur.raw = cards.filter(Boolean);
    cur.cards = withDone(cur.raw, cur.opts);
    cur.i = Math.min(cur.i, cur.cards.length - 1);
    render();
    if (status != null) cur.root.querySelector('.fc-status').textContent = status;
  }

  function status(h, msg) { if (isOpen(h)) cur.root.querySelector('.fc-status').textContent = msg; }

  return { open, close, append, replace, status, isOpen, position: () => (cur ? cur.i : -1) };
})();
