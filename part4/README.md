# Part 4: Testing Express servers, user administration

[bloglist](bloglist) is the blog list backend for exercises 4.1–4.23.

## Setup

Create `bloglist/.env`:

```
MONGODB_URI=mongodb+srv://fullstack:<password>@<your-cluster>.mongodb.net/bloglist?retryWrites=true&w=majority
TEST_MONGODB_URI=mongodb+srv://fullstack:<password>@<your-cluster>.mongodb.net/testBloglist?retryWrites=true&w=majority
PORT=3003
SECRET=<any long random string>
```

The tests empty the database they use, so `TEST_MONGODB_URI` has to point to a separate database.

```
cd bloglist
npm install
npm run dev
```

## Tests and lint

```
npm test
npm run lint
```

Run a single file with `npm test -- tests/blog_api.test.js`. Test files run one at a time (`--test-concurrency=1`) because they share the test database.

Example requests for the VS Code REST client are in `bloglist/requests`.
