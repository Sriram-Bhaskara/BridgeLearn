const BLDB = (() => {
  const K = {
    users: 'bridgelearn_users',
    session: 'bridgelearn_session',
    queue: 'bridgelearn_queue',
    attempts: 'bridgelearn_attempts',
    progress: 'bridgelearn_progress',
    notes: 'bridgelearn_notes',
    seeded: 'bridgelearn_seeded_v1'
  };
  const cfg = window.BL_CONFIG || {};
  let sb = null;
  let flushing = false;
  const listeners = [];

  const read = (key, fallback) => {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  };
  const uid = (prefix) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  const online = () => navigator.onLine !== false;
  const notify = () => listeners.forEach(fn => { try { fn(status()); } catch (e) {} });

  async function hash(text) {
    const salted = `bridgelearn:${text}`;
    if (window.crypto && crypto.subtle && window.TextEncoder) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salted));
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    let h = 0;
    for (let i = 0; i < salted.length; i++) h = (h * 31 + salted.charCodeAt(i)) | 0;
    return `weak-${h}`;
  }

  function initRemote() {
    if (sb || !cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY) return;
    if (!window.supabase || !window.supabase.createClient) return;
    try {
      sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY, {
        auth: { persistSession: true, autoRefreshToken: true }
      });
    } catch (e) { sb = null; }
  }

  function status() {
    return { mode: sb ? 'supabase' : 'local', online: online(), pending: read(K.queue, []).length };
  }

  function publicProfile(user) {
    if (!user) return null;
    const { passHash, ...rest } = user;
    return rest;
  }

  async function seed() {
    if (read(K.seeded, false)) return;
    const users = read(K.users, {});
    const pass = await hash('demo123');
    const base = { board: 'CBSE', cls: 11, school: 'Demo School', classCode: 'DEMO11' };
    const people = [
      { uid: 'demo-student', email: 'student@bridgelearn.app', name: 'Asha', role: 'student', avatar: '🧑‍🎓' },
      { uid: 'demo-teacher', email: 'teacher@bridgelearn.app', name: 'Mrs Rao', role: 'teacher', avatar: '👩‍🏫' },
      { uid: 'demo-s2', email: 'kiran@bridgelearn.app', name: 'Kiran', role: 'student', avatar: '🧑' },
      { uid: 'demo-s3', email: 'meera@bridgelearn.app', name: 'Meera', role: 'student', avatar: '👧' },
      { uid: 'demo-s4', email: 'arjun@bridgelearn.app', name: 'Arjun', role: 'student', avatar: '👦' }
    ];
    people.forEach(p => {
      if (!users[p.email]) users[p.email] = { ...base, ...p, passHash: pass, isDemo: true, createdAt: new Date().toISOString() };
    });
    write(K.users, users);
    const attempts = read(K.attempts, {});
    const now = Date.now();
    const sample = (student, journey, chapter, cause, correct, minsAgo) => ({
      id: uid('att'), student_id: student, journey_id: journey, chapter_id: chapter, stage: 'q',
      answer: '', cause, source: 'rules', correct, created_at: new Date(now - minsAgo * 60000).toISOString()
    });
    attempts['demo-s2'] = [sample('demo-s2', 'p11b', 'cbse-11-physics-laws-of-motion', 'maths', false, 50), sample('demo-s2', 'c11', 'cbse-11-chemistry-some-basic-concepts-of-chemistry', 'ok', true, 30)];
    attempts['demo-s3'] = [sample('demo-s3', 'p11b', 'cbse-11-physics-laws-of-motion', 'gone', false, 45), sample('demo-s3', 'p11a', 'cbse-11-physics-motion-in-a-straight-line', 'idea', false, 20)];
    attempts['demo-s4'] = [sample('demo-s4', 'm11', 'cbse-11-maths-straight-lines', 'ok', true, 15)];
    write(K.attempts, attempts);
    const progress = read(K.progress, {});
    progress['demo-s2'] = { 'cbse-11-physics-laws-of-motion': { status: 'refreshed', at: now }, 'cbse-11-chemistry-some-basic-concepts-of-chemistry': { status: 'skipped', at: now } };
    progress['demo-s3'] = { 'cbse-11-physics-laws-of-motion': { status: 'stuck', at: now } };
    progress['demo-s4'] = { 'cbse-11-maths-straight-lines': { status: 'skipped', at: now } };
    write(K.progress, progress);
    const notes = read(K.notes, []);
    notes.push({ id: uid('note'), class_code: 'DEMO11', student_id: 'demo-s3', student_name: 'Meera', chapter_id: 'cbse-11-physics-laws-of-motion', text: 'Meera needs Class 9 “Force and Laws of Motion” before Laws of Motion: the memory has faded.', created_at: new Date(now - 40 * 60000).toISOString(), isDemo: true });
    write(K.notes, notes);
    write(K.seeded, true);
  }

  function setSession(email) { write(K.session, email); }

  async function signUp(input) {
    const email = String(input.email || '').trim().toLowerCase();
    const password = String(input.password || '');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error('Enter a valid email address.');
    if (password.length < 6) throw new Error('Use a password of at least 6 characters.');
    if (!String(input.name || '').trim()) throw new Error('Enter your name.');
    const users = read(K.users, {});
    const profile = {
      email,
      name: String(input.name).trim(),
      role: input.role === 'teacher' ? 'teacher' : 'student',
      board: input.board || 'CBSE',
      cls: Number(input.cls) || 11,
      school: String(input.school || '').trim(),
      classCode: String(input.classCode || '').trim().toUpperCase(),
      avatar: input.avatar || '😎',
      createdAt: new Date().toISOString()
    };
    const teacherKey = String(input.teacherKey || '').trim();
    if (profile.role === 'teacher') {
      if (!profile.classCode) throw new Error('Choose a class code for your class.');
      if (!/^[A-Z0-9-]{3,16}$/.test(profile.classCode)) throw new Error('Class codes use 3 to 16 letters, numbers or dashes.');
      if (!teacherKey) throw new Error('Enter the teacher key from your school admin.');
      if (!sb && teacherKey !== (cfg.LOCAL_TEACHER_KEY || '')) throw new Error('That teacher key is not valid. Ask your school admin.');
      if (!sb && Object.values(users).some(u => u.role === 'teacher' && u.classCode === profile.classCode)) throw new Error('Another teacher already uses that class code. Pick a different one.');
    }
    if (sb && online()) {
      const { data, error } = await sb.auth.signUp({
        email, password,
        options: { data: { name: profile.name, role: profile.role, board: profile.board, cls: profile.cls, school: profile.school, class_code: profile.classCode, avatar: profile.avatar, teacher_key: teacherKey } }
      });
      if (error) throw new Error(/teacher key|class code/i.test(error.message) ? error.message : (/database error/i.test(error.message) ? 'That teacher key or class code was not accepted.' : error.message));
      if (!data.user) throw new Error('Sign-up did not return a user. Check the Supabase auth settings.');
      profile.uid = data.user.id;
      if (data.session) await upsertRemoteProfile(profile);
    } else {
      if (users[email]) throw new Error('An account with this email already exists on this device. Log in instead.');
      profile.uid = uid('local');
    }
    users[email] = { ...profile, passHash: await hash(password) };
    write(K.users, users);
    setSession(email);
    notify();
    return publicProfile(users[email]);
  }

  async function upsertRemoteProfile(p) {
    if (!sb) return;
    const row = { id: p.uid, email: p.email, name: p.name, board: p.board, cls: p.cls, school: p.school, class_code: p.classCode, avatar: p.avatar };
    const { error } = await sb.from('profiles').upsert(row);
    if (error) enqueue({ table: 'profiles', op: 'upsert', row });
  }

  async function login(emailRaw, password) {
    const email = String(emailRaw || '').trim().toLowerCase();
    const users = read(K.users, {});
    if (sb && online()) {
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (!error && data.user) {
        const { data: row } = await sb.from('profiles').select('*').eq('id', data.user.id).maybeSingle();
        const meta = data.user.user_metadata || {};
        const src = row || meta;
        const profile = {
          uid: data.user.id, email,
          name: src.name || email.split('@')[0],
          role: src.role || 'student',
          board: src.board || 'CBSE',
          cls: Number(src.cls) || 11,
          school: src.school || '',
          classCode: src.class_code || '',
          avatar: src.avatar || '🧑‍🎓'
        };
        if (!row) await upsertRemoteProfile(profile);
        users[email] = { ...(users[email] || {}), ...profile, passHash: await hash(password) };
        write(K.users, users);
        setSession(email);
        flush();
        notify();
        return publicProfile(users[email]);
      }
      if (error && !users[email]) throw new Error(error.message);
    }
    const user = users[email];
    if (!user) throw new Error('No account found for this email on this device.');
    if (user.passHash !== await hash(password)) throw new Error('Wrong password.');
    setSession(email);
    notify();
    return publicProfile(user);
  }

  async function logout() {
    write(K.session, null);
    if (sb) { try { await sb.auth.signOut(); } catch (e) {} }
    notify();
  }

  function restore() {
    const email = read(K.session, null);
    if (!email) return null;
    return publicProfile(read(K.users, {})[email]);
  }

  function updateProfile(profile, patch) {
    if (!profile || profile.isGuest) return { ...profile, ...patch };
    const users = read(K.users, {});
    const next = { ...(users[profile.email] || profile), ...patch };
    users[profile.email] = next;
    write(K.users, users);
    enqueue({ table: 'profiles', op: 'upsert', row: { id: next.uid, email: next.email, name: next.name, board: next.board, cls: next.cls, school: next.school, class_code: next.classCode, avatar: next.avatar } });
    return publicProfile(next);
  }

  function recordAttempt(profile, a) {
    const row = {
      id: uid('att'),
      student_id: profile.uid,
      journey_id: a.journeyId || null,
      chapter_id: a.chapterId || null,
      stage: a.stage || 'q',
      answer: a.answer || '',
      working: a.working || '',
      cause: a.cause,
      source: a.source || 'rules',
      correct: !!a.correct,
      created_at: new Date().toISOString()
    };
    if (profile.isGuest) return row;
    const all = read(K.attempts, {});
    (all[profile.uid] = all[profile.uid] || []).push(row);
    write(K.attempts, all);
    enqueue({ table: 'attempts', op: 'insert', row });
    return row;
  }

  function setProgress(profile, chapterId, status) {
    if (!profile || profile.isGuest || !chapterId) return;
    const all = read(K.progress, {});
    const mine = all[profile.uid] = all[profile.uid] || {};
    mine[chapterId] = { status, at: Date.now() };
    write(K.progress, all);
    enqueue({ table: 'bridge_progress', op: 'upsert', row: { student_id: profile.uid, chapter_id: chapterId, status, updated_at: new Date().toISOString() }, onConflict: 'student_id,chapter_id' });
  }

  function getProgress(profile) {
    if (!profile) return {};
    return read(K.progress, {})[profile.uid] || {};
  }

  function getAttempts(profile) {
    if (!profile) return [];
    return read(K.attempts, {})[profile.uid] || [];
  }

  function addNote(profile, chapterId, text) {
    if (!profile || profile.isGuest) return null;
    const row = { id: uid('note'), class_code: profile.classCode || '', student_id: profile.uid, student_name: profile.name, chapter_id: chapterId, text, created_at: new Date().toISOString() };
    const notes = read(K.notes, []);
    notes.push(row);
    write(K.notes, notes);
    enqueue({ table: 'teacher_notes', op: 'insert', row });
    return row;
  }

  async function getClassData(classCode) {
    const code = String(classCode || '').toUpperCase();
    if (sb && online()) {
      try {
        const { data: students, error } = await sb.from('profiles').select('*').eq('class_code', code).eq('role', 'student');
        if (error) throw error;
        const ids = (students || []).map(s => s.id);
        const [att, prog, notes] = await Promise.all([
          ids.length ? sb.from('attempts').select('*').in('student_id', ids) : { data: [] },
          ids.length ? sb.from('bridge_progress').select('*').in('student_id', ids) : { data: [] },
          sb.from('teacher_notes').select('*').eq('class_code', code)
        ]);
        return {
          source: 'supabase',
          students: (students || []).map(s => ({ uid: s.id, name: s.name, email: s.email, cls: s.cls, board: s.board, avatar: s.avatar })),
          attempts: att.data || [],
          progress: (prog.data || []).map(p => ({ student_id: p.student_id, chapter_id: p.chapter_id, status: p.status })),
          notes: notes.data || []
        };
      } catch (e) {}
    }
    const users = Object.values(read(K.users, {})).filter(u => u.role === 'student' && (u.classCode || '').toUpperCase() === code);
    const attempts = read(K.attempts, {});
    const progress = read(K.progress, {});
    return {
      source: 'local',
      students: users.map(publicProfile),
      attempts: users.flatMap(u => attempts[u.uid] || []),
      progress: users.flatMap(u => Object.entries(progress[u.uid] || {}).map(([chapter_id, v]) => ({ student_id: u.uid, chapter_id, status: v.status }))),
      notes: read(K.notes, []).filter(n => (n.class_code || '').toUpperCase() === code)
    };
  }

  function enqueue(item) {
    if (!sb) return;
    const q = read(K.queue, []);
    q.push({ ...item, queuedAt: Date.now() });
    write(K.queue, q);
    notify();
    flush();
  }

  async function flush() {
    if (!sb || !online() || flushing) return;
    flushing = true;
    try {
      let q = read(K.queue, []);
      while (q.length) {
        const item = q[0];
        const table = sb.from(item.table);
        const res = item.op === 'upsert'
          ? await table.upsert(item.row, item.onConflict ? { onConflict: item.onConflict } : undefined)
          : await table.insert(item.row);
        if (res.error) {
          const msg = String(res.error.message || '');
          if (/fetch|network|Failed/i.test(msg)) break;
          if (!/duplicate key/i.test(msg)) console.warn('BridgeLearn sync dropped an item:', item.table, msg);
        }
        q = read(K.queue, []);
        q.shift();
        write(K.queue, q);
        notify();
      }
    } catch (e) {} finally {
      flushing = false;
      notify();
    }
  }

  function onStatus(fn) { listeners.push(fn); }

  window.addEventListener('online', () => { notify(); flush(); });
  window.addEventListener('offline', notify);

  return {
    init: async () => { initRemote(); await seed(); flush(); },
    signUp, login, logout, restore, updateProfile,
    recordAttempt, setProgress, getProgress, getAttempts, addNote, getClassData,
    flush, status, onStatus
  };
})();
