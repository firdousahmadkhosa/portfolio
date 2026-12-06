// Run from the site root:  node tools/build-projects.mjs
// Reads tools/projects.json and writes: projects/, project pages, images/projects/, legal.html, privacy.html, sitemap.xml, robots.txt.
// To use REAL screenshots: put png/jpg/webp files in screenshots/<project-slug>/ and run this again.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://firdousahmadkhosa.github.io';
const TODAY = '2026-12-02';
const EMAIL = 'firdouskhosa@gmail.com';
const projects = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/projects.json'), 'utf8'));
const bySlug = Object.fromEntries(projects.map(p => [p.slug, p]));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const write = (rel, txt) => { const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, txt); };

/* ---------- illustrations (simplified drawings, never presented as screenshots) ---------- */
const G = '#FFCE55', A = '#F5A623', T = '#5FD3C4', D = '#E07C18';
const w = o => `fill="#fff" opacity="${o}"`;
const shapes = {
  chart: `<rect width="128" height="58" rx="9" ${w(.06)}/><rect x="10" y="12" width="46" height="6" rx="3" ${w(.25)}/><rect x="10" y="27" width="70" height="16" rx="4" fill="url(#ln)"/>
<rect x="146" width="128" height="58" rx="9" ${w(.06)}/><rect x="156" y="12" width="52" height="6" rx="3" ${w(.25)}/><rect x="156" y="27" width="54" height="16" rx="4" fill="${A}" opacity=".7"/>
<rect x="292" width="128" height="58" rx="9" ${w(.06)}/><rect x="302" y="12" width="40" height="6" rx="3" ${w(.25)}/><rect x="302" y="27" width="62" height="16" rx="4" fill="${T}" opacity=".65"/>
<rect y="72" width="270" height="178" rx="10" ${w(.06)}/><path d="M18 208 L58 176 L98 190 L138 142 L178 158 L218 112 L252 128" fill="none" stroke="url(#ln)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M18 208 L58 176 L98 190 L138 142 L178 158 L218 112 L252 128 L252 236 L18 236Z" fill="url(#ar)"/><circle cx="218" cy="112" r="4.5" fill="${G}"/>
<rect x="288" y="72" width="132" height="178" rx="10" ${w(.06)}/><rect x="300" y="88" width="60" height="6" rx="3" ${w(.22)}/>
<rect x="300" y="108" width="108" height="9" rx="4.5" fill="${G}" opacity=".85"/><rect x="300" y="128" width="82" height="9" rx="4.5" fill="${A}" opacity=".7"/><rect x="300" y="148" width="94" height="9" rx="4.5" fill="${T}" opacity=".55"/>
<rect x="300" y="168" width="58" height="9" rx="4.5" ${w(.18)}/><rect x="300" y="188" width="72" height="9" rx="4.5" ${w(.14)}/>`,
  bars: `<rect width="420" height="34" rx="8" ${w(.06)}/><rect x="12" y="13" width="76" height="8" rx="4" ${w(.28)}/><rect x="330" y="11" width="78" height="12" rx="6" fill="${A}" opacity=".65"/>
${[[10,150,76,.8],[52,120,106,.85],[94,168,58,.6],[136,96,130,1],[178,134,92,.7],[220,110,116,.9]].map(([x,y,h,o]) => `<rect x="${x}" y="${y}" width="30" height="${h}" rx="5" fill="url(#bg)" opacity="${o}"/>`).join('')}
<rect x="268" y="48" width="152" height="178" rx="10" ${w(.06)}/>
<circle cx="344" cy="122" r="46" fill="none" stroke="${A}" stroke-width="12" opacity=".9" stroke-dasharray="150 289" stroke-linecap="round" transform="rotate(-90 344 122)"/>
<circle cx="344" cy="122" r="46" fill="none" stroke="${T}" stroke-width="12" opacity=".7" stroke-dasharray="72 289" stroke-dashoffset="-152" stroke-linecap="round" transform="rotate(-90 344 122)"/>
<rect x="292" y="186" width="104" height="7" rx="3.5" ${w(.2)}/><rect x="292" y="202" width="72" height="7" rx="3.5" ${w(.13)}/>`,
  waveform: `<rect width="420" height="112" rx="10" ${w(.06)}/><g fill="url(#wf)">${[[16,50,14],[28,40,34],[40,28,58],[52,44,26],[64,18,78],[76,36,42],[88,48,18],[100,24,66],[112,42,30],[124,14,86],[136,38,38],[148,50,14],[160,30,54],[172,44,26],[184,20,74],[196,46,22],[208,34,46],[220,16,82],[232,42,30],[244,52,10],[256,26,62],[268,40,34],[280,48,18],[292,22,70],[304,44,26],[316,32,50],[328,50,14],[340,28,58],[352,46,22],[364,36,42],[376,50,14],[388,40,34]].map(([x,y,h]) => `<rect x="${x}" y="${y}" width="5" height="${h}" rx="2.5"/>`).join('')}</g>
<rect y="128" width="200" height="122" rx="10" ${w(.06)}/><rect x="14" y="146" width="52" height="7" rx="3.5" fill="${T}" opacity=".8"/><rect x="14" y="166" width="164" height="7" rx="3.5" ${w(.2)}/><rect x="14" y="182" width="140" height="7" rx="3.5" ${w(.16)}/><rect x="14" y="206" width="46" height="7" rx="3.5" fill="${A}" opacity=".85"/><rect x="14" y="224" width="152" height="7" rx="3.5" ${w(.14)}/>
<rect x="220" y="128" width="200" height="122" rx="10" ${w(.06)}/><rect x="236" y="148" width="68" height="7" rx="3.5" ${w(.25)}/><rect x="236" y="170" width="148" height="10" rx="5" fill="${G}" opacity=".85"/><rect x="236" y="192" width="102" height="10" rx="5" fill="${A}" opacity=".7"/><rect x="236" y="214" width="122" height="10" rx="5" fill="${T}" opacity=".5"/>`,
  workspace: `<rect width="92" height="250" rx="10" ${w(.06)}/><rect x="12" y="16" width="42" height="8" rx="4" fill="${G}" opacity=".85"/>${[46,66,86,106,126].map((y, i) => `<rect x="12" y="${y}" width="${[66,54,62,48,58][i]}" height="7" rx="3.5" ${w(i ? .16 : .22)}/>`).join('')}
<rect x="106" width="150" height="72" rx="9" ${w(.06)}/><rect x="118" y="16" width="44" height="6" rx="3" ${w(.22)}/><rect x="118" y="32" width="86" height="18" rx="4" fill="${A}" opacity=".75"/>
<rect x="270" width="150" height="72" rx="9" ${w(.06)}/><rect x="282" y="16" width="52" height="6" rx="3" ${w(.22)}/><rect x="282" y="32" width="70" height="18" rx="4" fill="${T}" opacity=".6"/>
<rect x="106" y="86" width="314" height="164" rx="9" ${w(.06)}/><rect x="120" y="104" width="286" height="9" rx="4" ${w(.2)}/>
<rect x="120" y="128" width="120" height="8" rx="4" ${w(.14)}/><rect x="260" y="128" width="60" height="8" rx="4" fill="${G}" opacity=".7"/><rect x="340" y="128" width="66" height="8" rx="4" ${w(.12)}/>
<rect x="120" y="154" width="150" height="8" rx="4" ${w(.14)}/><rect x="290" y="154" width="60" height="8" rx="4" fill="${T}" opacity=".5"/><rect x="366" y="154" width="40" height="8" rx="4" ${w(.12)}/>
<rect x="120" y="180" width="132" height="8" rx="4" ${w(.14)}/><rect x="272" y="180" width="60" height="8" rx="4" fill="${A}" opacity=".6"/><rect x="120" y="206" width="164" height="8" rx="4" ${w(.1)}/>`
};
const illustration = kind => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750"><defs>
<linearGradient id="ln" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${G}"/><stop offset="1" stop-color="${D}"/></linearGradient>
<linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${A}" stop-opacity=".45"/><stop offset="1" stop-color="${A}" stop-opacity="0"/></linearGradient>
<linearGradient id="bg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${D}" stop-opacity=".35"/><stop offset="1" stop-color="${G}"/></linearGradient>
<linearGradient id="wf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${G}"/><stop offset=".5" stop-color="${A}"/><stop offset="1" stop-color="${T}"/></linearGradient></defs>
<rect width="1200" height="750" fill="#0B121D"/><g transform="translate(33 37.5) scale(2.7)">${shapes[kind]}</g></svg>`;

/* ---------- images per project: real screenshots win, illustrations otherwise ---------- */
const humanize = f => f.replace(/\.[^.]+$/, '').replace(/^\d+[-_ ]*/, '').replace(/[-_]+/g, ' ').trim();
const cap1 = t => t.charAt(0).toUpperCase() + t.slice(1);
function imagesFor(p, up) {
  const dir = path.join(ROOT, 'screenshots', p.slug);
  const real = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => /\.(png|jpe?g|webp)$/i.test(f)).sort() : [];
  if (real.length) return { real: true, list: real.map(f => {
    const caption = cap1(humanize(f)), thumb = fs.existsSync(path.join(dir, 'thumbs', f));
    return { src: `${up}screenshots/${p.slug}/${thumb ? 'thumbs/' : ''}${f}`, full: `${up}screenshots/${p.slug}/${f}`,
             alt: `${p.title}: ${caption.toLowerCase()}`, caption, dg: /flow|architecture/i.test(f) };
  }) };
  return { real: false, list: p.mockups.map((k, i) => {
    write(`images/projects/${p.slug}/${i + 1}.svg`, illustration(k));
    const src = `${up}images/projects/${p.slug}/${i + 1}.svg`;
    return { src, full: src, alt: `${p.title}: simplified interface illustration ${i + 1}`, caption: `Interface illustration ${i + 1}`, dg: false };
  }) };
}

/* ---------- page shell ---------- */
const head = ({ title, desc, url, up, robots = 'index,follow,max-image-preview:large', ld }) => { if (desc.length > 160) throw new Error(`Description too long (${desc.length}): ${desc}`); return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="${robots}">
<meta name="theme-color" content="#070B12">
<meta name="author" content="Firdous Ahmad">
<meta property="og:type" content="website"><meta property="og:site_name" content="Firdous Ahmad">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}/og-image.png">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${SITE}/og-image.png">
<link rel="icon" href="${up}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${up}apple-touch-icon.png">
<link rel="preload" href="${up}fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${up}css/subpage.css">
<script>try{var t=localStorage.getItem('fa-theme');if(t)document.documentElement.setAttribute('data-theme',t)}catch(e){}</script>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>`; };
const bar = up => `<body>
<header class="bar"><a class="brand" href="${up || './'}"><span class="mark">FA</span> Firdous Ahmad</a>
<nav aria-label="Primary"><a href="${up}projects/">Projects</a><a href="${up || './'}#experience">Experience</a><a class="cta-sm" href="${up || './'}#contact">Contact</a></nav></header>`;
const foot = up => `<footer><a href="${up || './'}">Home</a><a href="${up}projects/">Projects</a><a href="${up}legal.html">Legal</a><a href="${up}Firdous_Ahmad_Resume.pdf">CV</a><a href="mailto:${EMAIL}">Email</a>
<p style="margin-top:10px">© 2026 Firdous Ahmad · Senior Full-Stack &amp; AI Engineer · Lahore, Pakistan</p></footer></body></html>`;
const crumbsLd = items => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) });
const card = (p, up, img) => `<a class="pc" href="${up}projects/${p.slug}/" data-kind="${p.kind}"><img class="${/flow|architecture/i.test(img) ? 'dg' : ''}" src="${img}" alt="${esc(p.title)}: preview" width="1200" height="750" loading="lazy" decoding="async"><div class="in"><span class="k">${esc(p.kindLabel)}</span><h2>${esc(p.short)}</h2><p>${esc(p.summary)}</p><span class="c">${esc(p.client)}</span><span class="go">View project →</span></div></a>`;

