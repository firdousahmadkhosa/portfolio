# SEO notes: Firdous Ahmad portfolio (v3, GitHub Pages: firdousahmadkhosa.github.io/portfolio/)

## Deploy
Upload the CONTENTS of this folder into your `portfolio` repo (index.html at the repo root, plus fonts/, og-image.png, etc.).
Put `logo.jpeg` next to index.html. It was not in the files I received; until then the avatar shows "FA".

## What changed in v3
- **Fixed broken assets on your subpath.** Fonts, favicon, apple icon and the CV download used root-relative links (`/fonts/...`) that point at
  `firdousahmadkhosa.github.io/fonts/...`, which doesn't exist. They are now relative, so they work at `/portfolio/` and at any future domain.
- **WhatsApp button**: fixed bottom-left on every screen and scroll position, opens a chat with a pre-filled message, hover label on desktop,
  gentle pulse (off for reduced-motion), clears the footer so no link is covered.
- **Remote / on-site / relocation** added to: hero badge and meta strip, intro paragraph, profile card ("Based in", "Work mode"),
  a "Work location" block, FAQs ("Do you work remotely or on site?", new "Are you willing to relocate?"), contact row, meta description, share image.
- **CSS bug fixed**: styles I added in the previous version were placed before your main stylesheet and were silently overridden
  (e.g. the rule that stops background animation on phones). They now load last.
- Removed `_headers` and `set-domain.sh`: GitHub Pages ignores headers, and your domain is already set.

## Google Search Console (do this first after deploying)
1. Add a **URL-prefix** property: `https://firdousahmadkhosa.github.io/portfolio/` (a Domain property isn't available on github.io).
2. Verify with the HTML-tag method: paste the tag at the marked comment in index.html's `<head>` and redeploy.
3. Submit `https://firdousahmadkhosa.github.io/portfolio/sitemap.xml`, then URL Inspection → Request indexing.
4. Run the Rich Results Test and PageSpeed Insights (mobile). Targets: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1.

## Crawlers read robots.txt only from the host root
`portfolio/robots.txt` is not read on a project site (GitHub Pages allows crawling by default, so nothing is blocked).
If you want a real one, create a repo named `firdousahmadkhosa.github.io` and put `optional-user-site-root/robots.txt` at its root.

## Best free upgrade: host at the root
Rename the repo `portfolio` to `firdousahmadkhosa.github.io`. The site then lives at `https://firdousahmadkhosa.github.io/` (shorter URL, root robots.txt
and sitemap work, simpler Search Console). If you do, change `/portfolio/` to `/` in the canonical, og:url, og:image, twitter:image and JSON-LD URLs in index.html,
and in sitemap.xml and robots.txt. Asset paths are already relative, so nothing else changes.
A custom domain later is stronger still. GitHub redirects the old github.io address to it once configured.

## Verify these before publishing
- **Email**: site uses firdouskhosa@gmail.com; the CV PDF lists firdous.ahmad.dev@gmail.com. Use one everywhere.
- **Dates**: site shows Techreneur 2020 to 2021 and MS 2021 to 2023; the CV PDF shows 2021 for both.
- CV PDF typos: "Verel" should be "Vercel"; "OAuth 2.0Databases & ORM" is missing a line break.
- "Replies within 24 hours" and the FAQ pricing answer are commitments. Edit them to match reality.
- "4 enterprise analytics products owned" matches your CV. Change `data-to="4"` only if you can substantiate a higher number.
- Send one test message through the contact form after deploying (FormSubmit may ask you to confirm your email first).

## Keyword targets (HYPOTHESES: no volume data available; validate in Search Console)
firdous ahmad · full stack developer lahore / pakistan · remote full stack developer · full stack developer willing to relocate ·
MERN / PERN developer · next.js / node.js developer for hire · multi-tenant saas developer · elasticsearch developer · RAG / LLM developer ·
aws solutions architect pakistan.

## Biggest remaining lever: real case-study pages
Give each project its own URL with 600+ words of original detail: the problem, your decisions and rejected alternatives, measured results
(how was the ~10x dashboard speedup measured?), and a real screenshot or diagram. Don't publish thin pages built from three bullets.
