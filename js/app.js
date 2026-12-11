const VIEWS = ['view-welcome', 'view-auth', 'view-home', 'view-bridge', 'view-lesson', 'view-game', 'view-cluster', 'view-teacher'];
const AVATARS = ['😎', '🧠', '🔥', '👾', '🦊', '🐸', '🎧', '⚡', '🌙', '🛹', '👩‍🏫', '👨‍🏫'];
const CAUSE_LABEL = { ok: 'Correct', maths: 'The maths slipped', idea: 'The idea needs a refresh', gone: 'The memory has faded' };
const SOURCE_LABEL = { rules: 'Matched from your answer', library: 'Matched from your working', ai: 'AI read your working' };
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

function switchView(id) {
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
  return { v, board: App.board, row: App.row ? App.row.id : null, st: App.state, stage: App.stage, cluster: App.cluster, auth: App.authMode };
}

function routeKey(r) {
  if (!r) return '';
  if (r.v === 'view-bridge' || TRANSIENT.has(r.v)) return [r.v, r.row, r.st, r.stage].join('|');
  if (r.v === 'view-cluster') return [r.v, r.cluster].join('|');
  if (r.v === 'view-auth') return [r.v, r.auth].join('|');
  return r.v;
}

function routeHash(r) {
  if (r.v === 'view-bridge' && r.row) return `#chapter/${r.row}`;
  if (r.v === 'view-cluster' && r.cluster) return `#cluster/${r.cluster}`;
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

function toast(msg) {
  const t = $('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove('show'), 2600);
}

function renderSyncPill() {
  const s = BLDB.status();
  const pill = $('sync-pill');
  if (!pill) return;
  const guest = currentUserProfile && currentUserProfile.isGuest;
  const label = guest ? 'Guest · not saved' : !s.online ? 'Offline · saved on device' : s.mode === 'supabase' ? (s.pending ? `Syncing ${s.pending}…` : 'Synced') : 'Saved';
  pill.innerHTML = `<span class="sp-dot"></span><span class="sp-text">${label}</span>`;
  pill.className = `sync-pill ${guest ? 'busy' : !s.online ? 'off' : s.pending ? 'busy' : 'on'}`;
  pill.title = label;
}

function renderHeader() {
  const p = currentUserProfile;
  $('user-pill').classList.toggle('hidden', !p);
  $('btn-logout').classList.toggle('hidden', !p);
  if (p) $('user-pill').textContent = `${p.avatar || '😎'} ${p.isGuest ? 'Guest' : p.name} · ${p.role === 'teacher' ? `Teacher · ${p.classCode || ''}` : `${p.board} Class ${p.cls}`}`;
  renderSyncPill();
}

function goHome() {
  if (!currentUserProfile) return switchView('view-welcome');
  if (currentUserProfile.role === 'teacher') return openTeacher();
  renderHome();
  switchView('view-home');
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
  $('auth-code-label').innerHTML = App.authRole === 'teacher' ? 'Your class code <span class="muted">(make one up, e.g. 11B-RAO; students type it to join)</span>' : 'Class code <span class="muted">(ask your teacher; optional)</span>';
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
        classCode: $('auth-code').value,
        teacherKey: $('auth-teacher-key').value,
        avatar: App.avatar
      });
      toast('Account created.');
    } else {
      profile = await BLDB.login($('auth-email').value, $('auth-password').value);
    }
    startSession(profile);
  } catch (e) {
    $('auth-error').textContent = e.message || 'Something went wrong.';
  } finally {
    btn.disabled = false;
  }
}

