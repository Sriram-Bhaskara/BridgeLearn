const GAME_INFO = {
  balloon: { title: 'Balloon Pop', icon: '🎈', theme: 'stage-sky', goal: 5, unit: 'balloons popped' },
  feed: { title: 'Feed the Panda', icon: '🐼', theme: 'stage-meadow', goal: 5, unit: 'treats fed' },
  climb: { title: 'Treasure Climb', icon: '🏔️', theme: 'stage-mountain', goal: 5, unit: 'steps climbed' }
};

const BALLOON_PALETTES = [
  { light: '#F3FFC2', main: '#D4FF3F', dark: '#8DB51A', knot: '#5E7A0E' },
  { light: '#E4DBFF', main: '#A78BFA', dark: '#6B4EC7', knot: '#412C87' },
  { light: '#C8F8FF', main: '#4DE8FF', dark: '#14A3C2', knot: '#0B6A80' },
  { light: '#FFD1F2', main: '#FF5FD2', dark: '#C42E9C', knot: '#7E1A63' },
  { light: '#C4F5DE', main: '#3DDC97', dark: '#1E9A63', knot: '#126240' }
];

function balloonSVG(idx) {
  const p = BALLOON_PALETTES[idx % BALLOON_PALETTES.length];
  const gid = 'bg' + idx + '_' + Math.floor(Math.random() * 100000);
  return `
<svg class="balloon-svg" viewBox="0 0 100 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
  <defs>
<radialGradient id="${gid}" cx="38%" cy="32%" r="68%">
  <stop offset="0%" stop-color="${p.light}"/>
  <stop offset="55%" stop-color="${p.main}"/>
  <stop offset="100%" stop-color="${p.dark}"/>
</radialGradient>
  </defs>
  <path d="M50 115 Q54 118 52 122 Q58 125 54 131 Q60 140 50 145 Q40 140 46 131 Q42 125 48 122 Q46 118 50 115 Z"
    stroke="${p.knot}" stroke-width="1.5" fill="${p.knot}"/>
  <path d="M50 130 Q58 138 48 148 Q40 160 52 172 Q60 184 44 196"
    stroke="#0F172A" stroke-width="1.6" fill="none" stroke-linecap="round" opacity="0.55"/>
  <ellipse cx="50" cy="60" rx="38" ry="48" fill="url(#${gid})" stroke="${p.dark}" stroke-width="2"/>
  <ellipse cx="36" cy="40" rx="11" ry="18" fill="#FFFFFF" opacity="0.55" transform="rotate(-18 36 40)"/>
  <circle cx="42" cy="30" r="3" fill="#FFFFFF" opacity="0.85"/>
</svg>`;
}
const TREAT_EMOJI = ['🍎', '🥕', '🎋'];
const GAME_PRAISE = ['Correct.', 'Nice work.', 'Exactly right.', 'Spot on.', 'That’s it.'];

const gameState = {
  type: null,
  step: 0,
  streak: 0,
  bestStreak: 0,
  starsWon: 0,
  misses: 0,
  totalMisses: 0,
  tier: 'easy',
  pool: [],
  poolIndex: 0,
  currentQ: null,
  locked: false,
  slid: false,
  finished: false
};

