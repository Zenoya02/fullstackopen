# Progress

## Completed sections

- [x] Part 0: Fundamentals of Web apps (exercises 0.1–0.6)
- [x] Part 1: Introduction to React (exercises 1.1–1.14)
- [x] Part 2: Communicating with server (exercises 2.1–2.20; 2.20 still needs a live test with an API key)
- [ ] Part 3: Programming a server with NodeJS and Express. Code for 3.1–3.22 is done and tested locally; deployment (3.10, 3.11 online, 3.21) needs MongoDB Atlas and Render accounts
- [x] Part 4: Testing Express servers, user administration (exercises 4.1–4.23), tested locally; `.env` needs your Atlas URIs to run against Atlas
- [x] Part 5: Testing React apps (exercises 5.1–5.31), tested locally
- [x] Part 6: State management with Zustand, TanStack Query and Context (exercises 1–27 of the separate mooc.fi course), tested locally; needs its own submission repository (see Unresolved issues)
- [x] Part 7: Extension (exercises 1–22 of the separate mooc.fi course), tested locally; needs its own submission repository (see Unresolved issues)
- [x] Part 8: GraphQL (exercises 1–28 of the separate mooc.fi course, including the optional 25–28), tested locally; needs its own submission repository (see Unresolved issues)
- [x] Part 9: TypeScript (exercises 1–33 of the separate mooc.fi course), tested locally; needs its own submission repository (see Unresolved issues)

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

### Part 2

`part2/courseinfo` starts from the Part 1 courseinfo code, as the course says. The phonebook (2.6–2.17) is one app, and only its final version is in the repo.

| Exercise | Status | Where |
| --- | --- | --- |
| 2.1 Course information, step 6 (Course component, map) | Done | `part2/courseinfo` |
| 2.2 Course information, step 7 (sum of exercises) | Done | `part2/courseinfo` |
| 2.3* Course information, step 8 (sum with reduce) | Done | `part2/courseinfo` |
| 2.4 Course information, step 9 (many courses) | Done | `part2/courseinfo` |
| 2.5 Separate module, step 10 | Done | `part2/courseinfo/src/components/Course.jsx` |
| 2.6 Phonebook, step 1 (add names) | Done | `part2/phonebook` |
| 2.7 Phonebook, step 2 (no duplicate names) | Done; the final version asks to replace the number instead (2.15) | `part2/phonebook` |
| 2.8 Phonebook, step 3 (numbers) | Done | `part2/phonebook` |
| 2.9* Phonebook, step 4 (case-insensitive filter) | Done | `part2/phonebook` |
| 2.10 Phonebook, step 5 (Filter, PersonForm, Persons components) | Done | `part2/phonebook/src/components` |
| 2.11 Phonebook, step 6 (db.json, json-server, axios + useEffect) | Done | `part2/phonebook/db.json` |
| 2.12 Phonebook, step 7 (save to server) | Done | `part2/phonebook` |
| 2.13 Phonebook, step 8 (services module) | Done | `part2/phonebook/src/services/persons.js` |
| 2.14 Phonebook, step 9 (delete with window.confirm) | Done | `part2/phonebook` |
| 2.15* Phonebook, step 10 (replace number with PUT) | Done | `part2/phonebook` |
| 2.16 Phonebook, step 11 (success notification) | Done | `part2/phonebook/src/components/Notification.jsx` |
| 2.17* Phonebook, step 12 (error when already removed) | Done | `part2/phonebook` |
| 2.18* Countries, step 1 (search, >10 / list / single view) | Done | `part2/countries` |
| 2.19* Countries, step 2 (Show button) | Done | `part2/countries` |
| 2.20* Countries, step 3 (weather of the capital) | Done in code, only tested with a sample response, needs a real API key | `part2/countries/src/components/Weather.jsx` |

### Part 3

The backend is in `part3/phonebook-backend` and the frontend (copied from part 2 so the part 2 version stays as it was) in `part3/phonebook-frontend`. Only the final MongoDB version of the backend is in the repo, as the course allows. Because the final version uses the database, the hardcoded list from 3.1 and the duplicate-name check from 3.6 are gone (3.14 says duplicates can be ignored, and the frontend updates the number instead).

| Exercise | Status | Where |
| --- | --- | --- |
| 3.1 Phonebook backend, step 1 (GET /api/persons, npm start / npm run dev) | Done | `index.js` |
| 3.2 step 2 (/info page) | Done | `index.js` |
| 3.3 step 3 (GET one, 404) | Done | `index.js` |
| 3.4 step 4 (DELETE) | Done | `index.js` |
| 3.5 step 5 (POST) | Done; ids now come from MongoDB instead of Math.random | `index.js` |
| 3.6 step 6 (errors for missing name/number) | Done | `index.js` |
| 3.7 step 7 (morgan tiny) | Done | `index.js` |
| 3.8* step 8 (morgan shows POST body) | Done | `index.js` |
| 3.9 Frontend uses the backend | Done | `part3/phonebook-frontend` |
| 3.10 Deploy backend to the internet | **Waiting for a Render account** | – |
| 3.11 Full stack (frontend build served by the backend) | Done locally, online part waits for 3.10 | `dist`, `build:ui` script |
| 3.12 mongo.js command-line database | Done; needs your Atlas cluster address in the url | `mongo.js` |
| 3.13 Fetch from the database | Done | `models/person.js` |
| 3.14 Save to the database | Done | `index.js` |
| 3.15 Delete from the database | Done | `index.js` |
| 3.16 Error handler middleware | Done | `index.js` |
| 3.17* Update number with PUT | Done | `index.js` |
| 3.18* /api/persons/:id and /info use the database | Done | `index.js` |
| 3.19* Name at least 3 characters, error shown in the frontend | Done | `models/person.js`, frontend `App.jsx` |
| 3.20* Phone number validation | Done | `models/person.js` |
| 3.21 Deploy the database version | **Waiting for Atlas + Render** | – |
| 3.22 ESLint | Done, no warnings | `eslint.config.mjs` |

