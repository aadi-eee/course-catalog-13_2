# Course Catalog · 13_2

A React Router course-catalog homework app and a standalone HTML assignment page.

## Run locally

```bash
npm install
npm start
```

## Pages

- `/` — welcome page
- `/courses` — five-course catalog
- `/courses/:id` — course details
- `/about` — project information
- `/13_2/` — standalone assignment page with the project links and practice exercises

The 13_2 page links to the React app and the existing React Portfolio. The app
has a **Back to assignments** link to return to the 13_2 page.

## Test and build

```bash
npm test -- --watchAll=false
npm run build
```

## Deploy to GitHub Pages

The `homepage` and `deploy` script are configured for
`https://aadi-eee.github.io/course-catalog-13_2/`.

```bash
npm run deploy
```
