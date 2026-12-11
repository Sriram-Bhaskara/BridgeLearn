const VIEWS = ['view-welcome', 'view-auth', 'view-home', 'view-bridge', 'view-lesson', 'view-game', 'view-cluster', 'view-teacher', 'view-watch'];
const AVATARS = ['😎', '🧠', '🔥', '👾', '🦊', '🐸', '🎧', '⚡', '🌙', '🛹', '👩‍🏫', '👨‍🏫'];
const CAUSE_LABEL = { ok: 'Correct', maths: 'The maths slipped', idea: 'The idea needs a refresh', gone: 'The memory has faded' };
const SOURCE_LABEL = { rules: 'Matched from your answer', library: 'Matched from your working', ai: 'AI read your working' };
const TYPE_COLOR = { vertical: '#5B7CFA', horizontal: '#FF9A3D', diagonal: '#FF5FD2' };
const TYPE_LABEL = { vertical: 'Same subject, earlier year', horizontal: 'Another subject, same year', diagonal: 'Another subject, earlier year' };

let currentUserProfile = null;

const App = {
  board: 'CBSE',
  cls: 11,
  strand: 'maths',
  row: null,
  journey: null,
  bridges: [],
  state: 'alert',
  stage: 'q',
  diag: null,
  firstDiag: null,
  authMode: 'signup',
  authRole: 'student',
  avatar: AVATARS[0],
  cluster: null
};

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = id => document.getElementById(id);
const strandInfo = s => (window.BL_STRANDS || {})[s] || { name: s, color: '#D4FF3F', soft: 'rgba(212,255,63,0.12)', icon: '📘' };

const TRANSIENT = new Set(['view-lesson', 'view-game']);
let restoringRoute = false;

const SIGNED_IN_VIEWS = ['view-home', 'view-bridge', 'view-lesson', 'view-game', 'view-cluster', 'view-teacher', 'view-watch'];

function guardView(id) {
  if (SIGNED_IN_VIEWS.includes(id) && !currentUserProfile) return 'view-welcome';
  if (id === 'view-bridge' && !App.row) return 'home';
  if (id === 'view-cluster' && !(App.cluster && window.BL_CLUSTERS[App.cluster])) return 'home';
  if (id === 'view-lesson' && !App.lessonActive) return 'home';
  return id;
}

