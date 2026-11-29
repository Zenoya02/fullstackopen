# Part 5: Testing React apps

- [bloglist-frontend](bloglist-frontend): React frontend for the part 4 bloglist backend, exercises 5.1–5.16
- [bloglist-e2e](bloglist-e2e): Playwright end-to-end tests, exercises 5.17–5.23

The backend is [part4/bloglist](../part4/bloglist). The frontend's Vite proxy sends `/api` to it on port 3003.

## Running the app

```
cd ../part4/bloglist
npm run dev
```

```
cd bloglist-frontend
npm install
npm run dev
```

## Tests

Component tests (Vitest + React Testing Library):

```
cd bloglist-frontend
npm test
```

End-to-end tests need the backend in test mode (it adds `POST /api/testing/reset`) and the frontend running:

```
cd ../part4/bloglist
npm run start:test
```

```
cd bloglist-frontend
npm run dev
```

```
cd bloglist-e2e
npm install
npx playwright install chromium
npm test
```
