# NOVELVERSE

A dark, responsive novel library and reading website. The initial frontend is in `index.html`; the Cloudflare Pages Functions provide the API.

## Features
- Search novels by title, author or genre
- Genre filters and featured stories
- Chapter-by-chapter reader with font-size controls
- PDF / EPUB upload support
- Admin login and publishing interface
- Cloudflare D1 for novel/chapter metadata and R2 for covers and book files

The homepage includes sample stories so the design can be previewed immediately. Sample stories are demo content, not user uploads.

## Deploy to Cloudflare Pages

1. In Cloudflare, create a Pages project and connect this GitHub repository.
2. Use the production branch `main`. For this plain HTML + Pages Functions project, the build command can be left empty and the output directory set to `/`.
3. Create a D1 database named `novelverse-db`. Open its console and run the SQL in `schema.sql`.
4. Create an R2 bucket named `novelverse-files`.
5. In Pages → Settings → Functions → D1 database bindings, add binding **DB** and select `novelverse-db`.
6. In Pages → Settings → Functions → R2 bucket bindings, add binding **BOOK_FILES** and select `novelverse-files`.
7. Add an environment variable **ADMIN_PASSWORD** (a long, unique password) and a secret **SESSION_SECRET** (at least 32 random characters). Add them to both Production and Preview if needed.
8. Redeploy after adding bindings and variables.

## Important security and storage notes
- Never put your admin password or session secret in `index.html` or commit them to GitHub.
- Uploaded novels are stored in your own R2 bucket; metadata and chapters are stored in D1.
- Only upload books you own, have permission to distribute, or that are in the public domain. A reader website should respect authors' copyrights.
- Set a custom domain and review Cloudflare's current plan limits before opening the site to the public.

## Local preview
Open `index.html` in a browser for the visual demo. The API and publishing features require Cloudflare Pages Functions plus the D1/R2 bindings above.

## API
- `GET /api/books` — public list, including chapter text
- `POST /api/login` — admin login; returns a signed bearer token
- `POST /api/books` — authenticated multipart upload for a chapter novel or PDF/EPUB
- `GET /api/books/:id/file` — stream a stored PDF/EPUB
