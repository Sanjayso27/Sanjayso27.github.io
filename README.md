# Website source

Source lives on `main`. GitHub Actions builds and publishes the site to GitHub Pages whenever changes are pushed to `main`.

## Run locally
    npm ci
    npm start          # http://localhost:3000

## Publish
Push changes to `main`. The `Deploy to GitHub Pages` workflow builds and publishes the site automatically. GitHub Pages must use **GitHub Actions** as its build and deployment source in the repository's Pages settings.

## Add a book review
1. Create `public/reviews/<slug>.md`.
2. Set `"reviewSlug": "<slug>"` on the matching book in `src/books.json`.
3. Write the review in Markdown after the title, author, and read-date metadata.
4. Commit and push your changes to `main`.

## Add a book to the reading history
Add a book entry with a unique `slug`, its `title`, `author`, and `dateRead` to `src/books.json`. Use `YYYY-MM` when Goodreads only provides a month and year. The Books page sorts entries by read date, newest first.
