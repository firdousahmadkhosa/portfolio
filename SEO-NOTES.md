# SEO notes: Firdous Ahmad portfolio (v6, live at https://firdousahmadkhosa.github.io)

## Deploy
Upload the CONTENTS of the `seo-site` folder to the root of the `firdousahmadkhosa.github.io` repo (replace existing files).
Keep `logo.jpeg` next to index.html (it was not in the files I received; the avatar shows "FA" until it is there).
You do not need to upload the `tools/` folder, but it is harmless; keep it locally so you can rebuild the project pages.

## What changed in v6
- **Domain fixed.** Canonical, share-image, structured-data and sitemap URLs now point at `https://firdousahmadkhosa.github.io/` (they pointed at the old `/portfolio/` path).
- **robots.txt and sitemap.xml now work.** The site is at the host root, so Google reads both. The sitemap lists 11 URLs: home, projects index, legal page and 8 project pages.
- **Projects section**: `/projects/` (filterable list) and one page per project at `/projects/<name>/`, each with a title, description, breadcrumbs, gallery of images, role, highlights and related projects.
  Your home-page project cards and nav now link to them.
- **legal.html** replaces the small privacy page (privacy.html now just redirects to it). It covers client-work, copyright, trademarks, terms, privacy and takedown requests.
- Fixed a JavaScript trap: adding a non-# link to the nav would have broken the scroll-highlight code and everything after it.

## Search Console (do now: the property for the old /portfolio/ URL does not cover the new address)
1. Add a URL-prefix property `https://firdousahmadkhosa.github.io/` and verify it (HTML tag in index.html's `<head>`, or upload the HTML file Google gives you to the repo root).
2. Submit `https://firdousahmadkhosa.github.io/sitemap.xml`.
3. URL Inspection, then Request indexing for the home page and `/projects/`.
4. If an old `portfolio` repo still has Pages enabled, disable Pages there so Google does not see two copies of your site.

## Project pages: how to make them strong (this is where most of the SEO value is)
The 8 pages are built only from facts in your CV, so they are short. Short pages rank weakly. For each project add detail only you know and rerun the build:
- the problem and constraints, your decisions and the alternatives you rejected, how you measured results (for example the roughly 10x dashboard load-time improvement),
- real screenshots or diagrams. **Check you are allowed to show client work and name the client** (government and bank work is often under NDA); blur or omit anything private.

How to edit:
1. Open `tools/projects.json`. Each project has `paragraphs`, `highlights`, `tags`, `summary`, `metaDescription` (keep it 160 characters or fewer). Add paragraphs freely.
2. For real screenshots, put png/jpg/webp files in `screenshots/<project-name>/` (for example `screenshots/datalyticx-media-monitoring/01-dashboard.png`). Files are used in filename order and replace the illustrations for that project.
3. From the site root run `node tools/build-projects.mjs`. It regenerates every project page, the index, `sitemap.xml` and `robots.txt`.
4. Commit and push.
Until you add screenshots, pages show simplified illustrations with a small note saying they are not real screenshots. That note is intentional and honest.

## Please verify
- **Stacks on the pages** come from your CV. Your home-page cards were written earlier and list a few extras your CV does not tie to those projects (OpenAI on SCAD; React, Node.js and PostgreSQL on Labour Market Observatory). Confirm them or tell me to align the home cards.
- **Naming clients**: Department of Government Enablement, Sohar International Bank, Airomob. Confirm you may name them publicly.
- Email: the site uses firdouskhosa@gmail.com but your CV PDF lists firdous.ahmad.dev@gmail.com. Use one everywhere. Dates and languages on the CV also differ from the site.
- "Replies within 24 hours" and the FAQ pricing answer are commitments; edit them to match reality.

## Keyword targets (HYPOTHESES: validate in Search Console after a few weeks)
firdous ahmad · full stack developer lahore / pakistan · remote full stack developer · full stack developer willing to relocate · MERN / PERN developer · multi-tenant saas developer · elasticsearch developer · RAG / LLM developer.
