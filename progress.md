# Progress

## Completed sections

- [x] Part 0: Fundamentals of Web apps (exercises 0.1–0.6)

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

## Remaining

- Part 1: Introduction to React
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

## Unresolved issues

- Exercises 0.1–0.3 are reading tasks. They count as done, but you need to actually read the MDN pages yourself.
- Submissions: you mark the exercises done yourself in the submission system (studies.cs.helsinki.fi/stats/courses/fullstackopen). A part can't be changed after it's submitted.
- Node is v22.15.0. The course recommends v24 or newer, so upgrade before Part 3.
