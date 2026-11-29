# Progress

## Completed sections

- [x] Part 0: Fundamentals of Web apps (exercises 0.1–0.6)
- [x] Part 1: Introduction to React (exercises 1.1–1.14)

## Exercises

### Part 0

| Exercise | Status | Where |
| --- | --- | --- |
| 0.1 HTML | Done (reading only, MDN HTML basics) | – |
| 0.2 CSS | Done (reading only, MDN CSS basics) | – |
| 0.3 HTML forms | Done (reading only, MDN Your first form) | – |
| 0.4 New note diagram | Done | `part0/0.4-new-note.md` |
| 0.5 Single page app diagram | Done | `part0/0.5-spa.md` |
| 0.6 New note in Single page app diagram | Done | `part0/0.6-new-note-spa.md` |

### Part 1

The apps were made with `npm create vite@latest` (React template), and the files the course says to remove were removed. Only the final state of each app is in the repo, as the course allows.

| Exercise | Status | Where |
| --- | --- | --- |
| 1.1 Course information, step 1 (Header, Content, Total) | Done | `part1/courseinfo` |
| 1.2 Course information, step 2 (Part) | Done | `part1/courseinfo` |
| 1.3 Course information, step 3 (parts as objects) | Done | `part1/courseinfo` |
| 1.4 Course information, step 4 (parts array) | Done | `part1/courseinfo` |
| 1.5 Course information, step 5 (single course object) | Done | `part1/courseinfo` |
| 1.6 unicafe, step 1 (good/neutral/bad buttons) | Done | `part1/unicafe` |
| 1.7 unicafe, step 2 (all, average, positive) | Done | `part1/unicafe` |
| 1.8 unicafe, step 3 (Statistics component) | Done | `part1/unicafe` |
| 1.9 unicafe, step 4 ("No feedback given") | Done | `part1/unicafe` |
| 1.10 unicafe, step 5 (Button, StatisticLine) | Done | `part1/unicafe` |
| 1.11* unicafe, step 6 (HTML table, no console warnings) | Done | `part1/unicafe` |
| 1.12* anecdotes, step 1 (random anecdote) | Done | `part1/anecdotes` |
| 1.13* anecdotes, step 2 (voting, state copied before changing) | Done | `part1/anecdotes` |
| 1.14* anecdotes, step 3 (anecdote with most votes) | Done | `part1/anecdotes` |

## Remaining

- Part 2: Communicating with server
- Part 3: Programming a server with NodeJS and Express
- Part 4: Testing Express servers, user administration
- Part 5: Testing React apps
- Parts 6–13: not started

## Tests and checks

| Date | What | Result |
| --- | --- | --- |
| 2026-11-29 | Checked the example app's real responses with curl: `POST /exampleapp/new_note` returns 302 to `/exampleapp/notes`, `POST /exampleapp/new_note_spa` (JSON) returns 201 `{"message":"note created"}`, `/spa` loads `main.css` and `spa.js` | Matches the diagrams |
| 2026-11-29 | Parsed and rendered all three diagrams with Mermaid 11.4.1 in a browser | 3/3 parse OK, 3/3 render |
| 2026-11-29 | `npm run lint` (oxlint) and `npm run build` for courseinfo, unicafe, anecdotes | All pass, no lint warnings |
| 2026-11-29 | courseinfo in the browser | Shows the three parts (10, 7, 14) and "Number of exercises 31" |
| 2026-11-29 | unicafe in the browser: no clicks, then good ×2, neutral ×1, bad ×1 | "No feedback given" at first, then the table shows 2/1/1, all 4, average 0.25, positive 50 % |
| 2026-11-29 | anecdotes in the browser: vote, next anecdote, vote ×2 | Vote counts go up per anecdote, "most votes" follows the leader |
| 2026-11-29 | Browser console in all three Part 1 apps | No warnings or errors |

## Unresolved issues

- Exercises 0.1–0.3 are reading tasks. They count as done, but you need to actually read the MDN pages yourself.
- Submissions: you mark the exercises done yourself in the submission system (studies.cs.helsinki.fi/stats/courses/fullstackopen). A part can't be changed after it's submitted.
- Node is v22.15.0. The course recommends v24 or newer, so upgrade before Part 3.
