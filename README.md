# BridgeLearn

**A learning transfer detector for CBSE students, Classes 1–12.**

> *"Remember? You already know this."*

BridgeLearn finds where a new chapter reuses an idea the student has already learned, in an earlier class or in another subject. It checks whether that idea is still there, and when an answer goes wrong it works out why.

**Live demo:** https://claude.ai/artifact/TbSuqbEs1kj1JrK27dDy4K

Built by **Team CodeChads, CMRIT** · Theme: **AI for Education**

---

## Contents

- [The problem](#the-problem)
- [How it works](#how-it-works)
- [Features](#features)
- [Live demo](#live-demo)
- [Running locally](#running-locally)
- [Architecture](#architecture)
- [Diagnosis pipeline](#diagnosis-pipeline)
- [Data and privacy](#data-and-privacy)
- [Configuration](#configuration)
- [Syllabus pipeline](#syllabus-pipeline)
- [Roadmap](#roadmap)

---

## The problem

Students learn the same idea several times under different names. Direct proportion is `y = k × x` in Maths, `F = m × a` in Physics and `n = M × V` in Chemistry. Each subject teaches it as if it were new. The result:

- Students relearn what they already know, which wastes classroom time.
- Students who have forgotten a prerequisite fall behind, and nobody sees the cause.
- Teachers see a wrong answer, but not whether the maths, the concept or the memory failed.

## How it works

When a student opens a chapter, BridgeLearn runs four steps:

| Step | What happens |
|---|---|
| **1. Detect** | It finds every earlier chapter that shares a concept, across subjects and classes. |
| **2. Translate** | It maps old notation to new notation, for example `y = k × x → F = m × a`. |
| **3. Check** | A short 2–3 question check. If every answer is right, the student skips ahead to what is actually new. |
| **4. Diagnose** | If an answer is wrong, it decides which of three things went wrong: *the maths slipped*, *the idea needs a refresh*, or *the memory has faded*. |

After a diagnosis, the student gets help in stages. Each stage runs only if the one before it doesn't fix the problem:

1. A targeted animated refresher, then a practice game.
2. A retry question.
3. Flash-card hints and a final question.
4. A full step-by-step explanation, and a note to the teacher.

### Bridge types

| Type | Meaning |
|---|---|
| **Vertical** | Same subject, earlier class |
| **Horizontal** | Another subject, same class |
| **Diagonal** | Another subject, earlier class |

## Features

**For students**
- Bridge alert with a connection map, a one-picture concept hub and a notation translation table.
- Animated lesson player with captions, an on-screen tutor and optional read-aloud.
- Three practice games (Balloon Pop, Feed the Panda, Treasure Climb). Their difficulty adapts to how the student is doing.
- A study kit for every chapter: revision notes and flash cards.
- Concept clusters: one idea taught across three subjects, with a worked example and a common mistake for each.
- Flash cards: a tap-through chapter brief (topics, terms, formulas, bridges, worked example, mistakes, summary). Class 11–12 Physics, Chemistry and Maths have hand-written notes; other chapters get AI notes from `/api/notes`, saved for offline use.
- Learning flow: 3 questions → a wrong answer opens explanation flash cards → an animated video on the idea → 2 retry questions → full explanation, one level deeper and a teacher note.
- A "what's actually new" screen, so study time goes where it is needed.

**For teachers**
- A class dashboard. It shows checks taken, students who are stuck, and why answers went wrong.
- A recommendation for what to recap before the next class.
- Per-student progress, automatic notes, and CSV export.

**Platform**
- The CBSE syllabus for Classes 1–12, covering Maths, Physics, Chemistry and EVS/Science.

## Future scope

- ICSE board support. The ICSE syllabus data is kept in `future/icse/` and is not loaded by the app.
- Offline-first: the app never waits on the network.
- Accessibility: text scaling, high-contrast mode, read-aloud with voice choice, sound toggle, and support for the reduced-motion setting.

## Live demo

**https://claude.ai/artifact/TbSuqbEs1kj1JrK27dDy4K**

Nothing needs to be installed. Sign in with a demo account, or choose **Try as guest**.

| Role | Email | Password |
|---|---|---|
| Student | `student@bridgelearn.app` | `demo123` |
| Teacher | `teacher@bridgelearn.app` (class code `DEMO11`) | `demo123` |

The hosted demo runs in Local mode, so it differs from a full deployment:
- **Diagnosis** uses rule-based causes and the working-pattern library. The Gemini call is turned off.
- **Accounts and progress** are saved only in the visitor's own browser.
- **Offline caching** is off, because the host does not allow a service worker.

## Running locally

Requirements: any static file server. Python is used below.

```bash
python -m http.server 8080
```

Then open http://localhost:8080. On Windows you can run `start.bat` instead.

> Serve the app over `http://`. Do not open `index.html` from `file://`, because read-aloud and the service worker need a server.

**Guest mode** skips signup. A guest's attempts are not saved.

**Teacher accounts** need a teacher key and an unused class code, so a student cannot sign up as a teacher and see a class. In Local mode the key is `TEACH-DEMO` (`LOCAL_TEACHER_KEY` in `js/config.js`).

## Architecture

Vanilla JavaScript with no build step and no framework.

| Layer | Files |
|---|---|
| Page and views | `index.html`, `css/app.css` |
| UI controller and routing | `js/app.js` |
| Bridge engine: concept index, bridge search, breadth-first search for deeper prerequisites, diagnosis | `js/engine.js` |
| Accounts and sync: Supabase plus an offline local store | `js/db.js`, `supabase/schema.sql` |
| Animated lesson player | `js/lesson.js`, `js/art.js`, `js/tutor.js`, `data/lessons.js` |
| Practice games | `js/games.js`, `css/games.css`, `data/questions.js` |
| Content | `data/concepts.js`, `data/journeys.js`, `data/clusters.js`, `data/syllabus/*.js` |
| AI diagnosis (server only) | `api/diagnose.js` |
| Offline support | `sw.js`, `manifest.json` |

Every view has a hash route (`#home`, `#chapter/<id>`, `#cluster/<id>`, `#teacher`), so the browser's Back and Forward buttons work everywhere.

## Diagnosis pipeline

AI is used only where it adds something. Questions with a fixed answer are marked by rules.

1. **Rules.** The option the student chose carries a rule-based cause.
2. **AI.** If the student wrote out their working and the device is online, the app calls `/api/diagnose`. That endpoint uses Gemini Flash, picks a live model at runtime, enforces a strict JSON schema and has a timeout.
3. **Pattern library.** If the AI is unavailable, the app matches the working against known misconception patterns.
4. **Fallback.** Otherwise it uses the rule-based cause.

The API key stays on the server and is never sent to the browser. A failed or malformed AI response always falls back to steps 3 and 4.

## Data and privacy

- BridgeLearn stores only the profile (name, board, class, school, class code, avatar) and the attempts made inside the app. It never imports marks or grades.
- Every write goes to local storage first and then syncs through a queue, so nothing is lost offline.
- On Supabase, row-level security limits each student to their own rows. Teachers see only students with their class code. A database trigger stops anyone from making themselves a teacher from the browser.

## Configuration

### Supabase accounts (optional)

Without keys, the app runs in **Local mode** and keeps data in the browser.

1. Create a project at [supabase.com](https://supabase.com).
2. Run `supabase/schema.sql` in the SQL editor.
3. Under **Authentication → Providers → Email**, turn off "Confirm email" for demos.
4. Paste the project URL and anon key into `js/config.js`.
5. In the `teacher_keys` table, replace `CHANGE-ME-TEACHER-KEY` with your own key and set `uses_left`. Share the key only with teachers.

The anon key is safe in the browser because row-level security limits what it can read and write.

### AI diagnosis (Vercel)

1. `npm install`
2. Deploy to Vercel and set `GEMINI_API_KEY` under **Settings → Environment Variables**. You can get a free key at [aistudio.google.com/apikey](https://aistudio.google.com/apikey).
3. To develop locally with the function, run `vercel dev` and put the key in a local `.env` file. That file is already gitignored, so it is never committed.

## Syllabus pipeline

Each chapter is one CSV row in `syllabus-src/`:

```
board,class,subject,strand,chapter,notation,concepts,journey,area
CBSE,8,Mathematics,maths,Direct and Inverse Proportions,y = k × x,direct-proportion;inverse-proportion,,
```

| Column | Rule |
|---|---|
| `strand` | One of `maths`, `physics`, `chemistry`, `science` |
| `concepts` | Concept ids from `data/concepts.js`, separated by `;`. Leave it blank to have tags proposed. |
| `journey` | Optional: an id from `data/journeys.js` |
| `area` | Optional: a topic group for EVS/Science chapters |

To build:

```bash
npm run tag:concepts -- syllabus-src/cbse.csv
npm run build:syllabus -- syllabus-src/cbse.tagged.csv
```

- `tag-concepts.js` runs only at build time. It uses Claude to propose concept tags for untagged rows and marks each one `check` for a person to review. It needs `ANTHROPIC_API_KEY`.
- `build-syllabus.js` rejects unknown concept ids, unknown journeys, classes outside 1–12 and duplicate chapters. Add `--allow-untagged` to keep chapters with no concept tag.

## Roadmap

- **More languages:** Hindi, Kannada, Tamil and other regional languages.
- **More boards:** state boards and other national curricula.
- **More subjects:** Biology, plus deeper coverage in Classes 11–12.
- **School integrations:** class-wide analytics and reports for parents.

---

<sub>Team CodeChads · CMR Institute of Technology</sub>
