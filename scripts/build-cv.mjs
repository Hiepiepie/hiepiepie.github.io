// Builds public/Hieu_Le_CV.pdf (A4) from the same data the website uses.
//   npm run cv            -> public/Hieu_Le_CV.pdf
//   npm run cv -- out.pdf -> custom path
// Needs Playwright's Chromium (`npx playwright install chromium`). Node >= 22.18 runs the .ts imports natively.
import { chromium } from '@playwright/test'
import { fileURLToPath } from 'node:url'
import { profile, ai, certs, languages } from '../src/content.ts'
import { experience, projects, skills, awards, education } from '../cv/data.ts'

const out = process.argv[2] ?? fileURLToPath(new URL('../public/Hieu_Le_CV.pdf', import.meta.url))
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const tel = profile.phone.replace(/[^+\d]/g, '')
const chips = (a) => a.map((t) => `<span>${esc(t)}</span>`).join('')

const entry = (e) => `<article class="entry">
  <div class="head"><span class="name">${esc(e.title)}${e.role ? ` <span class="role-inline">· ${esc(e.role)}</span>` : ''}</span><span class="when">${esc(e.period)}</span></div>
  ${e.place ? `<div class="place">${esc(e.place)}</div>` : ''}
  ${e.intro ? `<p class="intro">${esc(e.intro)}</p>` : ''}
  ${e.bullets ? `<ul>${e.bullets.map((b) => `<li>${b.label ? `<b>${esc(b.label)}:</b> ` : ''}${esc(b.text)}</li>`).join('')}</ul>` : ''}
  <div class="tech"><b>Technologies:</b> ${esc(e.tech)}</div>
</article>`

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Hieu Le – CV</title><style>
  :root { --ink: #1b2430; --mute: #4b5865; --accent: #0b6b3a; --rule: #cfd8dc; }
  * { box-sizing: border-box; }
  body { margin: 0; color: var(--ink); font: 8.9pt/1.4 'Liberation Sans', Arial, Helvetica, sans-serif; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  a { color: inherit; text-decoration: none; }
  h1 { margin: 0; font-size: 25pt; line-height: 1.05; letter-spacing: -0.01em; }
  .role { margin: 3pt 0 0; color: var(--accent); font-weight: 700; font-size: 11pt; }
  .contact { margin: 4pt 0 0; color: var(--mute); }
  .contact span + span::before { content: '  ·  '; }
  h2 { margin: 13pt 0 6pt; padding-bottom: 2pt; border-bottom: 0.8pt solid var(--rule); color: var(--accent); font-size: 8.8pt; letter-spacing: 0.09em; text-transform: uppercase; break-after: avoid; }
  .entry { margin: 0 0 8.5pt; break-inside: avoid; }
  .head { display: flex; justify-content: space-between; gap: 12pt; font-weight: 700; }
  .name { font-size: 9.6pt; } .role-inline { font-weight: 400; color: var(--mute); }
  .when { white-space: nowrap; color: var(--mute); font-weight: 400; }
  .place { color: var(--mute); }
  p { margin: 2pt 0; } .intro { margin: 3pt 0 1pt; }
  ul { margin: 2pt 0 2pt; padding-left: 11pt; } li { margin: 0 0 1.4pt; padding-left: 1pt; }
  .tech { margin-top: 2pt; color: var(--mute); font-size: 8.2pt; } .tech b { color: var(--ink); }
  .chips span { display: inline-block; margin: 0 3pt 3pt 0; padding: 1pt 5pt; border: 0.6pt solid var(--rule); border-radius: 2pt; font-size: 8pt; }
  .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 0 18pt; }

  /* AI block: the prominent one. Full border + tint, no side bar. */
  .ai { margin-top: 12pt; padding: 9pt 11pt 8pt; border: 1.3pt solid #1f9d63; border-radius: 2pt; background: #f1faf5; break-inside: avoid; }
  .ai h2 { margin: 0 0 5pt; padding: 0; border: 0; color: var(--accent); font-size: 11.5pt; letter-spacing: 0.05em; }
  .ai .lead { margin: 0 0 7pt; font-size: 10pt; font-weight: 700; line-height: 1.4; }
  .ai table { width: 100%; border-collapse: collapse; }
  .ai td { padding: 3pt 0; vertical-align: top; border-top: 0.6pt solid #b6dcc6; }
  .ai td.tool { width: 22%; padding-right: 8pt; color: var(--accent); font-weight: 700; }
  .ai .skills { margin: 7pt 0 0; } .ai .skills b { display: block; margin-bottom: 3pt; color: var(--accent); font-size: 8pt; letter-spacing: 0.08em; text-transform: uppercase; }
  .ai .chips span { background: #fff; border-color: #9bd4b4; }
  .ai .proof { margin: 5pt 0 0; color: var(--mute); font-size: 8.2pt; }
</style></head><body>
<header>
  <h1>${esc(profile.name)}</h1>
  <p class="role">${esc(profile.title)}</p>
  <p class="contact"><span><a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a></span><span><a href="tel:${tel}">${esc(profile.phone)}</a></span><span><a href="${esc(profile.linkedin)}">${esc(profile.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))}</a></span></p>
</header>

<section class="ai">
  <h2>AI-Assisted Engineering</h2>
  <p class="lead">${esc(ai.lead)}</p>
  <table>${ai.stack.map((r) => `<tr><td class="tool">${esc(r.tool)}</td><td>${esc(r.how)}</td></tr>`).join('')}</table>
  <p class="skills"><b>AI skills and tooling</b><span class="chips">${chips(ai.skills)}</span></p>
  <p class="proof">${esc(ai.proof)}</p>
</section>

<h2>Education</h2>
${education.map((e) => `<article class="entry"><div class="head"><span class="name">${esc(e.school)} <span class="role-inline">· ${esc(e.degree)}</span></span><span class="when">${esc(e.period)}</span></div><p>${esc(e.note)}</p></article>`).join('')}

<h2>Experience</h2>
${experience.map(entry).join('')}

<h2>Skills</h2>
<div class="chips">${chips(skills)}</div>

<div class="cols">
  <section><h2>Certifications</h2>${certs.map((c) => `<p><b>${esc(c.name)}</b><br><span style="color:var(--mute)">${esc(c.by)} · ${esc(c.date)}</span></p>`).join('')}</section>
  <section><h2>Awards</h2>${awards.map((a) => `<p><b>${esc(a.name)}</b><br><span style="color:var(--mute)">${esc(a.date)}</span></p>`).join('')}
    <h2>Languages</h2><div class="chips">${chips(languages)}</div></section>
</div>

<h2>Recent Projects</h2>
${projects.map(entry).join('')}
</body></html>`

const browser = await chromium.launch()
try {
  const page = await browser.newPage()
  await page.setContent(html, { waitUntil: 'load' })
  await page.emulateMedia({ media: 'print' })
  await page.pdf({
    path: out,
    format: 'A4',
    printBackground: true,
    margin: { top: '13mm', bottom: '16mm', left: '14mm', right: '14mm' },
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate:
      '<div style="width:100%;text-align:center;font:7pt Liberation Sans,Arial,sans-serif;color:#7a8794">Hieu Le · page <span class="pageNumber"></span> / <span class="totalPages"></span></div>',
  })
  console.log(`wrote ${out}`)
} finally {
  await browser.close()
}
