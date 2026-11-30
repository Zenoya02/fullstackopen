# Full Stack Open

My exercise solutions for the [Full Stack Open](https://fullstackopen.com/en/) course by the University of Helsinki.

Each part of the course has its own directory:

- [part0](part0): Fundamentals of Web apps
- [part1](part1): Introduction to React ([courseinfo](part1/courseinfo), [unicafe](part1/unicafe), [anecdotes](part1/anecdotes))
- [part2](part2): Communicating with server ([courseinfo](part2/courseinfo), [phonebook](part2/phonebook), [countries](part2/countries))
- [part3](part3): Programming a server with NodeJS and Express ([phonebook-backend](part3/phonebook-backend), [phonebook-frontend](part3/phonebook-frontend))
  - Online phonebook: **(link added after deployment)**
- [part4](part4): Testing Express servers, user administration ([bloglist](part4/bloglist))
- [part5](part5): Testing React apps ([bloglist-frontend](part5/bloglist-frontend), [bloglist-e2e](part5/bloglist-e2e))
- [part6](part6): State management with Zustand, TanStack Query and Context ([unicafe](part6/unicafe), [anecdotes](part6/anecdotes), [query-anecdotes](part6/query-anecdotes)). This folder follows the course's [fs-statemanagement](https://github.com/fullstack-hy2020/fs-statemanagement) template, and each app has a `-tests` folder with the course's Playwright tests.
- [part7](part7): Custom hooks and an extended bloglist ([routed-anecdotes](part7/routed-anecdotes), [bloglist](part7/bloglist)). This folder follows the course's [fs-extension](https://github.com/fullstack-hy2020/fs-extension) template.
- [part8](part8): GraphQL library app ([library-backend](part8/library-backend) with Apollo Server, MongoDB and subscriptions; [library-frontend](part8/library-frontend) with Apollo Client). This folder follows the course's [fs-graphql](https://github.com/fullstack-hy2020/fs-graphql) template.
- [part9](part9): TypeScript ([healthapp](part9/healthapp), [patientor](part9/patientor), [course](part9/course), [flightdiaries](part9/flightdiaries)). This folder follows the course's [fs-typescript](https://github.com/fullstack-hy2020/fs-typescript) template.

To run one of the React apps:

```
cd part1/unicafe
npm install
npm run dev
```