function shuffleList(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

function gameEl(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function startMiniGame(type) {
  if (!GAME_INFO[type]) return;
  if (typeof stopLessonPlayback === 'function') stopLessonPlayback();
  gameState.type = type;
  gameState.step = 0;
  gameState.streak = 0;
  gameState.bestStreak = 0;
  gameState.starsWon = 0;
  gameState.misses = 0;
  gameState.totalMisses = 0;
  gameState.tier = 'easy';
  gameState.pool = [];
  gameState.poolIndex = 0;
  gameState.currentQ = null;
  gameState.locked = false;
  gameState.finished = false;
  renderGameShell();
  switchView('view-game');
  renderGameRound();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function quitGame() {
  gameState.finished = true;
  gameState.locked = true;
  gameState.currentQ = null;
  const root = document.getElementById('game-root');
  if (root) root.innerHTML = '';
  if (window.BLGameHooks && BLGameHooks.onExit) BLGameHooks.onExit();
}

function renderGameShell() {
  const info = GAME_INFO[gameState.type];
  const root = document.getElementById('game-root');
  root.innerHTML = '';

  const topbar = gameEl('div', 'game-topbar');
  const back = gameEl('button', 'a11y-btn', '← Back');
  back.type = 'button';
  back.onclick = quitGame;
  const title = gameEl('div', 'game-title', `${info.icon} ${info.title}`);
  const hud = gameEl('div', 'game-hud');
  hud.innerHTML = `
    <span class="hud-chip stars">⭐ <span id="hud-stars">0</span></span>
    <span class="hud-chip streak">🔥 <span id="hud-streak">0</span></span>
    <span class="hud-chip combo" id="hud-combo">⚡ <span id="hud-combo-n">0</span><span class="combo-track"><span id="hud-combo-fill"></span></span></span>
    <span class="hud-chip progress">📈 <span id="hud-progress">0</span> / ${info.goal}</span>
  `;
  topbar.append(back, title, hud);

  const stage = gameEl('div', `game-stage ${info.theme}`);
  stage.id = 'game-stage';
  const board = gameEl('div', 'game-board');
  board.id = 'game-board';
  stage.appendChild(board);
  const win = gameEl('div', 'game-win hidden');
  win.id = 'game-win';
  stage.appendChild(win);

  const feedback = gameEl('div', 'game-feedback');
  feedback.id = 'game-feedback';
  feedback.setAttribute('aria-live', 'polite');

  root.append(topbar, stage, feedback);
}

function buildGamePool() {
  const bank = window.BL_GAME_POOL || { easy: [] };
  const tiers = ['easy', 'medium', 'hard'];
  const startIdx = Math.max(0, tiers.indexOf(gameState.tier));
  let list = [];
  tiers.slice(startIdx).forEach(tier => {
    list = list.concat(bank[tier] || []);
  });
  if (!list.length) list = (bank.easy || []).concat(bank.medium || [], bank.hard || []);
  return list.map(q => ({ q: q.q, a: q.a, o: shuffleList(q.o) }));
}

function pickGameQuestion() {
  if (!gameState.pool.length || gameState.poolIndex >= gameState.pool.length) {
    gameState.pool = shuffleList(buildGamePool());
    gameState.poolIndex = 0;
  }
  return gameState.pool[gameState.poolIndex++];
}

function updateGameHud() {
  const info = GAME_INFO[gameState.type];
  const stars = document.getElementById('hud-stars');
  if (!stars) return;
  stars.innerText = gameState.starsWon;
  document.getElementById('hud-streak').innerText = gameState.streak;
  document.getElementById('hud-progress').innerText = Math.min(gameState.step, info.goal);
  const combo = document.getElementById('hud-combo');
  const comboN = document.getElementById('hud-combo-n');
  const comboFill = document.getElementById('hud-combo-fill');
  if (comboN) comboN.innerText = gameState.streak;
  if (comboFill) comboFill.style.width = `${Math.round(((gameState.streak % 3) / 3) * 100)}%`;
  if (combo) {
    const hot = gameState.streak >= 3;
    if (hot) {
      combo.classList.remove('hot');
      void combo.offsetWidth;
      combo.classList.add('hot');
    } else if (!hot) {
      combo.classList.remove('hot');
    }
  }
}

function setGameFeedback(text, tone) {
  const fb = document.getElementById('game-feedback');
  if (!fb) return;
  fb.innerText = text;
  fb.className = `game-feedback ${tone || ''}`;
}

function resetGamePool() {
  gameState.pool = [];
  gameState.poolIndex = 0;
}

function adaptGameDifficulty(wasCorrect) {
  if (wasCorrect) {
    if (gameState.streak >= 3 && gameState.tier === 'easy') {
      gameState.tier = 'medium';
      resetGamePool();
    } else if (gameState.streak >= 3 && gameState.tier === 'medium') {
      gameState.tier = 'hard';
      resetGamePool();
    }
  } else if (gameState.tier === 'hard') {
    gameState.tier = 'medium';
    resetGamePool();
  } else if (gameState.tier === 'medium') {
    gameState.tier = 'easy';
    resetGamePool();
  }
}

function gamePromptNode(question) {
  const prompt = gameEl('div', 'game-prompt');
  const ctx = window.BL_GAME_CTX;
  if (ctx && ctx.form) prompt.appendChild(gameEl('span', 'game-rule', `Bridge: ${ctx.name} · ${ctx.form}`));
  const text = gameEl('p', 'game-question');
  text.innerHTML = formatInteractiveEmojis(question.q);
  const say = gameEl('button', 'btn btn-speak', '🔊 Read');
  say.type = 'button';
  say.setAttribute('aria-label', 'Read the question aloud');
  say.onclick = () => speak(question.q, null, true);
  prompt.append(text, say);
  return prompt;
}

function renderGameRound() {
  if (gameState.finished || !gameState.type) return;
  const board = document.getElementById('game-board');
  if (!board) return;
  board.innerHTML = '';
  gameState.locked = false;
  gameState.misses = 0;
  setGameFeedback('', '');
  const question = pickGameQuestion();
  gameState.currentQ = question;
  if (gameState.type === 'balloon') renderBalloonRound(board, question);
  else if (gameState.type === 'feed') renderFeedRound(board, question);
  else renderClimbRound(board, question);
  updateGameHud();
}

function renderBalloonRound(board, question) {
  const wrap = gameEl('div', 'balloon-wrap');
  wrap.appendChild(gamePromptNode(question));
  const sky = gameEl('div', 'balloon-sky');
  const total = question.o.length;
  question.o.forEach((opt, i) => {
    const slot = gameEl('div', 'balloon-slot');
    slot.style.setProperty('--x', `${((i + 0.5) / total) * 100}%`);
    slot.style.setProperty('--drift', `${6.5 + i * 0.85}s`);
    slot.style.setProperty('--driftDelay', `${i * 0.4}s`);
    const balloon = gameEl('button', 'pop-balloon');
    balloon.type = 'button';
    balloon.dataset.option = opt;
    balloon.innerHTML = `${balloonSVG(i)}<span class="balloon-label">${opt}</span>`;
    balloon.style.setProperty('--bob', `${3.2 + i * 0.45}s`);
    balloon.style.animationDelay = `${i * 0.25}s`;
    balloon.onclick = () => handleGameAnswer(opt, balloon);
    slot.appendChild(balloon);
    sky.appendChild(slot);
  });
  wrap.appendChild(sky);
  board.appendChild(wrap);
  const stage = document.getElementById('game-stage');
  if (stage) fx.whoosh();
}

function pandaSVG(mood) {
  const m = mood || 'happy';
  const eyeShape = m === 'wow'
    ? '<ellipse cx="78" cy="110" rx="9" ry="12" fill="#FFFFFF"/><ellipse cx="78" cy="112" rx="5" ry="7" fill="#0F172A"/><circle cx="79" cy="109" r="1.8" fill="#FFFFFF"/><ellipse cx="122" cy="110" rx="9" ry="12" fill="#FFFFFF"/><ellipse cx="122" cy="112" rx="5" ry="7" fill="#0F172A"/><circle cx="123" cy="109" r="1.8" fill="#FFFFFF"/>'
    : m === 'sad'
      ? '<path d="M70 108 Q78 118 86 108" stroke="#0F172A" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M114 108 Q122 118 130 108" stroke="#0F172A" stroke-width="4.5" fill="none" stroke-linecap="round"/>'
      : '<circle class="panda-eye-left" cx="78" cy="112" r="6.2" fill="#0F172A"/><circle cx="80" cy="109" r="1.6" fill="#FFFFFF"/><circle class="panda-eye-right" cx="122" cy="112" r="6.2" fill="#0F172A"/><circle cx="124" cy="109" r="1.6" fill="#FFFFFF"/>';
  const mouth = m === 'sad'
    ? '<path class="panda-mouth" d="M85 138 Q100 128 115 138" stroke="#0F172A" stroke-width="4" fill="none" stroke-linecap="round"/>'
    : m === 'wow'
      ? '<ellipse class="panda-mouth" cx="100" cy="135" rx="9" ry="12" fill="#5B2A1F"/>'
      : '<path class="panda-mouth" d="M82 130 Q100 148 118 130" stroke="#0F172A" stroke-width="4.5" fill="#FFB4A0" stroke-linejoin="round" stroke-linecap="round"/>';
  const blush = m === 'happy'
    ? '<circle cx="60" cy="130" r="8" fill="#FFB4C6" opacity="0.65"/><circle cx="140" cy="130" r="8" fill="#FFB4C6" opacity="0.65"/>'
    : '';
  return `
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <ellipse cx="42" cy="68" rx="20" ry="22" fill="#0F172A"/>
  <ellipse cx="158" cy="68" rx="20" ry="22" fill="#0F172A"/>
  <ellipse cx="42" cy="70" rx="10" ry="12" fill="#5B2A1F"/>
  <ellipse cx="158" cy="70" rx="10" ry="12" fill="#5B2A1F"/>
  <ellipse cx="100" cy="115" rx="78" ry="72" fill="#FDFDFD"/>
  <ellipse cx="100" cy="118" rx="74" ry="68" fill="#FFFFFF"/>
  <ellipse cx="78" cy="110" rx="18" ry="22" fill="#0F172A" transform="rotate(-10 78 110)"/>
  <ellipse cx="122" cy="110" rx="18" ry="22" fill="#0F172A" transform="rotate(10 122 110)"/>
  ${eyeShape}
  <ellipse cx="100" cy="128" rx="10" ry="7" fill="#0F172A"/>
  <path d="M100 135 L100 142" stroke="#0F172A" stroke-width="3" stroke-linecap="round"/>
  ${mouth}
  ${blush}
</svg>`;
}

function setPandaMood(mood) {
  const face = document.getElementById('panda-face');
  if (!face) return;
  face.innerHTML = pandaSVG(mood);
}

function renderFeedRound(board, question) {
  const wrap = gameEl('div', 'feed-wrap');
  wrap.appendChild(gamePromptNode(question));
  const arena = gameEl('div', 'feed-arena');

  const zone = gameEl('div', 'panda-zone');
  zone.innerHTML = `
    <div class="panda-belly"><div class="panda-belly-fill" id="panda-belly-fill"></div></div>
    <div class="panda-face" id="panda-face">${pandaSVG('happy')}</div>
    <div class="panda-caption">Drag a treat to the panda — or just tap it</div>
  `;
  zone.addEventListener('dragover', (e) => {
    e.preventDefault();
    zone.classList.add('drop-ready');
  });
  zone.addEventListener('dragleave', () => zone.classList.remove('drop-ready'));
  zone.addEventListener('drop', (e) => {
    e.preventDefault();
    zone.classList.remove('drop-ready');
    const idx = parseInt(e.dataTransfer.getData('text/plain'), 10);
    const option = question.o[idx];
    const card = document.getElementById('treat-tray') ? document.getElementById('treat-tray').children[idx] : null;
    if (option !== undefined) handleGameAnswer(option, card || zone);
  });

  const tray = gameEl('div', 'treat-tray');
  tray.id = 'treat-tray';
  question.o.forEach((opt, i) => {
    const card = gameEl('button', 'treat-card');
    card.type = 'button';
    card.draggable = true;
    card.dataset.option = opt;
    const emoji = gameEl('span', 'treat-emoji', TREAT_EMOJI[i % TREAT_EMOJI.length]);
    const label = gameEl('span', 'treat-label', opt);
    card.append(emoji, label);
    card.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/plain', String(i));
      e.dataTransfer.effectAllowed = 'move';
    });
    card.onclick = () => handleGameAnswer(opt, card);
    tray.appendChild(card);
  });

  arena.append(zone, tray);
  wrap.appendChild(arena);
  board.appendChild(wrap);

  const fill = document.getElementById('panda-belly-fill');
  if (fill) fill.style.width = `${Math.min(100, (gameState.step / GAME_INFO.feed.goal) * 100)}%`;
}

function buildClimbBoard() {
  const holder = gameEl('div', 'climb-board');
  holder.id = 'climb-board';
  const info = GAME_INFO.climb;
  const avatarEmoji = currentUserProfile && currentUserProfile.avatar ? currentUserProfile.avatar : '🧗';

  for (let i = 0; i < info.goal; i++) {
    const stateClass = i < gameState.step ? 'done' : i === gameState.step ? 'current' : '';
    const stone = gameEl('div', `climb-stone ${stateClass}`, String(i + 1));
    stone.style.setProperty('--zig', i % 2 === 0 ? 1 : -1);
    if (i === gameState.step) stone.appendChild(gameEl('span', 'climb-avatar', avatarEmoji));
    holder.appendChild(stone);
  }

  const reached = gameState.step >= info.goal;
  const chest = gameEl('div', `climb-chest ${reached ? 'open' : ''}`, reached ? '🏆' : '🎁');
  if (reached) chest.appendChild(gameEl('span', 'climb-avatar', avatarEmoji));
  holder.appendChild(chest);
  return holder;
}

function rebuildClimbLadder() {
  const old = document.getElementById('climb-board');
  if (!old) return;
  const board = buildClimbBoard();
  old.replaceWith(board);
  const current = board.querySelector('.climb-stone.current') || board.querySelector('.climb-chest.open');
  if (current) {
    const br = board.getBoundingClientRect();
    const cr = current.getBoundingClientRect();
    const delta = (cr.top - br.top) - (board.clientHeight - cr.height) / 2;
    board.scrollTo({ top: board.scrollTop + delta, behavior: fx.calm() ? 'auto' : 'smooth' });
  }
}

function puffClimbDust() {
  const board = document.getElementById('climb-board');
  const current = board && board.querySelector('.climb-stone.current');
  if (!current) return;
  const dust = gameEl('span', 'climb-dust', '💨');
  current.appendChild(dust);
  setTimeout(() => dust.remove(), 750);
}

function renderClimbRound(board, question) {
  const wrap = gameEl('div', 'climb-wrap');
  wrap.appendChild(gamePromptNode(question));
  wrap.appendChild(buildClimbBoard());

  const options = gameEl('div', 'climb-options');
  question.o.forEach((opt, i) => {
    const btn = gameEl('button', `climb-option opt-tone-${i % 3}`, opt);
    btn.type = 'button';
    btn.dataset.option = opt;
    btn.onclick = () => handleGameAnswer(opt, btn);
    options.appendChild(btn);
  });
  wrap.appendChild(options);
  board.appendChild(wrap);
}

function gameWhy(question, option) {
  const e = (window.BL_GAME_WHY || {})[question.q] || null;
  return { why: e ? e.why : '', wrong: e && e.wrong ? e.wrong[option] || '' : '' };
}

function markGameOptions(question, option) {
  document.querySelectorAll('#game-board [data-option]').forEach(el => {
    el.classList.add('is-locked');
    if (el.dataset.option === question.a) el.classList.add('opt-right');
    else if (el.dataset.option === option) el.classList.add('opt-wrong');
  });
}

function showGameExplain(question, option, ok) {
  const board = document.getElementById('game-board');
  const wrap = board && board.firstElementChild;
  if (!wrap) return;
  const info = gameWhy(question, option);
  const card = gameEl('div', `game-explain ${ok ? 'good' : 'bad'}`);
  card.setAttribute('role', 'status');
  const head = gameEl('p', 'ge-head', ok ? `✅ Right: ${question.a}` : `❌ Not quite. You picked “${option}”.`);
  card.appendChild(head);
  if (!ok && info.wrong) card.appendChild(gameEl('p', 'ge-wrong', info.wrong));
  const right = gameEl('p', 'ge-why');
  right.innerHTML = `${ok ? '<b>Why it works:</b> ' : `<b>The answer is ${esc(question.a)}.</b> `}${esc(info.why || 'Check each step against the rule in the question.')}`;
  card.appendChild(right);
  if (!ok && gameState.type === 'climb' && gameState.slid) card.appendChild(gameEl('p', 'ge-note', 'You slid down one step. Get the next one right to climb back.'));
  const done = gameState.step >= GAME_INFO[gameState.type].goal;
  const next = gameEl('button', 'btn btn-green ge-next', done ? 'Finish round →' : 'Next question →');
  next.type = 'button';
  next.onclick = () => {
    if (gameState.finished) return;
    if (gameState.step >= GAME_INFO[gameState.type].goal) finishGameRound();
    else renderGameRound();
  };
  card.appendChild(next);
  wrap.appendChild(card);
  setTimeout(() => { card.scrollIntoView({ behavior: fx.calm() ? 'auto' : 'smooth', block: 'nearest' }); next.focus({ preventScroll: true }); }, 60);
}

function handleGameAnswer(option, node) {
  if (gameState.locked || gameState.finished || !gameState.currentQ) return;
  const question = gameState.currentQ;
  gameState.locked = true;
  gameState.slid = false;
  const ok = option === question.a;
  markGameOptions(question, option);

  if (ok) {
    gameState.step++;
    gameState.starsWon++;
    gameState.streak++;
    gameState.bestStreak = Math.max(gameState.bestStreak, gameState.streak);
    if (window.BLGameHooks && BLGameHooks.onStar) BLGameHooks.onStar();
    playCorrectSound();
    const praise = GAME_PRAISE[Math.floor(Math.random() * GAME_PRAISE.length)];
    speak(praise);
    setGameFeedback(`✅ ${praise}`, 'good');
    celebrateGameCorrect(node);
    adaptGameDifficulty(true);
  } else {
    gameState.misses++;
    gameState.totalMisses++;
    gameState.streak = 0;
    adaptGameDifficulty(false);
    playGentleTrySound();
    speak('Not quite.');
    wobbleGameNode(node);
    if (gameState.type === 'balloon' && node) node.classList.add('deflate');
    if (gameState.type === 'feed' && node) {
      node.classList.add('rejected');
      const face = document.getElementById('panda-face');
      if (face) {
        face.classList.add('panda-spit');
        setPandaMood('sad');
        setTimeout(() => { face.classList.remove('panda-spit'); setPandaMood('happy'); }, 900);
      }
    }
    if (gameState.type === 'climb') {
      puffClimbDust();
      if (gameState.step > 0) { gameState.step--; gameState.slid = true; setTimeout(rebuildClimbLadder, 350); }
    }
    setGameFeedback('Read why below, then carry on.', 'soft');
  }
  updateGameHud();
  showGameExplain(question, option, ok);
}

function celebrateGameCorrect(node) {
  const stage = document.getElementById('game-stage');
  if (!stage) return;

  if (node && node.getBoundingClientRect) {
    const nr = node.getBoundingClientRect();
    const sr = stage.getBoundingClientRect();
    const cx = nr.left - sr.left + nr.width / 2;
    const cy = nr.top - sr.top + nr.height / 2;
    fx.burst(stage, cx, cy, 18);
    fx.float(stage, cx, cy, '+1 ⭐');
    fx.ring(stage, cx, cy);
    fx.sparkleTrail(stage, cx, cy, 6);
  }

  const s = gameState.streak;
  if (s === 3) {
    fx.streakBanner(stage, '🔥 COMBO x3!', 'fire');
    fx.stageGlow(stage, 'fire');
    fx.combo(stage, stage.clientWidth / 2, stage.clientHeight * 0.65, 'x2 stars!');
    fx.chord(523);
    fx.shake(stage);
  } else if (s === 5) {
    fx.streakBanner(stage, '⚡ ON FIRE x5!', 'fire');
    fx.stageGlow(stage, 'fire');
    fx.burst(stage, stage.clientWidth / 2, stage.clientHeight / 2, 34);
    fx.chord(659);
    fx.shake(stage);
  } else if (s === 7) {
    fx.streakBanner(stage, '🌟 UNSTOPPABLE x7!', 'gold');
    fx.stageGlow(stage, 'ice');
    fx.starRain(stage, 24);
    fx.chord(784);
    fx.shake(stage);
  } else if (s > 7 && s % 3 === 0) {
    fx.streakBanner(stage, `🚀 x${s} STREAK!`, 'gold');
    fx.starRain(stage, 18);
    fx.chord(880);
  }

  if (gameState.type === 'balloon') {
    if (node) node.classList.add('popped');
    playTone(880, 0.09, 0);
  } else if (gameState.type === 'feed') {
    if (node) node.classList.add('eaten');
    const face = document.getElementById('panda-face');
    if (face) {
      face.classList.add('panda-chomp');
      setPandaMood('wow');
      setTimeout(() => { face.classList.remove('panda-chomp'); setPandaMood('happy'); }, 700);
    }
    const fill = document.getElementById('panda-belly-fill');
    if (fill) fill.style.width = `${Math.min(100, (gameState.step / GAME_INFO.feed.goal) * 100)}%`;
    playTone(620, 0.1, 160);
    if (gameState.streak > 0 && gameState.streak % 3 === 0) {
      const zone = document.querySelector('.panda-zone');
      if (zone) {
        zone.classList.add('panda-full');
        if (face && !fx.calm()) {
          face.classList.add('panda-dance');
          setTimeout(() => face.classList.remove('panda-dance'), 1000);
        }
        setTimeout(() => zone.classList.remove('panda-full'), 1400);
      }
    }
  } else {
    rebuildClimbLadder();
    playTone(500 + gameState.step * 45, 0.13, 0);
  }
}

function wobbleGameNode(node) {
  if (!node || !node.classList) return;
  node.classList.remove('game-wobble');
  void node.offsetWidth;
  node.classList.add('game-wobble');
}

function spawnConfetti(container, x, y, count) {
  fx.burst(container, x, y, count);
}

function gameBestKey(type) { return `bridgelearn_game_best_${type}`; }

function readGameBest(type) {
  try { return parseInt(localStorage.getItem(gameBestKey(type)) || '0', 10) || 0; } catch (e) { return 0; }
}

function saveGameBest(type, value) {
  try { localStorage.setItem(gameBestKey(type), String(value)); } catch (e) {}
}

function nextGameType(type) {
  const order = ['balloon', 'feed', 'climb'];
  return order[(order.indexOf(type) + 1) % order.length];
}

function finishGameRound() {
  gameState.finished = true;
  const info = GAME_INFO[gameState.type];
  const win = document.getElementById('game-win');
  const stage = document.getElementById('game-stage');
  const icon = gameState.type === 'climb' ? '🏆' : gameState.type === 'feed' ? '🍽️' : '🎈';

  const attempts = info.goal + gameState.totalMisses;
  const accuracy = Math.round((info.goal / Math.max(1, attempts)) * 100);
  const rating = gameState.totalMisses === 0 ? 3 : gameState.totalMisses <= 2 ? 2 : 1;
  const prevBest = readGameBest(gameState.type);
  const isNewBest = accuracy > prevBest;
  if (isNewBest) saveGameBest(gameState.type, accuracy);
  const upNext = nextGameType(gameState.type);

  let starHtml = '';
  for (let i = 1; i <= 3; i++) {
    starHtml += `<span class="star ${i <= rating ? 'on' : ''}" style="animation-delay:${i * 0.12}s">⭐</span>`;
  }

  win.innerHTML = `
    <div class="win-card">
      <div class="win-emoji">${icon}</div>
      <div class="win-rating">${starHtml}</div>
      <h2>${rating === 3 ? 'Perfect round' : 'Round complete'}</h2>
      <div class="win-stats">
        <span class="hud-chip stars">⭐ ${gameState.starsWon} star${gameState.starsWon === 1 ? '' : 's'}</span>
        <span class="hud-chip streak">🔥 Best streak ${gameState.bestStreak}</span>
        <span class="hud-chip progress">✅ ${info.goal} ${info.unit}</span>
      </div>
      <div class="win-best ${isNewBest ? 'new-best' : ''}">${isNewBest ? `🏅 New personal best: ${accuracy}%` : `🎯 Accuracy ${accuracy}% · Best ${prevBest}%`}</div>
      <div class="win-actions">
        <button class="btn btn-green" id="win-again">Play again</button>
        <button class="btn btn-purple" id="win-next">➡️ ${GAME_INFO[upNext].icon} ${GAME_INFO[upNext].title}</button>
        <button class="btn btn-blue" id="win-exit">Continue →</button>
      </div>
    </div>
  `;
  win.classList.remove('hidden');
  document.getElementById('win-again').onclick = () => startMiniGame(gameState.type);
  document.getElementById('win-next').onclick = () => startMiniGame(upNext);
  document.getElementById('win-exit').onclick = quitGame;

  playJingleSound();
  speak('Round complete.');
  fx.burst(stage, stage.clientWidth / 2, stage.clientHeight * 0.4, 46);
  fx.starRain(stage, 44);
  fx.streakBanner(stage, 'round clear ✦', 'gold');
  fx.chord(1047);
  if (window.BLGameHooks && BLGameHooks.onFinish) BLGameHooks.onFinish({ type: gameState.type, accuracy, rating, stars: gameState.starsWon });
}