function startGuest() {
  startSession({ uid: 'guest', name: 'Guest', role: 'student', board: window.BL_CONFIG.DEFAULT_BOARD || 'CBSE', cls: window.BL_CONFIG.DEFAULT_CLASS || 11, avatar: '👀', isGuest: true });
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
  const bsel = $('home-board');
  if (!bsel.options.length) BLEngine.boards().forEach(b => bsel.add(new Option(b, b)));
  bsel.value = App.board;
  const csel = $('home-class');
  csel.innerHTML = '';
  const loaded = new Set(BLEngine.classesWithChapters(App.board));
  for (let c = 1; c <= 12; c++) {
    const opt = new Option(loaded.has(c) ? `Class ${c}` : `Class ${c} · coming soon`, c);
    if (!loaded.has(c) && c !== App.cls) opt.disabled = true;
    csel.add(opt);
  }
  csel.value = String(App.cls);
  $('home-guest').innerHTML = guestNudge('You’re exploring as a guest. Nothing you do here is saved.');

  const tabs = $('home-tabs');
  tabs.innerHTML = '';
  const visibleStrands = Object.entries(window.BL_STRANDS).filter(([key]) => BLEngine.chapters(App.board, App.cls, key).length > 0);
  if (visibleStrands.length && !visibleStrands.some(([k]) => k === App.strand)) App.strand = visibleStrands[0][0];
  visibleStrands.forEach(([key, s]) => {
    const n = BLEngine.chapters(App.board, App.cls, key).length;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `strand-tab ${App.strand === key ? 'active' : ''}`;
    b.setAttribute('aria-pressed', App.strand === key);
    b.style.setProperty('--c', s.color);
    b.innerHTML = `${s.icon} ${esc(s.name)} <span class="count">${n}</span>`;
    b.onclick = () => { App.strand = key; renderHome(); };
    tabs.appendChild(b);
  });

  const progress = BLDB.getProgress(p);
  const grid = $('home-chapters');
  grid.innerHTML = '';
  const list = BLEngine.chapters(App.board, App.cls, App.strand);
  if (!list.length) {
    grid.innerHTML = loaded.has(App.cls)
      ? `<div class="empty"><p class="t">No ${esc(strandInfo(App.strand).name)} chapters in ${esc(App.board)} Class ${App.cls}.</p><p class="muted">Try another subject tab above.</p></div>`
      : `<div class="empty"><p class="t">Class ${App.cls} is coming soon.</p><p class="muted">We’re still adding the ${esc(App.board)} chapters for this class. Pick another class above to explore for now.</p></div>`;
  }
  list.forEach(row => {
    const n = BLEngine.bridgeCount(App.board, row);
    const st = progress[row.id] && progress[row.id].status;
    const s = strandInfo(row.strand);
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'chapter-card';
    card.style.setProperty('--c', s.color);
    card.innerHTML = `
      <span class="chip" style="background:${s.soft};color:${s.color}">${esc(row.subject)}</span>
      <span class="ch-title">${esc(row.chapter)}</span>
      <span class="ch-f">${esc(row.f || '')}</span>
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
  const clusters = Object.entries(window.BL_CLUSTERS || {}).filter(([, c]) => c.cls <= App.cls && c.cls >= App.cls - 2);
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

function setChapter(row) {
  App.row = row;
  App.journey = BLEngine.journeyFor(row);
  App.bridges = BLEngine.findBridges(App.board, row, 50);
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

const STEP_OF = { alert: 'alert', check: 'check', ok: 'done', newpart: 'done', diagnosis: 'refresh', practice: 'practice', retry: 'retry', retrymiss: 'retry', hint: 'hint', retry2: 'retry2', explain: 'explain', stuck: 'explain', plain: 'practice' };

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
      html += `<div class="panel"><h3>This one starts fresh</h3><p class="lead">No earlier chapter in the ${esc(row.board)} syllabus shares an idea with ${esc(row.chapter)}, so there’s nothing to bridge from. Jump straight in with your textbook.</p>
        <div class="actions">${nextChapter(row) ? `<button class="btn btn-blue" type="button" onclick="openChapter('${nextChapter(row).id}')">Next: ${esc(nextChapter(row).chapter)} →</button>` : ''}<button class="btn" type="button" onclick="goHome()">Back to chapters</button></div></div>`;
    } else {
      const shown = App.bridges.slice(0, 4), more = App.bridges.slice(4);
      html += `<div class="panel alert-card">
        <p class="eyebrow">Bridge alert</p>
        <h3>Remember? You already know this.</h3>
        <p class="lead">${esc(j ? j.lead : `This chapter reuses ideas you met earlier: ${App.bridges[0].shared.map(c => (BL_CONCEPTS[c] || {}).name || c).join(', ')}.`)}</p>
        <ul class="sources">${shown.map(sourceLine).join('')}</ul>
        ${more.length ? `<details class="more-bridges"><summary>${more.length} more earlier chapter${more.length === 1 ? '' : 's'} use${more.length === 1 ? 's' : ''} this idea</summary><ul class="sources">${more.map(sourceLine).join('')}</ul></details>` : ''}
        ${translationTable()}
        <div class="actions">
          ${j ? `<button class="btn btn-green" type="button" onclick="startCheck()">Take the 2-question check →</button>
                 <button class="btn" type="button" onclick="playRefresh(null)">▶ Watch the quick refresher</button>`
              : `<button class="btn btn-green" type="button" onclick="playRefresh(null)">▶ Watch the quick refresher</button>
                 <button class="btn btn-purple" type="button" onclick="openPractice()">Practise with a game</button>
                 <button class="btn" type="button" onclick="markRemembered()">I remember this →</button>`}
        </div></div>`;
    }
  } else if (st === 'check' || st === 'retry' || st === 'retry2') {
    html += checkForm();
  } else if (st === 'ok' || st === 'newpart') {
    html += newPartPanel();
  } else if (st === 'diagnosis') {
    const d = App.diag, fix = j.fix[d.verdict];
    const why = d.misconception || fix.why.replace('{source}', sourceName());
    html += `<div class="panel diag-card c-${d.verdict}">
      <p class="eyebrow">Diagnosis</p>
      ${App.partial ? `<p class="muted small">You got ${App.partial} of 2 right. This is about the one that slipped.</p>` : ''}
      <h3>${esc(fix.h)}</h3>
      <p class="lead">${esc(why)}</p>
      <p class="badges"><span class="badge">${esc(CAUSE_LABEL[d.verdict])}</span><span class="badge soft">${esc(SOURCE_LABEL[d.source] || d.source)}</span></p>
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
      <div class="flash-deck">${cards.map((c, i) => `<div class="flash-card" tabindex="0" onclick="this.classList.toggle('flipped')" onkeydown="if(event.key==='Enter')this.classList.toggle('flipped')">
        <div class="flash-front"><span class="flash-num">${i + 1}</span>${esc(c.front)}</div>
        <div class="flash-back">${esc(c.back)}</div>
      </div>`).join('')}</div>
      <div class="actions"><button class="btn btn-green" type="button" onclick="startRetry2()">Try one last question &rarr;</button>
      <button class="btn" type="button" onclick="playRefresh('${d.verdict}', 'retry2')">&#9654; Watch the refresher again</button></div></div>`;
  } else if (st === 'explain') {
    const d = App.diag, fix = j.fix[d.verdict];
    const concept = BL_CONCEPTS[BLEngine.primaryConcept(App.row)] || { name: App.row.chapter, idea: '' };
    const rows = BLEngine.translationRows(App.row, App.bridges, j).slice(0, 4);
    html += `<div class="panel explain-card">
      <p class="eyebrow">Full explanation</p>
      <h3>Here it is, step by step</h3>
      <div class="explain-note"><h4>${esc(fix.h)}</h4><p>${esc(fix.why.replace('{source}', sourceName()))}</p>
      <ol>${fix.steps.map(s => `<li>${esc(s.replace('{source}', sourceName()))}</li>`).join('')}</ol></div>
      ${rows.length ? `<div class="explain-note"><h4>The cross-subject link</h4><p>${esc(concept.name)}: ${esc(concept.idea)}</p>
      <table class="trans-table"><thead><tr><th></th><th>Maths form</th><th>Here</th></tr></thead><tbody>${rows.map(r => `<tr><td>${esc(r.label)}</td><td>${esc(r.from)}</td><td>${esc(r.to)}</td></tr>`).join('')}</tbody></table></div>` : ''}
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
  const keys = App.stage === 'q' ? ['q', 'q2'].filter(k => j[k]) : [App.stage];
  const label = App.stage === 'q' ? `Quick check · ${keys.length} question${keys.length > 1 ? 's' : ''}` : App.stage === 'r2' ? 'Last try · 1 question' : 'Retry · 1 question';
  return `<form class="panel" id="check-form" onsubmit="submitCheck(event)" novalidate>
    <p class="eyebrow">${label}</p>
    ${keys.map((k, n) => `<fieldset class="q-block" data-key="${k}"><legend>${keys.length > 1 ? `<span class="q-num">${n + 1}/${keys.length}</span> ` : ''}${esc(j[k].t)}</legend>
      <div class="options">${j[k].o.map((o, i) => `<label class="opt"><input type="radio" name="opt-${k}" value="${i}"><span>${esc(o[0])}</span></label>`).join('')}</div></fieldset>`).join('')}
    <label class="working-label" for="working">Show your working <span class="muted">(optional, it helps us spot exactly what slipped)</span></label>
    <textarea id="working" rows="2" placeholder="e.g. a = 10 × 2 = 20"></textarea>
    <p id="check-error" class="error" role="alert"></p>
    <div class="actions"><button class="btn btn-green" type="submit" id="check-submit">Check my answer${keys.length > 1 ? 's' : ''}</button></div>
  </form>`;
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
  const cards = fix.steps.map((s, i) => ({ front: `Step ${i + 1}`, back: s.replace('{source}', sourceName()) }));
  if (j.map && j.map.length) {
    j.map.forEach(r => {
      if (r.length >= 3) cards.push({ front: r[0], back: `${r[1]}  →  ${r[2]}` });
    });
  }
  return cards.slice(0, 6);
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
    $('check-error').textContent = blocks.length > 1 ? 'Answer both questions first.' : 'Pick an answer first.';
    const first = blocks[picks.findIndex(p => !p)];
    if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  const btn = $('check-submit');
  btn.disabled = true;
  btn.textContent = 'Checking…';
  const working = $('working').value;
  const results = [];
  let workingUsed = false;
  for (let i = 0; i < blocks.length; i++) {
    const key = blocks[i].dataset.key;
    const idx = Number(picks[i].value);
    const kind = j[key].o[idx][1];
    const w = kind !== 'ok' && !workingUsed ? working : '';
    if (w) workingUsed = true;
    const d = await BLEngine.diagnose({ journey: j, journeyId: App.row.journey, stage: key, optionIndex: idx, working: w, chapterTitle: App.row.chapter });
    BLDB.recordAttempt(currentUserProfile, { journeyId: App.row.journey, chapterId: App.row.id, stage: key, answer: d.answer, working: w, cause: d.verdict, source: d.source, correct: d.verdict === 'ok' });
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
  App.state = 'diagnosis';
  renderBridge();
  speak(j.fix[wrong.verdict].h);
}

function shuffled(list) {
  return list.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(p => p[1]);
}

function generatedLesson(row, bridges) {
  const lead = bridges[0];
  const cid = (lead && lead.shared[0]) || BLEngine.primaryConcept(row);
  const concept = BL_CONCEPTS[cid];
  if (!concept) return [];
  const sources = bridges.filter(b => b.shared.includes(cid)).slice(0, 3);
  const mine = strandInfo(row.strand);
  const tagOf = r => `Class ${r.cls} · ${strandInfo(r.strand).name}`;
  const out = [];

  if (sources.length) {
    const first = sources[0].row;
    out.push({
      do: 'bridge',
      concept: { name: concept.name, form: concept.form },
      sources: sources.map(b => ({ tag: tagOf(b.row), title: b.row.chapter, color: strandInfo(b.row.strand).color })),
      target: { tag: `Now · ${tagOf(row)}`, title: row.chapter, color: mine.color }
    });
    out.push({ do: 'say', text: `${concept.name} is not new to you. You used it in Class ${first.cls} ${strandInfo(first.strand).name}, in ${first.chapter}.` });
  } else {
    out.push({ do: 'say', text: `The key idea here is ${concept.name}. ${concept.idea}` });
  }

  out.push({ do: 'clear' });
  const steps = [concept.idea, `The shape to remember: ${concept.form}`];
  if (sources.length) steps.push(`In ${row.chapter} it comes back with new names. The shape stays the same.`);
  out.push({ do: 'eq', steps });

  if (sources.length) {
    const right = sources[0].row;
    const mineConcepts = new Set(row.concepts || []);
    const pool = BLEngine.chapters(App.board, null, null).filter(r =>
      r.id !== right.id && r.id !== row.id && r.cls <= row.cls && !(r.concepts || []).some(c => mineConcepts.has(c)));
    const decoys = shuffled(pool).slice(0, 2).map(r => r.chapter);
    if (decoys.length === 2) {
      out.push({ do: 'clear' });
      out.push({ do: 'ask', q: `Which earlier chapter uses ${concept.name.toLowerCase()}?`, options: shuffled([right.chapter, ...decoys]), correct: right.chapter });
    }
  }

  const bank = BL_BANKS[concept.bank];
  if (bank) {
    [bank.easy, bank.medium].forEach(level => {
      if (!level || !level.length) return;
      const item = level[Math.floor(Math.random() * level.length)];
      out.push({ do: 'ask', q: item.q, options: shuffled(item.o), correct: item.a });
    });
  }
  return out;
}

function buildRefresh(row, journey, cause) {
  const lesson = BLEngine.lessonFor(row, journey);
  const concept = BL_CONCEPTS[BLEngine.primaryConcept(row)] || { name: row.chapter, idea: '' };
  const fix = journey && cause ? journey.fix[cause] : null;
  const actions = [{ do: 'title', text: lesson ? lesson.title : concept.name, sub: fix ? fix.h : `Refresher for ${row.chapter}` }];
  if (lesson || fix) actions.push({ do: 'say', text: fix ? fix.h : `Let’s refresh ${concept.name}. ${concept.idea}` });
  if (lesson) actions.push(...lesson.visual);
  else actions.push(...generatedLesson(row, App.bridges || []));
  if (fix) {
    actions.push({ do: 'clear' });
    actions.push({ do: 'eq', steps: fix.steps.map(s => s.replace('{source}', sourceName())) });
  }
  if (lesson && lesson.ask) actions.push({ do: 'ask', ...lesson.ask });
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

function findClusterRow(member, cls) {
  const rows = BLEngine.chapters(App.board, null, member.strand);
  return rows.find(r => r.chapter.toLowerCase() === member.chapter.toLowerCase() && r.cls === cls)
    || rows.find(r => r.chapter.toLowerCase().includes(member.chapter.toLowerCase().split(' ')[0]) && Math.abs(r.cls - cls) <= 1)
    || null;
}

function openCluster(id) {
  App.cluster = id;
  App.clusterResult = null;
  renderCluster();
  switchView('view-cluster');
}

function renderCluster() {
  const c = BL_CLUSTERS[App.cluster];
  const progress = BLDB.getProgress(currentUserProfile);
  const body = $('cluster-body');
  const members = c.members.map(m => ({ ...m, row: findClusterRow(m, c.cls) }));
  body.innerHTML = `
    <div class="cluster-hub">
      <div class="hub-core"><span class="k">Central concept · ${esc(c.title)}</span><span class="f">${esc(c.core)}</span><span class="s">${esc(c.idea)}</span></div>
      <svg class="hub-lines" viewBox="0 0 900 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M450 0 C450 50 150 40 150 90" stroke="${strandInfo(members[0].strand).color}" />
        <path d="M450 0 L450 90" stroke="${strandInfo(members[1].strand).color}" />
        <path d="M450 0 C450 50 750 40 750 90" stroke="${strandInfo(members[2].strand).color}" />
      </svg>
      <div class="hub-members">${members.map(m => {
        const s = strandInfo(m.strand);
        const covered = m.row && progress[m.row.id];
        return `<div class="hub-card" style="--c:${s.color}">
          <span class="k">${esc(s.name)} · ${esc(m.chapter)}</span>
          <span class="f">${esc(m.formula)}</span>
          <span class="t">k is ${esc(m.k)}</span>
          <span class="ex">${esc(m.example)}</span>
          <span class="new">Still new here: ${esc(m.new)}</span>
          ${covered ? '<span class="status s-cluster">✓ Covered</span>' : ''}
        </div>`;
      }).join('')}</div>
    </div>
    <div class="actions"><button class="btn btn-blue" type="button" onclick="playCluster()">▶ Watch the cluster lesson</button></div>
    <form class="panel" onsubmit="submitCluster(event)">
      <p class="eyebrow">Mixed check · one question per subject</p>
      ${c.checks.map((q, qi) => `<fieldset class="mixed"><legend><span class="dot" style="background:${strandInfo(q.strand).color}"></span>${esc(strandInfo(q.strand).name)}: ${esc(q.t)}</legend>
        <div class="options">${q.o.map((o, i) => `<label class="opt"><input type="radio" name="mq${qi}" value="${i}" required><span>${esc(o[0])}</span></label>`).join('')}</div></fieldset>`).join('')}
      <div class="actions"><button class="btn btn-green" type="submit">Check all three</button></div>
    </form>
    <div id="cluster-result">${App.clusterResult || ''}</div>`;
}

function playCluster() {
  const c = BL_CLUSTERS[App.cluster];
  const lesson = BL_LESSONS[c.lesson];
  const spec = {
    title: lesson.title,
    actions: [{ do: 'title', text: lesson.title, sub: `${c.title}: ${c.core}` }, ...lesson.visual, ...(lesson.ask ? [{ do: 'ask', ...lesson.ask }] : []), { do: 'cheer' }, { do: 'say', text: 'Now try the mixed check: one question per subject.' }],
    onDone: () => { renderCluster(); switchView('view-cluster'); }
  };
  $('lesson-back').onclick = spec.onDone;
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
const access = Object.assign({ scale: 1, audio: true, voice: false, contrast: false }, (() => { try { return JSON.parse(localStorage.getItem(ACCESS_KEY) || '{}'); } catch (e) { return {}; } })());

function applyAccess() {
  document.documentElement.style.setProperty('--text-scale', access.scale);
  document.body.classList.toggle('high-contrast', access.contrast);
  isAudioOn = access.audio;
  isVoiceOn = access.voice;
  if (!isVoiceOn) stopSpeech();
  $('acc-audio').textContent = access.audio ? 'Sound effects on' : 'Sound effects off';
  $('acc-audio').setAttribute('aria-pressed', access.audio);
  $('acc-voice').textContent = access.voice ? 'Read aloud on' : 'Read aloud off';
  $('acc-voice').setAttribute('aria-pressed', access.voice);
  $('lesson-voice').textContent = access.voice ? '🔊 Read aloud on' : '🔈 Read aloud off';
  $('lesson-voice').setAttribute('aria-pressed', access.voice);
  $('acc-contrast').setAttribute('aria-pressed', access.contrast);
  try { localStorage.setItem(ACCESS_KEY, JSON.stringify(access)); } catch (e) {}
}

function accessAction(kind, value) {
  if (kind === 'scale') access.scale = value;
  if (kind === 'audio') access.audio = !access.audio;
  if (kind === 'voice-toggle') access.voice = !access.voice;
  if (kind === 'contrast') access.contrast = !access.contrast;
  if (kind === 'voice') { const n = cycleVoice(); if (n) toast(`Voice: ${n}`); }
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

function toggleAccess() {
  const panel = $('access-panel');
  panel.classList.toggle('hidden');
  $('btn-access').setAttribute('aria-expanded', !panel.classList.contains('hidden'));
}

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
  BLLesson.init();
  await loadSupabase();
  await BLDB.init();
  BLDB.onStatus(renderSyncPill);
  const restored = BLDB.restore();
  const saved = history.state;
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
