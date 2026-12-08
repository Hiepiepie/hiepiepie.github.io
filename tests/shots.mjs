import { chromium } from '@playwright/test'
const [, , outDir = '/tmp/shots'] = process.argv
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
const run = async (name, vp, mobile) => {
  const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile })
  const p = await ctx.newPage()
  const errs = []
  p.on('console', (m) => ['error', 'warning'].includes(m.type()) && errs.push(m.type() + ': ' + m.text()))
  p.on('pageerror', (e) => errs.push('pageerror: ' + e.message))
  await p.goto('http://localhost:4173/', { waitUntil: 'load' })
  await p.waitForTimeout(1500)
  const total = await p.evaluate(() => document.documentElement.scrollHeight)
  const tops = await p.evaluate(() => Object.fromEntries(['pipeline', 'shield', 'experience', 'projects'].map((id) => { const e = document.getElementById(id); return [id, e ? [Math.round(e.getBoundingClientRect().top + scrollY), e.offsetHeight] : null] })))
  console.log(name, 'height', total, 'sections', JSON.stringify(tops), 'classes', await p.evaluate(() => document.documentElement.className))
  const shot = async (label, y) => { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(700); await p.screenshot({ path: `${outDir}/${name}-${label}.png` }) }
  await shot('00-hero', 0)
  const pl = tops.pipeline, sh = tops.shield
  if (pl) for (const f of [0.1, 0.5, 0.9]) await shot(`pipeline-${f}`, pl[0] + (pl[1] - vp.height) * f)
  if (sh) for (const f of [0.2, 0.6, 0.95]) await shot(`shield-${f}`, sh[0] + (sh[1] - vp.height) * f)
  if (tops.experience) await shot('experience', tops.experience[0] + 200)
  if (tops.projects) await shot('projects', tops.projects[0] + 300)
  console.log(name, 'stage', await p.evaluate(() => document.documentElement.dataset.stage), 'errors', JSON.stringify(errs))
  await ctx.close()
}
await run('desktop', { width: 1440, height: 900 }, false)
await run('mobile', { width: 390, height: 844 }, true)
await b.close()
