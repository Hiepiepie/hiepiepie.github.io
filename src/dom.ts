import { profile, stages, jobs, projects, certs, education, languages, ai } from './content'
import { sectionProgress } from './engine/section'

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
const clamp = (n: number) => Math.min(1, Math.max(0, n))
const chips = (a: string[]) => `<ul class="chips">${a.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`
const list = (a: string[]) => `<ul class="pts">${a.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`
const h2 = (id: string, cmd: string) => `<h2 id="${id}" class="hd"><span class="pr">$</span> ${esc(cmd)}</h2>`

const base = import.meta.env.BASE_URL
const cv = base + profile.cv
const tel = profile.phone.replace(/[^+\d]/g, '')
const btns = (extra = '') => `<p class="btns">
  <a class="btn primary" href="${esc(cv)}" download>Download CV (PDF)</a>${extra}
  <a class="btn" href="${esc(profile.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
  <a class="btn" href="mailto:${esc(profile.email)}">${esc(profile.email)}</a>
  <a class="btn" href="tel:${tel}">${esc(profile.phone)}</a></p>`
const buttons = btns()

// Fixed top bar: a section index plus the two contact actions that matter most, always one tap away.
const BAR_LINKS: [string, string][] = [['top', 'Top'], ['pipeline', 'Pipeline'], ['experience', 'Experience'], ['ai', 'AI'], ['projects', 'Projects'], ['contact', 'Contact']]
const bar = `<nav class="bar" aria-label="Sections"><div class="bar-in">
  <ul class="bar-nav">${BAR_LINKS.map(([id, t]) => `<li class="bar-${id}"><a href="#${id}">${t}</a></li>`).join('')}</ul>
  <p class="bar-act"><a class="bar-cv" href="${esc(cv)}" download>CV</a><a class="bar-mail" href="mailto:${esc(profile.email)}">Email</a></p>
</div></nav>`

const evidence = [
  'Trivy and SonarQube gate every build; Renovate keeps dependencies patched.',
  'KMS-backed encryption and managed secrets: nothing sensitive lives in git.',
  'Hardened Kubernetes delivered through GitOps (ArgoCD, Helm, Kustomize).',
  'GDPR-compliant, encrypted, highly available multi-datacenter databases.',
]

const hero = `<header id="top" class="hero panel">
  <p class="prompt"><span class="pr">$</span> whoami</p>
  <h1>${esc(profile.name)}</h1>
  <p class="title">${esc(profile.title)}</p>
  <p class="tag">${esc(profile.tagline)}<span class="cur" aria-hidden="true"></span></p>
  <p class="dim">pipeline: ${stages.map((s) => esc(s.label.toLowerCase())).join(' → ')}</p>
  ${btns('\n  <a class="btn" href="#ai">AI workflow</a>')}
</header>`

const aiSection = `<section id="ai" class="panel ai" aria-labelledby="h-ai">
  ${h2('h-ai', './ai --workflow')}
  <div class="ai-top">
    <p class="ai-lead">${esc(ai.lead)}</p>
    <figure class="ai-demo">
      <video controls playsinline preload="none" width="1920" height="1080" poster="${esc(base + ai.demo.poster)}" aria-describedby="ai-demo-cap">
        <source src="${esc(base + ai.demo.src)}" type="video/mp4" />
      </video>
      <figcaption id="ai-demo-cap"><span class="pr">$</span> ${esc(ai.demo.caption)}</figcaption>
    </figure>
  </div>
  <dl class="ai-rows">${ai.stack
    .map((r) => `<div class="ai-row"><dt>${esc(r.tool)}</dt><dd>${esc(r.how)}</dd></div>`)
    .join('')}</dl>
  <h3 class="lang"><span class="pr">$</span> ls skills/</h3>${chips(ai.skills)}
  <p class="dim ai-proof">${esc(ai.proof)}</p>
</section>`

