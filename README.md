# Website source

Source lives on `main`. GitHub Actions builds and publishes the site to GitHub Pages whenever changes are pushed to `main`.

## Run locally
    npm ci
    npm start          # http://localhost:3000

## Publish
Push changes to `main`. The `Deploy to GitHub Pages` workflow builds and publishes the site automatically. GitHub Pages must use **GitHub Actions** as its build and deployment source in the repository's Pages settings.

## Add a book review
1. Create `public/reviews/<slug>.md`.
2. Add `{ "slug": "<slug>", "title": "...", "date": "YYYY-MM-DD" }` to `src/reviews.json`.
3. Commit and push your changes to `main`.
