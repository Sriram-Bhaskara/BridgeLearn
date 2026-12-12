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
  if (k === 'chapter' && id) { const row = decodeURIComponent(id); return { v: 'view-bridge', row, board: 'CBSE', st: 'alert', stage: 'q' }; }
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
    App.board = 'CBSE';
    if (r && r.v === 'view-watch') { openWatch(r.watch); return; }
    if (r && r.v === 'view-cluster' && r.cluster && BL_CLUSTERS[r.cluster]) {
      App.cluster = r.cluster; App.clusterResult = null; renderCluster(); switchView('view-cluster'); return;
    }
    if (r && (r.v === 'view-bridge' || TRANSIENT.has(r.v)) && r.row && currentUserProfile.role !== 'teacher') {
      const row = BLEngine.chapter(App.board, r.row);
      if (row) {
        if (!App.row || App.row.id !== row.id) setChapter(row);
        let st = r.st || 'alert';
        if (!['alert', 'check', 'retry', 'newpart', 'ok', 'explain', 'plain'].includes(st)) st = 'alert';
        if (st === 'explain' && !App.diag) st = 'alert';
        if (!App.journey && ['check', 'retry', 'explain'].includes(st)) st = 'alert';
        App.state = st;
        App.stage = st === 'retry' ? 'r' : 'q';
        App.explained = App.explained || {};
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
  const csel = $('nav-class');
  if (!csel) return;
  if (!csel.options.length) for (let c = 1; c <= 12; c++) csel.add(new Option(`Class ${c}`, c));
  csel.value = String(App.cls);
}

function navSwitch(kind, v) {
  changeClass(v);
  goHome();
}

function renderHeader() {
  const p = currentUserProfile;
  $('nav-out').classList.toggle('hidden', !!p);
  $('nav-in').classList.toggle('hidden', !p);
  $('btn-logout').classList.toggle('hidden', !p);
  if (p) {
    const teacher = p.role === 'teacher';
    $('user-pill').textContent = `${p.avatar || '😎'} ${p.isGuest ? 'Guest' : p.name} · ${teacher ? `Teacher · ${p.classCode || ''}` : `CBSE · Class ${p.cls}`}`;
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
  if (!$('auth-class').options.length) {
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
        board: 'CBSE',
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
  startSession({ uid: 'guest', name: 'Guest', role: 'student', board: 'CBSE', cls: window.BL_CONFIG.DEFAULT_CLASS || 11, avatar: '👀', isGuest: true });
  BLKinetic.login();
}

function startSession(profile) {
  if (profile.board !== 'CBSE') profile = profile.isGuest ? { ...profile, board: 'CBSE' } : BLDB.updateProfile(profile, { board: 'CBSE' });
  currentUserProfile = profile;
  App.board = 'CBSE';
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
  else if (cls <= 10) tabs.push(make('science', 'Science', ['physics', 'chemistry'], strandInfo('science')));
  else tabs.push(make('physics', 'Physics', ['physics'], strandInfo('physics')), make('chemistry', 'Chemistry', ['chemistry'], strandInfo('chemistry')));
  return tabs.filter(t => t.rows.length);
}

function statusLabel(st) {
  return { skipped: 'Skipped ahead', refreshed: 'Refreshed', stuck: 'Teacher notified', cluster: 'Covered in cluster', remembered: 'Remembered' }[st] || st;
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
  const fix = { ...j.fix, maths: { ...j.fix.maths, why: 'Your idea is right. A step in the working slipped. The worked steps show exactly where.' } };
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
  const n = q.sol.length;
  return `<div class="solve sv" data-at="1" data-n="${n}">
    <h4>How to solve it</h4>
    <p class="solve-q">${esc(q.t)}</p>
    ${l ? `<p class="solve-link sv-link" style="--c:${TYPE_COLOR[l.type] || '#888'}"><span class="sl-t"><b>${esc(TYPE_NAME[l.type] || '')} bridge</b> · ${esc(l.from)}</span><span>${esc(l.text)}</span></p>` : ''}
    <div class="sv-head"><p class="solve-h">Using the bridge · step <b class="sv-now">1</b> of ${n}</p><div class="sv-bar" aria-hidden="true"><span style="width:${100 / n}%"></span></div></div>
    <ol class="sv-steps" aria-live="polite">${q.sol.map((x, i) => `<li class="sv-step ${i ? 'sv-wait' : 'sv-cur'}"><span class="sv-n" aria-hidden="true">${i + 1}</span><span class="sv-t">${esc(x)}</span><span class="sv-ph">What comes next? Think first, then tap <b>Next step</b>.</span></li>`).join('')}</ol>
    <div class="sv-ans"><button type="button" class="sv-peek" onclick="svAnswer(this)">🔒 The answer is hidden. Try it yourself, then tap to check.</button><p class="solve-a">✓ Answer: <b>${esc(right)}</b></p></div>
    <div class="actions sv-nav">
      <button type="button" class="btn sv-back" onclick="svStep(this, -1)" disabled>← Back</button>
      <button type="button" class="btn btn-green sv-next" onclick="svStep(this, 1)">${n > 1 ? 'Next step →' : 'Show the answer'}</button>
      <button type="button" class="btn sv-all" onclick="svAll(this)">Show all steps</button>
    </div>
    ${q.alt ? `<details class="sv-alt"><summary>Or solve it without the bridge</summary><p class="solve-alt">${esc(altText(q.alt))}</p></details>` : ''}
  </div>`;
}

function svPaint(box, end) {
  const n = Number(box.dataset.n), at = Number(box.dataset.at);
  box.querySelectorAll('.sv-step').forEach((li, i) => {
    li.classList.toggle('sv-wait', i >= at);
    li.classList.toggle('sv-done', i < at - 1);
    li.classList.toggle('sv-cur', i === at - 1);
  });
  box.querySelector('.sv-now').textContent = String(at);
  box.querySelector('.sv-bar span').style.width = `${(at / n) * 100}%`;
  box.querySelector('.sv-back').disabled = at <= 1;
  const nx = box.querySelector('.sv-next');
  if (end) { svReveal(box); nx.textContent = '✓ Solved'; nx.disabled = true; box.querySelector('.sv-all').classList.add('hidden'); }
  else { nx.textContent = at === n - 1 ? 'Last step →' : at >= n ? 'Show the answer' : 'Next step →'; nx.disabled = false; box.querySelector('.sv-all').classList.remove('hidden'); }
}

function svStep(btn, d) {
  const box = btn.closest('.sv');
  const n = Number(box.dataset.n), at = Number(box.dataset.at);
  if (d > 0 && at >= n) { svPaint(box, true); return; }
  box.dataset.at = String(Math.max(1, Math.min(n, at + d)));
  svPaint(box, box.querySelector('.sv-ans').classList.contains('shown') && Number(box.dataset.at) >= n);
}

function svAll(btn) {
  const box = btn.closest('.sv');
  box.dataset.at = box.dataset.n;
  svPaint(box, true);
}

function svAnswer(btn) { svReveal(btn.closest('.sv')); }
function svReveal(box) { box.querySelector('.sv-ans').classList.add('shown'); }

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
  App.noted = false;
  App.explained = {};
}

function openChapter(id) {
  const row = BLEngine.chapter(App.board, id);
  if (!row) return;
  setChapter(row);
  renderBridge();
  switchView('view-bridge');
}

const STEP_OF = { alert: 'alert', check: 'check', retry: 'retry', ok: 'done', newpart: 'done', explain: 'done', plain: 'practice' };

function stepper() {
  const order = App.journey ? ['alert', 'check', 'video', 'retry', 'done'] : ['alert', 'practice', 'done'];
  const names = { alert: 'Bridge', check: 'Quick check', video: 'Video', retry: 'Retry', practice: 'Practise', done: App.state === 'explain' ? 'Explanation' : 'New part' };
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

function linkWhy(row, bridges, j, rows) {
  const lower = t => (t ? t.charAt(0).toLowerCase() + t.slice(1) : '');
  const typeLine = { vertical: 'Same subject, a later year: the idea grows with you.', horizontal: 'Another subject, the same year: the same maths in a different setting.', diagonal: 'Another subject, an earlier year: what you learned there carries over here.' };
  if (j && j.map && !j.synthetic) {
    const c = BL_CONCEPTS[j.concept] || BL_CONCEPTS[BLEngine.primaryConcept(row)] || null;
    return rows.map(r => {
      const hit = Object.values(BL_CONCEPTS).find(x => x.name.toLowerCase() === String(r.label).toLowerCase()) || c;
      return `Earlier you wrote ${r.from}. Here it comes back as ${r.to}. ${hit ? `Both are ${lower(hit.name)}: ${lower(hit.idea)}` : 'The rule is the same; only the quantities change.'}`;
    });
  }
  return bridges.slice(0, rows.length).map(b => {
    const cid = b.shared[0], c = BL_CONCEPTS[cid] || { name: cid, idea: '' };
    const st = x => (x === 'science' ? 'physics' : x);
    const a1 = asOf(cid, st(b.row.strand)), a2 = asOf(cid, st(row.strand));
    const more = b.shared.slice(1).map(x => (BL_CONCEPTS[x] || {}).name).filter(Boolean);
    return [
      `Both use ${lower(c.name)}: ${lower(c.idea)}`,
      a1 ? `In ${b.row.chapter}: ${a1.f} (${a1.t}).` : '',
      a2 ? `In ${row.chapter}: ${a2.f} (${a2.t}).` : `${row.chapter} uses the same rule with new quantities.`,
      more.length ? `They also share ${more.map(lower).join(' and ')}.` : '',
      typeLine[b.type] || ''
    ].filter(Boolean).join(' ');
  });
}

function translationTable() {
  const rows = BLEngine.translationRows(App.row, App.bridges, App.journey);
  if (!rows.length) return '';
  const why = linkWhy(App.row, App.bridges, App.journey, rows);
  return `<table class="xlate"><thead><tr><th>Idea</th><th>What you learned</th><th>What it becomes now</th><th>Why they connect</th></tr></thead><tbody>
    ${rows.map((r, i) => `<tr><td class="idea">${esc(r.label)}</td><td class="from" data-l="You learned">${esc(r.from)}</td><td class="to" data-l="Now it’s">${esc(r.to)}</td><td class="why" data-l="Why they connect">${esc(why[i] || '')}</td></tr>`).join('')}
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

function flowSpec(row, end, endFn) {
  const n = notesOf(row), j = App.journey, s = strandInfo(row.strand), bridges = App.bridges || [];
  const cid = hubConcept(row, bridges) || (j && j.concept) || (bridges[0] && bridges[0].shared[0]) || (row.concepts || [])[0];
  const c = BL_CONCEPTS[cid];
  const picked = [], seen = new Set();
  const pick = strict => bridges.filter(b => !cid || b.shared.includes(cid)).sort((x, y) => y.row.cls - x.row.cls).forEach(b => {
    if (picked.length >= 3 || picked.includes(b) || (strict && seen.has(b.row.strand))) return;
    picked.push(b); seen.add(b.row.strand);
  });
  pick(true);
  pick(false);
  const sources = picked.map(b => ({
    tag: `Class ${b.row.cls} · ${strandInfo(b.row.strand).name}`,
    title: b.row.chapter,
    form: cid ? chapterForm(b.row, cid) : b.row.f,
    type: `${TYPE_NAME[b.type]} bridge`,
    color: TYPE_COLOR[b.type],
    more: `${TYPE_LABEL[b.type]}. Shared idea: ${b.shared.map(x => (BL_CONCEPTS[x] || {}).name || x).join(', ')}.`
  }));
  const cov = coverOf(row);
  return {
    color: s.color,
    tag: `This chapter · Class ${row.cls} ${s.name}`,
    chapter: row.chapter,
    about: n ? n.a : j ? j.lead : c ? `${row.chapter} uses ${c.name.toLowerCase()}. ${c.idea}` : '',
    sources,
    idea: c && sources.length ? { name: c.name, form: c.form, text: c.idea } : null,
    topics: n ? n.t : j && j.next ? j.next : fallbackNext(row),
    formulas: n ? n.f : cov ? cov.map(f => [f, '']) : row.f ? [[row.f, '']] : [],
    mistakes: n ? n.m : [],
    example: n ? n.x : null,
    end,
    endFn
  };
}

function flowChart(row, end, endFn) { return typeof BLFlow === 'undefined' ? '' : BLFlow.html(flowSpec(row, end, endFn)); }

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
  return `<p class="bline"><span class="bs done">✓ Detect: ${bridges.length} earlier chapter${bridges.length === 1 ? '' : 's'} in ${[...subjects].join(', ')}</span><span class="bs done">✓ Translate</span><span class="bs now">3 Check: 3 questions</span><span class="bs">4 Wrong? Flash cards, then a video</span></p>
  <p class="saves">⏱ Pass the check and skip the old part: <b>${mins} minutes saved</b> (our estimate).</p>`;
}

function coverOf(row) { return (window.BL_COVER_FORMULAS || {})[`${row.strand}|${row.chapter}`] || null; }
function notesOf(row) { return (window.BL_CHAPTER_NOTES || {})[row.id] || null; }
function chapterBrief(row) {
  const n = notesOf(row);
  if (n) return { h: '', a: String(n.a || ''), p: n.t || [], f: n.f || [], x: n.x || null, m: n.m && n.m[0] ? n.m[0] : '' };
  return (window.BL_CHAPTER_BRIEF || {})[row.id] || null;
}
function clipTxt(t, n) { t = String(t || ''); return t.length > n ? `${t.slice(0, n - 1).replace(/\s+\S*$/, '')}…` : t; }

function chapterForm(row, cid) {
  const n = notesOf(row), cov = coverOf(row);
  return (n && n.f && n.f[0] && n.f[0][0]) || (cov && cov[0]) || row.f || (asOf(cid, row.strand) || {}).f || (BL_CONCEPTS[cid] || {}).form || '';
}

function hubConcept(row, bridges) {
  const generic = new Set(['rearranging', 'units', 'scientific-notation', 'balance']);
  const cands = [...new Set([...(row.concepts || []), ...bridges.flatMap(b => b.shared)])].filter(c => (window.BL_CONCEPT_AS || {})[c] && bridges.some(b => b.shared.includes(c)));
  const score = c => (generic.has(c) ? 0 : 100) + (row.concepts || []).includes(c) * 50 + new Set(bridges.filter(b => b.shared.includes(c)).map(b => b.row.strand)).size * 10;
  return cands.sort((x, y) => score(y) - score(x))[0] || null;
}

function bridgeHub(row, bridges) {
  const cid = hubConcept(row, bridges);
  if (!cid) return '';
  const concept = BL_CONCEPTS[cid];
  const hereF = chapterForm(row, cid);
  const usedF = new Set([hereF]), usedStrand = new Set(), usedTxt = new Set();
  const pool = bridges.filter(b => b.shared.includes(cid)).sort((x, y) => y.row.cls - x.row.cls);
  const picked = [];
  const pick = strict => pool.forEach(b => {
    if (picked.length >= 3 || picked.includes(b)) return;
    const f = chapterForm(b.row, cid);
    if (usedF.has(f) || (strict && usedStrand.has(b.row.strand))) return;
    picked.push(b); usedF.add(f); usedStrand.add(b.row.strand);
  });
  pick(true);
  pick(false);
  if (!picked.length) return '';
  const once = v => { if (!v || usedTxt.has(v)) return ''; usedTxt.add(v); return v; };
  const strandKey = st => (st === 'science' ? 'physics' : st);
  const cards = picked.map(b => {
    const a = asOf(cid, strandKey(b.row.strand)) || {};
    return { s: b.row.strand, type: b.type, tag: `Class ${b.row.cls} · ${strandInfo(b.row.strand).name}`, title: b.row.chapter, f: chapterForm(b.row, cid), t: once(cap(a.t)), ex: once(a.ex), link: `${TYPE_NAME[b.type]} bridge · here it returns as ${hereF}` };
  });
  const n = notesOf(row), a2 = asOf(cid, strandKey(row.strand)) || {};
  cards.push({ s: row.strand, here: true, tag: `Class ${row.cls} · ${strandInfo(row.strand).name}`, title: row.chapter, f: hereF, t: once(cap(a2.t)) || concept.idea, ex: n ? clipTxt(n.a, 140) : once(a2.ex), link: n ? `New here: ${n.t.slice(0, 3).join(', ')}` : '' });
  const k = cards.length;
  const xs = k === 4 ? [112, 337, 562, 787] : k === 3 ? [150, 450, 750] : [225, 675];
  const key = (window.BL_CONCEPT_AS[cid].maths || {}).f;
  return `<div class="cluster-hub bridge-hub">
    <p class="bh-title">The bridge, in one picture</p>
    <div class="hub-core"><span class="k">The idea you already know · ${esc(concept.name)}</span><span class="f">${esc(key && cid !== 'rearranging' ? key : concept.form)}</span><span class="s">${esc(concept.idea)}</span></div>
    <svg class="hub-lines" viewBox="0 0 900 90" preserveAspectRatio="none" aria-hidden="true">
      ${cards.map((c, i) => `<path d="M450 0 C450 50 ${xs[i]} 40 ${xs[i]} 90" stroke="${c.type ? TYPE_COLOR[c.type] : strandInfo(c.s).color}" />`).join('')}
    </svg>
    <div class="hub-members" style="--cols:${k}">${cards.map(c => `<div class="hub-card ${c.here ? 'hub-here' : ''}" style="--c:${strandInfo(c.s).color}">
      <span class="k">${c.here ? '📍 You are here · ' : ''}${esc(c.tag)}</span>
      <span class="ttl">${esc(c.title)}</span>
      <span class="f">${esc(c.f)}</span>
      ${c.t ? `<span class="t">${esc(c.t)}</span>` : ''}
      ${c.ex ? `<span class="ex">${esc(c.ex)}</span>` : ''}
      ${c.link ? `<span class="lk" style="--tc:${c.type ? TYPE_COLOR[c.type] : 'var(--accent)'}">${esc(c.link)}</span>` : ''}
    </div>`).join('')}</div>
  </div>`;
}

function bridgeMap(row, bridges) {
  const list = bridges.slice(0, 10);
  if (!list.length) return '';
  const lanes = [];
  [...list.map(b => b.row.strand), row.strand].forEach(x => { if (!lanes.includes(x)) lanes.push(x); });
  const classes = [...new Set(list.map(b => b.row.cls))].sort((a, b) => a - b);
  const colW = 170, padL = 84, padT = 40, gap = 64;
  const stack = {};
  list.forEach(b => { const k = b.row.cls + '|' + b.row.strand; stack[k] = (stack[k] || 0) + 1; });
  const laneH = {};
  lanes.forEach(st => { const m = Math.max(1, ...list.filter(b => b.row.strand === st).map(b => stack[b.row.cls + '|' + b.row.strand])); laneH[st] = 96 + (m - 1) * gap; });
  const laneTop = {};
  let acc = padT;
  lanes.forEach(st => { laneTop[st] = acc; acc += laneH[st]; });
  const W = padL + (classes.length + 1) * colW, H = acc + 10;
  const cx = c => padL + (c === 'target' ? classes.length : classes.indexOf(c)) * colW + colW / 2;
  const cy = st => laneTop[st] + 34;
  const cut = (t, n) => t.length > n ? t.slice(0, n - 1) + '…' : t;
  const lower = t => (t ? t.charAt(0).toLowerCase() + t.slice(1) : '');
  const st0 = x => (x === 'science' ? 'physics' : x);
  const weight = b => {
    const near = 1 - Math.min(1, (row.cls - b.row.cls) / 8);
    const v = b.shared.length * 0.55 + near * 0.6 + (b.type === 'vertical' ? 0.15 : 0);
    return v >= 1.4 ? 3 : v >= 0.95 ? 2 : 1;
  };
  const used = {};
  const nodes = list.map(b => {
    const k = b.row.cls + '|' + b.row.strand;
    const off = used[k] = (used[k] || 0) + 1;
    return { b, w: weight(b), x: cx(b.row.cls), y: cy(b.row.strand) + (off - 1) * gap };
  });
  const tx = cx('target'), ty = cy(row.strand);
  const col = st => strandInfo(st).color;
  const WL = { 1: 'light link', 2: 'medium link', 3: 'strong link' };
  let svg = `<svg class="bmap" viewBox="0 0 ${W} ${H}" role="img" aria-label="Map of earlier chapters that connect to ${esc(row.chapter)}">`;
  lanes.forEach(st => {
    svg += `<rect x="0" y="${laneTop[st] + 2}" width="${W}" height="${laneH[st] - 6}" rx="10" fill="${col(st)}" opacity="0.07"/><text x="10" y="${cy(st) + 4}" font-size="12" font-weight="700" fill="${col(st)}">${esc(strandInfo(st).name)}</text>`;
  });
  classes.forEach(c => { svg += `<text x="${cx(c)}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor" opacity="0.65">Class ${c}</text>`; });
  svg += `<text x="${tx}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor" opacity="0.65">Class ${row.cls} · now</text>`;
  nodes.forEach(n => {
    const mx = (n.x + tx) / 2;
    const r = 8 + n.w * 4;
    const c = TYPE_COLOR[n.b.type] || '#888';
    svg += `<path class="bmap-edge" d="M${n.x + r} ${n.y} C ${mx} ${n.y}, ${mx} ${ty}, ${tx - 22} ${ty}" fill="none" stroke="${c}" stroke-width="${1.5 + n.w * 1.8}" stroke-linecap="round" opacity="${0.35 + n.w * 0.2}"/>`;
  });
  nodes.forEach(n => {
    const c = col(n.b.row.strand), r = 8 + n.w * 4;
    svg += `<g><circle cx="${n.x}" cy="${n.y}" r="${r + 5}" fill="${c}" opacity="0.15"/><circle cx="${n.x}" cy="${n.y}" r="${r}" fill="${c}"/><text x="${n.x}" y="${n.y + 4}" font-size="11" font-weight="800" text-anchor="middle" fill="#0A0A0F">${n.w}</text><text x="${n.x}" y="${n.y + r + 15}" font-size="11" text-anchor="middle" fill="currentColor">${esc(cut(n.b.row.chapter, 24))}</text></g>`;
  });
  svg += `<g><circle cx="${tx}" cy="${ty}" r="30" fill="${col(row.strand)}" opacity="0.15"/><circle cx="${tx}" cy="${ty}" r="20" fill="${col(row.strand)}" stroke="#fff" stroke-width="3"/><text x="${tx}" y="${ty + 5}" font-size="13" font-weight="800" text-anchor="middle" fill="#0A0A0F">★</text><text x="${tx}" y="${ty + 38}" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">${esc(cut(row.chapter, 24))}</text></g></svg>`;
  const pct = (x, y) => `left:${((x / W) * 100).toFixed(2)}%;top:${((y / H) * 100).toFixed(2)}%`;
  const tip = (x, y, r, head, sub, def, f, extra, c) => `<button type="button" class="bmap-hot ${y / H < 0.5 ? 'down' : 'up'}" style="${pct(x, y)};--r:${r}px;--c:${c}" aria-label="${esc(head)}"><span class="bmap-tip" role="tooltip"><b>${esc(head)}</b><span class="bt-sub">${esc(sub)}</span>${def ? `<span class="bt-def">${esc(def)}</span>` : ''}${f ? `<span class="bt-f">${esc(f)}</span>` : ''}${extra ? `<span class="bt-x">${esc(extra)}</span>` : ''}</span></button>`;
  let hots = nodes.map(n => {
    const cid = n.b.shared[0], c = BL_CONCEPTS[cid] || {};
    const a = asOf(cid, st0(n.b.row.strand));
    const def = c.name ? `${c.name}: ${c.idea}${a ? ` Here, ${a.t}.` : ''}` : '';
    return tip(n.x, n.y, 8 + n.w * 4, n.b.row.chapter, `Class ${n.b.row.cls} ${strandInfo(n.b.row.strand).name} · ${TYPE_NAME[n.b.type]} bridge · ${WL[n.w]}`, def, chapterForm(n.b.row, cid), n.b.shared.length > 1 ? `Shares ${n.b.shared.length} ideas: ${n.b.shared.map(x => lower((BL_CONCEPTS[x] || {}).name || x)).join(', ')}` : '', col(n.b.row.strand));
  }).join('');
  const nt = notesOf(row), hc = hubConcept(row, list) || BLEngine.primaryConcept(row), hcc = BL_CONCEPTS[hc] || {};
  hots += tip(tx, ty, 20, row.chapter, `Class ${row.cls} ${strandInfo(row.strand).name} · you are here`, nt ? clipTxt(nt.a, 150) : hcc.name ? `${hcc.name}: ${hcc.idea}` : '', chapterForm(row, hc), `${list.length} earlier chapter${list.length === 1 ? '' : 's'} feed into this one`, col(row.strand));
  return `<div class="bmap-wrap"><p class="bmap-t">How this chapter connects</p><p class="muted small bmap-key">Bigger node and thicker line = stronger link (more shared ideas, closer in time). The number is the link strength, 1 to 3. Hover or tap any node for its idea and formula.</p><div class="bmap-box">${svg}${hots}</div>${typeLegend(list)}</div>`;
}

function cap(t) { return t && !/^[A-Za-z](\s|,|$)/.test(t) ? t.charAt(0).toUpperCase() + t.slice(1) : t; }
function altText(t) { return cap(String(t || '').replace(/^without the bridge[:,]?\s*/i, '')); }

const NOTES_KEY = 'bridgelearn_notes_v1:';
const AI_KINDS = ['about', 'topic', 'term', 'formula', 'bridge', 'example', 'mistake', 'summary', 'why', 'step'];

function tidy(cards) { return cards.filter(Boolean).map(c => ({ ...c, points: (c.points || []).filter(Boolean) })); }

function bridgeCards(row, bridges, max) {
  const seen = new Set();
  const out = [];
  bridges.forEach(b => {
    if (out.length >= max) return;
    const cid = b.shared[0], c = BL_CONCEPTS[cid] || {};
    const key = `${b.row.strand}|${cid}`;
    if (seen.has(key)) return;
    seen.add(key);
    const a1 = asOf(cid, b.row.strand), a2 = asOf(cid, row.strand);
    out.push({
      kind: 'bridge', color: TYPE_COLOR[b.type],
      headline: `Class ${b.row.cls} ${strandInfo(b.row.strand).name}: ${b.row.chapter}`,
      body: `${c.name || 'The same idea'}: ${c.idea || ''}`,
      points: [`Then: ${chapterForm(b.row, cid)}${a1 ? `, where ${a1.t}` : ''}`, `Now: ${chapterForm(row, cid)}${a2 ? `, where ${a2.t}` : ''}`, `${TYPE_NAME[b.type]} bridge: ${TYPE_LABEL[b.type].toLowerCase()}.`]
    });
  });
  return out;
}

function deckBank(row) {
  const j = App.journey;
  const cid = (j && j.concept) || BLEngine.primaryConcept(row);
  const key = (j && j.bank) || (BL_CONCEPTS[cid] || {}).bank;
  return { cid, key, bank: (window.BL_BANKS || {})[key] || null, adv: (window.BL_ADV || {})[key] || [] };
}

function exampleItem(row) {
  const n = notesOf(row);
  if (n && n.x) return { q: n.x[0], a: n.x[1], steps: n.x[2] };
  const { cid, bank, adv } = deckBank(row);
  if (row.cls >= 9 && adv[0]) return { q: adv[0].q, a: adv[0].a, steps: adv[0].sol, alt: adv[0].alt };
  const it = bank && ((bank.medium || [])[0] || (bank.easy || [])[0]);
  if (it) return { q: it.q, a: it.a, steps: [`Use ${(BL_CONCEPTS[cid] || {}).form || 'the formula'}.`, 'Write what is given, then solve for the unknown.', 'Check the answer has the right unit.'] };
  return null;
}

function localDeck(row) {
  const n = notesOf(row), cov = coverOf(row);
  const cons = (row.concepts || []).map(c => [c, BL_CONCEPTS[c]]).filter(x => x[1]);
  const nb = App.bridges.length;
  const cards = [{
    kind: 'about', headline: row.chapter,
    body: n ? n.a : `${row.chapter} builds on ${cons.length ? cons.map(x => x[1].name.toLowerCase()).join(' and ') : 'ideas from earlier classes'}. ${cons[0] ? cons[0][1].idea : ''}`.trim(),
    points: [`Class ${row.cls} · ${row.subject}`, nb ? `${nb} earlier chapter${nb === 1 ? '' : 's'} use the same idea` : 'This chapter starts fresh', row.f ? `Key notation: ${row.f}` : cov ? `Key notation: ${cov[0]}` : '']
  }];
  if (n) {
    cards.push({ kind: 'topics', headline: 'The important topics', body: 'Everything this chapter covers, in order.', points: n.t });
    n.k.forEach(([term, def]) => cards.push({ kind: 'term', headline: term, body: def }));
    n.f.forEach(([f, m]) => cards.push({ kind: 'formula', headline: f, body: m }));
  } else {
    if (cov) cards.push({ kind: 'formula', headline: 'Key notation in this chapter', body: cov[0], points: cov.slice(1) });
    cons.forEach(([cid, c]) => {
      const a = asOf(cid, row.strand === 'science' ? 'physics' : row.strand);
      cards.push({ kind: 'term', headline: c.name, body: c.idea, points: [`The shape: ${c.form}`, a ? `In ${strandInfo(row.strand).name}: ${a.f}, where ${a.t}.` : '', a ? `Example: ${a.ex}.` : ''] });
    });
  }
  cards.push(...bridgeCards(row, App.bridges, 3));
  const ex = exampleItem(row);
  if (ex) cards.push({ kind: 'example', headline: ex.q, body: `Answer: ${ex.a}`, points: (ex.steps || []).map((s, i) => `Step ${i + 1}: ${s}`).concat(ex.alt ? [`Or without the bridge: ${altText(ex.alt)}`] : []) });
  if (n) n.m.forEach(m => cards.push({ kind: 'mistake', headline: 'Watch out', body: m }));
  else {
    const { cid, bank } = deckBank(row);
    const it = bank && [...(bank.medium || []), ...(bank.easy || [])].find(q => q.o.some(x => x !== q.a));
    if (it) cards.push({ kind: 'mistake', headline: 'A common wrong answer', body: `For “${it.q}”, many students pick “${it.o.find(x => x !== it.a)}”. The answer is “${it.a}”.`, points: [cid && BL_CONCEPTS[cid] ? `Go back to the shape: ${BL_CONCEPTS[cid].form}` : ''] });
    cards.push({ kind: 'mistake', headline: 'Check what you are solving for', body: 'Before you calculate, write down which quantity the question wants and its unit.', points: ['Rearrange first, then put the numbers in.'] });
  }
  const b0 = App.bridges[0];
  cards.push({
    kind: 'summary', headline: `${row.chapter} in four lines`, body: '',
    points: [n ? `${n.a.split('. ')[0].replace(/\.$/, '')}.` : cons[0] ? `${cons[0][1].name}: ${cons[0][1].idea}` : row.chapter, n ? `Key formula: ${n.f[0][0]}` : cov ? `Key notation: ${cov[0]}` : '', b0 ? `You met the idea in Class ${b0.row.cls}: ${b0.row.chapter}` : '', n ? `Avoid: ${n.m[0]}` : 'Learn each symbol and its unit.']
  });
  return tidy(cards);
}

function aiCards(cards) { return tidy(cards.map(c => ({ ...c, kind: AI_KINDS.includes(c.kind) ? c.kind : 'topic', ai: true }))); }

async function fetchNotes(payload, ms) {
  const url = (window.BL_CONFIG || {}).NOTES_URL;
  if (!url || navigator.onLine === false) return null;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms || 9000);
  try {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal: ctrl.signal });
    if (!r.ok) return null;
    const j = await r.json();
    return j && Array.isArray(j.cards) && j.cards.length ? j.cards : null;
  } catch (e) {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function briefPayload(row) {
  return {
    mode: 'brief', cls: row.cls, subject: row.subject, chapter: row.chapter,
    concepts: (row.concepts || []).map(c => (BL_CONCEPTS[c] || {}).name || c),
    bridges: App.bridges.slice(0, 6).map(b => ({ cls: b.row.cls, subject: strandInfo(b.row.strand).name, chapter: b.row.chapter, type: b.type }))
  };
}

function openChapterCards() {
  const row = App.row, j = App.journey;
  const hand = !!notesOf(row);
  let cached = null;
  try { cached = JSON.parse(localStorage.getItem(NOTES_KEY + row.id) || 'null'); } catch (e) {}
  const canCheck = j && !App.done;
  const h = BLCards.open({
    eyebrow: 'Flash cards · chapter brief', title: row.chapter,
    cards: !hand && cached ? aiCards(cached) : localDeck(row),
    status: hand ? 'Written by the BridgeLearn team' : cached ? 'AI notes, saved for offline' : '',
    doneTitle: 'That’s the whole chapter', doneBody: canCheck ? 'Now see if it sticks: three quick questions.' : 'Go back through any card with ← Back.',
    doneLabel: canCheck ? 'Start the quick check →' : 'Done',
    onDone: () => { if (canCheck) startCheck(); }
  });
  if (hand || cached) return;
  BLCards.status(h, 'Fetching AI notes…');
  fetchNotes(briefPayload(row)).then(cards => {
    if (!cards) { BLCards.status(h, navigator.onLine === false ? 'Offline: built-in cards' : 'Built-in cards'); return; }
    try { localStorage.setItem(NOTES_KEY + row.id, JSON.stringify(cards)); } catch (e) {}
    if (BLCards.position() <= 0) BLCards.replace(h, aiCards(cards), 'AI notes loaded');
    else BLCards.append(h, aiCards(cards), 'AI notes added at the end');
  });
}

function kitButton() { return '<button class="btn btn-blue" type="button" onclick="openChapterCards()">🃏 Flash cards</button>'; }

function explainerButton(row) {
  const x = (window.BL_EXPLAINERS || []).find(e => e.cls === row.cls && e.subject === row.strand && String(e.chapter).toLowerCase() === row.chapter.toLowerCase());
  return x ? `<button class="btn btn-purple" type="button" onclick="openWatch('${esc(x.id)}')">🎬 3D explainer: ${esc(x.title)}</button>` : '';
}

function questionCards(key, idx) {
  const j = App.journey, q = j[key], row = App.row;
  const [chosen, kind] = q.o[idx];
  const right = (q.o.find(o => o[1] === 'ok') || [''])[0];
  const fix = j.fix[kind] || j.fix.idea;
  const cards = [{ kind: 'answer', headline: kind === 'gone' ? 'No problem. Let’s rebuild it.' : 'Not quite yet', body: kind === 'gone' ? `The answer is “${right}”.` : `You chose “${chosen}”. The answer is “${right}”.`, points: [q.t] }];
  cards.push({ kind: 'why', headline: CAUSE_LABEL[kind] || 'What went wrong', body: fix.why.replace('{source}', sourceName()), points: [fix.h] });
  const l = q.link;
  if (l) cards.push({ kind: 'bridge', color: TYPE_COLOR[l.type], headline: `${TYPE_NAME[l.type]} bridge · ${l.from}`, body: l.text, points: [TYPE_LABEL[l.type]] });
  else if (App.bridges[0]) cards.push(...bridgeCards(row, App.bridges, 1));
  const steps = q.sol || fix.steps.map(s => s.replace('{source}', sourceName()));
  steps.forEach((s, i) => cards.push({ kind: 'step', label: `Step ${i + 1} of ${steps.length}`, headline: i === 0 ? 'Start here' : i === steps.length - 1 ? 'Finish' : 'Next', body: s }));
  if (q.alt) cards.push({ kind: 'alt', headline: 'Or solve it without the bridge', body: altText(q.alt) });
  const n = notesOf(row);
  if (n) {
    n.f.slice(0, 2).forEach(([f, m]) => cards.push({ kind: 'formula', headline: f, body: m }));
    cards.push({ kind: 'mistake', headline: 'Watch out', body: n.m[0] });
  } else {
    const cid = j.concept || BLEngine.primaryConcept(row), c = BL_CONCEPTS[cid];
    if (c) {
      const a = asOf(cid, row.strand === 'science' ? 'physics' : row.strand);
      cards.push({ kind: 'term', headline: c.name, body: c.idea, points: [`The shape: ${c.form}`, a ? `Here: ${a.f}, where ${a.t}.` : '', a ? `Example: ${a.ex}.` : ''] });
    }
  }
  return tidy(cards);
}

function explainWrong(key, idx, working, then) {
  const j = App.journey, q = j[key];
  const right = (q.o.find(o => o[1] === 'ok') || [''])[0];
  let went = false;
  const go = () => { if (went) return; went = true; then.fn(); };
  const h = BLCards.open({
    eyebrow: 'Explanation · flash cards', title: 'Let’s look at that one', cards: questionCards(key, idx),
    doneTitle: 'Got it?', doneBody: 'Carry on. The full explanation is waiting at the end if you need it.', doneLabel: then.label,
    onDone: go, onClose: go
  });
  if (!working || working.trim().length < 3) return;
  BLCards.status(h, 'AI is reading your working…');
  fetchNotes({ mode: 'explain', cls: App.row.cls, chapter: App.row.chapter, question: q.t, correct: right, chosen: q.o[idx][0], working: working.slice(0, 600), bridge: (j.map || []).map(m => `${m[0]}: ${m[1]} → ${m[2]}`).join('; ') }, 8000)
    .then(cards => { if (cards) BLCards.append(h, aiCards(cards), 'AI added cards about your working'); else BLCards.status(h, ''); });
}

function renderBridge() {
  const row = App.row, j = App.journey, s = strandInfo(row.strand);
  $('bridge-head').innerHTML = `
    <button class="a11y-btn" type="button" onclick="goHome()">← Chapters</button>
    <div><span class="chip" style="background:${s.soft};color:${s.color}">CBSE · Class ${row.cls} · ${esc(row.subject)}</span>
    <h2>${esc(row.chapter)}</h2></div>`;
  const body = $('bridge-body');
  let html = stepper();
  const st = App.state;

  if (st === 'alert') {
    if (!App.bridges.length) {
      html += `<div class="panel"><h3>This one starts fresh</h3><p class="lead">No earlier CBSE chapter shares an idea with ${esc(row.chapter)}, so there’s nothing to bridge from. Revise it with the flash cards, then jump in with your textbook.</p>
        <div class="actions">${kitButton()}${explainerButton(row)}${nextChapter(row) ? `<button class="btn" type="button" onclick="openChapter('${nextChapter(row).id}')">Next: ${esc(nextChapter(row).chapter)} →</button>` : ''}<button class="btn" type="button" onclick="goHome()">Back to chapters</button></div>
        ${flowChart(row)}</div>`;
    } else {
      const tt = translationTable();
      const tabs = [['hub', 'The bridge', bridgeHub(row, App.bridges)], ['flow', 'Flowchart', flowChart(row, j ? 'Ready? Take the check →' : '', j ? 'startCheck' : '')], ['xlate', 'Old → new', tt], ['map', 'Map', bridgeMap(row, App.bridges)], ['list', `Earlier chapters (${App.bridges.length})`, `<ul class="sources">${App.bridges.map(sourceLine).join('')}</ul>`]].filter(t => t[2]);
      html += `<div class="panel alert-card">
        <p class="eyebrow">Bridge alert</p>
        <h3>Remember? You already know this.</h3>
        <p class="lead">${esc(j ? j.lead : `This chapter reuses ideas you met earlier: ${App.bridges[0].shared.map(c => (BL_CONCEPTS[c] || {}).name || c).join(', ')}.`)}</p>
        <div class="actions top-actions">
          ${j ? `<button class="btn btn-green" type="button" onclick="startCheck()">Take the ${j.q3 ? 3 : 2}-question check →</button>
                 ${kitButton()}
                 <button class="btn" type="button" onclick="playRefresh(null)">▶ Watch the video</button>`
              : `${kitButton()}
                 <button class="btn btn-green" type="button" onclick="playRefresh(null)">▶ Watch the video</button>
                 <button class="btn btn-purple" type="button" onclick="openPractice()">Practise with a game</button>
                 <button class="btn" type="button" onclick="markRemembered()">I remember this →</button>`}
          ${explainerButton(row)}
        </div>
        ${bridgeSteps(row, App.bridges, j)}
        <div class="view-toggle btabs" role="tablist">${tabs.map((t, i) => `<button type="button" class="vt-btn ${i ? '' : 'active'}" data-tab="${t[0]}" onclick="showBridgeTab('${t[0]}')">${esc(t[1])}</button>`).join('')}</div>
        ${tabs.map((t, i) => `<div class="btab-panel ${i ? 'hidden' : ''}" data-panel="${t[0]}">${t[2]}</div>`).join('')}
      </div>`;
    }
  } else if (st === 'check' || st === 'retry') {
    html += checkForm();
  } else if (st === 'ok' || st === 'newpart') {
    html += newPartPanel();
  } else if (st === 'explain') {
    const d = App.diag, fix = j.fix[d.verdict] || j.fix.idea;
    const concept = BL_CONCEPTS[BLEngine.primaryConcept(App.row)] || { name: App.row.chapter, idea: '' };
    const rows = BLEngine.translationRows(App.row, App.bridges, j).slice(0, 4);
    const whyRows = linkWhy(App.row, App.bridges, j, rows);
    html += `<div class="panel explain-card">
      <p class="eyebrow">Full explanation</p>
      <h3>Here it is, step by step</h3>
      <p class="badges"><span class="badge">${esc(CAUSE_LABEL[d.verdict])}</span><span class="badge soft">${esc(SOURCE_LABEL[d.source] || d.source)}</span></p>
      ${d.misconception ? `<p class="lead">${esc(d.misconception)}</p>` : ''}
      ${solQ(d) ? solutionBlock(solQ(d)) : d.qText ? `<div class="explain-note"><h4>The question that slipped</h4><p>${esc(d.qText)}</p><p><b>Answer: ${esc(d.right)}</b></p></div>` : ''}
      <div class="explain-note"><h4>${esc(fix.h)}</h4><p>${esc(fix.why.replace('{source}', sourceName()))}</p>
      <ol>${fix.steps.map(x => `<li>${esc(x.replace('{source}', sourceName()))}</li>`).join('')}</ol></div>
      <details class="explain-more"><summary>See the bridge as a picture</summary>${bridgeHub(App.row, App.bridges)}</details>
      ${rows.length ? `<div class="explain-note"><h4>The cross-subject link</h4><p>${esc(concept.name)}: ${esc(concept.idea)}</p>
      <table class="trans-table"><thead><tr><th></th><th>Before</th><th>Here</th><th>Why they are linked</th></tr></thead><tbody>${rows.map((r, i) => `<tr><td>${esc(r.label)}</td><td>${esc(r.from)}</td><td>${esc(r.to)}</td><td class="why">${esc(whyRows[i] || '')}</td></tr>`).join('')}</tbody></table></div>` : ''}
      <div class="explain-flow"><h4 class="ef-h">The whole chapter as a flowchart</h4>${flowChart(App.row)}</div>
      ${deeperBlock(App.row)}
      <p class="muted">${currentUserProfile.isGuest ? 'Guests don’t have a teacher linked, so no note was sent.' : 'Your teacher has been sent a short note so they can follow up.'}</p>
      ${guestNudge('Sign up with your class code so your teacher can help next time.')}
      <div class="actions">${kitButton()}<button class="btn" type="button" onclick="playRefresh('${d.verdict}')">▶ Watch the video again</button>
      <button class="btn btn-purple" type="button" onclick="openPractice()">Practise with a game</button>
      <button class="btn" type="button" onclick="goHome()">Back to chapters</button></div></div>`;
    if (!App.noted) {
      App.noted = true;
      BLDB.setProgress(currentUserProfile, App.row.id, 'stuck');
      BLDB.addNote(currentUserProfile, App.row.id, `${currentUserProfile.name} needed the full explanation for "${App.row.chapter}": ${CAUSE_LABEL[d.verdict].toLowerCase()}. Suggested first: ${sourceName()}.`);
      renderSyncPill();
    }
  } else if (st === 'plain') {
    html += practicePanel(App.done ? 'newpart' : j ? 'check' : 'remember');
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
  const keys = App.stage === 'q' ? ['q', 'q2', 'q3'].filter(k => j[k]) : ['r', 'r2'].filter(k => j[k]);
  const multi = keys.length > 1;
  const label = App.stage === 'q' ? 'Quick check' : 'Retry after the video';
  return `<form class="panel" id="check-form" onsubmit="submitCheck(event)" novalidate>
    <p class="eyebrow"><span id="q-label">${label}${multi ? ` · question 1 of ${keys.length}` : ' · 1 question'}</span></p>
    ${multi ? `<div class="q-progress" aria-hidden="true"><span id="q-bar" style="width:${100 / keys.length}%"></span></div>` : ''}
    ${keys.map((k, n) => `<fieldset class="q-block ${n ? 'hidden' : ''}" data-key="${k}" data-i="${n}"><legend>${esc(j[k].t)}</legend>
      <div class="options">${j[k].o.map((o, i) => `<label class="opt"><input type="radio" name="opt-${k}" value="${i}"><span>${esc(o[0])}</span></label>`).join('')}</div>
      <p class="q-locked hidden">You’ve seen the explanation for this one, so the answer is locked in.</p>
      <details class="working-box"><summary>Add your working for this question <span class="muted">(optional, AI reads it if you get it wrong)</span></summary>
      <textarea class="working" rows="2" placeholder="e.g. a = 10 × 2 = 20"></textarea></details></fieldset>`).join('')}
    <p id="check-error" class="error" role="alert"></p>
    <div class="actions">
      <button class="btn hidden" type="button" id="q-back" onclick="qStep(-1)">← Back</button>
      ${multi ? '<button class="btn btn-green" type="button" id="q-next" onclick="qStep(1)">Next question →</button>' : ''}
      <button class="btn btn-green ${multi ? 'hidden' : ''}" type="submit" id="check-submit">Check my answer${multi ? 's' : ''}</button>
    </div>
  </form>`;
}

function lockBlock(b) {
  b.querySelectorAll('input[type=radio]').forEach(x => { x.disabled = true; });
  const n = b.querySelector('.q-locked');
  if (n) n.classList.remove('hidden');
}

function wrongUnexplained(b) {
  const pick = b.querySelector('input:checked');
  const key = b.dataset.key;
  if (!pick || App.explained[key]) return null;
  const idx = Number(pick.value);
  if (App.journey[key].o[idx][1] === 'ok') return null;
  return { key, idx, working: (b.querySelector('textarea') || {}).value || '' };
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
  const next = Math.max(0, Math.min(blocks.length - 1, cur + d));
  if (d > 0) {
    const w = wrongUnexplained(blocks[cur]);
    if (w) {
      App.explained[w.key] = true;
      lockBlock(blocks[cur]);
      playGentleTrySound();
      explainWrong(w.key, w.idx, w.working, { label: 'Next question →', fn: () => qShow(next) });
      return;
    }
  }
  qShow(next);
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
      ${explainerButton(row)}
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
    newpart: '<button class="btn" type="button" onclick="backToNewPart()">Done practising →</button>',
    check: '<button class="btn btn-green" type="button" onclick="startCheck()">Take the quick check →</button>',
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

function startCheck() { App.stage = 'q'; App.state = 'check'; App.explained = {}; renderBridge(); }
function startRetry() { App.stage = 'r'; App.state = 'retry'; App.explained = {}; renderBridge(); }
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
  const lastBlock = blocks[blocks.length - 1];
  const w = wrongUnexplained(lastBlock);
  if (w) {
    App.explained[w.key] = true;
    lockBlock(lastBlock);
    playGentleTrySound();
    explainWrong(w.key, w.idx, w.working, { label: 'See what’s next →', fn: () => { if ($('check-form')) submitCheck({ preventDefault() {} }); } });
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
    const wk = kind !== 'ok' && wEl ? wEl.value : '';
    const d = await BLEngine.diagnose({ journey: j, journeyId: App.row.journey, stage: key, optionIndex: idx, working: wk, chapterTitle: App.row.chapter });
    BLDB.recordAttempt(currentUserProfile, { journeyId: App.row.journey, chapterId: App.row.id, stage: key, answer: d.answer, working: wk, cause: d.verdict, source: d.source, correct: d.verdict === 'ok' });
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
  App.diag = wrong;
  if (App.stage === 'q') {
    App.firstDiag = wrong;
    App.partial = results.filter(d => d.verdict === 'ok').length;
    App.total = results.length;
    toast(`${App.partial} of ${App.total} right. ${CAUSE_LABEL[wrong.verdict]}: here’s a short video, then a retry.`, 4200);
    playRefresh(wrong.verdict, 'retry');
    return;
  }
  App.state = 'explain';
  renderBridge();
}

function shuffled(list) {
  return list.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(p => p[1]);
}

function stageSplit(vis) {
  const ci = vis.findIndex((a, i) => i > 0 && a.do === 'clear');
  const mid = ci > 0 ? ci : Math.max(1, Math.floor(vis.length / 2));
  return [{ do: 'stage', n: 1 }, ...vis.slice(0, mid), { do: 'stage', n: 2 }, ...vis.slice(mid)];
}

const HOOKS = {
  'direct-proportion': ['🛒', 'Push a trolley twice as hard and it speeds up twice as fast. Double one thing, and the other doubles too.'],
  'inverse-proportion': ['🚗', 'Drive twice as fast and the trip takes half the time. One goes up, the other comes down.'],
  'slope-rate': ['⛰️', 'A steeper hill gains more height for every step forward. That steepness is a rate.'],
  'linear-graphs': ['🚕', 'A taxi fare: a fixed starting charge, then the same amount for every kilometre. That is a straight line.'],
  rearranging: ['🔁', 'If you know the answer and one part, you can always work back to the missing part.'],
  balance: ['⚖️', 'A see-saw stays level only when both sides carry the same. Nature keeps the same balance.'],
  ratio: ['🍋', 'Two cups of juice to three of water tastes the same in a glass or a bucket. The ratio is what matters.'],
  percentage: ['🏷️', 'A 25 percent discount takes a quarter off any price. Percent means out of every hundred.'],
  probability: ['🎲', 'Roll a die. One face out of six shows a six. Chance is a fraction of the possibilities.'],
  mole: ['⚗️', 'Atoms are far too small to count one by one, so chemists count them in packs called moles.'],
  concentration: ['🧃', 'The same spoon of sugar in a cup or in a bucket. How strong it is depends on the volume.'],
  'newton-laws': ['🛹', 'A skateboard does not start or stop by itself. A force changes its motion.'],
  'energy-conservation': ['🎢', 'A roller coaster trades height for speed and back again. The total energy stays the same.'],
  'area-under-graph': ['🏃', 'Run at 5 metres per second for 4 seconds and you cover 20 metres. That distance is an area on a graph.'],
  exponential: ['🦠', 'One bacterium becomes 2, then 4, then 8. Multiplying again and again grows very fast.'],
  'scientific-notation': ['🌌', 'The Sun is 150 billion metres away. Powers of ten make huge and tiny numbers easy.'],
  units: ['📏', 'A number means nothing without its unit. 5 metres and 5 kilometres are very different walks.']
};

function videoConcept(row, j) {
  const list = [j && j.concept, ...(row.concepts || []), ...App.bridges.flatMap(b => b.shared)].filter(c => c && BL_CONCEPTS[c]);
  return list.find(c => (window.BL_CONCEPT_AS || {})[c] && c !== 'rearranging' && c !== 'units') || list[0] || null;
}

function axisLabels(cid, st) {
  if (cid === 'slope-rate') return { maths: ['x', 'y'], physics: ['time t (s)', 'distance s (m)'], chemistry: ['time t (s)', 'product formed (mol)'] }[st] || ['x', 'y'];
  return { maths: ['x', 'y'], physics: ['acceleration a (m/s²)', 'force F (N)'], chemistry: ['volume V (L)', 'moles n (mol)'] }[st] || ['x', 'y'];
}

function conceptVisual(cid, row) {
  const st = row.strand === 'science' ? 'physics' : row.strand;
  const a = asOf(cid, st) || {};
  const c = BL_CONCEPTS[cid] || { name: row.chapter, form: row.f || '', idea: '' };
  const kText = a.t || 'the constant';
  const P = { orange: '#FF9A3D', cyan: '#4DE8FF', violet: '#A78BFA', pink: '#FF5FD2', lime: '#D4FF3F' };
  switch (cid) {
    case 'direct-proportion':
    case 'slope-rate':
    case 'linear-graphs': {
      const [xl, yl] = axisLabels(cid, st);
      const lin = cid === 'linear-graphs';
      return [
        { do: 'say', text: `Let’s draw it. ${a.f || c.form}.` },
        { do: 'graph', id: 'g', x: 200, y: 80, w: 560, h: 340, xMax: 5, yMax: 10, points: lin ? [[0, 2], [4, 10]] : [[0, 0], [5, 10]], xLabel: xl, yLabel: yl },
        { do: 'camera', x: 470, y: 260, z: 1.12, wait: 400 },
        { do: 'riseRun', graph: 'g', from: lin ? [1, 4] : [1, 2], to: lin ? [3, 8] : [3, 6], run: 2, rise: 4 },
        { do: 'say', text: `Go 2 across and the line rises 4. Rise over run is 2, everywhere on the line. That fixed number is ${kText}.` },
        lin ? { do: 'say', text: 'The line starts at 2 on the y axis. That starting value is the intercept, c.' } : { do: 'say', text: 'The line goes through zero. Double one quantity and the other doubles. That is direct proportion.' },
        { do: 'camera', z: 1 }
      ];
    }
    case 'inverse-proportion':
      return [
        { do: 'say', text: 'When one quantity goes up and the other comes down so their product stays fixed, the graph is a curve.' },
        { do: 'curve', fn: x => 12 / x, x0: 1, x1: 6, yMax: 12, xLabel: 'x', yLabel: 'y', dots: [[2, 6, '2 × 6 = 12'], [3, 4, '3 × 4 = 12'], [4, 3, '4 × 3 = 12']], caption: 'x × y = 12 at every point' },
        { do: 'say', text: 'Every point gives the same product, 12. Double x and y halves.' }
      ];
    case 'newton-laws':
      return [
        { do: 'say', text: 'Draw the forces on the body. This is a free-body diagram.' },
        { do: 'fbd', mass: 2, forces: [{ dir: 'right', mag: 5, label: 'F = 10 N', color: P.orange }, { dir: 'up', mag: 3, label: 'N', color: P.cyan }, { dir: 'down', mag: 3, label: 'mg', color: P.violet }], caption: 'a = F ÷ m = 10 ÷ 2 = 5 m/s²' },
        { do: 'say', text: 'Up and down cancel, so the net force is 10 newtons to the right. Acceleration is net force divided by mass: 5 metres per second squared.' },
        { do: 'clear' },
        { do: 'fbd', mass: 4, forces: [{ dir: 'right', mag: 5, label: 'F = 10 N', color: P.orange }, { dir: 'up', mag: 3, label: 'N', color: P.cyan }, { dir: 'down', mag: 3, label: 'mg', color: P.violet }], caption: 'a = 10 ÷ 4 = 2.5 m/s²' },
        { do: 'say', text: 'Same push, double the mass. The acceleration halves. Mass is the constant k in y equals k x.' }
      ];
    case 'energy-conservation':
      return st === 'chemistry'
        ? [{ do: 'say', text: 'In a reaction, energy stored in bonds is released as heat. Watch the total.' },
          { do: 'energyBars', labels: ['In bonds', 'As heat'], from: [80, 0], to: [30, 50], total: 80, unit: 'kJ', title: 'Total stays 80 kJ' },
          { do: 'say', text: 'Energy moves from bonds to heat, but none is created or destroyed. That is the first law.' }]
        : [{ do: 'say', text: 'A 1 kilogram ball falls 5 metres. Watch the two kinds of energy.' },
          { do: 'energyBars', labels: ['Height (PE)', 'Motion (KE)'], from: [50, 0], to: [0, 50], total: 50, unit: 'J', title: 'Total stays 50 J' },
          { do: 'say', text: 'Height energy turns into motion energy. One bar falls, the other rises, and the total stays 50 joules.' }];
    case 'balance':
      return [{ do: 'say', text: 'Balance means both sides always match.' }, { do: 'eq', y: 110, steps: st === 'chemistry' ? ['2H₂ + O₂ → 2H₂O', 'Left side: 4 H atoms and 2 O atoms', 'Right side: 4 H atoms and 2 O atoms', 'Same atoms on both sides, so it is balanced'] : ['2x + 3 = 11', 'Take 3 from both sides: 2x = 8', 'Divide both sides by 2: x = 4', 'Whatever you do to one side, do to the other'] }];
    case 'ratio':
      return [{ do: 'say', text: 'A ratio splits a whole into equal parts.' }, { do: 'bars', x: 160, y: 200, w: 640, h: 90, parts: [2, 3], colors: [P.lime, P.cyan], labels: ['2 parts', '3 parts'] }, { do: 'say', text: '2 to 3 means 5 equal parts in all. Two of them are the first quantity, three are the second.' }];
    case 'percentage':
      return [{ do: 'say', text: 'Percent means out of a hundred.' }, { do: 'bars', x: 160, y: 200, w: 640, h: 90, parts: [1, 3], colors: [P.pink, P.violet], labels: ['25 out of 100', '75 left'] }, { do: 'say', text: 'One part out of four equal parts is 25 percent: part divided by whole, times 100.' }];
    case 'probability':
      return [{ do: 'say', text: 'Probability counts the outcomes you want out of all outcomes.' }, { do: 'bars', x: 160, y: 200, w: 640, h: 90, parts: [1, 5], colors: [P.lime, P.violet], labels: ['a six: 1', 'not a six: 5'] }, { do: 'say', text: 'One favourable outcome out of six equally likely ones: the probability is one sixth.' }];
    case 'mole':
    case 'concentration':
      return [{ do: 'say', text: 'Concentration tells you how many moles sit in each litre.' }, { do: 'beaker', x: 480, y: 430, litres: 1, perLitre: 3, label: '1 L of a 3 mol/L solution' }, { do: 'say', text: 'Moles equal concentration times volume. One litre at 3 moles per litre holds 3 moles. Two litres would hold 6.' }];
    case 'area-under-graph':
      return [{ do: 'say', text: 'On a velocity time graph, the area under the line is the distance travelled.' }, { do: 'curve', fn: () => 5, x0: 0, x1: 6, yMax: 8, xLabel: 'time t (s)', yLabel: 'velocity v (m/s)', shade: [0, 4], caption: 'area = 5 × 4 = 20 m' }, { do: 'say', text: 'Height 5, width 4. The shaded area is 20, so the distance is 20 metres.' }];
    case 'exponential':
      return [{ do: 'say', text: 'Exponential change multiplies by the same factor each step.' }, { do: 'curve', fn: x => Math.pow(2, x), x0: 0, x1: 4, yMax: 16, xLabel: 'time steps t', yLabel: 'amount N', dots: [[1, 2, '2'], [2, 4, '4'], [3, 8, '8'], [4, 16, '16']], caption: 'N = N₀ × 2ᵗ' }, { do: 'say', text: 'It doubles each step: 2, 4, 8, 16. The curve gets steeper and steeper.' }];
    case 'scientific-notation':
      return [{ do: 'eq', y: 110, steps: ['150 000 000 000 m', '= 1.5 × 100 000 000 000 m', '= 1.5 × 10¹¹ m', 'Count the places the point moves: 11'] }];
    default:
      return [{ do: 'eq', y: 110, steps: [a.f || c.form, cap(a.t || c.idea) + '.', a.ex ? `For example: ${a.ex}.` : 'Write what is given, then solve for the unknown.'].filter(Boolean) }];
  }
}

function speakable(f) { return String(f).replace(/×/g, 'times').replace(/÷/g, 'divided by').replace(/=/g, 'equals').replace(/Δ/g, 'change in '); }

function buildRefresh(row, j, cause, d, after) {
  const cid = videoConcept(row, j);
  const concept = BL_CONCEPTS[cid] || { name: row.chapter, idea: '', form: row.f || '' };
  const lesson = BLEngine.lessonFor(row, j);
  const fix = j && cause ? j.fix[cause] : null;
  const rowSt = row.strand === 'science' ? 'physics' : row.strand;
  const sources = App.bridges.filter(b => b.shared.includes(cid)).slice(0, 3);
  const src = sources[0] || App.bridges[0] || null;
  const a2 = asOf(cid, rowSt);
  const toF = (a2 && a2.f) || row.f || chapterForm(row, cid) || concept.form;
  let fromF = src ? ((asOf(cid, src.row.strand === 'science' ? 'physics' : src.row.strand) || {}).f || chapterForm(src.row, cid)) : concept.form;
  let fromTag = src ? `Before · Class ${src.row.cls} ${strandInfo(src.row.strand).name}` : 'The shape you know';
  if (fromF === toF) { fromF = ((window.BL_CONCEPT_AS || {})[cid] || {}).maths ? BL_CONCEPT_AS[cid].maths.f : concept.form; fromTag = `The shape you know · ${concept.name}`; }
  const hook = HOOKS[cid] || ['💡', `${row.chapter} uses an idea you already know: ${concept.name.toLowerCase()}.`];
  const n = notesOf(row);
  const out = [{ do: 'stage', n: 1 }, { do: 'title', text: lesson ? lesson.title : concept.name, sub: fix ? fix.h : `Refresher · ${row.chapter}` }, { do: 'scene', icon: hook[0], line: hook[1], tag: concept.name }, { do: 'say', text: hook[1] }];
  if (d && fix) out.push({ do: 'say', text: d.misconception || fix.why.replace('{source}', sourceName()) });
  if (sources.length) {
    out.push({ do: 'clear' });
    out.push({ do: 'bridge', concept: { name: concept.name, form: concept.form }, sources: sources.map(b => ({ tag: `Class ${b.row.cls} · ${strandInfo(b.row.strand).name}`, title: b.row.chapter, color: TYPE_COLOR[b.type] || strandInfo(b.row.strand).color })), target: { tag: `Now · Class ${row.cls} · ${strandInfo(row.strand).name}`, title: row.chapter, color: strandInfo(row.strand).color } });
    out.push({ do: 'say', text: `You have met this before, in ${sources.map(b => `Class ${b.row.cls} ${b.row.chapter}`).join(', and ')}. ${sources.length > 1 ? 'They all use' : 'It uses'} ${concept.name.toLowerCase()}. ${row.chapter} is the same idea in new clothes.` });
  }
  if (fromF && toF && fromF !== toF) {
    out.push({ do: 'stage', n: 2 }, { do: 'clear' });
    out.push({ do: 'morph', from: fromF, to: toF, fromTag, toTag: `Now · ${row.chapter}`, note: a2 ? `${cap(a2.t)}. For example: ${a2.ex}.` : concept.idea });
    out.push({ do: 'say', text: `${src && !/shape/.test(fromTag) ? `In ${src.row.chapter} you wrote` : 'You know the shape'} ${speakable(fromF)}. Here it becomes ${speakable(toF)}. ${a2 ? cap(a2.t) + '.' : ''}` });
  }
  out.push({ do: 'stage', n: 3 }, { do: 'clear' });
  if (lesson) {
    out.push(...lesson.visual);
    if (lesson.ask) out.push({ do: 'ask', ...lesson.ask });
  } else out.push(...conceptVisual(cid, row));
  out.push({ do: 'stage', n: 4 }, { do: 'clear' });
  const q = solQ(d);
  if (d && d.qText) {
    out.push({ do: 'qhead', text: d.qText, tag: 'THE QUESTION THAT SLIPPED' });
    out.push({ do: 'strike', wrong: d.answer && d.verdict !== 'gone' ? d.answer : '', right: d.right, tip: q && q.alt ? `Or without the bridge: ${altText(q.alt)}` : '' });
    out.push({ do: 'say', text: d.verdict === 'gone' ? `The answer is ${d.right}. Here is the path.` : `You picked ${d.answer}. The answer is ${d.right}. Here is the path.` });
  }
  const ex = q ? { q: q.t, steps: q.sol } : exampleItem(row);
  if (ex && ex.steps && ex.steps.length) {
    out.push({ do: 'clear' }, { do: 'qhead', text: ex.q, tag: q ? 'WORKED SOLUTION' : 'WORKED EXAMPLE' }, { do: 'eq', y: 140, steps: ex.steps.slice(0, 4) });
    if (!q && ex.a) out.push({ do: 'say', text: `So the answer is ${ex.a}.` });
  } else if (fix) out.push({ do: 'eq', y: 110, steps: fix.steps.map(x => x.replace('{source}', sourceName())).slice(0, 4) });
  const items = [`${concept.name}: ${concept.idea}`, `Here it is ${toF}${a2 ? `, where ${a2.t}` : ''}`, n ? `Avoid: ${n.m[0]}` : fix ? fix.h : 'Write what is given, solve for the unknown, check the unit'];
  out.push({ do: 'stage', n: 5 }, { do: 'clear' }, { do: 'recap', items }, { do: 'say', text: items.map(x => speakable(x).replace(/\.$/, '')).join('. ') + '.' });
  out.push({ do: 'cheer' }, { do: 'say', text: after === 'retry' ? 'Now two fresh questions to lock it in.' : 'Nice. That is the idea.' });
  return { title: lesson ? lesson.title : concept.name, stages: ['You know this', 'Old → new', 'See it', 'Worked example', 'Recap'], actions: out };
}

function explainerScene(row, cid, toF) {
  const st = row.strand === 'science' ? 'physics' : row.strand;
  if (/gravitation/i.test(row.chapter)) return { scene: 'orbit' };
  if (/bonding|molecular structure/i.test(row.chapter)) return { scene: 'vsepr' };
  if (cid === 'area-under-graph' || (row.strand === 'maths' && /integral|area under/i.test(row.chapter))) return { scene: 'riemann' };
  const own = ['newton-laws', 'energy-conservation', 'concentration', 'mole', 'inverse-proportion'].find(c => (row.concepts || []).includes(c));
  if (own) cid = own;
  const lab = toF || '';
  if (['direct-proportion', 'slope-rate', 'linear-graphs'].includes(cid)) {
    const [xl, yl] = axisLabels(cid, st);
    return { scene: 'graph', set: { k: 2, c: cid === 'linear-graphs' ? 2 : 0, xl, yl, lab } };
  }
  if (cid === 'inverse-proportion') return { scene: 'inverse', set: { k: 12, lab } };
  if (cid === 'newton-laws') return { scene: 'forces', set: { k: 10, lab: 'F = m × a' } };
  if (cid === 'energy-conservation') return { scene: 'energy', set: { lab: own ? 'PE + KE = constant' : lab } };
  if (cid === 'mole' || cid === 'concentration') return { scene: 'beaker', set: { k: 3, lab: 'n = c × V' } };
  if (cid === 'ratio') return { scene: 'bars', set: { f: [2, 3], lab } };
  if (cid === 'percentage') return { scene: 'bars', set: { f: [1, 3], lab } };
  if (cid === 'probability') return { scene: 'bars', set: { f: [1, 5], lab } };
  return { scene: 'board' };
}

function buildExplainer(row, j, cause, d, after) {
  const cid = videoConcept(row, j);
  const concept = BL_CONCEPTS[cid] || { name: row.chapter, idea: '', form: row.f || '' };
  const lesson = BLEngine.lessonFor(row, j);
  const fix = j && cause ? j.fix[cause] : null;
  const rowSt = row.strand === 'science' ? 'physics' : row.strand;
  const sources = App.bridges.filter(b => b.shared.includes(cid)).slice(0, 3);
  const src = sources[0] || App.bridges[0] || null;
  const a2 = asOf(cid, rowSt);
  const toF = (a2 && a2.f) || row.f || chapterForm(row, cid) || concept.form;
  let fromF = src ? ((asOf(cid, src.row.strand === 'science' ? 'physics' : src.row.strand) || {}).f || chapterForm(src.row, cid)) : concept.form;
  if (fromF === toF) fromF = ((window.BL_CONCEPT_AS || {})[cid] || {}).maths ? BL_CONCEPT_AS[cid].maths.f : concept.form;
  const hook = HOOKS[cid] || ['💡', `${row.chapter} uses an idea you already know: ${concept.name.toLowerCase()}.`];
  const n = notesOf(row);
  const q = solQ(d);
  const sent = s => { const t = String(s || '').trim(); return t ? (/[.!?]$/.test(t) ? t : t + '.') : ''; };
  const join = a => a.filter(Boolean).map(sent).join(' ');
  const beats = [];
  beats.push({ say: join([hook[1], d && fix ? d.misconception || fix.why.replace('{source}', sourceName()) : `Today: ${row.chapter}`]) });
  const sc = explainerScene(row, cid, toF);
  const pic = sc.scene !== 'board';
  const said = sources.length ? `You have met this before, in ${sources.map(b => `Class ${b.row.cls} ${b.row.chapter}`).join(', and ')}. ${sources.length > 1 ? 'They all use' : 'It uses'} ${concept.name.toLowerCase()}` : `The idea underneath is ${concept.name.toLowerCase()}`;
  const morph = fromF && toF && fromF !== toF ? `You know the shape ${speakable(fromF)}. Here it becomes ${speakable(toF)}` : toF ? `Here it is written ${speakable(toF)}` : '';
  beats.push({ say: join([said, `${row.chapter} is the same idea in new clothes`, morph, a2 ? cap(a2.t) : concept.idea]), eq: pic ? null : [fromF && fromF !== toF ? fromF : '', toF ? (fromF && fromF !== toF ? `→ ${toF}` : toF) : '', a2 ? cap(a2.t) : ''].filter(Boolean) });
  const ex = q ? { q: q.t, steps: q.sol } : exampleItem(row);
  const steps = ex && ex.steps && ex.steps.length ? ex.steps : fix ? fix.steps.map(x => x.replace('{source}', sourceName())) : [a2 && a2.ex ? `For example: ${a2.ex}` : 'Write what is given, then solve for the unknown'];
  const intro = d && d.qText ? (d.verdict === 'gone' ? `The answer is ${d.right}. Here is the path` : `You picked ${d.answer}. The answer is ${d.right}. Here is the path`) : ex && ex.q ? `Try one. ${ex.q}` : 'Here is how it works';
  beats.push({ say: join([intro, ...steps.slice(0, 5).map(speakable), !q && ex && ex.a ? `So the answer is ${ex.a}` : '']), eq: steps.slice(0, 6) });
  const whatIf = q && q.alt ? `What if you forget the bridge? ${altText(q.alt)}` : n && n.m && n.m[0] ? `What if you rush it? A common slip: ${n.m[0]}` : fix ? `What if it goes wrong? ${fix.h}` : `What if the numbers change? ${a2 && a2.ex ? `For example: ${a2.ex}` : 'The same rule still holds'}`;
  const seen = { graph: 'What if the constant doubles? Watch the line get steeper. At every x, y is now twice as big', inverse: 'What if x doubles? Watch y halve. The shaded area, x times y, stays exactly the same', forces: 'What if the mass doubles, with the same push? Watch the block. The acceleration halves', energy: 'What if there is friction? Watch the red bar. Some energy turns into heat, but the total never changes', beaker: 'What if the volume doubles at the same strength? Watch the beaker. The number of moles doubles too', bars: 'What if the whole doubles? Every part doubles with it, so the share stays the same' }[sc.scene];
  beats.push({ say: join([seen || whatIf, seen ? whatIf.replace(/^What if[^?]*\?\s*/, '') : '', concept.idea ? `Remember: ${concept.idea}` : '']) });
  const tip = n && n.m && n.m[0] ? `Avoid: ${n.m[0]}` : fix ? fix.h : 'Write what is given, solve for the unknown, check the unit';
  beats.push({ say: join([`${concept.name}: ${concept.idea}`, toF ? `Here it is ${speakable(toF)}` : '', tip, after === 'retry' ? 'Now two fresh questions to lock it in' : 'Nice. That is the idea']) });
  const ch = chapterBrief(row);
  if (ch) {
    const first = s => (String(s || '').match(/^.*?[.!?](\s|$)/) || [String(s || '')])[0].trim();
    const fs = (ch.f || []).filter(x => x && x[0]);
    const main = fs[0] || null;
    const fit = { forces: /force|motion|friction|newton/i, energy: /energy|work|power|oscillation/i, beaker: /mole|solution|concentration|atom|matter|pure|basic concepts/i, bars: /fraction|half|halves|share|part|tenth|times|multiply|multiple|prime|comparing|probability|decimal/i, graph: /motion|graph|coordinate|progression|sequence|straight|derivative|continuity|mechanical|current/i };
    const scene = fit[sc.scene] && !fit[sc.scene].test(row.chapter) ? 'board' : sc.scene;
    const cpic = scene !== 'board';
    const cseen = scene === sc.scene ? seen : '';
    const pts = (ch.p || []).slice(0, 3);
    const cb = [];
    cb.push({ say: join([ch.h, d && fix ? d.misconception || fix.why.replace('{source}', sourceName()) : '', `Today: ${row.chapter}`, ch.a]) });
    const near = sources.filter(b => b.shared.some(c => c !== 'units'));
    const link = near.length ? `You have already met part of this, in ${near.slice(0, 2).map(b => `Class ${b.row.cls} ${b.row.chapter}`).join(' and ')}` : '';
    const spoken = fs.slice(0, 2).filter(([fo]) => !pts.some(p => p.includes(fo)));
    cb.push({ say: join(['Here are the key ideas', ...pts.map(speakable), ...spoken.map(([fo, m]) => `${speakable(fo)}${m ? `: ${m}` : ''}`), link]), eq: cpic ? null : fs.slice(0, 3).map(x => x[0]) });
    const cx = q ? { q: q.t, a: '', steps: q.sol } : ch.x ? { q: ch.x[0], a: ch.x[1], steps: ch.x[2] || [] } : null;
    if (cx && cx.steps && cx.steps.length) {
      const lead = d && d.qText ? (d.verdict === 'gone' ? `The answer is ${d.right}. Here is the path` : `You picked ${d.answer}. The answer is ${d.right}. Here is the path`) : `Try one. ${cx.q}`;
      const told = cx.a && String(cx.steps[Math.min(cx.steps.length, 5) - 1]).includes(cx.a);
      cb.push({ say: join([lead, ...cx.steps.slice(0, 5).map(speakable), cx.a && !told ? `So the answer is ${cx.a}` : '']), eq: [cx.q && !q ? clipTxt(cx.q, 60) : '', ...cx.steps.slice(0, 5)].filter(Boolean) });
    } else cb.push({ say: join(['Here is how to use it', main ? `Start from ${speakable(main[0])}` : '', 'Write what is given, then solve for the unknown']) });
    const slip = ch.m ? `What if you rush it? A common slip: ${ch.m}` : 'What if the numbers change? The same rule still holds';
    cb.push({ say: join([cseen || slip, cseen ? slip.replace(/^What if[^?]*\?\s*/, '') : '']) });
    const chTip = ch.m ? `Avoid: ${ch.m}` : tip;
    cb.push({ say: join([`${row.chapter} in one line: ${first(ch.a)}`, main ? `Remember ${speakable(main[0])}` : '', chTip, after === 'retry' ? 'Now two fresh questions to lock it in' : 'Nice. That is the chapter']) });
    return {
      id: `refresh-${row.id}`,
      subject: rowSt,
      label: strandInfo(row.strand).name,
      cls: row.cls,
      chapter: row.chapter,
      title: row.chapter,
      scene,
      set: scene === sc.scene ? sc.set || {} : {},
      terms: [row.chapter, ...fs.slice(0, 2).map(x => x[1] || x[0])].filter(Boolean),
      beats: cb.map(b => ({ say: b.say, eq: b.eq && b.eq.length ? b.eq : undefined })),
      recap: { f: main ? main[0] : (toF || concept.form), s: first(ch.a), u: main && main[1] ? cap(main[1]) : '', tip: chTip }
    };
  }
  return {
    id: `refresh-${row.id}`,
    subject: rowSt,
    label: strandInfo(row.strand).name,
    cls: row.cls,
    chapter: row.chapter,
    title: lesson ? lesson.title : concept.name,
    scene: sc.scene,
    set: sc.set || {},
    terms: [concept.name, row.chapter],
    beats: beats.map(b => ({ say: b.say, eq: b.eq && b.eq.length ? b.eq : undefined })),
    recap: { f: toF || concept.form, s: `${concept.name}: ${concept.idea}`, u: a2 ? cap(a2.t) : '', tip }
  };
}

function playRefresh(cause, after) {
  const done = () => {
    if (after === 'retry') startRetry();
    else {
      if (App.state !== 'explain') App.state = App.done ? 'newpart' : App.journey ? 'alert' : 'plain';
      renderBridge();
    }
    switchView('view-bridge');
  };
  if (typeof BLExplain !== 'undefined' && BLExplain.run) {
    const script = buildExplainer(App.row, App.journey, cause, cause ? App.diag : null, after);
    App.watchId = null;
    restoringRoute = true;
    try { switchView('view-watch'); } finally { restoringRoute = false; }
    if (BLExplain.run(script, done)) return;
  }
  const spec = buildRefresh(App.row, App.journey, cause, cause ? App.diag : null, after);
  spec.onDone = () => {
    if (after === 'retry') startRetry();
    else {
      if (App.state !== 'explain') App.state = App.done ? 'newpart' : App.journey ? 'alert' : 'plain';
      renderBridge();
    }
    switchView('view-bridge');
  };
  $('lesson-back').onclick = spec.onDone;
  $('lesson-title').textContent = spec.title;
  App.lessonActive = true;
  switchView('view-lesson');
  setTimeout(() => BLLesson.play(spec), 60);
}

function openPractice() {
  App.state = 'plain';
  renderBridge();
}

function launchGame(type) {
  const bank = BLEngine.bankFor(App.row, App.journey) || window.BL_BANKS['direct-proportion'];
  window.BL_GAME_POOL = bank;
  const gid = [App.journey && App.journey.concept, ...(App.row.concepts || [])].find(c => c && BL_CONCEPTS[c] && BL_BANKS[BL_CONCEPTS[c].bank] === bank);
  window.BL_GAME_CTX = gid ? { name: BL_CONCEPTS[gid].name, form: BL_CONCEPTS[gid].form } : null;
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

function findClusterRow(member, cls) {
  const name = member.chapter.toLowerCase();
  const rows = BLEngine.chapters('CBSE', null, member.strand);
  return rows.find(r => r.chapter.toLowerCase() === name && r.cls === cls)
    || rows.find(r => r.chapter.toLowerCase() === name && Math.abs(r.cls - cls) <= 1)
    || null;
}

function openCluster(id) {
  App.cluster = id;
  App.clusterResult = null;
  renderCluster();
  switchView('view-cluster');
}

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
          <span class="k">${esc(s.name)}${m.row ? ` · Class ${m.row.cls}` : ''}</span>
          <span class="ttl">${esc(m.chapter)}</span>
          <span class="f">${esc(m.formula)}</span>
          <span class="t">The constant k is ${esc(m.k)}</span>
          <span class="ex"><b>Worked example.</b> ${esc(m.example)}</span>
          <span class="new"><b>Still new here.</b> ${esc(m.new)}</span>
          ${m.mistake ? `<span class="warn"><b>Watch out.</b> ${esc(m.mistake)}</span>` : ''}
          ${covered ? '<span class="status s-cluster">✓ Covered</span>' : ''}
          ${m.row ? `<button class="a11y-btn hub-open" type="button" onclick="openChapter('${m.row.id}')">Open the chapter →</button>` : ''}
        </div>`;
      }).join('')}</div>
      <p class="muted small hub-foot">Core idea in all ${n}: <b>${esc(c.core)}</b>. Learn it once, use it in every subject.</p>
    </div>`;
}

function clusterWhy(q, pick) {
  const right = q.o.find(o => o[1] === 'ok') || [''];
  const mine = q.o[pick];
  if (mine && mine[1] === 'ok') return `<div class="mq-why ok"><b>✓ Right.</b> ${esc(q.why || '')}</div>`;
  return `<div class="mq-why no">${mine ? `<p><b>✗ You picked “${esc(mine[0])}”.</b> ${esc(mine[2] || '')}</p>` : ''}<p><b>Answer: ${esc(right[0])}.</b> ${esc(q.why || '')}</p></div>`;
}

function renderCluster() {
  const c = BL_CLUSTERS[App.cluster];
  const progress = BLDB.getProgress(currentUserProfile);
  const body = $('cluster-body');
  const members = c.members.map(m => ({ ...m, row: findClusterRow(m, c.cls) }));
  const picks = App.clusterResult ? App.clusterPicks : null;
  body.innerHTML = `
    ${clusterHub(c, members, progress)}
    <div class="actions"><button class="btn btn-blue" type="button" onclick="playCluster()">▶ Watch the cluster video</button></div>
    <form class="panel" onsubmit="submitCluster(event)">
      <p class="eyebrow">Mixed check · one question per subject</p>
      ${c.checks.map((q, qi) => `<fieldset class="mixed"><legend><span class="dot" style="background:${strandInfo(q.strand).color}"></span>${esc(strandInfo(q.strand).name)}: ${esc(q.t)}</legend>
        <div class="options">${q.o.map((o, i) => `<label class="opt"><input type="radio" name="mq${qi}" value="${i}" required${picks && picks[qi] === i ? ' checked' : ''}><span>${esc(o[0])}</span></label>`).join('')}</div>${picks ? clusterWhy(q, picks[qi]) : ''}</fieldset>`).join('')}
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

function buildClusterExplainer(c) {
  const ms = c.members;
  const names = ms.map(m => strandInfo(m.strand).name);
  const list = names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names[0];
  const sc = c.concept === 'balance' ? { scene: 'energy', set: { lab: c.core } } : explainerScene({ strand: 'maths', chapter: c.title }, c.concept, c.core);
  const pic = sc.scene !== 'board';
  const hook = HOOKS[c.concept] || ['💡', c.idea];
  const sent = s => { const t = String(s || '').trim(); return t ? (/[.!?]$/.test(t) ? t : t + '.') : ''; };
  const join = a => a.filter(Boolean).map(sent).join(' ');
  const seen = { graph: 'Watch the line. Double the constant and the line gets steeper, but it is still the same rule', energy: 'Watch the bars. Energy moves between kinds, and with friction some becomes heat, but the total never changes', bars: 'Watch the bar. Double the whole and every part doubles with it, so the share stays the same', inverse: 'Watch the shaded area. x doubles, y halves, and the product stays the same' }[sc.scene];
  const beats = [
    { say: join([hook[1], `This one idea, ${c.title.toLowerCase()}, shows up in ${list}`, 'Learn it once and you can use it in every one of them']) },
    { say: join([`The core rule is ${speakable(c.core)}. ${c.idea}`, ...ms.map(m => `In ${strandInfo(m.strand).name}, ${m.chapter}, it is ${speakable(m.formula)}, and the constant is ${m.k}`)]), eq: pic ? null : [c.core, ...ms.map(m => `${strandInfo(m.strand).name}: ${m.formula}`)] },
    { say: join(['Now the same rule, worked three ways', ...ms.map(m => `${strandInfo(m.strand).name}: ${speakable(m.example)}`)]), eq: ms.map(m => `${strandInfo(m.strand).name}: ${m.example}`).slice(0, 6) },
    { say: join([seen || 'What if you rush it? Each subject has its own trap', ...ms.filter(m => m.mistake).map(m => `In ${strandInfo(m.strand).name}: ${m.mistake}`)]) },
    { say: join([`${c.title}: ${c.idea}`, `One rule, ${speakable(c.core)}, in ${list}`, 'Now try the mixed check: one question per subject']) }
  ];
  return {
    id: `cluster-${App.cluster}`,
    subject: 'maths',
    label: 'Concept cluster',
    cls: c.cls,
    chapter: names.join(' · '),
    title: c.title,
    scene: sc.scene,
    set: sc.set || {},
    terms: [c.title, ...names],
    beats: beats.map(b => ({ say: b.say, eq: b.eq && b.eq.length ? b.eq : undefined })),
    recap: { f: c.core, s: c.idea, u: ms.map(m => m.formula).join('   ·   '), tip: ms[0] && ms[0].mistake ? ms[0].mistake : 'Learn the rule once, then spot it in every subject.' }
  };
}

function playCluster() {
  const c = BL_CLUSTERS[App.cluster];
  if (typeof BLExplain !== 'undefined' && BLExplain.run) {
    const done = () => { renderCluster(); switchView('view-cluster'); };
    App.watchId = null;
    restoringRoute = true;
    try { switchView('view-watch'); } finally { restoringRoute = false; }
    if (BLExplain.run(buildClusterExplainer(c), done)) return;
  }
  const lesson = clusterLesson(c);
  const spec = {
    title: lesson.title,
    stages: ['The idea', 'Three subjects', 'Check'],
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
  App.clusterPicks = c.checks.map((q, qi) => { const v = document.querySelector(`input[name="mq${qi}"]:checked`); return v ? Number(v.value) : -1; });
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
    ${allOk ? '' : '<p class="lead">The explanation for each question is right under it, above. Open that subject’s chapter for a focused refresh.</p>'}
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
    currentUserProfile = restored.board === 'CBSE' ? restored : BLDB.updateProfile(restored, { board: 'CBSE' });
    App.board = 'CBSE';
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