// PROTOTYPE (21st-ui-explore): three overlay directions behind ?ov=a|b|c. Remove the losers once one is chosen.
const LOG: Record<string, [string, string][]> = {
  code: [['run', 'git push origin feat/portfolio'], ['ok', 'pull request opened'], ['ok', 'review requested']],
  build: [['run', 'docker build -t app:tag .'], ['ok', 'image built and tagged'], ['ok', 'pushed to registry']],
  scan: [['run', 'trivy image app:tag'], ['bad', 'HIGH finding in base image'], ['ok', 'patched · gate passes']],
  deploy: [['run', 'argocd app sync app'], ['run', 'rolling update, replica by replica'], ['ok', 'all replicas on the new version']],
  run: [['bad', 'pod crashed'], ['run', 'Kubernetes recreating the pod'], ['ok', 'pod running · self-healed']],
  observe: [['run', 'prometheus scraping metrics'], ['bad', 'alert: threshold crossed'], ['ok', 'on-call notified · dashboard in Grafana']],
}
const steps = (cls: string) =>
  `<ol class="${cls}">${stages.map((s, i) => `<li><button type="button" data-i="${i}"><i>${i + 1}</i><span>${esc(s.label)}</span></button></li>`).join('')}</ol>`

const pipeline = `<section id="pipeline" class="scene" data-scene aria-labelledby="h-pipe"><div class="stage">
  ${h2('h-pipe', './pipeline --stages')}
  <ol class="stage-list">${stages
    .map(
      (s, i) => `<li><b>STAGE ${i + 1}/${stages.length} · ${esc(s.label)}</b>${chips(s.tools)}
      ${list([`Achieved: ${s.achieved}`, `Value proposition: ${s.benefit}`])}</li>`,
    )
    .join('')}</ol>
  ${steps('ov-rail')}
  <div class="ov" aria-hidden="true"><div class="seg">${stages.map(() => '<i></i>').join('')}</div>${steps('ov-steps')}
    <p class="ov-t"></p><p class="ov-d dim"></p><dl class="ov-o"></dl><ul class="ov-log"></ul><ul class="chips"></ul></div>
</div></section>`

const shield = `<section id="shield" class="scene" data-scene aria-labelledby="h-shield"><div class="stage">
  <div class="shield-card">
    <p class="prompt"><span class="pr">$</span> workload hardening</p>
    <h2 id="h-shield">Security runs in the pipeline, on every change</h2>
    <ul class="ev">${evidence.map((t) => `<li><span class="ok">[PASS]</span> ${esc(t)}</li>`).join('')}</ul>
  </div>
  <p class="hint" aria-hidden="true">move the cursor over the shield · click to send a pulse</p>
</div></section>`

const experience = `<section id="experience" class="panel" aria-labelledby="h-exp">
  ${h2('h-exp', 'cat experience.log')}
  <div class="timeline" id="tl">
    <svg class="tl-line" viewBox="0 0 4 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path class="base" d="M2 0V100" /><path class="draw" pathLength="100" d="M2 0V100" /></svg>
    <ol class="tl">${jobs
      .map(
        (j) => `<li class="job"${j.logo ? ` data-logo="${esc(j.logo)}"` : ''}><h3>${esc(j.role)} · ${esc(j.company)}</h3>
        <p class="dim">${esc(j.period)} · ${esc(j.place)}</p>${list(j.points)}${chips(j.tech)}</li>`,
      )
      .join('')}
      <li class="job"><h3><span class="pr">$</span> ls certs/</h3>
        <ul class="badges">${certs
          .map((c) => `<li data-logo="${esc(c.logo)}"><b>${esc(c.name)}</b><span class="dim">${esc(c.by)} · ${esc(c.date)}</span></li>`)
          .join('')}</ul></li>
    </ol>
  </div></section>`

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const projectsHtml = `<section id="projects" class="panel" aria-labelledby="h-proj">
  ${h2('h-proj', './scan --all projects/')}
  <div class="laser" aria-hidden="true"></div>
  <div class="cards">${projects
    .map(
      (p) => `<article class="proj"><header><h3>${esc(p.name)}</h3>
      <span class="st"><span class="bad">● FINDING</span><span class="ok">✔ PATCHED</span></span></header>
      <p class="dim">$ scan ./${esc(slug(p.name))} · ${esc(p.period)}</p>${list(p.points)}${chips(p.tech)}</article>`,
    )
    .join('')}</div></section>`

