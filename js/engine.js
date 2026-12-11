const BLEngine = (() => {
  const cache = {};

  function index(board) {
    if (cache[board]) return cache[board];
    const syl = (window.BL_SYLLABUS || {})[board] || { rows: [] };
    const byId = new Map();
    const byConcept = new Map();
    syl.rows.forEach(row => {
      byId.set(row.id, row);
      (row.concepts || []).forEach(c => {
        if (!byConcept.has(c)) byConcept.set(c, []);
        byConcept.get(c).push(row);
      });
    });
    cache[board] = { syl, byId, byConcept };
    return cache[board];
  }

  function boards() { return Object.keys(window.BL_SYLLABUS || {}); }

  function chapters(board, cls, strand) {
    const { syl } = index(board);
    return syl.rows.filter(r => (cls == null || r.cls === cls) && (!strand || r.strand === strand));
  }

  function classesWithChapters(board) {
    const set = new Set(index(board).syl.rows.map(r => r.cls));
    return Array.from(set).sort((a, b) => a - b);
  }

  function chapter(board, id) { return index(board).byId.get(id) || null; }

  function bridgeType(from, to) {
    if (from.cls < to.cls) return from.strand === to.strand ? 'vertical' : 'diagonal';
    return 'horizontal';
  }

  function isEarlier(from, to) {
    if (from.id === to.id) return false;
    if (from.cls < to.cls) return true;
    return from.cls === to.cls && from.strand !== to.strand;
  }

  function neighbours(board, row) {
    const { byConcept } = index(board);
    const seen = new Map();
    (row.concepts || []).forEach(c => {
      (byConcept.get(c) || []).forEach(other => {
        if (!isEarlier(other, row)) return;
        const hit = seen.get(other.id) || { row: other, shared: [] };
        hit.shared.push(c);
        seen.set(other.id, hit);
      });
    });
    return Array.from(seen.values());
  }

  function findBridges(board, row, limit = 4) {
    const ranked = neighbours(board, row)
      .map(h => ({ ...h, type: bridgeType(h.row, row) }))
      .sort((a, b) => b.shared.length - a.shared.length || b.row.cls - a.row.cls);
    const lanes = new Map();
    ranked.forEach(h => {
      if (!lanes.has(h.row.strand)) lanes.set(h.row.strand, []);
      lanes.get(h.row.strand).push(h);
    });
    const out = [];
    while (out.length < limit && out.length < ranked.length) {
      lanes.forEach(list => { if (list.length && out.length < limit) out.push(list.shift()); });
    }
    return out;
  }

  function deeper(board, row, visited = new Set([row.id])) {
    const level1 = neighbours(board, row).map(h => h.row);
    level1.forEach(r => visited.add(r.id));
    const queue = level1.slice();
    const out = [];
    while (queue.length) {
      const cur = queue.shift();
      neighbours(board, cur).forEach(h => {
        if (visited.has(h.row.id)) return;
        visited.add(h.row.id);
        if (h.row.cls < cur.cls) out.push({ row: h.row, via: cur, shared: h.shared });
      });
    }
    const nearest = out.sort((a, b) => b.row.cls - a.row.cls);
    const picked = [];
    nearest.forEach(d => { if (picked.length < 3 && !picked.some(p => p.row.strand === d.row.strand && p.row.cls === d.row.cls)) picked.push(d); });
    return picked;
  }

  function bridgeCount(board, row) { return Math.min(10, neighbours(board, row).length); }

  function journeyFor(row) {
    return row && row.journey ? (window.BL_JOURNEYS || {})[row.journey] || null : null;
  }

  function primaryConcept(row) {
    const list = row.concepts || [];
    return list.find(c => (window.BL_CONCEPTS[c] || {}).lesson) || list[0] || null;
  }

  function bankFor(row, journey) {
    const banks = window.BL_BANKS || {};
    if (journey && banks[journey.bank]) return banks[journey.bank];
    for (const c of row.concepts || []) {
      const b = (window.BL_CONCEPTS[c] || {}).bank;
      if (b && banks[b]) return banks[b];
    }
    return null;
  }

  function lessonFor(row, journey) {
    const lessons = window.BL_LESSONS || {};
    if (journey && lessons[journey.lesson]) return { id: journey.lesson, ...lessons[journey.lesson] };
    for (const c of row.concepts || []) {
      const id = (window.BL_CONCEPTS[c] || {}).lesson;
      if (id && lessons[id]) return { id, ...lessons[id] };
    }
    return null;
  }

  function translationRows(row, bridges, journey) {
    if (journey && journey.map) return journey.map.map(([label, from, to]) => ({ label, from, to }));
    return bridges.slice(0, 3).map(b => ({
      label: (window.BL_CONCEPTS[b.shared[0]] || {}).name || b.shared[0],
      from: `${b.row.f || b.row.chapter} (Class ${b.row.cls} ${window.BL_STRANDS[b.row.strand].name})`,
      to: row.f || row.chapter
    }));
  }

  function matchLibrary(question, working) {
    if (!working || !question || !question.patterns) return null;
    const text = working.toLowerCase();
    for (const [pattern, cause, reason] of question.patterns) {
      try { if (new RegExp(pattern, 'i').test(text)) return { cause, reason }; } catch (e) {}
    }
    return null;
  }

  async function askAI(payload) {
    const cfg = window.BL_CONFIG || {};
    if (!cfg.DIAGNOSE_URL || navigator.onLine === false) return null;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), cfg.DIAGNOSE_TIMEOUT_MS || 8000);
    try {
      const res = await fetch(cfg.DIAGNOSE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: ctrl.signal
      });
      if (!res.ok) return null;
      const data = await res.json();
      if (!data || !['ok', 'maths', 'idea', 'gone'].includes(data.verdict)) return null;
      return data;
    } catch (e) {
      return null;
    } finally {
      clearTimeout(timer);
    }
  }

  async function diagnose({ journey, journeyId, stage, optionIndex, working, chapterTitle }) {
    const question = journey[stage] || journey.q;
    const [answer, kind] = question.o[optionIndex];
    const correctOpt = question.o.find(o => o[1] === 'ok');
    if (kind === 'ok') return { verdict: 'ok', source: 'rules', answer };
    const lib = matchLibrary(question, working);
    if (working && working.trim().length >= 3) {
      const ai = await askAI({
        journeyId, stage, chapter: chapterTitle, question: question.t,
        correct: correctOpt ? correctOpt[0] : '', chosen: answer, hint: kind,
        working: working.slice(0, 600),
        bridge: (journey.map || []).map(m => `${m[0]}: ${m[1]} → ${m[2]}`).join('; ')
      });
      if (ai && ai.verdict !== 'ok' && ai.confidence === 'low') return { verdict: kind, misconception: ai.misconception, source: 'ai', answer };
      if (ai && ai.verdict !== 'ok') return { verdict: ai.verdict, misconception: ai.misconception, source: 'ai', answer };
      if (lib) return { verdict: lib.cause, misconception: lib.reason, source: 'library', answer };
    }
    return { verdict: kind, source: 'rules', answer };
  }

  return {
    boards, index, chapters, classesWithChapters, chapter, findBridges, deeper, bridgeCount,
    journeyFor, primaryConcept, bankFor, lessonFor, translationRows, diagnose
  };
})();
