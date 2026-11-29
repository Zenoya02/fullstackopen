# Part 3: Programming a server with NodeJS and Express

- [phonebook-backend](phonebook-backend): Express + MongoDB backend, exercises 3.1–3.22
- [phonebook-frontend](phonebook-frontend): the phonebook from part 2, changed to use the backend (3.9, 3.11, 3.19)

The online version of the app: **(link added after deployment)**

## Running locally

The backend needs a `.env` file in `phonebook-backend`:

```
MONGODB_URI=mongodb+srv://fullstack:<password>@<your-cluster>.mongodb.net/phonebookApp?retryWrites=true&w=majority
PORT=3001
```

Then:

```
cd phonebook-backend
npm install
npm run dev
```

The backend serves the production build of the frontend from `dist` at http://localhost:3001. To work on the frontend, run `npm run dev` in `phonebook-frontend` as well. Vite proxies `/api` to the backend.

To rebuild the frontend into the backend, run `npm run build:ui` in `phonebook-backend`.

## Deploying to Render

- Root Directory: `part3/phonebook-backend`
- Build Command: `npm install`
- Start Command: `npm start`
- Environment variable: `MONGODB_URI`