### Part 4

The bloglist backend is in `part4/bloglist`, and only its final version (after 4.23) is in the repo. Tests use the Node test runner and supertest. Test files run one after another (`--test-concurrency=1`) because they share the test database.

| Exercise | Status | Where |
| --- | --- | --- |
| 4.1 Blog list, step 1 (working npm project) | Done | `part4/bloglist` |
| 4.2 Blog list, step 2 (split into modules) | Done | `app.js`, `controllers/`, `models/`, `utils/` |
| 4.3 dummy | Done | `utils/list_helper.js`, `tests/list_helper.test.js` |
| 4.4 totalLikes | Done | same |
| 4.5* favoriteBlog | Done | same |
| 4.6* mostBlogs (without lodash) | Done | same |
| 4.7* mostLikes | Done | same |
| 4.8 GET test with supertest, async/await | Done | `tests/blog_api.test.js` |
| 4.9 id instead of _id | Done | `models/blog.js` toJSON |
| 4.10 POST creates a blog | Done | `controllers/blogs.js` |
| 4.11* likes defaults to 0 | Done | `models/blog.js` |
| 4.12* missing title or url → 400 | Done | `models/blog.js` |
| 4.13 DELETE | Done | `controllers/blogs.js` |
| 4.14 PUT (likes) | Done | `controllers/blogs.js` |
| 4.15 Users with bcrypt, GET /api/users | Done | `controllers/users.js`, `models/user.js` |
| 4.16* User validation + tests | Done | `controllers/users.js`, `tests/user_api.test.js` |
| 4.17 Blogs have a creator, populate both ways | Done | `controllers/blogs.js`, `controllers/users.js` |
| 4.18 Login with JWT | Done | `controllers/login.js` |
| 4.19 Adding a blog needs a token | Done | `controllers/blogs.js` |
| 4.20* tokenExtractor middleware | Done | `utils/middleware.js` |
| 4.21* Only the creator can delete | Done (403 for another user, 401 without a token) | `controllers/blogs.js` |
| 4.22* userExtractor only on POST and DELETE | Done | `utils/middleware.js`, `controllers/blogs.js` |
| 4.23* Tests fixed for tokens, 401 without a token | Done | `tests/blog_api.test.js` |

### Part 5

The frontend in `part5/bloglist-frontend` starts from the course's bloglist-frontend repo (its git history was removed, as the course says). It uses the part 4 backend, which got a `POST /api/testing/reset` route (only when `NODE_ENV=test`) and a `start:test` script for the end-to-end tests. The Playwright tests are a separate npm project in `part5/bloglist-e2e` and run only in Chromium.

| Exercise | Status | Where |
| --- | --- | --- |
| 5.1 Login form, show the logged in user and blogs | Done | `App.jsx`, `LoginForm.jsx` |
| 5.2 Login saved in localStorage, logout | Done | `App.jsx` (`loggedBlogappUser`) |
| 5.3 Create new blogs | Done | `BlogForm.jsx` |
| 5.4 Success and error notifications | Done | `Notification.jsx` |
| 5.5 Form hidden behind "create new blog" (Togglable) | Done | `Togglable.jsx` |
| 5.6 Form in its own component | Done | `BlogForm.jsx` |
| 5.7 view/hide blog details | Done | `Blog.jsx` |
| 5.8 Like button (PUT) | Done | `App.jsx`, `services/blogs.js` |
| 5.9 Creator name stays after liking | Done (backend PUT returns the populated user) | `part4/bloglist/controllers/blogs.js` |
| 5.10 Sorted by likes | Done | `App.jsx` |
| 5.11 Remove button with window.confirm, only for the creator | Done | `Blog.jsx`, `App.jsx` |
| 5.12 ESLint | Done, no problems | `eslint.config.js` |
| 5.13 Test: title and author shown, url and likes hidden | Done | `Blog.test.jsx` |
| 5.14 Test: url and likes shown after "view" | Done | `Blog.test.jsx` |
| 5.15 Test: like twice calls the handler twice | Done | `Blog.test.jsx` |
| 5.16 Test: BlogForm calls createBlog with the right data | Done | `BlogForm.test.jsx` |
| 5.17 E2E: login form shown | Done | `part5/bloglist-e2e/tests/blog_app.spec.js` |
| 5.18 E2E: login succeeds / fails (red error) | Done | same |
| 5.19 E2E: logged in user can create a blog | Done | same |
| 5.20 E2E: blog can be liked | Done | same |
| 5.21 E2E: creator can delete (dialog accepted) | Done | same |
| 5.22 E2E: only the creator sees remove | Done | same |
| 5.23 E2E: blogs ordered by likes | Done (this test was later replaced in 5.28, which says sorting is no longer tested) | same |
| 5.24 Routed blogs, step 1 (React Router, `/` and `/login`, logout in the nav bar) | Done | `App.jsx`, `Menu.jsx`, `main.jsx` |
| 5.25 Routed blogs, step 2 (single blog view, only logged-in users can like) | Done | `Blog.jsx`, `useMatch` in `App.jsx` |
| 5.26 Routed blogs, step 3 (`/create` view, redirect to the list after adding or deleting) | Done | `BlogForm.jsx`, `App.jsx` |
| 5.27 Routed blogs, step 4 (Vitest tests for the single blog view) | Done | `Blog.test.jsx` |
| 5.28 Routed blogs, step 5 (Playwright tests: login ok/fail, create, like, delete) | Done | `part5/bloglist-e2e/tests/blog_app.spec.js` |
| 5.29 Styled blogs, step 1 (forms) | Done with MaterialUI | `LoginForm.jsx`, `BlogForm.jsx` |
| 5.30 Styled blogs, step 2 (navigation bar, notification) | Done (AppBar, Alert) | `Menu.jsx`, `Notification.jsx` |
| 5.31 Styled blogs, step 3 (single blog view) | Done (Card) | `Blog.jsx` |

