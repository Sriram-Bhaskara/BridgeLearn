# BridgeLearn: Learning Transfer Detector

Team CodeChads, CMRIT. Theme: AI for Education.

When a student opens a new chapter, BridgeLearn shows what they already know from another subject or an earlier class ("Remember? You already know this"). A 2-question check follows. If an answer is wrong, it diagnoses why: the maths slipped, the idea needs a refresh, or the memory has faded. Then it plays a short animated refresher and offers a practice game and a retry question. The student gets a second retry, and if they are still stuck, a note goes to the teacher. If both answers are right, the student goes to a "what's actually new" screen that lists what they already know and what to focus on.

Browser Back and Forward work across every screen. Reading aloud is off by default: turn it on in Settings or with the lesson's Read aloud button.

## Live demo

**https://claude.ai/artifact/TbSuqbEs1kj1JrK27dDy4K**

Open it and sign in with a demo account (below), or choose **Try as guest**. Nothing needs to be installed.

The hosted demo runs in Local mode, so it works a little differently from a local run with Supabase and Vercel:
- **Diagnosis** uses the rule-based causes and the working-pattern library. The Gemini call to `/api/diagnose` is turned off.
- **Accounts and progress** are saved only in each visitor's own browser.
- **Offline caching** is off, because the hosting does not allow a service worker.

## Run it

```
start.bat
```
Or run `python -m http.server 8080` in this folder and open http://localhost:8080. Do not open the app from `file://`: speech and the service worker need http.

Demo accounts (password `demo123`):
- Student: `student@bridgelearn.app`
- Teacher: `teacher@bridgelearn.app` (class code `DEMO11`)

**Try as guest** skips signup. A guest's attempts are not saved.

New teacher accounts need a **teacher key** and an unused class code. Without that, any student could sign up as a teacher and see a class. In Local mode the key is `TEACH-DEMO` (`LOCAL_TEACHER_KEY` in `js/config.js`).

## How it fits together

| Part | Files |
|---|---|
| Page and views | `index.html`, `css/app.css` |
| UI controller | `js/app.js` |
| Bridge engine (concept index, BFS for deeper levels, diagnosis order) | `js/engine.js` |
| Accounts and sync (Supabase, plus an offline local copy) | `js/db.js`, `supabase/schema.sql` |
| Animated lesson player ("videos") | `js/lesson.js`, `js/art.js`, `js/tutor.js`, `data/lessons.js` |
| Games (Balloon Pop, Feed the Panda, Treasure Climb) | `js/games.js`, `css/games.css`, `data/questions.js` |
| Content | `data/concepts.js`, `data/journeys.js`, `data/clusters.js`, `data/syllabus/*.js` |
| AI diagnosis (server only) | `api/diagnose.js` |
| Offline | `sw.js`, `manifest.json` |

Diagnosis order:
1. The chosen option gives a rule-based cause.
2. If the student wrote working and the device is online, it calls `/api/diagnose` (Gemini), with an 8 second timeout.
3. If the AI is unreachable, it matches the working against library patterns.
4. Otherwise it uses the rule-based cause.

The app never waits on the network, and nothing is lost offline: attempts queue locally and sync when the connection returns.

## Accounts with Supabase (optional)

Without keys, the app runs in **Local mode**: accounts and attempts stay in this browser.

1. Create a free project at supabase.com.
2. Open the SQL editor and run `supabase/schema.sql`.
3. Under Authentication → Providers → Email, turn off "Confirm email" for the demo.
4. Paste the project URL and anon key into `js/config.js`.

5. Change the seeded teacher key: in the `teacher_keys` table, replace `CHANGE-ME-TEACHER-KEY` with your own key and set how many teacher signups it allows (`uses_left`). Give the key only to teachers.

The anon key is safe in the browser because row-level security limits each student to their own rows. Teachers see only students with their class code. A database trigger stops anyone from making themselves a teacher or changing a teacher's class code from the browser. Teacher signup is checked on the server: the key must be valid and the class code unused.

## AI diagnosis (Vercel)

1. `npm install`
2. Deploy the folder to Vercel and set `GEMINI_API_KEY` in the project's environment variables (Settings → Environment Variables). Never put the key in the browser code. Get a free key at [aistudio.google.com/apikey](https://aistudio.google.com/apikey).
3. `/api/diagnose` uses Gemini 2.0 Flash with a fixed JSON schema `{verdict, misconception, confidence}`. If Gemini fails, times out, or replies with something that doesn't match the schema, the app falls back to the library and rules.
4. To test locally with the function running, use `vercel dev` (needs `vercel` installed) instead of the plain Python static server, and put `GEMINI_API_KEY=...` in a local `.env` (already gitignored).

## Adding the syllabus (CBSE / ICSE, Classes 1–12)

Each chapter is one CSV row:

```
board,class,subject,strand,chapter,notation,concepts,journey
CBSE,8,Mathematics,maths,Direct and Inverse Proportions,y = k × x,direct-proportion;inverse-proportion,
```

- `strand` is one of `maths`, `physics`, `chemistry` or `biology`. Tag each chapter of a combined "Science" or "EVS" subject with the strand it belongs to.
- `concepts` lists ids from `data/concepts.js`, separated by `;`. Leave it blank to have the script propose tags.
- `journey` is optional and names an id from `data/journeys.js`.

`syllabus-src/sample.csv` is the current sample data in this format. To add a syllabus:

```
node scripts/tag-concepts.js syllabus-src/cbse.csv
node scripts/build-syllabus.js syllabus-src/cbse.tagged.csv
```

1. `tag-concepts.js` asks Claude to propose concept tags for untagged rows and marks each one `check`. It needs `ANTHROPIC_API_KEY` or `ant auth login`. Someone must review every row marked `check`.
2. `build-syllabus.js` rejects unknown concept ids, unknown journeys, classes outside 1–12 and duplicate chapters. Add `--allow-untagged` to keep chapters with no concept; they show "no bridge yet".