const educationHtml = `<section id="education" class="panel" aria-labelledby="h-edu">
  ${h2('h-edu', 'cat education.md')}
  ${education
    .map((e) => `<article class="edu"><h3>${esc(e.degree)} · ${esc(e.school)}</h3><p class="dim">${esc(e.period)}</p><p>${esc(e.note)}</p></article>`)
    .join('')}
  <h3 class="lang"><span class="pr">$</span> locale -a</h3>${chips(languages)}</section>`

const footer = `<footer id="contact" class="panel" aria-labelledby="h-contact">
  ${h2('h-contact', './contact.sh')}${buttons}
  <p class="dim built">built with: qwen4:35B with claude harness, zero coding like a "cave-man", three.js, strict CSP and a lot of passions</p></footer>`

export function init(): void {
  const app = document.getElementById('app')
  if (!app) return
  document.documentElement.classList.add('js')
  // AI follows experience; the pipeline + shield pair stays right after the hero (the Observe -> shield flight needs them adjacent).
  app.innerHTML = hero + pipeline + shield + experience + aiSection + projectsHtml + educationHtml
  app.insertAdjacentHTML('afterend', footer)
  app.insertAdjacentHTML('beforebegin', bar)

  // Pipeline overlay: mirrors <html data-stage> (stage id, or 0-based index) set by the WebGL scene.
  const root = document.documentElement
  const ovT = app.querySelector<HTMLElement>('.ov-t')!
  const ovD = app.querySelector<HTMLElement>('.ov-d')!
  const ovChips = app.querySelector<HTMLElement>('.ov .chips')!
  const segs = [...app.querySelectorAll('.seg i')]
  const ovLog = app.querySelector<HTMLElement>('.ov-log')!
  const ovO = app.querySelector<HTMLElement>('.ov-o')!
  const navs = [...app.querySelectorAll<HTMLElement>('.ov-steps, .ov-rail')]
  const variant = new URLSearchParams(location.search).get('ov')
  if (variant && /^[abc]$/.test(variant)) root.dataset.ov = variant
  navs.forEach((n) =>
    n.addEventListener('click', (e) => {
      const b = (e.target as Element).closest<HTMLElement>('button[data-i]')
      if (!b) return
      const el = app.querySelector<HTMLElement>('#pipeline')!
      const top = el.getBoundingClientRect().top + scrollY
      scrollTo({ top: top + (+b.dataset.i! / (stages.length - 1)) * (el.offsetHeight - innerHeight) })
    }),
  )
  const setStage = () => {
    const v = root.dataset.stage ?? ''
    let i = stages.findIndex((s) => s.id === v)
    if (i < 0) i = /^\d+$/.test(v) ? Math.min(+v, stages.length - 1) : 0
    const s = stages[i]
    ovT.textContent = `STAGE ${i + 1}/${stages.length} · ${s.label}`
    ovD.replaceChildren(Object.assign(document.createElement('span'), { textContent: s.demo }))
    ovChips.replaceChildren(...s.tools.map((t) => Object.assign(document.createElement('li'), { textContent: t })))
    segs.forEach((el, n) => el.classList.toggle('on', n <= i))
    ovO.replaceChildren(
      ...(
        [['Achieved', s.achieved], ['Value proposition', s.benefit]] as const
      ).map(([k, t], n) => {
        const row = document.createElement('div')
        row.className = k.toLowerCase()
        row.style.setProperty('--i', String(n))
        row.append(Object.assign(document.createElement('dt'), { textContent: k }), Object.assign(document.createElement('dd'), { textContent: t }))
        return row
      }),
    )
    ovLog.replaceChildren(
      ...(LOG[s.id] ?? []).map(([k, t], n) => {
        const li = Object.assign(document.createElement('li'), { textContent: t, className: k })
        li.style.setProperty('--i', String(n))
        return li
      }),
    )
    navs.forEach((nv) =>
      [...nv.querySelectorAll('li')].forEach((li, n) => {
        li.classList.toggle('on', n === i)
        li.classList.toggle('done', n < i)
      }),
    )
  }
  setStage()
  new MutationObserver(setStage).observe(root, { attributes: true, attributeFilter: ['data-stage'] })

  // One shared rAF-throttled passive scroll listener: --sp, timeline draw, vuln-scan laser.
  const scenes = [...app.querySelectorAll<HTMLElement>('section[data-scene]')]
  const tl = app.querySelector<HTMLElement>('#tl')!
  const nodes = [...tl.querySelectorAll('.job')]
  const proj = app.querySelector<HTMLElement>('#projects')!
  const cards = [...proj.querySelectorAll('.proj')]
  // [PASS] lines: scroll progress only flips a class; CSS eases the reveal in time, so wheel ticks never read as steps.
  const shieldAt = scenes.findIndex((s) => s.id === 'shield')
  const pipeAt = scenes.findIndex((s) => s.id === 'pipeline')
  const evidenceEls = [...app.querySelectorAll('.ev li')]
  const EV_AT = [0.08, 0.28, 0.48, 0.68]
  // The Observe -> shield hand-off is two cards crossing while you scroll. Instead of letting both slide past each other,
  // the outgoing card dissolves and the incoming one arrives, both eased in time (CSS), triggered by scroll position.
  const ov = app.querySelector<HTMLElement>('.ov')!
  const railEl = app.querySelector<HTMLElement>('.ov-rail')!
  const shieldCard = app.querySelector<HTMLElement>('.shield-card')!
  // Bar index: mark the section that crosses the reading line (nothing is marked while the pinned scenes pass).
  const barLinks = BAR_LINKS.map(([id]) => ({ el: document.getElementById(id)!, a: document.querySelector<HTMLElement>(`.bar-${id} a`)! }))
  let raf = 0
  const frame = () => {
    raf = 0
    const vh = innerHeight
    const ty = vh * 0.6 // timeline reading line
    const ly = vh * 0.55 // laser line (viewport space)
    // reads
    const here = barLinks.map(({ el }) => {
      const r = el.getBoundingClientRect()
      return r.top <= vh * 0.4 && r.bottom > vh * 0.4
    })
    const sp = scenes.map(sectionProgress)
    const tr = tl.getBoundingClientRect()
    const passed = nodes.map((n) => n.getBoundingClientRect().top < ty)
    const pr = proj.getBoundingClientRect()
    const patched = cards.map((c) => c.getBoundingClientRect().top < ly)
    // writes
    barLinks.forEach(({ a }, i) => (here[i] ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current')))
    scenes.forEach((s, i) => s.style.setProperty('--sp', sp[i].toFixed(3)))
    tl.style.setProperty('--draw', clamp((ty - tr.top) / tr.height).toFixed(3))
    nodes.forEach((n, i) => n.classList.toggle('on', passed[i]))
    proj.style.setProperty('--laser', `${(ly - pr.top).toFixed(1)}px`)
    proj.classList.toggle('scanning', pr.top < ly && pr.bottom > ly)
    cards.forEach((c, i) => c.classList.toggle('patched', patched[i]))
    evidenceEls.forEach((li, i) => li.classList.toggle('on', sp[shieldAt] > EV_AT[i]))
    const pipeLeave = (vh - scenes[pipeAt].getBoundingClientRect().bottom) / vh // 0 while pinned, 1 once scrolled out
    const shieldEnter = (vh - scenes[shieldAt].getBoundingClientRect().top) / vh // 0 below the fold, 1 at the top
    ov.classList.toggle('out', pipeLeave > 0.15)
    railEl.classList.toggle('out', pipeLeave > 0.15)
    shieldCard.classList.toggle('in', shieldEnter > 0.85) // arrives close to its resting place, so it fades in rather than slides in
    shieldCard.parentElement!.classList.toggle('pinned', shieldEnter > 0.98)
  }
  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(frame)
  }
  addEventListener('scroll', onScroll, { passive: true })
  addEventListener('resize', onScroll, { passive: true })
  frame()
}