### Part 6

Part 6 moved to a separate mooc.fi course, "Full Stack Open: State management" (courses.mooc.fi/org/uh-cs/courses/full-stack-open-state-management). It now uses Zustand instead of Redux, and its exercises are numbered 0–28. `part6` is a copy of the course's template repo (fullstack-hy2020/fs-statemanagement). Its directory structure must stay exactly as it is, because the course grades it from a separate GitHub repository whose root is this folder, using the GitHub Actions workflows in `part6/.github`. For that reason `part6` has no README of its own.

Two fixes were needed in the template: `anecdotes/package.json` was missing a comma (npm couldn't read it), and `anecdotes-tests/db-test.json` was missing (the test json-server couldn't start). I added the file with the same anecdotes the tests use. The ESLint config of `query-anecdotes` also got Node globals for the provided `server.js`.

| Exercise | Status | Where |
| --- | --- | --- |
| 0 Warm up (quiz on mooc.fi) | **You answer it on mooc.fi** | – |
| 1 Unicafe revisited (Zustand) | Done | `part6/unicafe/src/store.js`, `components/` |
| 2 Running tests (unicafe workflow on `main`) | Done; tests pass locally, the workflow runs once the submission repo is pushed | `.github/workflows/unicafe-tests.yml` |
| 3 Anecdotes, step 1 (voting in the Zustand store) | Done | `part6/anecdotes/src/store.js` |
| 4 Anecdotes, step 2 (new anecdotes, uncontrolled form) | Done | `AnecdoteForm.jsx` |
| 5 Anecdotes, step 3 (AnecdoteForm and AnecdoteList) | Done | `App.jsx`, `components/` |
| 6 Anecdotes, step 4 (sorted by votes with toSorted) | Done (sorting now happens in `useAnecdotes`) | `store.js` |
| 7 Anecdotes, step 5 (Filter) | Done | `Filter.jsx`, `store.js` |
| 8 Anecdotes, step 6 (fetch from JSON Server with the Fetch API) | Done | `services/anecdotes.js` |
| 9 Anecdotes, step 7 (create on the backend) | Done | same |
| 10 Anecdotes, step 8 (votes saved on the backend) | Done | same |
| 11 Anecdotes, step 9 (notification store, five seconds) | Done | `notificationStore.js`, `Notification.jsx` |
| 12 Anecdotes, step 10 (delete anecdotes with zero votes) | Done | `AnecdoteList.jsx`, `store.js` |
| 13 Anecdotes checkup (Playwright tests, workflow on `main`) | Done; 14/14 locally | `.github/workflows/anecdotes-tests.yml` |
| 14 Anecdotes, step 11 (test: state from the backend) | Done | `part6/anecdotes/src/store.test.js` |
| 15 Anecdotes, step 12 (test: list gets anecdotes sorted) | Done | same |
| 16 Anecdotes, step 13 (test: list gets filtered anecdotes) | Done | same |
| 17 Anecdotes, step 14 (test: voting adds a vote) | Done | same |
| 18 Anecdotes, final check (`verify:tests-are-real`, workflow on `main`) | Done; passes locally | `.github/workflows/anecdotes-test-tests.yml` |
| 19 Query anecdotes, step 1 (TanStack Query, error page) | Done | `part6/query-anecdotes/src/hooks/useAnecdotes.js`, `App.jsx` |
| 20 Query anecdotes, step 2 (create) | Done | same, `requests.js` |
| 21 Query anecdotes, step 3 (vote) | Done | same |
| 22 Query anecdotes, step 4 (custom hook) | Done | `hooks/useAnecdotes.js` |
| 23 Query anecdotes, checkup (workflow 1 on `main`) | Done; 8/8 locally | `.github/workflows/query-anecdotes-tests1.yml` |
| 24 Query anecdotes, step 5 (notification with Context API) | Done | `NotificationContext.jsx` |
| 25 Query anecdotes, step 6 (error notification in onError) | Done (shows the server's "too short anecdote…" message) | `hooks/useAnecdotes.js` |
| 26 Query anecdotes, step 7 (NotificationContext.jsx, useNotify) | Done | `hooks/useNotify.js` |
| 27 Query anecdotes, final check (workflow 2 on `main`) | Done; 5/5 locally | `.github/workflows/query-anecdotes-tests2.yml` |
| 28 Your GitHub repository (link on mooc.fi) | **Needs the submission repo, then you enter the link** | – |

### Part 7

Part 7 also moved to a separate mooc.fi course, "Full Stack Open: Extension" (courses.mooc.fi/org/uh-cs/courses/full-stack-open-extension), with 22 exercises plus a warm-up quiz and the repository link. `part7` is a copy of the course's template repo (fullstack-hy2020/fs-extension), and like part 6 it is graded from a separate GitHub repository whose root is this folder. Chapters 3 (Vite internals and esbuild) and 4 (class components, error boundaries, code organization, security, trends) are reading only.

The bloglist exercises say they assume part 5 exercises 5.24–5.28. Those were new to part 5 since I did it, so I did part 5e (5.24–5.31) first; see the Part 5 table. For exercises 12–15 the course lets you choose Zustand or TanStack Query + Context. I used TanStack Query + Context, since Zustand was already used in part 6. The exercise list on mooc.fi skips number 16. The course's tests describe it as a `services/persistentUser.js` module (`getUser`, `saveUser`, `removeUser`) that is the only code touching localStorage, and that is what I built.

| Exercise | Status | Where |
| --- | --- | --- |
| 0 Warmup (quiz on mooc.fi) | **You answer it on mooc.fi** | – |
| 1 useField hook | Done | `part7/routed-anecdotes/src/hooks/index.js`, `CreateNew.jsx` |
| 2 useField with reset | Done (reset button clears the fields) | same |
| 3 Fixing the spread issue | Done (`reset` is destructured out before spreading, no React warning) | `CreateNew.jsx` |
| 4 useAnecdotes, step 1 (fetch) | Done | `hooks/index.js` |
| 5 useAnecdotes, step 2 (addAnecdote) | Done | same |
| 6 useAnecdotes, step 3 (deleteAnecdote, no props from App) | Done; also added `remove` to the service | `hooks/index.js`, `AnecdoteList.jsx`, `App.jsx`, `services/anecdotes.js` |
| 7 Anecdotes checkup (workflow on `main`) | Done; 20/20 locally | `.github/workflows/routed-anecdotes.yaml` |
| 8 Bloglist, step 1 (frontend and backend in one repository) | Done: `bloglist/client` (from part 5), `bloglist/server` (from part 4), root `package.json` with `dev` (concurrently), `build`, `start`; the server serves `client/dist` in production | `part7/bloglist` |
| 9 Bloglist, step 2 (error boundary, nav bar outside it) | Done | `components/ErrorBoundary.jsx`, `App.jsx` |
| 10 Bloglist, step 3 ("Page not found" for unknown routes) | Done | `components/NotFound.jsx`, `path="*"` route |
| 11 Bloglist, step 4 (Prettier) | Done: `.prettierrc`, `format` scripts, `eslint-config-prettier`, VS Code format on save | `bloglist/.prettierrc`, `bloglist/.vscode` |
| 12 Bloglist, step 5 (notification with useReducer + context) | Done | `contexts/NotificationContext.jsx`, `hooks/useNotification.js` |
| 13 Bloglist, step 6 (blogs with TanStack Query: list, create) | Done | `hooks/useBlogs.js` |
| 14 Bloglist, step 7 (like and delete) | Done | same |
| 15 Bloglist, step 8 (logged-in user with context) | Done | `contexts/UserContext.jsx`, `hooks/useUser.js` |
| 16 (persistent user service, only described by the tests) | Done | `services/persistentUser.js` |
| 17 Bloglist, step 9 (`/users` view) | Done | `pages/UsersPage.jsx` |
| 18 Bloglist, step 10 (single user view) | Done | `pages/UserPage.jsx` |
| 19 Bloglist, step 11 (show comments, `POST /api/blogs/:id/comments`) | Done; backend has a `comments` field, the endpoint and 3 new tests | `server/controllers/blogs.js`, `components/Comments.jsx` |
| 20 Bloglist, step 12 (add comments from the frontend) | Done | `components/Comments.jsx`, `hooks/useBlogs.js` |
| 21 Bloglist, step 13 (styling of the new features) | Done with MaterialUI (tables, lists, cards, alert) | `pages/`, `components/` |
| 22 Bloglist checkup (workflow on `main`) | Done; 17/17 locally | `.github/workflows/bloglist.yaml` |
| Your GitHub repository (link on mooc.fi) | **Needs the submission repo, then you enter the link** | – |

### Part 8

Part 8 is the separate mooc.fi course "Full Stack Open: GraphQL" (courses.mooc.fi/org/uh-cs/courses/full-stack-open-graphql). `part8` is a copy of the course's template repo (fullstack-hy2020/fs-graphql), whose root must stay `.github`, `library-backend`, `library-frontend`, `tests-chapter4` and `tests-chapter5`. Only the final version of the backend (database, users, subscriptions) is in the repo, so the in-memory data of exercises 1–7 is gone, but the same queries still work; I checked them with the course's original 7 books.

The backend follows the material's file layout: `index.js`, `db.js`, `server.js` (express + Apollo + websocket), `schema.js`, `resolvers.js` and `models/`. Every user has the hardcoded password `secret`, as in the material. When a book is added, the frontend shows the subscription notice with `window.alert`, which the exercise suggests. A notification inside the page would also contain the book's title and author, and the course's end-to-end tests look those texts up on the page, so they would find two matches and fail.

| Exercise | Status | Where |
| --- | --- | --- |
| 0 Warmup (quiz on mooc.fi) | **You answer it on mooc.fi** | – |
| 1 bookCount and authorCount | Done | `library-backend/resolvers.js` |
| 2 allBooks | Done | same |
| 3 allAuthors with bookCount | Done | same |
| 4 allBooks with author | Done | same |
| 5 allBooks with genre (and both parameters) | Done | same |
| 6 addBook (creates a missing author) | Done | same |
| 7 editAuthor (null for an unknown author) | Done | same |
| 8 Authors view | Done | `library-frontend/src/components/Authors.jsx` |
| 9 Books view (without genres) | Done | `Books.jsx`, `BookTable.jsx` |
| 10 Adding a book (labels title, author, published, genre; views stay up to date) | Done | `NewBook.jsx`, `utils/apolloCache.js` |
| 11 Authors birth year | Done | `BirthYearForm.jsx` |
| 12 Birth year with a select of existing authors | Done | same |
| 13 Database, part 1 (split into files, MongoDB) | Done | `index.js`, `db.js`, `server.js`, `schema.js`, `resolvers.js`, `models/` |
| 14 Database, part 2 (all queries and mutations with the database) | Done, including the author parameter and bookCount | `resolvers.js` |
| 15 Database, part 3 (validation errors as GraphQLError) | Done | `resolvers.js` |
| 16 Users and login (me, createUser, login; addBook and editAuthor need a token) | Done | `models/user.js`, `server.js` context, `resolvers.js` |
| 17 Checkup (`_resetDatabase`, workflow enabled) | Done; 23/23 locally | `.github/workflows/test-chapter4.yml` |
| 18 Listing books after the backend changes | Done | `queries.js` |
| 19 Log in (login view, token header, buttons only when logged in) | Done | `LoginForm.jsx`, `App.jsx`, `main.jsx` |
| 20 Books by genre, part 1 | Done | `Books.jsx` |
| 21 Books by genre, part 2 (recommendations by favorite genre) | Done | `Recommend.jsx` |
| 22 Books by genre with GraphQL | Done (the genre filter is a query parameter) | `Books.jsx`, `queries.js` |
| 23 Up-to-date cache and recommendations | Done (a new book is added to the cached list of all books and of each of its genres) | `utils/apolloCache.js` |
| 24 Checkup (Playwright tests, workflow enabled) | Done; 16/16 locally | `.github/workflows/test-chapter5.yml` |
| 25 Optional: subscription bookAdded (server) | Done | `server.js`, `resolvers.js`, `schema.js` |
| 26 Optional: subscription in the client, notify the user | Done (window.alert) | `App.jsx`, `main.jsx` |
| 27 Optional: keep the books view updated from the subscription | Done (no duplicates) | `App.jsx`, `utils/apolloCache.js` |
| 28 Optional: n+1 in allAuthors/bookCount | Done (one aggregate query counts all books) | `resolvers.js` |
| 29 Your GitHub repository (link on mooc.fi) | **Needs the submission repo, then you enter the link** | – |

### Part 9

Part 9 is the separate mooc.fi course "Full Stack Open: TypeScript" (courses.mooc.fi/org/uh-cs/courses/full-stack-open-typescript). `part9` is a copy of the course's template repo (fullstack-hy2020/fs-typescript). Exercise 17 adds a `course` folder to it, as the exercise says.

The course runs TypeScript files directly with `node` (type stripping), which works by default from Node 23.6 and in the GitHub workflows (Node 24). My Node is 22.15, so I ran the scripts locally with `NODE_OPTIONS=--experimental-strip-types`; the scripts themselves are as in the material. The new Vite template uses TypeScript 7, which typescript-eslint does not support yet, so the flight diaries frontend uses TypeScript 6. The `course` app keeps Vite's own linter (oxlint).

| Exercise | Status | Where |
| --- | --- | --- |
| 0 Warmup (quiz on mooc.fi) | **You answer it on mooc.fi** | – |
| 1 Body mass index (`npm run calculateBmi`) | Done | `part9/healthapp/bmiCalculator.ts` |
| 2 Exercise calculator (`npm run calculateExercises`, Result interface) | Done | `exerciseCalculator.ts` |
| 3 Command line arguments, error handling | Done | both calculators, `utils.ts` |
| 4 Express, GET /hello, `npm start` / `npm run dev` | Done | `index.ts` |
| 5 GET /bmi with query parameters | Done | `index.ts` |
| 6 ESLint | Done, no problems | `eslint.config.mjs` |
| 7 POST /exercises | Done ("parameters missing" / "malformatted parameters") | `index.ts` |
| 8 Checkup (healthapp tests, workflow enabled) | Done; 11/11 locally | `.github/workflows/healthapp-e2e-tests.yml` |
| 9 Patientor backend, step 1 (project, GET /api/ping) | Done | `part9/patientor/backend` |
| 10 Step 2 (frontend pings the backend) | Done (cors) | `src/index.ts` |
| 11 Step 3 (Diagnosis type, /api/diagnoses) | Done | `data/diagnoses.ts`, `routes/diagnoses.ts` |
| 12 Step 4 (GET /api/patients without ssn, utility type) | Done | `services/patientService.ts`, `types.ts` |
| 13 Step 5 (POST /api/patients, uuid) | Done | `routes/patients.ts` |
| 14 Step 6 (parsing, gender as a const object type) | Done; the final version validates with Zod (exercise 15) | `types.ts`, `utils.ts` |
| 15 Step 7 (Zod validation) | Done | `utils.ts`, `middleware.ts` |
| 16 Checkup (API tests, workflow enabled) | Done; 8/8 locally | `.github/workflows/patientor-api-tests.yml` |
| 17 Course, step 1 (Header, Content, Total with typed props) | Done | `part9/course` |
| 18 Course, step 2 (union of course parts, Part with an exhaustive switch, "special" part) | Done | `src/types.ts`, `components/Part.tsx` |
| 19 Flight diaries, step 1 (list the diaries) | Done (Vite proxy to the backend) | `part9/flightdiaries/frontend` |
| 20 Step 2 (add entries) | Done | `components/DiaryForm.tsx` |
| 21 Step 3 (show the backend's error) | Done | `utils.ts`, `App.tsx` |
| 22 Step 4 (date input and radio buttons) | Done, no ESLint errors or disabled rules | `components/DiaryForm.tsx` |
| 23 Patientor, step 1 (GET /api/patients/:id with entries) | Done | backend `routes/patients.ts` |
| 24 Step 2 (patient page in the frontend) | Done (gender icons) | frontend `components/PatientPage` |
| 25 Step 3 (entry types in the backend) | Done (full data from `patients-full.ts`) | backend `types.ts` |
| 26 Step 4 (list entries with date, description, codes) | Done | `PatientPage/EntryDetails.tsx` |
| 27 Step 5 (diagnosis names from /api/diagnoses) | Done | `App.tsx`, `services/diagnoses.ts` |
| 28 Step 6 (entry details by type, exhaustive switch) | Done (icons, health rating) | `EntryDetails.tsx` |
| 29 Step 7 (POST /api/patients/:id/entries for all types) | Done (Zod discriminated union) | backend `utils.ts`, `routes/patients.ts` |
| 30 Step 8 (form for one entry type, error from the backend) | Done | `PatientPage/AddEntryForm.tsx` |
| 31 Step 9 (form for all entry types) | Done | same |
| 32 Step 10 (date inputs, rating select, multiple select for codes) | Done | same |
| 33 Final check (e2e tests, workflow enabled) | Done; 6/6 locally | `.github/workflows/patientor-e2e-tests.yml` |
| 34 Your GitHub repository (link on mooc.fi) | **Needs the submission repo, then you enter the link** | – |

## Remaining

- Part 3: deployment (3.10, 3.11 online, 3.21)
- Part 6: separate submission repository, then exercises 0 and 28 on mooc.fi
- Part 7: separate submission repository, then the warm-up and repository exercises on mooc.fi
- Part 8: separate submission repository, then exercises 0 and 29 on mooc.fi
- Part 9: separate submission repository, then exercises 0 and 34 on mooc.fi
- Part 10 (in progress): `part10/rate-repository-app` has exercises 1–26 done, plus the optional 27 (reviews infinite scrolling, not fully confirmed in the browser). Jest 3/3, lint clean, and checked on Expo web against the course's `rate-repository-api`: list, search, ordering, infinite scrolling, sign in/out, sign up, single repository, create, view and delete reviews. Still to do: 28 (publish with EAS Update and put the QR code in a README; needs your Expo account and a publicly reachable API), 29 (repo link on mooc.fi), and a Part 10 table in this file. The API is in `part10/rate-repository-api`, which git ignores (cloned from fullstack-hy2020/rate-repository-api; its `.npmrc` turns off install scripts, so run `npm rebuild sqlite3 --ignore-scripts=false` once after `npm install`).
- Parts 11–13: not started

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
| 2026-11-29 | oxlint and `npm run build` for part2 courseinfo, phonebook, countries | All pass |
| 2026-11-29 | part2 courseinfo in the browser | Both courses render, totals 42 and 10, console clean |
| 2026-11-29 | phonebook with json-server: initial load, filter "arto", add person, replace number, delete | List loads from the server, filter shows only Arto Hellas, "Added …" and "Changed number of …" in green, confirm texts correct, changes saved in db.json |
| 2026-11-29 | phonebook 2.17: person deleted on the server, then the number changed in the app | Red "Information of … has already been removed from server", person removed from the list, only the expected 404 in the console (no uncaught promise error) |
| 2026-11-29 | countries: "s", "swi", "fin", "united" + Show | "Too many matches, specify another filter", single country view (capital, area, languages, flag), list of 5 with Show buttons, Show opens United Kingdom |
| 2026-11-29 | countries weather without a key | OpenWeatherMap answers 401, the app shows "Could not load weather for …" and doesn't crash |
| 2026-11-29 | countries weather with a sample OpenWeatherMap response fed in the browser | Shows "Weather in Helsinki", temperature, icon and wind; request uses the capital's coordinates with units=metric |
| 2026-11-29 | Part 3 tests use a temporary in-memory MongoDB (mongodb-memory-server, outside the repo), because Atlas isn't set up yet | – |
| 2026-11-29 | Backend API with curl: GET all/one, missing id, malformed id, /info, POST (missing field, short name, bad numbers 1234556, 1-22334455, 10-22-334455, 12-3456, good 09-1234556 and 040-22334455), PUT (ok, invalid number, missing person), DELETE, unknown endpoint | 200/404/400 `malformatted id`/400 with validation messages/204/404 `unknown endpoint` as expected; invalid PUT leaves the old number |
| 2026-11-29 | morgan output | `POST /api/persons 200 80 - 1.6 ms {"name":…,"number":…}`; body only for POST |
| 2026-11-29 | Full app at http://localhost:3001 (backend serving `dist`): short name, bad number, add, update, bad update, delete | Server validation errors shown in red, success messages in green, list and database stay in sync |
| 2026-11-29 | Frontend dev server (`npm run dev`, Vite proxy to 3001) | List loads from the backend, console clean |
| 2026-11-29 | `mongo.js` with the url pointed at the test database | No args → "give password as argument"; adding prints `added Anna number 040-1234556 to phonebook`; listing prints `phonebook:` and the entries |
| 2026-11-29 | `npm run lint` in the backend, plus a test snippet with style errors | No problems in the code; the snippet shows quote, semicolon, eqeqeq and trailing-space errors, so the rules are active |
| 2026-11-29 | Part 4 `npm test` against a temporary in-memory MongoDB, run 3 times | 40/40 pass each time (list helper 16, blog API 15, user API 9) |
| 2026-11-29 | Part 4 `npm run lint` | No problems |
| 2026-11-29 | Running bloglist server: create user, log in, add a blog with the token, GET blogs and users | User created without passwordHash, blog saved with its creator, GET blogs shows the user's username and name, GET users shows their blogs |
| 2026-11-29 | Part 5 `npm test` (Vitest) in bloglist-frontend | 4/4 pass |
| 2026-11-29 | Part 5 `npm run lint` and `npm run build` in bloglist-frontend | No problems, build ok |
| 2026-11-29 | Part 5 Playwright tests (backend in test mode + frontend dev server + in-memory MongoDB), run 3 times | 8/8 pass each time |
| 2026-11-29 | Part 5 manual check in the browser: log in, reload, like, logout | Still logged in after reload, creator name stays after like, logout removes `loggedBlogappUser`, console clean |
| 2026-11-29 | Part 4 `npm test` again after adding the testing router | 40/40 pass |
| 2026-11-29 | Part 5e (5.24–5.31) `npm test`, `npm run lint`, `npm run build` | 5/5 pass, lint clean, build ok |
| 2026-11-29 | Part 5e Playwright tests, 6 runs | 5/5 on runs 2–6; run 1 had one timeout while Vite was still pre-bundling MaterialUI on its first page load |
| 2026-11-29 | Part 5e in the browser: blog table, open a blog, reload on `/blogs/:id` | Styled nav bar and table, single blog card with like and delete for its creator, the view still shows after a reload |
| 2026-11-30 | Part 9 healthapp: `tsc`, `npm run lint`, calculators from the command line | No errors; `calculateBmi 180 74` → Normal range, `180 91` → Overweight, `calculateExercises 2 1 0 2 4.5 0 3 1 0 4` and `2 3 0 2 4.5 0 3 1` give the course's example objects; bad and missing arguments print an error |
| 2026-11-30 | Part 9 `healthapp-tests` (app running on port 3000) | 11/11 pass; `/bmi?height=180&weight=72` and the /exercises example give exactly the course's responses |
| 2026-11-30 | Part 9 patientor backend `tsc`, `npm run lint`, curl: ping, list without ssn, one patient, 404, entries of all three types, missing discharge, bad date and rating, unknown type | No errors; valid entries saved, invalid ones get 400 with the Zod issues |
| 2026-11-30 | Part 9 `patientor-api-tests` | 8/8 pass |
| 2026-11-30 | Part 9 patientor frontend `npm run build` (tsc + vite) and `npm run lint` | Both pass |
| 2026-11-30 | Part 9 `patientor-tests` (built frontend served with `vite preview` on 5173, backend on 3001, as in the workflow) | 6/6 pass |
| 2026-11-30 | Part 9 patientor in the browser: patient page, empty entry form, Hospital entry | Entries with diagnosis names; the backend's validation errors are shown in the form; the Hospital entry appears with its discharge |
| 2026-11-30 | Part 9 course app: build, oxlint, browser | All part kinds render, "Number of exercises 69", console clean |
| 2026-11-30 | Part 9 flight diaries frontend: build, lint, browser with the backend | List loads through the proxy; adding without a date shows "Error: incorrect date: Invalid ISO date"; a valid entry is added and the form clears |
| 2026-11-30 | Part 8 `tests-chapter4` (backend tests with an in-memory MongoDB) | 23/23 pass |
| 2026-11-30 | Part 8 `tests-chapter5` (Playwright, the test backend + frontend), 2 runs | 16/16 pass each time (one earlier run was interrupted before it finished) |
| 2026-11-30 | Part 8 frontend `npm run lint` and `npm run build` | Lint clean, build ok |
| 2026-11-30 | Part 8 backend with the course's 7 books, through Apollo's `executeOperation` | bookCount 7, authorCount 5; `allBooks(author: "Robert Martin")` → Clean Code, Agile software development; genre refactoring → 4 books; both parameters → Clean Code; new author Reijo Mäki with born null and bookCount 1; editAuthor sets 1958 and returns null for an unknown name; a too-short author name gives a validation error |
| 2026-11-30 | Part 8 n+1 check: database queries made by `allAuthors { name bookCount }` | 2 queries in total (authors + one aggregate), the counts are right |
| 2026-11-30 | Part 8 subscription in the browser: books view open, a book added from outside the page | Alert "a new book was added: Demons by Fyodor Dostoevsky", the book appears in the table without a reload, and the new genre gets a button |
| 2026-11-29 | Part 7 `routed-anecdotes-tests` (Playwright + source checks), `npm run lint` | 20/20 pass on 2 runs, lint clean |
| 2026-11-29 | Part 7 bloglist server `npm test` (with the new comment tests), `npm run lint` | 43/43 pass, lint clean |
| 2026-11-29 | Part 7 bloglist client `npm test`, `npm run lint`, `npm run build`, `npm run format:check` | 5/5 pass, lint clean, build ok, Prettier clean |
| 2026-11-29 | Part 7 `bloglist-tests` (Playwright: error boundary, not found, persistent user, users view, comments), 5 runs | First run 16/17: the users-view row check also matched blog list rows that were still on screen. Changed the blog list from a table to a list, then 17/17 on the next 4 runs (the last with nothing else on the ports) |
| 2026-11-29 | Part 7 bloglist `npm run build && npm start` (production) | `/`, `/users`, `/blogs/:id` return the app, `/api/blogs` returns JSON, unknown `/api/...` paths return 404 `unknown endpoint` |
| 2026-11-29 | Part 7 bloglist `npm run dev` in the browser: log in, users table, create a blog, like, comment, user page | Server on 3001 and Vite on 5173 started together; everything worked and the new blog showed on the user page; no console errors after a fresh load |
| 2026-11-29 | Part 6 unicafe: course Playwright tests (`unicafe-tests`), `npm run lint` | 6/6 pass, lint clean |
| 2026-11-29 | Part 6 anecdotes (Zustand, before the backend) in the browser: vote, create | Voted anecdote moves to the top, new anecdote added with 0 votes, form cleared |
| 2026-11-29 | Part 6 anecdotes `npm test` (Vitest store tests) and `npm run lint` | 4/4 pass, lint clean |
| 2026-11-29 | Part 6 `anecdotes-tests`: verify-tests-exist, `verify:tests-are-real` (no-assertion check + mutation check) | All pass; the tests fail when the store can't change state |
| 2026-11-29 | Part 6 `anecdotes-tests` Playwright, run 2 times | 14/14 pass each time |
| 2026-11-29 | Part 6 anecdotes in the browser with json-server: create, filter, delete | "you created '…'" notification, filter shows only matches, delete removes the anecdote from db.json |
| 2026-11-29 | Part 6 `query-anecdotes-tests` Playwright (all, then `test:anecdotes` and `test:notifications` separately), `npm run lint` | 13/13 pass on 2 full runs, 8/8 and 5/5 separately, lint clean |
| 2026-11-29 | Part 6 query-anecdotes in the browser: server off, then on: vote, too-short anecdote | Only "anecdote service not available due to problems in server" while off; vote notification and "too short anecdote, must have length 5 or more" notification when on |

## Unresolved issues

- Exercises 0.1–0.3 are reading tasks. They count as done, but you need to actually read the MDN pages yourself.
- Submissions: you mark the exercises done yourself in the submission system (studies.cs.helsinki.fi/stats/courses/fullstackopen). A part can't be changed after it's submitted.
- 2.20 needs a live test: create a free OpenWeatherMap key and start countries with `VITE_SOME_KEY` set (see `part2/README.md`). New keys can take a while to start working.
- Part 3 deployment needs you to (1) create a free MongoDB Atlas cluster and database user, and (2) sign in to Render with GitHub. The settings are in `part3/README.md`. After deploying, the link goes into both READMEs.
- Part 4 needs `MONGODB_URI` and a separate `TEST_MONGODB_URI` in `part4/bloglist/.env` to run against Atlas (see `part4/README.md`). Right now the local `.env` points to a temporary in-memory database that only exists while testing.
- The course's example numbers like `39-44-5323523` are invalid under the 3.20 rules (two dashes), so the database version rejects them. That's expected.
- Node is v22.15.0. The course recommends v24 or newer, so upgrade before Part 3. (The Part 6 GitHub workflows use Node 24.)
- Part 6 is graded from its own GitHub repository, whose root must be exactly the contents of `part6` (only `.github`, `.gitignore` and the six app/test folders). The workflows only run there, not in this repo. Creating that repo needs your OK. After that, `git subtree push --prefix part6 <repo-url> main` copies the contents of `part6` to the new repo's root, and all five workflows have to pass there. Then you answer exercise 0 (the warm-up quiz) and exercise 28 (the repo link) on mooc.fi, and lock each chapter there.
- Part 7 works the same way as part 6: its own GitHub repository with the contents of `part7` at the root (`.github`, `.gitignore`, `routed-anecdotes`, `routed-anecdotes-tests`, `bloglist`, `bloglist-tests`), all workflows passing there, then the warm-up and repository exercises on mooc.fi. The bloglist workflow starts its own MongoDB, so it needs no Atlas account.
- Part 8 works the same way: its own GitHub repository with the contents of `part8` at the root, both workflows passing there (they use in-memory MongoDB, so no Atlas account is needed), then exercises 0 and 29 on mooc.fi. To run the library app yourself, `library-backend/.env` needs `MONGODB_URI` and `JWT_SECRET` (the local one points to the temporary test database).
- Part 9 works the same way: its own GitHub repository with the contents of `part9` at the root, all three workflows passing there, then exercises 0 and 34 on mooc.fi. No accounts are needed; all data is in memory.
