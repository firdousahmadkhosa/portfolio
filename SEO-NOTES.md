# SEO notes: Firdous Ahmad portfolio (v7, live at https://firdousahmadkhosa.github.io)

## Deploy
Upload the CONTENTS of the `seo-site` folder to the root of the `firdousahmadkhosa.github.io` repo and replace existing files.
Your original screenshots and diagrams are NOT in this package (see "Privacy edits"). The portrait is now `firdous-ahmad.jpg`; the old `logo.jpeg` can be deleted from the repo.

## What changed in v7
- **Real project images** replace the abstract drawings, on the home page and on every project page: dashboards, your six architecture flow diagrams, and Social Pulse.
  Each image has a caption and descriptive alt text. Thumbnails load first (fast); clicking opens the full image. Diagrams are always shown whole, never cropped.
- **"How it fits together"** section on six project pages, written from your architecture diagrams.
- **New project page: IGNITE Console** (e-commerce). Nine project pages in total; the sitemap lists 12 URLs.
- **Technology tags now match your diagrams.** AifaERP also gains the embeddable AI chatbot and voice agent, and the Shopify and social integrations shown in its diagram.
- **Portrait** in the hero card and in the Person structured data (`image`).

## Privacy edits I made to your screenshots (the originals are untouched on your computer)
- Staff names and scores removed: Sohar survey dashboard cropped above the "Top Performing Employee" cards; IntelliPulse survey dashboard cropped above its employee list.
- Monitoring dashboard cropped above "Top Posts by Engagement" (names, photos and text of people's posts).
- Aifa ERP: the Customer Name column of the task table is blurred.
- Not edited, so decide yourself: the Airomob call-analytics dashboard (real call volumes and government-entity names), the LMO dashboard, and the government emblem on the LMO flow diagram's header.
  Confirm each client has cleared public use. Remove or crop anything they have not.

## Please verify (the site now says what your diagrams say)
- **Database mismatch with your CV.** Your CV lists PostgreSQL for the Datalyticx platform, but your diagrams show MySQL with Prisma (Datalyticx, SCAD), MongoDB (LMO) and PostgreSQL (BeyondAIO / AifaERP). The site follows the diagrams. Update the CV and LinkedIn to match, or tell me if a diagram is wrong.
- **Client naming.** The LMO dashboard footer reads "Statistics Centre Abu Dhabi (SCAD)", but the site and CV credit the Department of Government Enablement. Make sure the client is named correctly.
- **Social Pulse** (Airomob) is shown on the Datalyticx media-monitoring page. Tell me if it belongs to a different project.
- Anything on the pages written from a diagram (AI chatbot and voice agent, Shopify integration, the data-flow steps) should reflect work you actually did.

## Adding or replacing images later
1. Put an image in `screenshots/<project-name>/`, named like `01-dashboard.webp`. The text after the number becomes the caption and alt text. Files whose name contains "flow" or "architecture" are shown whole.
2. Optional but recommended: add a 1200x750 version of the same file name in `screenshots/<project-name>/thumbs/` for faster loading.
3. Run `node tools/build-projects.mjs`, then commit and push.
Crop or blur anything personal or confidential first.

## Search Console
Add the URL-prefix property `https://firdousahmadkhosa.github.io/`, verify it, submit `https://firdousahmadkhosa.github.io/sitemap.xml`, then request indexing for the home page, `/projects/` and a few project pages.
Project pages are still short; the strongest upgrade is adding what only you know (problems, decisions, measured results) in `tools/projects.json`.