/* ---------- project pages ---------- */
for (const p of projects) {
  const up = '../../', url = `${SITE}/projects/${p.slug}/`, imgs = imagesFor(p, up);
  const [first, ...rest] = imgs.list;
  const fig = (im, cls, extra) => `<figure class="${cls}"><a href="${im.full}" target="_blank" rel="noopener"><img${im.dg ? ' class="dg"' : ''} src="${im.src}" alt="${esc(im.alt)}" width="1200" height="750"${extra}></a><figcaption>${esc(im.caption)}</figcaption></figure>`;
  const gallery = `<div class="gallery">${fig(first, 'gal-main', ' fetchpriority="high" decoding="async"')}
${rest.length ? `<div class="film">${rest.map(r => fig(r, 'tile', ' loading="lazy" decoding="async"')).join('')}</div>` : ''}
${imgs.real ? '' : '<p class="gal-note">Simplified illustrations of the kind of interface involved. They are not screenshots of the client’s system.</p>'}</div>`;
  const related = p.related.map(s => bySlug[s]).filter(Boolean).map(r => card(r, up, imagesFor(r, up).list[0].src)).join('');
  const html = head({ title: `${p.title} | Firdous Ahmad`, desc: p.metaDescription, url, up,
      ld: { '@context': 'https://schema.org', '@graph': [
        crumbsLd([['Home', `${SITE}/`], ['Projects', `${SITE}/projects/`], [p.short, url]]),
        { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: p.title, description: p.metaDescription, inLanguage: 'en',
          isPartOf: { '@id': `${SITE}/#website` }, author: { '@id': `${SITE}/#person` }, dateModified: TODAY }] } })
  + bar(up) + `
<main class="wrap">
<nav class="crumbs" aria-label="Breadcrumb"><a href="${up}">Home</a> / <a href="${up}projects/">Projects</a> / <span>${esc(p.short)}</span></nav>
<p class="kicker">${esc(p.kindLabel)}</p>
<h1>${esc(p.title)}</h1>
<p class="lede">${esc(p.summary)}</p>
${gallery}
<div class="layout">
<div class="body">
<h2>Overview</h2>
${p.paragraphs.map(t => `<p>${esc(t)}</p>`).join('\n')}
${p.flow ? `<h2>How it fits together</h2>\n<ol class="flow">${p.flow.map(t => `<li>${esc(t)}</li>`).join('')}</ol>` : ''}
<h2>What I did</h2>
<ul class="hl">${p.highlights.map(h => `<li>${esc(h)}</li>`).join('')}</ul>
<h2>Stack and focus</h2>
<ul class="tags">${p.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
</div>
<aside class="glance"><h2>At a glance</h2><dl>
<div><dt>My role</dt><dd>${esc(p.role)}</dd></div>
<div><dt>Employer</dt><dd>${esc(p.employer)}</dd></div>
<div><dt>Client</dt><dd>${esc(p.client)}</dd></div>
<div><dt>Type</dt><dd>${esc(p.kindLabel)}</dd></div></dl>
<a class="btn" href="${up}#contact">Discuss a similar project</a></aside>
</div>
<h2 class="rel-h">Related projects</h2>
<div class="grid">${related}</div>
</main>` + foot(up);
  write(`projects/${p.slug}/index.html`, html);
}

