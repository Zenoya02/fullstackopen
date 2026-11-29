# Bloglist

The bloglist app from parts 4 and 5, extended in part 7 (exercises 8–22). The frontend and the backend are in the same repository:

```
bloglist/
  package.json   scripts for running both
  client/        Vite + React frontend
  server/        Express + MongoDB backend
```

## Setup

```
npm install
npm run install:all
```

`server/.env` needs:

```
MONGODB_URI=<database for development and production>
TEST_MONGODB_URI=<separate database for tests>
PORT=3001
SECRET=<any long random string>
```

## Running

- `npm run dev` starts the backend (port 3001) and the Vite dev server (port 5173) together. Vite forwards `/api` to the backend.
- `npm run build` builds the frontend into `client/dist`, and `npm start` then starts the backend in production mode, serving both the API and the frontend on port 3001.

## Code style

The code is formatted with Prettier (`.prettierrc`). `npm run format` formats everything and `npm run format:check` checks it. In VS Code, `.vscode/settings.json` formats files on save once the recommended Prettier extension is installed. ESLint uses `eslint-config-prettier`, so it doesn't complain about formatting.

## State management

Blogs and users from the server are handled with TanStack Query (`client/src/hooks/useBlogs.js`, `useUsers.js`). The notification and the logged in user are kept in React contexts (`client/src/contexts`), and the user is saved in localStorage only through `client/src/services/persistentUser.js`.

## Tests

- `cd server && npm test` runs the backend tests (needs `TEST_MONGODB_URI`).
- `cd client && npm test` runs the component tests.
- The course's end-to-end tests are in `../bloglist-tests`.
