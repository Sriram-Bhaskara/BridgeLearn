# BridgeLearn - Agent Instructions

## Project
Hackathon build (12 hours, 4 people) of BridgeLearn, a learning transfer detector for CBSE students in Classes 1–12 (ICSE is future scope; its data sits unused in `future/icse/`), covering Maths, Physics, Chemistry and Biology. It is vanilla JS with no build step. Visual style, games and the lesson player are adapted from BloomPath (`d:\BloomPath`). **Never modify BloomPath.**

## Run
`python -m http.server 8080` in this folder, then open http://localhost:8080. Never open it from `file://`.

## Streams
| Stream | Owns |
|---|---|
| A: Auth and backend | `js/db.js`, `supabase/schema.sql`, the auth view, the teacher view in `js/app.js` |
| B: Engine and AI | `js/engine.js`, `data/journeys.js`, `data/concepts.js`, `api/diagnose.js`, syllabus scripts |
| C: Lessons and games | `js/lesson.js`, `data/lessons.js`, `data/questions.js`, `js/games.js` |
| D: Offline and polish | `sw.js`, `manifest.json`, `css/app.css`, `css/games-theme.css`, accessibility, demo script |

## Rules
- No comments in code unless asked.
- Use rules wherever the answer is fixed. AI is used only for diagnosis (`api/diagnose.js`) and for build-time concept tagging. No chatbot.
- Never call an AI API from the browser. `/api/diagnose` (Gemini 2.0 Flash) is the only runtime AI call; `GEMINI_API_KEY` stays server-side. `tag-concepts.js` (build-time concept tagging) still uses Claude and `ANTHROPIC_API_KEY`. Neither key nor `.env` is ever committed.
- No flashing animations.
- Visual style: dark, Gen Z. Space Grotesk for text, JetBrains Mono for formulas and labels, acid-lime `--accent` with violet/pink/cyan/mint. Use the CSS variables in `css/app.css`; no pastel or cartoon styling.
- Store only the profile (name, board, class, school, class code, avatar) and in-app attempts. Never import marks or grades.
- Write to localStorage first, then sync through the queue in `BLDB`. The UI must never wait on the network.
- Add every new file to `PRECACHE` in `sw.js`, and bump `CACHE_VERSION` before the demo.
- Do not commit unless asked.

## Data shapes
- Syllabus row: `[cls, subject, strand, chapter, notation, concepts[], journeyId?]`. The chapter id is `<board>-<cls>-<strand>-<slug>`.
- A journey has check questions `q` and `q2`, and retry questions `r` and `r2`. Each has options `[text, kind]`, where kind is `ok`, `maths`, `idea` or `gone`. Exactly one option is `ok`. `fix[kind]` is `{h, why, steps}`, and `{source}` stands for the earlier chapter's name. `next` lists what is new in the chapter.
- Bridge states (in `js/app.js`): `alert → check → diagnosis → practice → retry → retrymiss → retry2 → stuck`, and `newpart` when the student passes. Lesson and game views are transient in the history; every other view has a hash route (`#home`, `#chapter/<id>`, `#cluster/<id>`, `#teacher`).
- Teacher signup needs a teacher key: `LOCAL_TEACHER_KEY` in Local mode, and the `teacher_keys` table on Supabase, where `handle_new_user` checks it. Never send `role` from the client.
- Read aloud (`isVoiceOn`) is off by default. Sound effects (`isAudioOn`) are on.
- A question bank is `{easy, medium, hard}` lists of `{q, o: [3 options], a}`. Each concept's `bank` must name questions on that concept.
- Lesson actions: `say, title, clear, wait, actor, move, arrow, table, graph, riseRun, beaker, bars, hub, eq, highlight, ask, cheer`.