/* ---------- projects index ---------- */
{
  const up = '../', url = `${SITE}/projects/`;
  const kinds = [['all', 'All'], ['analytics', 'AI and analytics'], ['saas', 'SaaS and e-commerce'], ['backend', 'Backend and APIs']];
  const html = head({ title: 'Projects | Firdous Ahmad, senior full-stack and AI engineer', url, up,
      desc: 'Projects by Firdous Ahmad: multi-tenant analytics, AI speech intelligence, ERP and SaaS platforms, and backend APIs for government and enterprise clients.',
      ld: { '@context': 'https://schema.org', '@graph': [
        crumbsLd([['Home', `${SITE}/`], ['Projects', url]]),
        { '@type': 'CollectionPage', '@id': `${url}#webpage`, url, name: 'Projects', isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': `${SITE}/#person` } },
        { '@type': 'ItemList', itemListElement: projects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/projects/${p.slug}/`, name: p.title })) }] } })
  + bar(up) + `
<main class="wrap">
<nav class="crumbs" aria-label="Breadcrumb"><a href="${up}">Home</a> / <span>Projects</span></nav>
<p class="kicker">Selected work</p>
<h1>Projects across analytics, AI and enterprise SaaS</h1>
<p class="lede">Platforms for government, banking and enterprise clients in the UAE, Saudi Arabia, Oman and beyond. Each page explains what the system does and what I owned.</p>
<div class="filters" role="group" aria-label="Filter projects">${kinds.map(([k, l], i) => `<button type="button" data-filter="${k}"${i ? '' : ' class="on"'}>${l}</button>`).join('')}</div>
<div class="grid" id="list">${projects.map(p => card(p, up, imagesFor(p, up).list[0].src)).join('')}</div>
<p class="note">Names are used to describe the work. Rights stay with their owners. See the <a href="${up}legal.html" style="color:var(--a1)">legal notice</a> for how to request a correction.</p>
</main>` + foot(up).replace('</body></html>', `<script>
(function(){var b=[].slice.call(document.querySelectorAll('.filters button')),c=[].slice.call(document.querySelectorAll('#list .pc'));
b.forEach(function(x){x.onclick=function(){var k=x.getAttribute('data-filter');b.forEach(function(y){y.classList.toggle('on',y===x)});
c.forEach(function(el){el.hidden=!(k==='all'||el.getAttribute('data-kind')===k)})}})})();
</script></body></html>`);
  write('projects/index.html', html);
}

/* ---------- legal + privacy stub ---------- */
{
  const up = '', url = `${SITE}/legal.html`;
  const html = head({ title: 'Legal notice, privacy and terms | Firdous Ahmad', url, up,
      desc: 'Disclaimer, copyright, privacy and terms for the Firdous Ahmad portfolio. Client and company names describe work; rights stay with their owners.',
      ld: { '@context': 'https://schema.org', '@graph': [crumbsLd([['Home', `${SITE}/`], ['Legal notice', url]])] } })
  + bar(up) + `
<main class="wrap legal" style="max-width:820px">
<p class="kicker">Site notice</p>
<h1>Legal notice, privacy and terms</h1>
<p class="lede">How to read this portfolio, who owns the products named on it, what the contact form does with a message, and how to ask for a change.</p>
<p class="note">Last updated December 2026. This is a plain statement about the site, not legal advice.</p>
<nav class="toc" aria-label="On this page"><a href="#disclaimer">Disclaimer</a><a href="#clients">Client work</a><a href="#copyright">Copyright</a><a href="#trademarks">Trademarks</a><a href="#terms">Terms</a><a href="#privacy">Privacy</a><a href="#corrections">Corrections</a></nav>

<h2 id="disclaimer">Disclaimer</h2>
<p>This is the personal portfolio of Firdous Ahmad, a senior full-stack and AI engineer based in Lahore, Pakistan. It describes his experience, skills and the products he has worked on. It is a professional introduction, not a job offer and not a contract.</p>
<p>Project descriptions are his own account of his role. A skill listed on the site means he can work in that area, not that every tool was used on every product.</p>

<h2 id="clients">Employer, client and product work</h2>
<p>Where an employer, client or product is named, for example Datalyticx.ai, the Department of Government Enablement in Abu Dhabi, Sohar International Bank or Airomob, it is there to show the kind of work he has done. Naming an organisation is not a statement that it endorses or sponsors this portfolio, or that he works for it today.</p>
<p>Ownership of those products, code, brands and data stays with the client or employer under their contracts. Confidential material, private dashboards and client data are not published here.</p>
<ul><li>Pictures on the project pages are simplified illustrations of the kind of interface involved. They are not screenshots of client systems, unless a page says otherwise.</li>
<li>Figures such as performance improvements are described in general terms and come from his own record of the work.</li></ul>

<h2 id="copyright">Copyright</h2>
<p>The writing, layout and original design of this portfolio belong to Firdous Ahmad. You may link to the site. Copying it and presenting it as someone else’s portfolio is not allowed. Text, images and code that belong to a client, employer or other third party stay with that owner. The downloadable CV is provided so a reader can keep a copy of his résumé.</p>

<h2 id="trademarks">Trademarks</h2>
<p>Product names, company names and logos that appear here, including client organisations and technologies such as AWS, Elasticsearch and OpenAI, belong to their owners. They are used to name the work and the skills, and do not claim a partnership, sponsorship or affiliation beyond the work described.</p>

<h2 id="terms">Terms of use</h2>
<p>You may browse this site, share a link to it and send a message through the contact form. Please do not misuse the form, try to break the site, or scrape it in a way that degrades it for other readers.</p>
<p>Experience and project notes are given in good faith and may be updated when a fact needs correcting. Availability is not guaranteed, and sending a message does not create a contract. A working agreement starts only when both sides agree to one in writing. Links to other websites leave this portfolio; those sites have their own terms and privacy notices.</p>

<h2 id="privacy">Privacy</h2>
<p>This site does not use accounts, advertising or analytics, and it sets no cookies. Fonts are served from this site. The only thing stored in your browser is your light or dark theme choice, kept on your device and never sent to me.</p>
<p>If you use the contact form, I receive the name, email address, request type and message you type. It is delivered by email through FormSubmit (formsubmit.co). I use it only to reply to you and do not add you to any list. A hidden spam-trap field is included and is not meant to be filled in.</p>
<p>The WhatsApp button opens a chat on wa.me, run by WhatsApp under its own policy. Phone and email links open your own apps. The CV is a file you choose to open and contains the contact details in the résumé. The site is hosted on GitHub Pages, which may process technical data such as IP addresses under GitHub’s own privacy statement.</p>
<p>To ask what I hold about you, or to have a message deleted, email <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>

<h2 id="corrections">Corrections and takedown requests</h2>
<p>If you represent a client, employer or other rights holder and want a name, a picture or a sentence changed or removed, email <a href="mailto:${EMAIL}">${EMAIL}</a> or use the <a href="${up || './'}#contact">contact form</a>. Include the page address, the item you mean, and whether you want a correction or removal. I will review it and update the portfolio when the request is fair.</p>
<p class="note">If a matter needs formal legal handling, have a qualified lawyer review it. This page does not replace legal advice for any country.</p>
</main>` + foot(up);
  write('legal.html', html);
  write('privacy.html', `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Privacy | Firdous Ahmad</title><meta name="robots" content="noindex,follow"><meta http-equiv="refresh" content="0; url=legal.html#privacy"><link rel="canonical" href="${SITE}/legal.html"></head><body><p>The privacy notice has moved: <a href="legal.html#privacy">legal.html#privacy</a>.</p></body></html>`);
}

/* ---------- sitemap + robots ---------- */
const urls = [`${SITE}/`, `${SITE}/projects/`, `${SITE}/legal.html`, ...projects.map(p => `${SITE}/projects/${p.slug}/`)];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url>\n    <loc>${u}</loc>\n    <lastmod>${TODAY}</lastmod>\n  </url>`).join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Built ${projects.length} project pages, projects index, legal page, sitemap (${urls.length} URLs) and robots.txt`);