function routeFromHash() {
  const [k, id] = location.hash.replace(/^#/, '').split('/');
  if (k === 'chapter' && id) { const row = decodeURIComponent(id); return { v: 'view-bridge', row, board: row.split('-')[0].toUpperCase(), st: 'alert', stage: 'q' }; }
  if (k === 'cluster' && id) return { v: 'view-cluster', cluster: id };
  if (k === 'watch') return { v: 'view-watch', watch: id ? decodeURIComponent(id) : null };
  if (k === 'auth') return { v: 'view-auth', auth: 'signup' };
  return null;
}

function switchView(id) {
  const g = guardView(id);
  if (g === 'home') return goHome();
  id = g;
  if (id !== 'view-lesson') App.lessonActive = false;
  if (id !== 'view-watch') BLExplain.leave();
  VIEWS.forEach(v => { const n = $(v); if (n) n.classList.toggle('hidden', v !== id); });
  if (id !== 'view-lesson') {
    BLLesson.stop();
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  }
  window.scrollTo({ top: 0, behavior: 'auto' });
  if (id === 'view-lesson') setTimeout(() => BLLesson.resize(), 30);
  pushRoute(id);
  const h = $(id) && $(id).querySelector('h1, h2');
  if (h) { if (!h.hasAttribute('tabindex')) h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
}

function routeSnapshot(v) {
  return { v, board: App.board, row: App.row ? App.row.id : null, st: App.state, stage: App.stage, cluster: App.cluster, auth: App.authMode, watch: App.watchId || null };
}

function routeKey(r) {
  if (!r) return '';
  if (r.v === 'view-bridge' || TRANSIENT.has(r.v)) return [r.v, r.row, r.st, r.stage].join('|');
  if (r.v === 'view-cluster') return [r.v, r.cluster].join('|');
  if (r.v === 'view-watch') return [r.v, r.watch || ''].join('|');
  if (r.v === 'view-auth') return [r.v, r.auth].join('|');
  return r.v;
}

function routeHash(r) {
  if (r.v === 'view-bridge' && r.row) return `#chapter/${r.row}`;
  if (r.v === 'view-cluster' && r.cluster) return `#cluster/${r.cluster}`;
  if (r.v === 'view-watch') return r.watch ? `#watch/${encodeURIComponent(r.watch)}` : '#watch';
  return `#${r.v.replace('view-', '')}`;
}

function pushRoute(v) {
  if (restoringRoute) return;
  const next = routeSnapshot(v);
  const cur = history.state;
  if (cur && routeKey(cur) === routeKey(next)) { history.replaceState(next, '', routeHash(next)); return; }
  if (!cur || TRANSIENT.has(cur.v)) history.replaceState(next, '', routeHash(next));
  else history.pushState(next, '', routeHash(next));
}

function stopGameSilently() {
  if (typeof gameState !== 'undefined') { gameState.finished = true; gameState.locked = true; }
  const root = $('game-root');
  if (root) root.innerHTML = '';
}

function applyRoute(r) {
  restoringRoute = true;
  try {
    stopGameSilently();
    if (!currentUserProfile) {
      if (r && r.v === 'view-auth') { App.authMode = r.auth || 'signup'; renderAuth(); switchView('view-auth'); }
      else switchView('view-welcome');
      return;
    }
    if (r && r.board && BLEngine.boards().includes(r.board)) App.board = r.board;
    if (r && r.v === 'view-watch') { openWatch(r.watch); return; }
    if (r && r.v === 'view-cluster' && r.cluster && BL_CLUSTERS[r.cluster]) {
      App.cluster = r.cluster; App.clusterResult = null; renderCluster(); switchView('view-cluster'); return;
    }
    if (r && (r.v === 'view-bridge' || TRANSIENT.has(r.v)) && r.row && currentUserProfile.role !== 'teacher') {
      const row = BLEngine.chapter(App.board, r.row);
      if (row) {
        if (!App.row || App.row.id !== row.id) setChapter(row);
        let st = r.st || 'alert';
        if (['diagnosis', 'retrymiss', 'hint', 'explain'].includes(st) && !App.diag) st = 'alert';
        if (!App.journey && ['check', 'retry', 'retry2', 'diagnosis', 'retrymiss', 'hint', 'explain', 'practice'].includes(st)) st = 'alert';
        App.state = st;
        App.stage = r.stage || 'q';
        renderBridge();
        switchView('view-bridge');
        return;
      }
    }
    goHome();
  } finally {
    restoringRoute = false;
  }
}

window.addEventListener('popstate', e => applyRoute(e.state));

function toast(msg, ms) {
  const t = $('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove('show'), ms || 2600);
}

function renderSyncPill() {
  const s = BLDB.status();
  const pill = $('sync-pill');
  if (!pill) return;
  const guest = currentUserProfile && currentUserProfile.isGuest;
  const cloud = s.mode === 'supabase';
  let label, tip, cls;
  if (guest) {
    label = 'Guest · not saved'; cls = 'busy';
    tip = 'You are exploring as a guest, so nothing is stored. Create a free account to keep your progress.';
  } else if (!s.online) {
    label = 'Offline · saved on device'; cls = 'off';
    tip = cloud ? 'You are offline. Your work is saved in this browser and will sync to your account when you reconnect.' : 'You are offline. Everything is saved in this browser on this device.';
  } else if (cloud) {
    label = s.pending ? `Syncing ${s.pending}…` : 'Synced to your account'; cls = s.pending ? 'busy' : 'on';
    tip = 'Your progress is saved on this device and backed up to your account, so it follows you to other devices.';
  } else {
    label = 'Saved on this device'; cls = 'on';
    tip = 'Your progress is stored in this browser only. It will not appear on another device, and clearing your browser data removes it. Teachers on other devices cannot see it yet.';
  }
  pill.innerHTML = `<span class="sp-dot"></span><span class="sp-text">${esc(label)}</span>`;
  pill.className = `sync-pill ${cls}`;
  pill.title = label;
  const t = $('sync-tip');
  if (t) t.innerHTML = `<b>${esc(label)}</b><span>${esc(tip)}</span>`;
}

function renderNavSwitch() {
  const bsel = $('nav-board'), csel = $('nav-class');
  if (!bsel || !csel) return;
  if (!bsel.options.length) BLEngine.boards().forEach(b => bsel.add(new Option(b, b)));
  if (!csel.options.length) for (let c = 1; c <= 12; c++) csel.add(new Option(`Class ${c}`, c));
  bsel.value = App.board;
  csel.value = String(App.cls);
}

function navSwitch(kind, v) {
  if (kind === 'board') changeBoard(v); else changeClass(v);
  goHome();
}

function renderHeader() {
  const p = currentUserProfile;
  $('nav-out').classList.toggle('hidden', !!p);
  $('nav-in').classList.toggle('hidden', !p);
  $('btn-logout').classList.toggle('hidden', !p);
  if (p) {
    const teacher = p.role === 'teacher';
    $('user-pill').textContent = `${p.avatar || '😎'} ${p.isGuest ? 'Guest' : p.name} · ${teacher ? `Teacher · ${p.classCode || ''}` : `${p.board} · Class ${p.cls}`}`;
    $('nav-switch').classList.toggle('hidden', teacher);
    if (!teacher) renderNavSwitch();
  }
  renderSyncPill();
}

function goHome() {
  if (!currentUserProfile) return switchView('view-welcome');
  if (currentUserProfile.role === 'teacher') return openTeacher();
  renderHome();
  switchView('view-home');
}

function openWatch(id) {
  App.watchId = id || null;
  switchView('view-watch');
  BLExplain.show(App.watchId);
}

function openAuth(mode) {
  App.authMode = mode || 'signup';
  renderAuth();
  switchView('view-auth');
}

function renderAuth() {
  const signup = App.authMode === 'signup';
  $('auth-title').textContent = signup ? 'Create your account' : 'Welcome back';
  $('auth-tab-signup').classList.toggle('active', signup);
  $('auth-tab-login').classList.toggle('active', !signup);
  document.querySelectorAll('.signup-only').forEach(n => n.classList.toggle('hidden', !signup));
  document.querySelectorAll('.student-only').forEach(n => n.classList.toggle('hidden', !signup || App.authRole !== 'student'));
  document.querySelectorAll('.teacher-only').forEach(n => n.classList.toggle('hidden', !signup || App.authRole !== 'teacher'));
  document.querySelectorAll('.login-only').forEach(n => n.classList.toggle('hidden', signup));
  $('auth-password').setAttribute('autocomplete', signup ? 'new-password' : 'current-password');
  $('auth-role-student').classList.toggle('active', App.authRole === 'student');
  $('auth-role-teacher').classList.toggle('active', App.authRole === 'teacher');
  $('auth-submit').textContent = signup ? 'Create account' : 'Log in';
  $('auth-error').textContent = '';
  const boardSel = $('auth-board');
  if (!boardSel.options.length) {
    BLEngine.boards().forEach(b => boardSel.add(new Option(b, b)));
    for (let c = 1; c <= 12; c++) $('auth-class').add(new Option(`Class ${c}`, c));
    $('auth-class').value = String(window.BL_CONFIG.DEFAULT_CLASS || 11);
  }
  const grid = $('auth-avatars');
  grid.innerHTML = '';
  AVATARS.forEach(a => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `avatar-btn ${a === App.avatar ? 'active' : ''}`;
    b.textContent = a;
    b.setAttribute('aria-label', `Avatar ${a}`);
    b.onclick = () => { App.avatar = a; renderAuth(); };
    grid.appendChild(b);
  });
}

function newClassCode() {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let c = '';
  for (let i = 0; i < 4; i++) c += chars[Math.floor(Math.random() * chars.length)];
  return `T-${c}`;
}

async function demoLogin(role) {
  $('auth-error').textContent = '';
  $('auth-email').value = `${role}@bridgelearn.app`;
  $('auth-password').value = 'demo123';
  try { startSession(await BLDB.login(`${role}@bridgelearn.app`, 'demo123')); BLKinetic.login(); }
  catch (e) { $('auth-error').textContent = e.message || 'The demo account could not be opened.'; }
}

function setAuthRole(role) { App.authRole = role; renderAuth(); }

async function submitAuth(ev) {
  ev.preventDefault();
  const btn = $('auth-submit');
  btn.disabled = true;
  $('auth-error').textContent = '';
  try {
    let profile;
    if (App.authMode === 'signup') {
      profile = await BLDB.signUp({
        name: $('auth-name').value,
        email: $('auth-email').value,
        password: $('auth-password').value,
        role: App.authRole,
        board: $('auth-board').value,
        cls: $('auth-class').value,
        school: $('auth-school').value,
        classCode: App.authRole === 'teacher' ? newClassCode() : $('auth-code').value,
        teacherKey: $('auth-teacher-key').value,
        avatar: App.avatar
      });
      toast(App.authRole === 'teacher' ? `Account created. Your class code is ${profile.classCode}. Share it with your students.` : 'Account created.', App.authRole === 'teacher' ? 8000 : undefined);
    } else {
      profile = await BLDB.login($('auth-email').value, $('auth-password').value);
    }
    startSession(profile);
    BLKinetic.login();
  } catch (e) {
    $('auth-error').textContent = e.message || 'Something went wrong.';
  } finally {
    btn.disabled = false;
  }
}

function startGuest() {
  startSession({ uid: 'guest', name: 'Guest', role: 'student', board: window.BL_CONFIG.DEFAULT_BOARD || 'CBSE', cls: window.BL_CONFIG.DEFAULT_CLASS || 11, avatar: '👀', isGuest: true });
  BLKinetic.login();
}

function startSession(profile) {
  currentUserProfile = profile;
  App.board = BLEngine.boards().includes(profile.board) ? profile.board : BLEngine.boards()[0];
  App.cls = Number(profile.cls) || 11;
  renderHeader();
  goHome();
}

async function logout() {
  await BLDB.logout();
  currentUserProfile = null;
  App.row = null;
  renderHeader();
  history.replaceState(null, '', '#welcome');
  switchView('view-welcome');
}

function renderHome() {
  const p = currentUserProfile;
  $('home-greeting').textContent = p.isGuest ? 'hey there. what are we learning today?' : `hey ${p.name.split(' ')[0]}. what are we learning today?`;
  const loaded = new Set(BLEngine.classesWithChapters(App.board));
  $('home-guest').innerHTML = guestNudge('You’re exploring as a guest. Nothing you do here is saved.');

  const tabs = $('home-tabs');
  tabs.innerHTML = '';
  const subjects = subjectTabs(App.board, App.cls);
  if (subjects.length && !subjects.some(t => t.id === App.strand)) App.strand = subjects[0].id;
  const activeTab = subjects.find(t => t.id === App.strand) || null;
  subjects.forEach(t => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `strand-tab ${App.strand === t.id ? 'active' : ''}`;
    b.setAttribute('aria-pressed', App.strand === t.id);
    b.style.setProperty('--c', t.color);
    b.innerHTML = `${t.icon} ${esc(t.name)} <span class="count">${t.rows.length}</span>`;
    b.onclick = () => { if (App.strand === t.id) return; App.strand = t.id; renderHome(); BLKinetic.subject(t.id); };
    tabs.appendChild(b);
  });

  const progress = BLDB.getProgress(p);
  const grid = $('home-chapters');
  BLCovers.bind(grid);
  grid.innerHTML = '';
  const list = activeTab ? activeTab.rows : [];
  if (!list.length) {
    grid.innerHTML = loaded.has(App.cls)
      ? `<div class="empty"><p class="t">No chapters in ${esc(App.board)} Class ${App.cls}.</p><p class="muted">Try another subject tab above.</p></div>`
      : `<div class="empty"><p class="t">Class ${App.cls} is coming soon.</p><p class="muted">We’re still adding the ${esc(App.board)} chapters for this class. Pick another class above to explore for now.</p></div>`;
  }
  list.forEach(row => {
    const n = BLEngine.bridgeCount(App.board, row);
    const st = progress[row.id] && progress[row.id].status;
    const s = activeTab && activeTab.strands.length > 1 ? activeTab : strandInfo(row.strand);
    const badge = row.area || (activeTab && activeTab.strands.length > 1 ? strandInfo(row.strand).name : '');
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'chapter-card';
    card.style.setProperty('--c', s.color);
    card.innerHTML = `
      <span class="cover-spine" aria-hidden="true"></span>
      ${BLCovers.cover(row, `<span class="chip-row"><span class="chip" style="background:${s.soft};color:${s.color}">${esc(row.subject)}</span>${badge ? `<span class="chip badge-area">${esc(badge)}</span>` : ''}</span>`)}
      <span class="ch-title">${esc(row.chapter)}</span>
      <span class="ch-foot">
        <span class="bridges ${n ? '' : 'none'}">${n ? `${n} bridge${n === 1 ? '' : 's'} →` : 'starts fresh'}</span>
        ${row.journey ? '<span class="tag">Quick check</span>' : ''}
        ${st ? `<span class="status s-${st}">${esc(statusLabel(st))}</span>` : ''}
      </span>`;
    card.onclick = () => openChapter(row.id);
    grid.appendChild(card);
  });

  const cl = $('home-clusters');
  cl.innerHTML = '';
  const clusters = Object.entries(window.BL_CLUSTERS || {}).filter(([, c]) => Math.abs(c.cls - App.cls) <= 2);
  $('home-clusters-title').classList.toggle('hidden', !clusters.length);
  clusters.forEach(([id, c]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'cluster-card';
    b.innerHTML = `<span class="k">Concept cluster · Class ${c.cls}</span><span class="t">${esc(c.title)}: <b>${esc(c.core)}</b></span><span class="s">${c.members.map(m => esc(strandInfo(m.strand).name)).join(' · ')}</span>`;
    b.onclick = () => openCluster(id);
    cl.appendChild(b);
  });

  const all = Object.values(progress);
  const count = st => all.filter(x => x.status === st).length;
  $('home-stats').classList.toggle('hidden', !!p.isGuest);
  $('home-stats').innerHTML = `
    <span class="stat"><b>${count('skipped') + count('remembered')}</b> skipped ahead</span>
    <span class="stat"><b>${count('refreshed')}</b> refreshed</span>
    <span class="stat"><b>${count('stuck')}</b> sent to teacher</span>`;
}

function subjectTabs(board, cls) {
  const rowsOf = list => list.flatMap(st => BLEngine.chapters(board, cls, st));
  const make = (id, name, strands, info) => ({ id, name, strands, icon: info.icon, color: info.color, soft: info.soft, rows: rowsOf(strands) });
  const tabs = [make('maths', 'Mathematics', ['maths'], strandInfo('maths'))];
  if (cls <= 5) tabs.push(make('science', 'EVS / Science', ['science'], strandInfo('science')));
  else if (board === 'CBSE' && cls <= 10) tabs.push(make('science', 'Science', ['physics', 'chemistry'], strandInfo('science')));
  else tabs.push(make('physics', 'Physics', ['physics'], strandInfo('physics')), make('chemistry', 'Chemistry', ['chemistry'], strandInfo('chemistry')));
  return tabs.filter(t => t.rows.length);
}

function statusLabel(st) {
  return { skipped: 'Skipped ahead', refreshed: 'Refreshed', stuck: 'Teacher notified', cluster: 'Covered in cluster', remembered: 'Remembered' }[st] || st;
}

function changeBoard(v) {
  App.board = v;
  if (currentUserProfile && !currentUserProfile.isGuest) currentUserProfile = BLDB.updateProfile(currentUserProfile, { board: v });
  else if (currentUserProfile) currentUserProfile.board = v;
  renderHeader();
  renderHome();
}

function changeClass(v) {
  App.cls = Number(v);
  if (currentUserProfile && !currentUserProfile.isGuest) currentUserProfile = BLDB.updateProfile(currentUserProfile, { cls: App.cls });
  else if (currentUserProfile) currentUserProfile.cls = App.cls;
  renderHeader();
  renderHome();
}

const TYPE_NAME = { vertical: 'Vertical', horizontal: 'Horizontal', diagonal: 'Diagonal' };

function relatedAdv(row, bridges, bankKey) {
  const keys = [];
  [...(row.concepts || []), ...(bridges || []).flatMap(b => b.shared)].forEach(c => {
    const k = (BL_CONCEPTS[c] || {}).bank;
    if (k && k !== bankKey && !keys.includes(k) && (window.BL_ADV || {})[k]) keys.push(k);
  });
  return shuffled(keys.flatMap(k => window.BL_ADV[k]));
}

function levelPool(bankKey, bank, cls, row, bridges) {
  const adv = shuffled((window.BL_ADV || {})[bankKey] || []);
  const more = cls >= 9 && row ? relatedAdv(row, bridges, bankKey) : [];
  const e = shuffled(bank.easy || []), m = shuffled(bank.medium || []), h = shuffled(bank.hard || []);
  if (cls >= 11) return [...adv, ...more, ...h, ...m];
  if (cls >= 9) return [...m, ...h, ...adv, ...more, ...e];
  return [...e, ...m, ...h];
}

function buildQ(item, retry) {
  return {
    t: item.q,
    o: shuffled([[item.a, 'ok'], ...item.o.filter(x => x !== item.a).slice(0, 2).map((x, i) => [x, i ? 'idea' : 'maths'])]).concat([[retry ? 'Still not sure' : "I don't remember this", 'gone']]),
    sol: item.sol || null,
    link: item.link || null,
    alt: item.alt || null
  };
}

function upgradeJourney(j, row) {
  const bank = (window.BL_BANKS || {})[j.bank];
  if (!bank || !(window.BL_ADV || {})[j.bank]) return j;
  const pool = levelPool(j.bank, bank, row.cls, row, App.bridges);
  if (pool.length < 5) return j;
  const fix = { ...j.fix, maths: { ...j.fix.maths, why: 'Your idea is right. A step in the working slipped. Compare your working with the worked solution below.' } };
  return { ...j, fix, q: buildQ(pool[0]), q2: buildQ(pool[1]), q3: buildQ(pool[2]), r: buildQ(pool[3], true), r2: buildQ(pool[4], true) };
}

function solQ(d) {
  if (d && d.qObj && d.qObj.sol) return d.qObj;
  const f = App.firstDiag;
  return f && f.qObj && f.qObj.sol ? f.qObj : null;
}

function solutionBlock(q) {
  if (!q || !q.sol) return '';
  const l = q.link;
  const right = (q.o.find(o => o[1] === 'ok') || [''])[0];
  return `<div class="solve">
    <h4>How to solve it</h4>
    <p class="solve-q">${esc(q.t)}</p>
    <p class="solve-a">Answer: <b>${esc(right)}</b></p>
    ${l ? `<p class="solve-link" style="--c:${TYPE_COLOR[l.type] || '#888'}"><span class="sl-t"><b>${esc(TYPE_NAME[l.type] || '')} bridge</b> · ${esc(l.from)}</span><span>${esc(l.text)}</span></p>` : ''}
    <p class="solve-h">Using the bridge</p>
    <ol>${q.sol.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
    ${q.alt ? `<p class="solve-h">Or without it</p><p class="solve-alt">${esc(q.alt)}</p>` : ''}
  </div>`;
}

function synthJourney(row, bridges) {
  if (!bridges.length) return null;
  const order = [...bridges.flatMap(b => b.shared), ...(row.concepts || [])];
  const cid = order.find(c => (BL_CONCEPTS[c] || {}).bank && (window.BL_BANKS || {})[BL_CONCEPTS[c].bank]);
  if (!cid) return null;
  const concept = BL_CONCEPTS[cid], bank = BL_BANKS[concept.bank];
  const src = bridges.find(b => b.shared.includes(cid)) || bridges[0];
  const place = `Class ${src.row.cls} ${strandInfo(src.row.strand).name}, “${src.row.chapter}”`;
  const pool = levelPool(concept.bank, bank, row.cls, row, bridges);
  if (pool.length < 5) return null;
  const build = buildQ;
  const rows = BLEngine.translationRows(row, bridges, null);
  const a1 = asOf(cid, src.row.strand), a2 = asOf(cid, row.strand);
  return {
    title: row.chapter,
    concept: cid,
    synthetic: true,
    lead: `${row.chapter} reuses ${concept.name.toLowerCase()} from ${place}. ${concept.idea}`,
    map: rows.map(r => [r.label, r.from, r.to]),
    q: build(pool[0]), q2: build(pool[1]), q3: build(pool[2]),
    r: build(pool[3], true), r2: build(pool[4], true),
    lab: { maths: 'the calculation', idea: 'the idea', gone: 'the memory' },
    fix: {
      maths: { h: 'You know the idea. A calculation step slipped.', why: `The idea is ${concept.form || concept.name.toLowerCase()}. The slip was in the working, not in what you know.`, steps: [`Start from the shape: ${a2 ? a2.f : concept.form || concept.name}.`, `You used the same shape in ${place}${a1 ? ': ' + a1.f : ''}.`, 'Write what is given, rearrange for the unknown, then calculate and check the units.'] },
      idea: { h: 'The idea behind it needs a quick refresh.', why: concept.idea, steps: [`${concept.name}: ${concept.idea}`, `Before, in ${place}${a1 ? ': ' + a1.f + ', where ' + a1.t + '. For example: ' + a1.ex + '.' : '.'}`, `Now, in ${row.chapter}${a2 ? ': ' + a2.f + ', where ' + a2.t + '. For example: ' + a2.ex + '.' : ' it is the same idea in new clothes.'}`] },
      gone: { h: 'You studied this before. It has faded, not vanished.', why: 'You met this in {source}.', steps: [`${concept.name}: ${concept.idea}`, `Look back at ${place}${a1 ? ': ' + a1.ex : ''}.`, `Then try it here${a2 ? ': ' + a2.ex : ': ' + (row.f || row.chapter)}.`] }
    },
    next: fallbackNext(row),
    saved: 15,
    bank: concept.bank
  };
}

function setChapter(row) {
  App.row = row;
  App.bridges = BLEngine.findBridges(App.board, row, 10);
  const hand = BLEngine.journeyFor(row);
  App.journey = hand ? (row.cls >= 11 ? upgradeJourney(hand, row) : hand) : synthJourney(row, App.bridges);
  App.state = 'alert';
  App.stage = 'q';
  App.diag = null;
  App.firstDiag = null;
  App.partial = 0;
  App.done = false;
  App.selfMarked = false;
}

function openChapter(id) {
  const row = BLEngine.chapter(App.board, id);
  if (!row) return;
  setChapter(row);
  renderBridge();
  switchView('view-bridge');
}

const STEP_OF = { kit: 'alert', alert: 'alert', check: 'check', ok: 'done', newpart: 'done', diagnosis: 'refresh', practice: 'practice', retry: 'retry', retrymiss: 'retry', hint: 'hint', retry2: 'retry2', explain: 'explain', stuck: 'explain', plain: 'practice' };

function stepper() {
  const order = App.journey ? ['alert', 'check', 'refresh', 'practice', 'retry', 'hint', 'retry2', 'done'] : ['alert', 'refresh', 'practice', 'done'];
  const names = { alert: 'Bridge', check: 'Quick check', refresh: 'Refresh', practice: 'Practise', retry: 'Retry', hint: 'Hint', retry2: 'Last try', done: 'New part', explain: 'Explain' };
  const at = order.indexOf(STEP_OF[App.state] || 'alert');
  return `<ol class="stepper" aria-label="Progress">${order.map((k, i) => `<li class="${i < at ? 'done' : i === at ? 'now' : ''}"${i === at ? ' aria-current="step"' : ''}>${names[k]}</li>`).join('')}</ol>`;
}

function sourceLine(b) {
  const s = strandInfo(b.row.strand);
  return `<li class="src">
    <span class="dot" style="background:${s.color}"></span>
    <span class="src-main"><b>Class ${b.row.cls} ${esc(s.name)}</b> · ${esc(b.row.chapter)} <span class="muted">${esc(b.row.f || '')}</span></span>
    <span class="type t-${b.type}">${esc(TYPE_LABEL[b.type])}</span>
  </li>`;
}

function translationTable() {
  const rows = BLEngine.translationRows(App.row, App.bridges, App.journey);
  if (!rows.length) return '';
  return `<table class="xlate"><thead><tr><th>Idea</th><th>What you learned</th><th>What it becomes now</th></tr></thead><tbody>
    ${rows.map(r => `<tr><td class="idea">${esc(r.label)}</td><td class="from" data-l="You learned">${esc(r.from)}</td><td class="to" data-l="Now it’s">${esc(r.to)}</td></tr>`).join('')}
  </tbody></table>`;
}

function guestNudge(msg) {
  if (!currentUserProfile || !currentUserProfile.isGuest) return '';
  return `<div class="guest-nudge"><span>${esc(msg)}</span><button class="btn btn-blue" type="button" onclick="openAuth('signup')">Create a free account</button></div>`;
}

function fixSteps(fix) {
  return `<ol class="fix-steps">${fix.steps.map(x => `<li>${esc(x.replace('{source}', sourceName()))}</li>`).join('')}</ol>`;
}

function asOf(cid, strand) {
  const a = (window.BL_CONCEPT_AS || {})[cid];
  if (!a) return null;
  return a[strand] || (strand === 'science' ? a.physics : null);
}

function typeLegend(list) {
  const present = new Set(list.map(b => b.type));
  const text = { vertical: 'Vertical bridge: same subject, earlier year', horizontal: 'Horizontal bridge: another subject, same year', diagonal: 'Diagonal bridge: another subject, earlier year' };
  return `<ul class="type-legend">${['vertical', 'horizontal', 'diagonal'].map(t => `<li class="${present.has(t) ? '' : 'off'}"><i style="background:${TYPE_COLOR[t]}"></i>${text[t]}</li>`).join('')}</ul>`;
}

function showBridgeTab(t) {
  document.querySelectorAll('.btabs .vt-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === t));
  document.querySelectorAll('.btab-panel').forEach(p => p.classList.toggle('hidden', p.dataset.panel !== t));
}

function deeperBlock(row) {
  const deeper = BLEngine.deeper(App.board, row);
  if (!deeper.length) return '';
  return `<div class="explain-note"><h4>Still stuck? Go one level deeper</h4><p>This chapter builds on an idea from even earlier. Start here:</p><ul class="sources">${deeper.map(d => sourceLine({ row: d.row, type: d.row.strand === row.strand ? 'vertical' : 'diagonal' })).join('')}</ul></div>`;
}

function bridgeSteps(row, bridges, j) {
  const subjects = new Set(bridges.map(b => strandInfo(b.row.strand).name));
  const mins = j && j.saved ? `about ${Math.max(15, j.saved)} to ${Math.max(25, j.saved + 5)}` : '15 to 25';
  return `<p class="bline"><span class="bs done">✓ Detect: ${bridges.length} earlier chapter${bridges.length === 1 ? '' : 's'} in ${[...subjects].join(', ')}</span><span class="bs done">✓ Translate</span><span class="bs now">3 Check</span><span class="bs">4 Diagnose</span></p>
  <p class="saves">⏱ Pass the check and skip the old part: <b>${mins} minutes saved</b> (our estimate).</p>`;
}

function bridgeHub(row, bridges) {
  const generic = new Set(['rearranging', 'units', 'scientific-notation', 'balance']);
  const cands = [...new Set([...(row.concepts || []), ...bridges.flatMap(b => b.shared)])].filter(c => {
    const a = (window.BL_CONCEPT_AS || {})[c];
    return a && asOf(c, row.strand) && bridges.some(b => b.shared.includes(c) && b.row.strand !== row.strand ? asOf(c, b.row.strand) : false);
  });
  const score = c => (generic.has(c) ? 0 : 100) + (row.concepts || []).includes(c) * 50 + new Set(bridges.filter(b => b.shared.includes(c)).map(b => b.row.strand)).size * 10;
  const cid = cands.sort((x, y) => score(y) - score(x))[0];
  if (!cid) return '';
  const concept = BL_CONCEPTS[cid];
  const picked = [];
  bridges.filter(b => b.shared.includes(cid)).sort((x, y) => y.row.cls - x.row.cls).forEach(b => {
    const key = b.row.strand;
    if (key !== row.strand && !picked.some(p => p.row.strand === key) && asOf(cid, key)) picked.push(b);
  });
  const sameStrand = bridges.filter(b => b.shared.includes(cid) && b.row.strand === row.strand).sort((x, y) => y.row.cls - x.row.cls)[0];
  const cards = [...picked.slice(0, 2).map(b => ({ s: b.row.strand, a: asOf(cid, b.row.strand), tag: `Class ${b.row.cls} · ${strandInfo(b.row.strand).name}`, title: b.row.chapter, here: false }))];
  if (sameStrand) cards.unshift({ s: row.strand, a: asOf(cid, row.strand), tag: `Class ${sameStrand.row.cls} · ${strandInfo(row.strand).name}`, title: sameStrand.row.chapter, here: false });
  cards.push({ s: row.strand, a: asOf(cid, row.strand), tag: `Class ${row.cls} · ${strandInfo(row.strand).name}`, title: row.chapter, here: true });
  const n = cards.length;
  const xs = n === 4 ? [112, 337, 562, 787] : n === 3 ? [150, 450, 750] : [225, 675];
  const key = (window.BL_CONCEPT_AS[cid].maths || {}).f;
  return `<div class="cluster-hub bridge-hub">
    <p class="bh-title">The bridge, in one picture</p>
    <div class="hub-core"><span class="k">The idea you already know · ${esc(concept.name)}</span><span class="f">${esc(key && cid !== 'rearranging' ? key : concept.form)}</span><span class="s">${esc(concept.idea)}</span></div>
    <svg class="hub-lines" viewBox="0 0 900 90" preserveAspectRatio="none" aria-hidden="true">
      ${cards.map((c, i) => `<path d="M450 0 C450 50 ${xs[i]} 40 ${xs[i]} 90" stroke="${strandInfo(c.s).color}" />`).join('')}
    </svg>
    <div class="hub-members" style="--cols:${n}">${cards.map(c => `<div class="hub-card ${c.here ? 'hub-here' : ''}" style="--c:${strandInfo(c.s).color}">
      <span class="k">${c.here ? '📍 You are here · ' : ''}${esc(c.tag)}</span>
      <span class="ttl">${esc(c.title)}</span>
      <span class="f">${esc(c.a.f)}</span>
      <span class="t">${esc(c.a.t)}</span>
      <span class="ex">${esc(c.a.ex)}</span>
    </div>`).join('')}</div>
  </div>`;
}

function bridgeMap(row, bridges) {
  const list = bridges.slice(0, 10);
  if (!list.length) return '';
  const lanes = [];
  [...list.map(b => b.row.strand), row.strand].forEach(x => { if (!lanes.includes(x)) lanes.push(x); });
  const classes = [...new Set(list.map(b => b.row.cls))].sort((a, b) => a - b);
  const colW = 150, padL = 70, padT = 34;
  const stack = {};
  list.forEach(b => { const k = b.row.cls + '|' + b.row.strand; stack[k] = (stack[k] || 0) + 1; });
  const laneH = {};
  lanes.forEach(st => { const m = Math.max(1, ...list.filter(b => b.row.strand === st).map(b => stack[b.row.cls + '|' + b.row.strand])); laneH[st] = 70 + (m - 1) * 46; });
  const laneTop = {};
  let acc = padT;
  lanes.forEach(st => { laneTop[st] = acc; acc += laneH[st]; });
  const W = padL + (classes.length + 1) * colW, H = acc + 8;
  const cx = c => padL + (c === 'target' ? classes.length : classes.indexOf(c)) * colW + colW / 2;
  const cy = st => laneTop[st] + 26;
  const cut = (t, n) => t.length > n ? t.slice(0, n - 1) + '…' : t;
  const used = {};
  const nodes = list.map(b => {
    const k = b.row.cls + '|' + b.row.strand;
    const off = used[k] = (used[k] || 0) + 1;
    return { b, x: cx(b.row.cls), y: cy(b.row.strand) + (off - 1) * 46 };
  });
  const tx = cx('target'), ty = cy(row.strand);
  const col = st => strandInfo(st).color;
  let svg = `<svg class="bmap" viewBox="0 0 ${W} ${H}" role="img" aria-label="Map of earlier chapters that connect to ${esc(row.chapter)}">`;
  lanes.forEach(st => {
    svg += `<rect x="0" y="${laneTop[st] + 2}" width="${W}" height="${laneH[st] - 6}" rx="10" fill="${col(st)}" opacity="0.07"/><text x="10" y="${cy(st) + 4}" font-size="12" font-weight="700" fill="${col(st)}">${esc(strandInfo(st).name)}</text>`;
  });
  classes.forEach(c => { svg += `<text x="${cx(c)}" y="18" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor" opacity="0.65">Class ${c}</text>`; });
  svg += `<text x="${tx}" y="18" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor" opacity="0.65">Class ${row.cls} · now</text>`;
  nodes.forEach(n => {
    const mx = (n.x + tx) / 2;
    svg += `<path d="M${n.x + 10} ${n.y} C ${mx} ${n.y}, ${mx} ${ty}, ${tx - 14} ${ty}" fill="none" stroke="${TYPE_COLOR[n.b.type] || '#888'}" stroke-width="3" opacity="0.85"/>`;
  });
  nodes.forEach(n => {
    const c = col(n.b.row.strand);
    svg += `<g><title>Class ${n.b.row.cls} ${esc(strandInfo(n.b.row.strand).name)}: ${esc(n.b.row.chapter)}</title><circle cx="${n.x}" cy="${n.y}" r="10" fill="${c}"/><text x="${n.x}" y="${n.y + 24}" font-size="11" text-anchor="middle" fill="currentColor">${esc(cut(n.b.row.chapter, 22))}</text></g>`;
  });
  svg += `<g><circle cx="${tx}" cy="${ty}" r="14" fill="${col(row.strand)}" stroke="#fff" stroke-width="3"/><text x="${tx}" y="${ty + 30}" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">${esc(cut(row.chapter, 22))}</text></g></svg>`;
  return `<div class="bmap-wrap"><p class="bmap-t">How this chapter connects</p>${svg}${typeLegend(list)}</div>`;
}

function cap(t) { return t ? t.charAt(0).toUpperCase() + t.slice(1) : t; }

function deckHTML(cards) {
  return `<div class="deck" data-i="0">
    <p class="deck-count"><span class="deck-n">1</span> of ${cards.length}</p>
    ${cards.map((c, i) => `<div class="dcard ${i ? 'hidden' : ''}">
      <p class="dfront">${esc(c.front)}</p>
      <button class="btn btn-blue dshow" type="button" onclick="this.classList.add('hidden');this.nextElementSibling.classList.remove('hidden')">Show the answer</button>
      <div class="dback hidden"><p class="dmain">${esc(c.back)}</p>${c.points && c.points.length ? `<ul>${c.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div>
    </div>`).join('')}
    ${cards.length > 1 ? `<div class="actions deck-nav"><button class="btn" type="button" onclick="deckGo(this,-1)">← Previous</button><button class="btn btn-green" type="button" onclick="deckGo(this,1)">Next card →</button></div>` : ''}
  </div>`;
}

function deckGo(btn, d) {
  const deck = btn.closest('.deck');
  const cards = deck.querySelectorAll('.dcard');
  let i = Number(deck.dataset.i) + d;
  i = (i + cards.length) % cards.length;
  deck.dataset.i = i;
  cards.forEach((c, n) => c.classList.toggle('hidden', n !== i));
  deck.querySelector('.deck-n').textContent = i + 1;
}

function kitData() {
  const row = App.row, j = App.journey;
  const cons = (row.concepts || []).map(c => BL_CONCEPTS[c]).filter(Boolean);
  const bank = BLEngine.bankFor(row, j);
  const seen = new Set();
  const earlier = App.bridges.filter(b => !seen.has(b.row.id) && seen.add(b.row.id)).slice(0, 6);
  const notes = [];
  notes.push({ h: 'What this chapter is about', items: [row.f ? `Key formula or notation: ${row.f}` : `${row.chapter} (${row.subject}, Class ${row.cls})`, ...cons.map(c => `${c.name}: ${c.idea}${c.form ? ' (' + c.form + ')' : ''}`)] });
  if (earlier.length) notes.push({ h: 'You met this before', items: earlier.map(b => `Class ${b.row.cls} ${strandInfo(b.row.strand).name}: ${b.row.chapter}${b.row.f ? ' (' + b.row.f + ')' : ''}`) });
  notes.push({ h: 'What is actually new', items: j ? j.next : fallbackNext(row) });
  notes.push({ h: 'How to revise', items: ['Read the notes once, then cover them and try the flash cards.', 'Say each answer out loud before you flip the card.', 'Finish with a practice game to lock it in.'] });
  const cards = [];
  const cids = row.concepts || [];
  const asLines = cid => ['maths', 'physics', 'chemistry'].filter(st => asOf(cid, st)).map(st => `In ${strandInfo(st).name}: ${asOf(cid, st).f}. ${cap(asOf(cid, st).t)}. For example: ${asOf(cid, st).ex}.`);
  cids.forEach(cid => {
    const c = BL_CONCEPTS[cid];
    if (!c) return;
    cards.push({ front: `What is ${c.name.toLowerCase()}?`, back: c.idea, points: [`Formula: ${c.form}`, ...asLines(cid).slice(0, 3)] });
  });
  const mainCid = cids.find(c => asOf(c, row.strand)) || cids[0];
  if (row.f) {
    const a2 = mainCid ? asOf(mainCid, row.strand) : null;
    cards.push({ front: `Key formula in ${row.chapter}`, back: row.f, points: a2 ? [a2.t.charAt(0).toUpperCase() + a2.t.slice(1), `Example: ${a2.ex}`, `It is the same idea as ${(BL_CONCEPTS[mainCid] || {}).name || 'what you learned earlier'}.`] : [`Learn what each symbol stands for, and its unit.`, `Write it from memory, then check.`] });
  }
  earlier.slice(0, 4).forEach(b => {
    const cid = b.shared[0], c = BL_CONCEPTS[cid] || {};
    const a1 = asOf(cid, b.row.strand), a2 = asOf(cid, row.strand);
    cards.push({ front: `Where have you met ${(c.name || 'this idea').toLowerCase()} before?`, back: `Class ${b.row.cls} ${strandInfo(b.row.strand).name}: ${b.row.chapter}`, points: [c.idea, a1 ? `Then: ${a1.f}. ${cap(a1.t)}.` : `Then: ${b.row.f || b.row.chapter}`, a2 ? `Now: ${a2.f}. ${cap(a2.t)}.` : `Now: ${row.f || row.chapter}`, a2 ? `Example now: ${a2.ex}` : ''].filter(Boolean) });
  });
  if (bank) {
    const c = BL_CONCEPTS[mainCid] || {};
    const bkey = (j && j.bank) || c.bank;
    const advCards = row.cls >= 9 ? ((window.BL_ADV || {})[bkey] || []) : [];
    advCards.forEach(q => cards.push({ front: q.q, back: `Answer: ${q.a}`, points: [q.link ? `${TYPE_NAME[q.link.type]} bridge · ${q.link.from}: ${q.link.text}` : '', ...(q.sol || []).map((x, i) => `Step ${i + 1}: ${x}`), q.alt || ''].filter(Boolean) }));
    [...(bank.easy || []).slice(0, row.cls >= 9 ? 1 : 3), ...(bank.medium || []).slice(0, row.cls >= 9 ? 1 : 3)].forEach(q => {
      const wrong = q.o.filter(x => x !== q.a);
      cards.push({ front: q.q, back: `Answer: ${q.a}`, points: [c.name ? `Idea used: ${c.name} (${c.form})` : 'Use the formula for this idea.', wrong.length ? `Common wrong answers: ${wrong.join(', ')}` : '', 'Check the units, and which quantity you are solving for.'].filter(Boolean) });
    });
  }
  if (!cards.length) cards.push({ front: `What is the main idea of ${row.chapter}?`, back: 'Write it in one line from your textbook.', points: ['Then check it with your teacher.', 'Try to give one example.'] });
  return { notes, cards: cards.slice(0, 16), hasBank: !!bank };
}

function setKit(t) { App.kitTab = t; renderBridge(); }

function kitPanel() {
  const k = kitData(), tab = App.kitTab || 'notes';
  const body = tab === 'notes'
    ? k.notes.map(n => `<div class="kit-note"><h4>${esc(n.h)}</h4><ul>${n.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')
    : deckHTML(k.cards);
  return `<div class="panel kit">
    <p class="eyebrow">Study kit</p>
    <h3>${esc(App.row.chapter)}</h3>
    <div class="view-toggle" role="tablist">
      <button type="button" class="vt-btn ${tab === 'notes' ? 'active' : ''}" aria-pressed="${tab === 'notes'}" onclick="setKit('notes')">📝 Notes</button>
      <button type="button" class="vt-btn ${tab === 'cards' ? 'active' : ''}" aria-pressed="${tab === 'cards'}" onclick="setKit('cards')">🃏 Flash cards (${k.cards.length})</button>
    </div>
    <div class="kit-body">${body}</div>
    <div class="actions">
      ${k.hasBank ? '<button class="btn btn-purple" type="button" onclick="openPractice()">Practise with a game</button>' : ''}
      <button class="btn" type="button" onclick="App.state=\'alert\';renderBridge()">← Back</button>
      <button class="btn" type="button" onclick="goHome()">Back to chapters</button>
    </div></div>`;
}

function kitButton() {
  return '<button class="btn btn-blue" type="button" onclick="App.kitTab=\'notes\';App.state=\'kit\';renderBridge()">📝 Notes &amp; flash cards</button>';
}

function renderBridge() {
  const row = App.row, j = App.journey, s = strandInfo(row.strand);
  $('bridge-head').innerHTML = `
    <button class="a11y-btn" type="button" onclick="goHome()">← Chapters</button>
    <div><span class="chip" style="background:${s.soft};color:${s.color}">${esc(row.board)} · Class ${row.cls} · ${esc(row.subject)}</span>
    <h2>${esc(row.chapter)}</h2></div>`;
  const body = $('bridge-body');
  let html = stepper();
  const st = App.state;

  if (st === 'alert') {
    if (!App.bridges.length) {
      html += `<div class="panel"><h3>This one starts fresh</h3><p class="lead">No earlier chapter in the ${esc(row.board)} syllabus shares an idea with ${esc(row.chapter)}, so there’s nothing to bridge from. Jump straight in with your textbook, or revise the basics with notes and flash cards first.</p>
        <div class="actions">${kitButton()}${nextChapter(row) ? `<button class="btn" type="button" onclick="openChapter('${nextChapter(row).id}')">Next: ${esc(nextChapter(row).chapter)} →</button>` : ''}<button class="btn" type="button" onclick="goHome()">Back to chapters</button></div></div>`;
    } else {
      const tt = translationTable();
      const tabs = [['hub', 'The bridge', bridgeHub(row, App.bridges)], ['xlate', 'Old → new', tt], ['map', 'Map', bridgeMap(row, App.bridges)], ['list', `Earlier chapters (${App.bridges.length})`, `<ul class="sources">${App.bridges.map(sourceLine).join('')}</ul>`]].filter(t => t[2]);
      html += `<div class="panel alert-card">
        <p class="eyebrow">Bridge alert</p>
        <h3>Remember? You already know this.</h3>
        <p class="lead">${esc(j ? j.lead : `This chapter reuses ideas you met earlier: ${App.bridges[0].shared.map(c => (BL_CONCEPTS[c] || {}).name || c).join(', ')}.`)}</p>
        <div class="actions top-actions">
          ${j ? `<button class="btn btn-green" type="button" onclick="startCheck()">Take the ${j.q3 ? 3 : 2}-question check →</button>
                 <button class="btn" type="button" onclick="playRefresh(null)">▶ Watch the refresher</button>
                 ${kitButton()}`
              : `<button class="btn btn-green" type="button" onclick="playRefresh(null)">▶ Watch the refresher</button>
                 ${kitButton()}
                 <button class="btn btn-purple" type="button" onclick="openPractice()">Practise with a game</button>
                 <button class="btn" type="button" onclick="markRemembered()">I remember this →</button>`}
        </div>
        ${bridgeSteps(row, App.bridges, j)}
        <div class="view-toggle btabs" role="tablist">${tabs.map((t, i) => `<button type="button" class="vt-btn ${i ? '' : 'active'}" data-tab="${t[0]}" onclick="showBridgeTab('${t[0]}')">${esc(t[1])}</button>`).join('')}</div>
        ${tabs.map((t, i) => `<div class="btab-panel ${i ? 'hidden' : ''}" data-panel="${t[0]}">${t[2]}</div>`).join('')}
      </div>`;
    }
  } else if (st === 'kit') {
    html += kitPanel();
  } else if (st === 'check' || st === 'retry' || st === 'retry2') {
    html += checkForm();
  } else if (st === 'ok' || st === 'newpart') {
    html += newPartPanel();
  } else if (st === 'diagnosis') {
    const d = App.diag, fix = j.fix[d.verdict];
    const why = d.misconception || fix.why.replace('{source}', sourceName());
    html += `<div class="panel diag-card c-${d.verdict}">
      <p class="eyebrow">Diagnosis</p>
      ${App.partial ? `<p class="muted small">You got ${App.partial} of ${App.total || 2} right. This is about the one that slipped.</p>` : ''}
      <h3>${esc(fix.h)}</h3>
      <p class="lead">${esc(why)}</p>
      <p class="badges"><span class="badge">${esc(CAUSE_LABEL[d.verdict])}</span><span class="badge soft">${esc(SOURCE_LABEL[d.source] || d.source)}</span></p>
      ${solutionBlock(d.qObj)}
      <div class="actions"><button class="btn btn-blue" type="button" onclick="playRefresh('${d.verdict}')">▶ Watch the quick refresher</button>
      <button class="btn" type="button" onclick="openPractice()">Skip to practice</button></div></div>`;
  } else if (st === 'retrymiss') {
    const d = App.diag, fix = j.fix[d.verdict];
    html += `<div class="panel diag-card c-${d.verdict}">
      <p class="eyebrow">Not quite yet</p>
      <h3>Close. Let’s take one more go.</h3>
      <p class="lead">${esc(d.misconception || fix.why.replace('{source}', sourceName()))}</p>
      ${fixSteps(fix)}
      <div class="actions"><button class="btn btn-green" type="button" onclick="startRetry2()">Try one more question →</button>
      <button class="btn" type="button" onclick="playRefresh('${d.verdict}', 'retry2')">▶ Watch the refresher again</button></div></div>`;
  } else if (st === 'hint') {
    const d = App.diag, fix = j.fix[d.verdict];
    const cards = buildFlashCards(j, fix, d.verdict);
    html += `<div class="panel hint-card">
      <p class="eyebrow">Flash-card hints</p>
      <h3>Flip each card, then try one last question</h3>
      ${solQ(d) ? `<details class="explain-more"><summary>See the worked solution to a question you missed</summary>${solutionBlock(solQ(d))}</details>` : ''}
      ${deckHTML(cards)}
      <div class="actions"><button class="btn btn-green" type="button" onclick="startRetry2()">Try one last question &rarr;</button>
      <button class="btn" type="button" onclick="playRefresh('${d.verdict}', 'retry2')">&#9654; Watch the refresher again</button></div></div>`;
  } else if (st === 'explain') {
    const d = App.diag, fix = j.fix[d.verdict];
    const concept = BL_CONCEPTS[BLEngine.primaryConcept(App.row)] || { name: App.row.chapter, idea: '' };
    const rows = BLEngine.translationRows(App.row, App.bridges, j).slice(0, 4);
    html += `<div class="panel explain-card">
      <p class="eyebrow">Full explanation</p>
      <h3>Here it is, step by step</h3>
      ${solQ(d) ? solutionBlock(solQ(d)) : d.qText ? `<div class="explain-note"><h4>The question that slipped</h4><p>${esc(d.qText)}</p><p><b>Answer: ${esc(d.right)}</b></p></div>` : ''}
      <div class="explain-note"><h4>${esc(fix.h)}</h4><p>${esc(fix.why.replace('{source}', sourceName()))}</p>
      <ol>${fix.steps.map(s => `<li>${esc(s.replace('{source}', sourceName()))}</li>`).join('')}</ol></div>
      <details class="explain-more"><summary>See the bridge as a picture</summary>${bridgeHub(App.row, App.bridges)}</details>
      ${rows.length ? `<div class="explain-note"><h4>The cross-subject link</h4><p>${esc(concept.name)}: ${esc(concept.idea)}</p>
      <table class="trans-table"><thead><tr><th></th><th>Maths form</th><th>Here</th></tr></thead><tbody>${rows.map(r => `<tr><td>${esc(r.label)}</td><td>${esc(r.from)}</td><td>${esc(r.to)}</td></tr>`).join('')}</tbody></table></div>` : ''}
      ${deeperBlock(App.row)}
      <p class="muted">Your teacher has been notified so they can follow up.</p>
      <div class="actions"><button class="btn btn-blue" type="button" onclick="playRefresh('${d.verdict}')">&#9654; Watch the refresher one more time</button>
      <button class="btn" type="button" onclick="goHome()">Back to chapters</button></div></div>`;
    BLDB.setProgress(currentUserProfile, App.row.id, 'stuck');
    BLDB.addNote(currentUserProfile, App.row.id, `${currentUserProfile.name} needed the full explanation for "${App.row.chapter}": ${CAUSE_LABEL[d.verdict].toLowerCase()}. Suggested first: ${sourceName()}.`);
    renderSyncPill();
  } else if (st === 'practice') {
    html += practicePanel('retry');
  } else if (st === 'plain') {
    html += practicePanel(App.done ? 'newpart' : 'remember');
  } else if (st === 'stuck') {
    const deeper = BLEngine.deeper(App.board, row);
    html += `<div class="panel stuck-card">
      <p class="eyebrow">One level deeper</p>
      <h3>Let’s go back one step further</h3>
      <p class="lead">${deeper.length ? 'This chapter builds on an idea from even earlier. Start here:' : 'Your teacher will pick the right earlier topic with you.'}</p>
      ${deeper.length ? `<ul class="sources">${deeper.map(d => sourceLine({ row: d.row, type: d.row.strand === row.strand ? 'vertical' : 'diagonal' })).join('')}</ul>` : ''}
      <p class="note">${currentUserProfile.isGuest ? 'Guests don’t have a teacher linked, so no note was sent.' : 'We sent your teacher a short note so they can help you with this.'}</p>
      ${guestNudge('Sign up with your class code so your teacher can help next time.')}
      <div class="actions">${deeper.length ? `<button class="btn btn-blue" type="button" onclick="openChapter('${deeper[0].row.id}')">Open ${esc(deeper[0].row.chapter)} →</button>` : ''}
      <button class="btn" type="button" onclick="goHome()">Back to chapters</button></div></div>`;
  }
  body.innerHTML = html;
  if (!$('view-bridge').classList.contains('hidden')) {
    if (App.lastState !== st) window.scrollTo({ top: 0, behavior: 'auto' });
    pushRoute('view-bridge');
    const h = body.querySelector('.panel h3, .panel legend');
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  }
  App.lastState = st;
}

function checkForm() {
  const j = App.journey;
  const keys = App.stage === 'q' ? ['q', 'q2', 'q3'].filter(k => j[k]) : [App.stage];
  const multi = keys.length > 1;
  const label = App.stage === 'q' ? 'Quick check' : App.stage === 'r2' ? 'Last try' : 'Retry';
  return `<form class="panel" id="check-form" onsubmit="submitCheck(event)" novalidate>
    <p class="eyebrow"><span id="q-label">${label}${multi ? ` · question 1 of ${keys.length}` : ' · 1 question'}</span></p>
    ${multi ? `<div class="q-progress" aria-hidden="true"><span id="q-bar" style="width:${100 / keys.length}%"></span></div>` : ''}
    ${keys.map((k, n) => `<fieldset class="q-block ${n ? 'hidden' : ''}" data-key="${k}" data-i="${n}"><legend>${esc(j[k].t)}</legend>
      <div class="options">${j[k].o.map((o, i) => `<label class="opt"><input type="radio" name="opt-${k}" value="${i}"><span>${esc(o[0])}</span></label>`).join('')}</div>
      <details class="working-box"><summary>Add your working for this question <span class="muted">(optional)</span></summary>
      <textarea class="working" rows="2" placeholder="e.g. a = 10 × 2 = 20"></textarea></details></fieldset>`).join('')}
    <p id="check-error" class="error" role="alert"></p>
    <div class="actions">
      <button class="btn hidden" type="button" id="q-back" onclick="qStep(-1)">← Back</button>
      ${multi ? '<button class="btn btn-green" type="button" id="q-next" onclick="qStep(1)">Next question →</button>' : ''}
      <button class="btn btn-green ${multi ? 'hidden' : ''}" type="submit" id="check-submit">Check my answer${multi ? 's' : ''}</button>
    </div>
  </form>`;
}

function qShow(i) {
  const blocks = Array.from(document.querySelectorAll('#check-form .q-block'));
  blocks.forEach((b, n) => b.classList.toggle('hidden', n !== i));
  const last = i === blocks.length - 1;
  $('q-back').classList.toggle('hidden', i === 0);
  const nx = $('q-next');
  if (nx) nx.classList.toggle('hidden', last);
  $('check-submit').classList.toggle('hidden', !last);
  const bar = $('q-bar');
  if (bar) bar.style.width = `${((i + 1) / blocks.length) * 100}%`;
  const lab = $('q-label');
  if (lab) lab.textContent = lab.textContent.replace(/question \d+ of \d+/, `question ${i + 1} of ${blocks.length}`);
  $('check-error').textContent = '';
}

function qStep(d) {
  const blocks = Array.from(document.querySelectorAll('#check-form .q-block'));
  const cur = blocks.findIndex(b => !b.classList.contains('hidden'));
  if (d > 0 && !blocks[cur].querySelector('input:checked')) {
    $('check-error').textContent = 'Pick an answer first.';
    return;
  }
  qShow(Math.max(0, Math.min(blocks.length - 1, cur + d)));
}

function newPartPanel() {
  const row = App.row, j = App.journey;
  const refreshed = !!App.firstDiag;
  const known = Array.from(new Set(App.bridges.flatMap(b => b.shared))).map(c => (BL_CONCEPTS[c] || {}).name || c);
  const fresh = j ? j.next : fallbackNext(row);
  const nxt = nextChapter(row);
  return `<div class="panel ok-card newpart">
    <p class="eyebrow">${App.selfMarked ? 'Marked as remembered' : refreshed ? 'Locked in after the refresh' : 'You already know this'}</p>
    <h3>Here’s what’s actually new in ${esc(row.chapter)}</h3>
    ${known.length ? `<p class="np-label">Already in your toolkit</p><div class="known">${known.map(k => `<span class="known-chip">✓ ${esc(k)}</span>`).join('')}</div>` : ''}
    <p class="np-label">Focus your time here</p>
    <ol class="np-list">${fresh.map(n => `<li>${esc(n)}</li>`).join('')}</ol>
    ${j && !refreshed && !App.selfMarked ? `<p class="muted">That’s about ${j.saved} minutes of relearning you can skip (our estimate).</p>` : ''}
    ${guestNudge('You’re a guest, so this progress won’t be saved.')}
    <div class="actions">
      ${nxt ? `<button class="btn btn-blue" type="button" onclick="openChapter('${nxt.id}')">Next: ${esc(nxt.chapter)} →</button>` : ''}
      <button class="btn btn-purple" type="button" onclick="openPractice()">Practise this chapter</button>
      ${kitButton()}
      <button class="btn" type="button" onclick="goHome()">Back to chapters</button>
    </div></div>`;
}

function fallbackNext(row) {
  const names = (row.concepts || []).map(c => (BL_CONCEPTS[c] || {}).name).filter(Boolean);
  return [
    row.f ? `The new notation in this chapter: ${row.f}` : `The key ideas of ${row.chapter}`,
    names.length ? `How ${names[0].toLowerCase()} is used in ${strandInfo(row.strand).name}` : 'The worked examples in your textbook',
    `The exercises at the end of ${row.chapter}`
  ];
}

function nextChapter(row) {
  const list = BLEngine.chapters(App.board, row.cls, row.strand);
  const i = list.findIndex(r => r.id === row.id);
  return i >= 0 ? list[i + 1] || null : null;
}

function sourceName() {
  const b = App.bridges[0];
  return b ? `Class ${b.row.cls} ${strandInfo(b.row.strand).name}, “${b.row.chapter}”` : 'an earlier class';
}

function practicePanel(mode) {
  const next = {
    retry: '<button class="btn btn-green" type="button" onclick="startRetry()">I’m ready. Try the retry →</button>',
    newpart: '<button class="btn" type="button" onclick="backToNewPart()">Done practising →</button>',
    remember: '<button class="btn" type="button" onclick="markRemembered()">I’m ready, start the chapter →</button>'
  }[mode];
  return `<div class="panel">
    <p class="eyebrow">Practise</p>
    <h3>Pick a quick game</h3>
    <p class="lead">Five questions on the same idea. Play as many rounds as you like.</p>
    <div class="game-picks">
      <button class="game-pick-card" type="button" onclick="launchGame('balloon')"><span>🎈</span><b>Balloon Pop</b><small class="muted">tap the right answer</small></button>
      <button class="game-pick-card" type="button" onclick="launchGame('feed')"><span>🐼</span><b>Feed the Panda</b><small class="muted">drag the right answer</small></button>
      <button class="game-pick-card" type="button" onclick="launchGame('climb')"><span>🏔️</span><b>Treasure Climb</b><small class="muted">climb one step per answer</small></button>
    </div>
    <div class="actions">${next}</div></div>`;
}

function buildFlashCards(j, fix, verdict) {
  const cid = j.concept || BLEngine.primaryConcept(App.row);
  const c = BL_CONCEPTS[cid] || {};
  const extra = [c.idea, ...['maths', 'physics', 'chemistry'].filter(st => asOf(cid, st)).slice(0, 2).map(st => `${strandInfo(st).name}: ${asOf(cid, st).f}. ${asOf(cid, st).ex}.`)].filter(Boolean);
  const cards = fix.steps.map((st, i) => ({ front: `Step ${i + 1}: ${i === 0 ? 'start here' : i === fix.steps.length - 1 ? 'finish' : 'next'}`, back: st.replace('{source}', sourceName()), points: i === 0 ? extra : [] }));
  (j.map || []).forEach(r => {
    if (r.length >= 3) cards.push({ front: r[0], back: `${r[1]}  →  ${r[2]}`, points: [`Before: ${r[1]}`, `Now: ${r[2]}`, 'Same idea, new symbols.'] });
  });
  return cards.slice(0, 7);
}

function startCheck() { App.stage = 'q'; App.state = 'check'; renderBridge(); }
function startRetry() { App.stage = 'r'; App.state = 'retry'; renderBridge(); }
function startRetry2() { App.stage = 'r2'; App.state = 'retry2'; renderBridge(); }
function backToNewPart() { App.state = 'newpart'; renderBridge(); }

async function submitCheck(ev) {
  ev.preventDefault();
  const j = App.journey;
  const blocks = Array.from(document.querySelectorAll('#check-form .q-block'));
  const picks = blocks.map(b => b.querySelector('input:checked'));
  if (picks.some(p => !p)) {
    qShow(picks.findIndex(p => !p));
    $('check-error').textContent = 'Pick an answer for this question first.';
    return;
  }
  const btn = $('check-submit');
  btn.disabled = true;
  btn.textContent = 'Checking…';
  const results = [];
  for (let i = 0; i < blocks.length; i++) {
    const key = blocks[i].dataset.key;
    const idx = Number(picks[i].value);
    const kind = j[key].o[idx][1];
    const wEl = blocks[i].querySelector('textarea');
    const w = kind !== 'ok' && wEl ? wEl.value : '';
    const d = await BLEngine.diagnose({ journey: j, journeyId: App.row.journey, stage: key, optionIndex: idx, working: w, chapterTitle: App.row.chapter });
    BLDB.recordAttempt(currentUserProfile, { journeyId: App.row.journey, chapterId: App.row.id, stage: key, answer: d.answer, working: w, cause: d.verdict, source: d.source, correct: d.verdict === 'ok' });
    d.qObj = j[key];
    d.qText = j[key].t;
    d.right = (j[key].o.find(o => o[1] === 'ok') || [''])[0];
    results.push(d);
  }
  const wrong = results.find(d => d.verdict !== 'ok');
  if (!wrong) {
    playCorrectSound();
    BLDB.setProgress(currentUserProfile, App.row.id, App.firstDiag ? 'refreshed' : 'skipped');
    App.done = true;
    App.state = 'newpart';
    renderBridge();
    const panel = document.querySelector('.ok-card');
    if (panel) fx.burst(panel, panel.clientWidth / 2, 60, 26);
    speak(App.firstDiag ? 'You got it. Now focus on the new part.' : 'You already know this. Skip ahead to the new part.');
    return;
  }
  playGentleTrySound();
  if (App.stage === 'r' && j.r2) {
    App.diag = wrong;
    App.state = 'hint';
    renderBridge();
    return;
  }
  if (App.stage === 'r2') {
    App.diag = wrong;
    App.state = 'explain';
    renderBridge();
    return;
  }
  if (App.stage === 'r') {
    BLDB.setProgress(currentUserProfile, App.row.id, 'stuck');
    BLDB.addNote(currentUserProfile, App.row.id, `${currentUserProfile.name} is still stuck on “${App.row.chapter}” after a refresh and retries: ${CAUSE_LABEL[wrong.verdict].toLowerCase()}. Suggested first: ${sourceName()}.`);
    App.state = 'stuck';
    renderBridge();
    renderSyncPill();
    return;
  }
  App.diag = wrong;
  App.firstDiag = wrong;
  App.partial = results.filter(d => d.verdict === 'ok').length;
  App.total = results.length;
  App.state = 'diagnosis';
  renderBridge();
  speak(j.fix[wrong.verdict].h);
}

function shuffled(list) {
  return list.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(p => p[1]);
}

function boardCallout(row, cid) {
  const other = row.board === 'CBSE' ? 'ICSE' : 'CBSE';
  const peer = BLEngine.chapters(other, null, null)
    .filter(r => (r.concepts || []).includes(cid) && r.strand === row.strand && Math.abs(r.cls - row.cls) <= 1)
    .sort((x, y) => Math.abs(x.cls - row.cls) - Math.abs(y.cls - row.cls))[0];
  const rows = [[row.board, `Class ${row.cls} · ${row.chapter}`]];
  if (peer) rows.push([other, `Class ${peer.cls} · ${peer.chapter}`]);
  const say = peer
    ? `In ${row.board} this is in Class ${row.cls}. ${other} teaches the same idea in Class ${peer.cls}, under ${peer.chapter}.`
    : `In ${row.board} this idea sits in Class ${row.cls}, in ${row.chapter}.`;
  return { rows, say };
}

function stageSplit(vis) {
  const ci = vis.findIndex((a, i) => i > 0 && a.do === 'clear');
  const mid = ci > 0 ? ci : Math.max(1, Math.floor(vis.length / 2));
  return [{ do: 'stage', n: 1 }, ...vis.slice(0, mid), { do: 'stage', n: 2 }, ...vis.slice(mid)];
}

function generatedLesson(row, bridges) {
  const lead = bridges[0];
  const cid = (lead && lead.shared[0]) || BLEngine.primaryConcept(row);
  const concept = BL_CONCEPTS[cid];
  if (!concept) return [];
  const sources = bridges.filter(b => b.shared.includes(cid)).slice(0, 3);
  const mine = strandInfo(row.strand);
  const tagOf = r => `Class ${r.cls} · ${strandInfo(r.strand).name}`;
  const bank = BL_BANKS[concept.bank];
  const out = [];
  const pickQ = list => list[Math.floor(Math.random() * list.length)];

  out.push({ do: 'stage', n: 1 });
  let warm = null;
  if (sources.length) {
    const first = sources[0].row;
    out.push({ do: 'say', text: `First, what you already know. In Class ${first.cls} ${strandInfo(first.strand).name}, ${first.chapter} used ${concept.name.toLowerCase()}. ${concept.idea}` });
  } else {
    out.push({ do: 'say', text: `First, the idea you need: ${concept.name}. ${concept.idea}` });
  }
  if (bank && bank.easy && bank.easy.length) {
    warm = pickQ(bank.easy);
    out.push({ do: 'say', text: 'Quick warm-up.' });
    out.push({ do: 'ask', q: warm.q, options: shuffled(warm.o), correct: warm.a });
  }

  out.push({ do: 'stage', n: 2 });
  if (sources.length) {
    out.push({
      do: 'bridge',
      concept: { name: concept.name, form: concept.form },
      sources: sources.map(b => ({ tag: tagOf(b.row), title: b.row.chapter, color: strandInfo(b.row.strand).color })),
      target: { tag: `Now · ${tagOf(row)}`, title: row.chapter, color: mine.color }
    });
    out.push({ do: 'say', text: `Here is the bridge. ${sources.length > 1 ? 'These chapters all share' : 'Both chapters share'} one idea, ${concept.name.toLowerCase()}. ${row.chapter} is that same idea, wearing new clothes.` });
    const right = sources[0].row;
    const mineConcepts = new Set(row.concepts || []);
    const pool = BLEngine.chapters(App.board, null, null).filter(r =>
      r.id !== right.id && r.id !== row.id && r.cls <= row.cls && !(r.concepts || []).some(c => mineConcepts.has(c)));
    const decoys = shuffled(pool).slice(0, 2).map(r => r.chapter);
    if (decoys.length === 2) {
      out.push({ do: 'clear' });
      out.push({ do: 'ask', q: `Which earlier chapter uses ${concept.name.toLowerCase()}?`, options: shuffled([right.chapter, ...decoys]), correct: right.chapter });
    }
  } else {
    out.push({ do: 'say', text: `${row.chapter} builds directly on ${concept.name.toLowerCase()}.` });
  }

  out.push({ do: 'stage', n: 3 });
  out.push({ do: 'clear' });
  const steps = [concept.idea, `The shape to remember: ${concept.form}`, `In ${row.chapter} it comes back with new names. The shape stays the same.`];
  out.push({ do: 'eq', steps });
  const callout = boardCallout(row, cid);
  out.push({ do: 'clear' });
  out.push({ do: 'table', x: 120, y: 170, rows: callout.rows });
  out.push({ do: 'say', text: callout.say });
  if (bank) {
    const used = new Set(warm ? [warm.q] : []);
    const pool = (row.cls >= 9 ? levelPool(concept.bank, bank, row.cls, row, App.bridges) : [...shuffled(bank.medium || []), ...shuffled(bank.hard || []), ...shuffled(bank.easy || [])]).filter(q => !used.has(q.q));
    pool.slice(0, (bank.hard || []).length ? 3 : 2).forEach(item => out.push({ do: 'ask', q: item.q, options: shuffled(item.o), correct: item.a }));
  }
  return out;
}

function buildRefresh(row, journey, cause) {
  const lesson = BLEngine.lessonFor(row, journey);
  const concept = BL_CONCEPTS[BLEngine.primaryConcept(row)] || { name: row.chapter, idea: '' };
  const fix = journey && cause ? journey.fix[cause] : null;
  const actions = [{ do: 'title', text: lesson ? lesson.title : concept.name, sub: fix ? fix.h : `Refresher for ${row.chapter}` }];
  if (lesson || fix) actions.push({ do: 'say', text: fix ? fix.h : `Let’s refresh ${concept.name}. ${concept.idea}` });
  if (lesson) actions.push(...stageSplit(lesson.visual));
  else actions.push(...generatedLesson(row, App.bridges || []));
  if (lesson) {
    actions.push({ do: 'stage', n: 3 });
    if (fix) {
      actions.push({ do: 'clear' });
      actions.push({ do: 'eq', steps: fix.steps.map(s => s.replace('{source}', sourceName())) });
    }
    const callout = boardCallout(row, (App.bridges[0] && App.bridges[0].shared[0]) || BLEngine.primaryConcept(row));
    actions.push({ do: 'clear' });
    actions.push({ do: 'table', x: 120, y: 170, rows: callout.rows });
    actions.push({ do: 'say', text: callout.say });
    if (lesson.ask) actions.push({ do: 'ask', ...lesson.ask });
  }
  actions.push({ do: 'cheer' });
  actions.push({ do: 'say', text: journey ? 'Nice. Now a quick game, then the retry question.' : 'Nice. Try a quick game to practise.' });
  return { title: lesson ? lesson.title : concept.name, actions };
}

function playRefresh(cause, after) {
  const spec = buildRefresh(App.row, App.journey, cause);
  spec.onDone = () => {
    if (after === 'retry2') { App.stage = 'r2'; App.state = 'retry2'; }
    else if (App.journey && cause) App.state = 'practice';
    else if (App.journey) App.state = App.done ? 'newpart' : 'alert';
    else App.state = App.done ? 'newpart' : 'plain';
    renderBridge();
    switchView('view-bridge');
  };
  $('lesson-back').onclick = spec.onDone;
  $('lesson-title').textContent = spec.title;
  App.lessonActive = true;
  switchView('view-lesson');
  setTimeout(() => BLLesson.play(spec), 60);
}

function openPractice() {
  App.state = App.journey && App.firstDiag && !App.done ? 'practice' : 'plain';
  renderBridge();
}

function launchGame(type) {
  const bank = BLEngine.bankFor(App.row, App.journey) || window.BL_BANKS['direct-proportion'];
  window.BL_GAME_POOL = bank;
  window.BLGameHooks = {
    onStar: () => {},
    onFinish: () => {},
    onExit: () => { renderBridge(); switchView('view-bridge'); }
  };
  startMiniGame(type);
}

function markRemembered() {
  BLDB.setProgress(currentUserProfile, App.row.id, 'remembered');
  App.done = true;
  App.selfMarked = true;
  App.state = 'newpart';
  renderBridge();
}

function memberName(member, board) { return (member.names && member.names[board]) || member.chapter; }

function findClusterRow(member, cls, board) {
  board = board || App.board;
  const name = memberName(member, board).toLowerCase();
  const rows = BLEngine.chapters(board, null, member.strand);
  return rows.find(r => r.chapter.toLowerCase() === name && r.cls === cls)
    || rows.find(r => r.chapter.toLowerCase() === name && Math.abs(r.cls - cls) <= 1)
    || null;
}

function openCluster(id) {
  App.cluster = id;
  App.clusterResult = null;
  App.clusterView = 'hub';
  renderCluster();
  switchView('view-cluster');
}

const CLUSTER_VIEWS = [['hub', 'One idea'], ['compare', 'Side by side'], ['boards', 'CBSE vs ICSE']];

function setClusterView(v) { App.clusterView = v; renderCluster(); }

function clusterHub(c, members, progress) {
  const n = members.length;
  const xs = n === 3 ? [150, 450, 750] : n === 2 ? [225, 675] : [450];
  return `<div class="cluster-hub">
      <div class="hub-core"><span class="k">Central concept · ${esc(c.title)}</span><span class="f">${esc(c.core)}</span><span class="s">${esc(c.idea)}</span></div>
      <svg class="hub-lines" viewBox="0 0 900 90" preserveAspectRatio="none" aria-hidden="true">
        ${members.map((m, i) => `<path d="M450 0 C450 50 ${xs[i]} 40 ${xs[i]} 90" stroke="${strandInfo(m.strand).color}" />`).join('')}
      </svg>
      <div class="hub-members" style="--cols:${n}">${members.map(m => {
        const s = strandInfo(m.strand);
        const covered = m.row && progress[m.row.id];
        return `<div class="hub-card" style="--c:${s.color}">
          <span class="k">${esc(s.name)} · ${esc(memberName(m, App.board))}</span>
          <span class="f">${esc(m.formula)}</span>
          <span class="t">k is ${esc(m.k)}</span>
          <span class="ex">${esc(m.example)}</span>
          <span class="new">Still new here: ${esc(m.new)}</span>
          ${covered ? '<span class="status s-cluster">✓ Covered</span>' : ''}
        </div>`;
      }).join('')}</div>
    </div>`;
}

function clusterCompare(c, members) {
  const line = (label, f) => `<tr><th scope="row">${label}</th>${members.map(m => `<td>${f(m)}</td>`).join('')}</tr>`;
  return `<div class="table-wrap"><table class="cmp-table">
    <thead><tr><th></th>${members.map(m => `<th style="--c:${strandInfo(m.strand).color}"><span class="dot" style="background:${strandInfo(m.strand).color}"></span>${esc(strandInfo(m.strand).name)}</th>`).join('')}</tr></thead>
    <tbody>
      ${line('Chapter', m => `${esc(memberName(m, App.board))}${m.row ? ` <span class="muted">· Class ${m.row.cls}</span>` : ''}`)}
      ${line('The same idea', m => `<b class="mono">${esc(m.formula)}</b>`)}
      ${line('The constant k', m => esc(m.k))}
      ${line('Worked example', m => esc(m.example))}
      ${line('Still new here', m => esc(m.new))}
    </tbody></table></div>
    <p class="muted small">Core idea in all three: <b>${esc(c.core)}</b>. ${esc(c.idea)}</p>`;
}

function clusterBoards(c) {
  return `<div class="board-cmp">${c.members.map(m => {
    const s = strandInfo(m.strand);
    const cell = board => {
      const r = findClusterRow(m, c.cls, board);
      return `<div class="bc-cell"><span class="bc-board">${board}</span>${r
        ? `<span class="bc-ch">${esc(r.chapter)}</span><span class="muted small">Class ${r.cls} · ${esc(r.subject)}${r.area ? ` · ${esc(r.area)}` : ''}</span>`
        : '<span class="muted">Not a separate chapter in this board</span>'}</div>`;
    };
    return `<div class="bc-row" style="--c:${s.color}"><span class="bc-strand"><span class="dot" style="background:${s.color}"></span>${esc(s.name)}</span>${cell('CBSE')}${cell('ICSE')}</div>`;
  }).join('')}</div>
  <p class="muted small">The same idea, as each board words it. Chapter names and the class it appears in can differ.</p>`;
}

function renderCluster() {
  const c = BL_CLUSTERS[App.cluster];
  const view = App.clusterView || 'hub';
  const progress = BLDB.getProgress(currentUserProfile);
  const body = $('cluster-body');
  const members = c.members.map(m => ({ ...m, row: findClusterRow(m, c.cls) }));
  $('cluster-tabs').innerHTML = CLUSTER_VIEWS.map(([k, label]) => `<button type="button" role="tab" class="vt-btn ${view === k ? 'active' : ''}" aria-selected="${view === k}" onclick="setClusterView('${k}')">${label}</button>`).join('');
  const main = view === 'compare' ? clusterCompare(c, members) : view === 'boards' ? clusterBoards(c) : clusterHub(c, members, progress);
  body.innerHTML = `
    ${main}
    <div class="actions"><button class="btn btn-blue" type="button" onclick="playCluster()">▶ Watch the cluster lesson</button></div>
    <form class="panel" onsubmit="submitCluster(event)">
      <p class="eyebrow">Mixed check · one question per subject</p>
      ${c.checks.map((q, qi) => `<fieldset class="mixed"><legend><span class="dot" style="background:${strandInfo(q.strand).color}"></span>${esc(strandInfo(q.strand).name)}: ${esc(q.t)}</legend>
        <div class="options">${q.o.map((o, i) => `<label class="opt"><input type="radio" name="mq${qi}" value="${i}" required><span>${esc(o[0])}</span></label>`).join('')}</div></fieldset>`).join('')}
      <div class="actions"><button class="btn btn-green" type="submit">Check all ${c.checks.length}</button></div>
    </form>
    <div id="cluster-result">${App.clusterResult || ''}</div>`;
}

function clusterLesson(c) {
  const lesson = c.lesson && BL_LESSONS[c.lesson];
  if (lesson) return { title: lesson.title, visual: lesson.visual, ask: lesson.ask };
  const colors = m => strandInfo(m.strand).color;
  return {
    title: c.title,
    visual: [
      { do: 'say', text: `${c.idea} It shows up in every one of these subjects.` },
      { do: 'hub', core: c.core, members: c.members.map(m => ({ label: strandInfo(m.strand).name, formula: m.formula, note: `k is ${m.k}`, color: colors(m) })) },
      { do: 'say', text: c.members.map(m => `${strandInfo(m.strand).name}: ${m.example}.`).join(' ') }
    ],
    ask: { q: `Which idea is shared by ${c.members.map(m => strandInfo(m.strand).name).join(', ')}?`, options: shuffled([c.title, 'Memorising formulas', 'Drawing diagrams']), correct: c.title }
  };
}

function playCluster() {
  const c = BL_CLUSTERS[App.cluster];
  const lesson = clusterLesson(c);
  const spec = {
    title: lesson.title,
    actions: [{ do: 'title', text: lesson.title, sub: `${c.title}: ${c.core}` }, ...stageSplit(lesson.visual), { do: 'stage', n: 3 }, ...(lesson.ask ? [{ do: 'ask', ...lesson.ask }] : []), { do: 'cheer' }, { do: 'say', text: 'Now try the mixed check: one question per subject.' }],
    onDone: () => { renderCluster(); switchView('view-cluster'); }
  };
  $('lesson-back').onclick = spec.onDone;
  $('lesson-title').textContent = spec.title;
  App.lessonActive = true;
  switchView('view-lesson');
  setTimeout(() => BLLesson.play(spec), 60);
}

function submitCluster(ev) {
  ev.preventDefault();
  const c = BL_CLUSTERS[App.cluster];
  const results = c.checks.map((q, qi) => {
    const v = document.querySelector(`input[name="mq${qi}"]:checked`);
    const kind = v ? q.o[Number(v.value)][1] : 'gone';
    return { strand: q.strand, kind };
  });
  results.forEach((r, i) => {
    const member = c.members.find(m => m.strand === r.strand) || c.members[i];
    const row = findClusterRow(member, c.cls);
    if (r.kind === 'ok' && row) BLDB.setProgress(currentUserProfile, row.id, 'cluster');
    BLDB.recordAttempt(currentUserProfile, { journeyId: `cluster:${App.cluster}`, chapterId: row ? row.id : null, stage: 'cluster', cause: r.kind, source: 'rules', correct: r.kind === 'ok' });
  });
  const allOk = results.every(r => r.kind === 'ok');
  App.clusterResult = `<div class="panel ${allOk ? 'ok-card' : 'diag-card'}">
    <h3>${allOk ? 'One idea, three subjects. Done.' : 'Here is where the transfer slipped'}</h3>
    <ul class="results">${results.map(r => `<li><span class="dot" style="background:${strandInfo(r.strand).color}"></span><b>${esc(strandInfo(r.strand).name)}</b>: ${r.kind === 'ok' ? '✓ transferred' : esc(CAUSE_LABEL[r.kind])}</li>`).join('')}</ul>
    ${allOk ? '' : '<p class="lead">Open that subject’s chapter from the home screen for a focused refresh.</p>'}
  </div>`;
  if (allOk) playJingleSound(); else playGentleTrySound();
  renderCluster();
  const res = $('cluster-result');
  if (res) res.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

async function openTeacher(code) {
  switchView('view-teacher');
  const p = currentUserProfile;
  const classCode = (code || $('teacher-code').value || p.classCode || '').toUpperCase();
  $('teacher-code').value = classCode;
  $('teacher-body').innerHTML = '<p class="muted">Loading class…</p>';
  if (!classCode) { $('teacher-body').innerHTML = '<p>Enter your class code to see your students.</p>'; return; }
  const data = await BLDB.getClassData(classCode);
  App.teacherData = data;
  const rowsFor = id => data.attempts.filter(a => a.student_id === id);
  const progFor = id => data.progress.filter(x => x.student_id === id);
  const causeCount = { ok: 0, maths: 0, idea: 0, gone: 0 };
  data.attempts.forEach(a => { if (causeCount[a.cause] != null) causeCount[a.cause]++; });
  const total = Math.max(1, data.attempts.length);
  const stuckTally = {};
  data.progress.filter(x => x.status === 'stuck').forEach(x => { stuckTally[x.chapter_id] = (stuckTally[x.chapter_id] || 0) + 1; });
  data.attempts.filter(a => a.cause === 'gone').forEach(a => { if (a.chapter_id) stuckTally[a.chapter_id] = (stuckTally[a.chapter_id] || 0) + 1; });
  const topId = Object.entries(stuckTally).sort((a, b) => b[1] - a[1])[0];
  const findRow = id => BLEngine.boards().map(b => BLEngine.chapter(b, id)).find(Boolean);
  let rec = 'No one is stuck yet.';
  if (topId) {
    const r = findRow(topId[0]);
    if (r) {
      const br = BLEngine.findBridges(r.board, r, 1)[0];
      rec = `Most help needed on <b>${esc(r.chapter)}</b>. Before that lesson, recap <b>${br ? `Class ${br.row.cls} ${esc(br.row.chapter)}` : 'the earlier topic'}</b>.`;
    }
  }
  $('teacher-body').innerHTML = `
    <div class="t-summary">
      <span class="stat"><b>${data.students.length}</b> students</span>
      <span class="stat"><b>${data.attempts.length}</b> checks taken</span>
      <span class="stat"><b>${data.progress.filter(x => x.status === 'stuck').length}</b> stuck</span>
      <span class="stat muted">${data.source === 'supabase' ? 'Live from server' : 'From this device'}</span>
    </div>
    <div class="panel"><p class="eyebrow">Before your next class</p><p class="lead">${rec}</p></div>
    <div class="panel"><p class="eyebrow">Why answers went wrong</p>
      ${['maths', 'idea', 'gone', 'ok'].map(k => `<div class="bar-row"><span class="bl">${esc(CAUSE_LABEL[k])}</span><span class="bar"><span class="fill f-${k}" style="width:${Math.round((causeCount[k] / total) * 100)}%"></span></span><span class="bn">${causeCount[k]}</span></div>`).join('')}
    </div>
    <div class="panel"><p class="eyebrow">Students</p>
      <div class="table-wrap"><table class="t-table"><thead><tr><th>Student</th><th>Checks</th><th>Skipped</th><th>Refreshed</th><th>Stuck</th><th>Last cause</th></tr></thead><tbody>
      ${data.students.map(s => {
        const at = rowsFor(s.uid), pr = progFor(s.uid);
        const last = at.slice().sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)))[0];
        const c = st => pr.filter(x => x.status === st).length;
        return `<tr><td>${esc(s.avatar || '')} ${esc(s.name)}</td><td>${at.length}</td><td>${c('skipped') + c('cluster') + c('remembered')}</td><td>${c('refreshed')}</td><td>${c('stuck')}</td><td>${last ? esc(CAUSE_LABEL[last.cause] || last.cause) : '—'}</td></tr>`;
      }).join('') || '<tr><td colspan="6">No students have joined this class code yet.</td></tr>'}
      </tbody></table></div>
      <div class="actions"><button class="btn" type="button" onclick="exportCSV()">↓ Export CSV</button></div>
    </div>
    <div class="panel"><p class="eyebrow">Notes from BridgeLearn</p>
      ${data.notes.length ? `<ul class="notes">${data.notes.slice().reverse().map(n => `<li><span class="muted">${esc(new Date(n.created_at).toLocaleString())}</span> ${esc(n.text)}</li>`).join('')}</ul>` : '<p class="muted">No notes yet.</p>'}
    </div>`;
}

function exportCSV() {
  const d = App.teacherData;
  if (!d) return;
  const name = id => (d.students.find(s => s.uid === id) || {}).name || id;
  const lines = [['student', 'chapter', 'stage', 'cause', 'source', 'correct', 'time']];
  d.attempts.forEach(a => lines.push([name(a.student_id), a.chapter_id || '', a.stage, a.cause, a.source, a.correct, a.created_at]));
  const csv = lines.map(l => l.map(v => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`).join(',')).join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  a.download = `bridgelearn-${$('teacher-code').value || 'class'}.csv`;
  a.click();
}

const ACCESS_KEY = 'bridgelearn_access_v2';
const access = Object.assign({ scale: 1, audio: true, voice: false, contrast: false, voiceName: '' }, (() => { try { return JSON.parse(localStorage.getItem(ACCESS_KEY) || '{}'); } catch (e) { return {}; } })());
const ttsSupported = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

function setSwitch(id, on) {
  const b = $(id);
  if (!b) return;
  b.setAttribute('aria-checked', String(!!on));
  b.classList.toggle('on', !!on);
  b.querySelector('.sw-state').textContent = on ? 'ON' : 'OFF';
}

function renderVoiceSelect() {
  const sel = $('acc-voice-select');
  if (!sel) return;
  const list = typeof getVoiceList === 'function' ? getVoiceList() : [];
  sel.innerHTML = '';
  if (!list.length) {
    sel.add(new Option(ttsSupported ? 'Default voice' : 'Not available', ''));
    sel.disabled = true;
    return;
  }
  list.forEach(v => sel.add(new Option(`${v.name} (${v.lang})`, v.name)));
  sel.value = typeof currentVoiceName === 'function' ? currentVoiceName() : list[0].name;
  sel.disabled = !ttsSupported;
}

function applyAccess() {
  document.documentElement.style.setProperty('--text-scale', access.scale);
  document.body.classList.toggle('high-contrast', access.contrast);
  isAudioOn = access.audio;
  isVoiceOn = access.voice && ttsSupported;
  if (!isVoiceOn) stopSpeech();
  setSwitch('acc-audio', access.audio);
  setSwitch('acc-voice', isVoiceOn);
  setSwitch('acc-contrast', access.contrast);
  $('acc-voice').disabled = !ttsSupported;
  $('acc-tts-note').classList.toggle('hidden', ttsSupported);
  document.querySelectorAll('.seg-btn').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.scale) === Number(access.scale))));
  const lv = $('lesson-voice');
  lv.classList.toggle('hidden', !ttsSupported);
  lv.textContent = isVoiceOn ? '🔊 Read aloud on' : '🔈 Read aloud off';
  lv.setAttribute('aria-pressed', String(isVoiceOn));
  try { localStorage.setItem(ACCESS_KEY, JSON.stringify(access)); } catch (e) {}
}

function accessAction(kind, value) {
  if (kind === 'scale') access.scale = value;
  if (kind === 'audio') access.audio = !access.audio;
  if (kind === 'voice-toggle') {
    if (!ttsSupported) { toast('Read aloud is not available in this browser.'); return; }
    access.voice = !access.voice;
  }
  if (kind === 'contrast') access.contrast = !access.contrast;
  if (kind === 'voice-pick') {
    access.voiceName = value;
    if (typeof setVoiceByName === 'function' && setVoiceByName(value)) speak('This is the new narrator voice.', null, true);
  }
  applyAccess();
}

function toggleLessonFullscreen() {
  const wrap = $('lesson-wrap');
  if (document.fullscreenElement) { document.exitFullscreen().catch(() => {}); return; }
  if (!wrap.requestFullscreen) { toast('Full screen is not supported on this browser.'); return; }
  wrap.requestFullscreen().then(() => {
    if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {});
  }).catch(() => toast('Full screen was blocked by the browser.'));
}

document.addEventListener('fullscreenchange', () => {
  const on = !!document.fullscreenElement;
  const b = $('lesson-full');
  if (b) b.textContent = on ? '✕ Exit full screen' : '⛶ Full screen';
  setTimeout(() => BLLesson.resize(), 60);
});

function setPopover(popId, btnId, open) {
  const pop = $(popId), btn = $(btnId);
  if (!pop || !btn) return;
  pop.classList.toggle('hidden', !open);
  btn.setAttribute('aria-expanded', String(open));
}

function closePopovers(returnFocusTo) {
  setPopover('access-panel', 'btn-access', false);
  setPopover('sync-tip', 'sync-info', false);
  if (returnFocusTo && $(returnFocusTo)) $(returnFocusTo).focus();
}

function toggleAccess(ev) {
  if (ev) ev.stopPropagation();
  const open = $('access-panel').classList.contains('hidden');
  closePopovers();
  setPopover('access-panel', 'btn-access', open);
  if (open) { const first = $('access-panel').querySelector('button, select'); if (first) first.focus({ preventScroll: true }); }
}

function toggleSyncTip(ev) {
  if (ev) ev.stopPropagation();
  const open = $('sync-tip').classList.contains('hidden');
  closePopovers();
  setPopover('sync-tip', 'sync-info', open);
}

document.addEventListener('click', e => {
  if (!e.target.closest('.settings-wrap') && !e.target.closest('.store-wrap')) closePopovers();
});

document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const accessOpen = !$('access-panel').classList.contains('hidden');
  const tipOpen = !$('sync-tip').classList.contains('hidden');
  if (accessOpen || tipOpen) closePopovers(accessOpen ? 'btn-access' : 'sync-info');
});

window.addEventListener('bl-voices', () => {
  if (access.voiceName && typeof setVoiceByName === 'function') setVoiceByName(access.voiceName);
  renderVoiceSelect();
});

function loadSupabase() {
  const cfg = window.BL_CONFIG || {};
  if (!cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY || navigator.onLine === false) return Promise.resolve();
  return new Promise(resolve => {
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
    s.onload = resolve;
    s.onerror = resolve;
    document.head.appendChild(s);
    setTimeout(resolve, 6000);
  });
}

async function boot() {
  applyAccess();
  initVoices();
  renderVoiceSelect();
  BLLesson.init();
  await loadSupabase();
  await BLDB.init();
  BLDB.onStatus(renderSyncPill);
  const restored = BLDB.restore();
  const saved = history.state || routeFromHash();
  if (restored) {
    currentUserProfile = restored;
    App.board = BLEngine.boards().includes(restored.board) ? restored.board : BLEngine.boards()[0];
    App.cls = Number(restored.cls) || 11;
    renderHeader();
    applyRoute(saved);
  } else {
    renderHeader();
    applyRoute(saved && saved.v === 'view-auth' ? saved : null);
  }
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}

document.addEventListener('DOMContentLoaded', boot);
