# lokman.org

The source of lokman.org. Pushing to `main` rebuilds the site on GitHub Pages in a minute or two (watch it under the Actions tab).

## How to edit this site

**Change text on a page.** Each page is one Markdown file in `src/pages/`. The file's path is the page's address:

| File | Address |
| --- | --- |
| `src/pages/index.md` | / (about) |
| `src/pages/research/_grants.md` and `_note.md` | grants and closing line at the bottom of /research/ |
| `src/pages/research/dissertation.md` | /research/dissertation/ |
| `src/pages/writing/index.md` | /writing/ |
| `src/pages/writing/home-away-from-home.md` | /writing/home-away-from-home/ |
| `src/pages/media/index.md` | /media/ |
| `src/pages/teaching.md` | /teaching/ |
| `src/pages/zh.md` | /zh/ (中文) |

Open the file, edit the Markdown, save. Leave the block between the two `---` lines at the top alone, except `title` and `description` (the line search engines and link previews show).

**Add an academic publication.** Publications live in `src/data/publications.yaml`, one entry each, and the research page is built from it in date order. Copy an existing entry of the same type, change the fields, save. The field list is at the top of the file. If you make a typo, the build stops and the error names the entry and the field (e.g. `003 How Journalists Understand… venue: Required`). Add `selected: true` to show an entry on the homepage.

**Add an essay or interview.** Copy an existing bullet in the right list and change it. On the media page each year shows its first five entries and, when three or more are left over, folds them inside a `<details>` block; put new items at the top of their year. Lists run newest first, so new items go at the top of their section. Links to pages of this site start with `/`, e.g. `[cv](/docs/2026-cv.pdf)`.

**Add a file (a new CV, slides).** Put it in `public/`. Its address is its path inside `public/`: `public/docs/2026-cv.pdf` → lokman.org/docs/2026-cv.pdf. The `cv` link in the menu points to `/docs/2026-cv.pdf`; change it in the layout when a new CV goes up.

**Change the menu or the footer.** Both are in `src/layouts/Page.astro`, the one layout every page uses. Grey boxes on pages (`<div class="placeholder">`) mark text still to be written; delete the box when the text is in.

**See your changes before they go live.** In Zed's terminal: `npm run dev`, then open http://localhost:4321/lokmanorgtest/ (just http://localhost:4321/ after switchover). The page updates as you save. Stop with Ctrl+C.

**Every session:** pull first, then edit, commit with a one-line note, push.

## Where other things live

- `astro.config.mjs` — the site address, and the redirects from old WordPress addresses to the new pages.
- `public/` — files served as they are: CVs and the dissertation (`docs/`), talk slides (`talks/`), images, and old WordPress uploads, all at the same addresses as on the old site.
- `.github/workflows/deploy.yml` — the build-and-publish step on GitHub. No need to touch it.
