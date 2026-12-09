import { Group } from 'three'
import type { Frame, Scene, SceneFactory } from '../types'
import { damp, dispose, loadLogo, look, sm } from './logo-kit'
import type { Logo } from './logo-kit'

/**
 * Hover the AI section and the logos of the tools named in it (Claude, Codex, Antigravity) travel in a line down one gutter;
 * the next pass runs up the other gutter, and so on. Each logo traces its outline as it enters. Move away and the line fades.
 * Without a hover pointer the line runs whenever the section is on screen, down the middle and faint, behind the text.
 */
const BACK = 0.26 // peak opacity of a logo that sits behind text
const KEYS = ['claude', 'codex', 'antigravity']
const PASS = 5.5 // seconds per pass
const GAP = 0.22 // spacing between neighbours, as a fraction of the track

const factory: SceneFactory = () => {
  const group = new Group()
  const root = document.documentElement
  const logos: Logo[] = []
  let loading = false
  let hovering = false
  let act = 0 // presence of the whole line, 0..1
  let clock = 0 // seconds since the line started, only runs while it is visible

  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches
  const onOver = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return
    hovering = !!(e.target as Element | null)?.closest('#ai')
  }
  const onLeave = () => (hovering = false)
  if (fine) {
    document.addEventListener('pointerover', onOver, { passive: true })
    root.addEventListener('pointerleave', onLeave)
  }

  const update = (f: Frame) => {
    const el = document.getElementById('ai')
    if (!fine) hovering = true // the scene only updates while the section is on screen
    else if (hovering && el && !el.matches(':hover')) hovering = false // scrolling can move the section from under a still cursor
    if (hovering && !logos.length && !loading) {
      loading = true
      Promise.all(KEYS.map(loadLogo))
        .then((ls) => {
          for (const l of ls) if (l) { logos.push(l); group.add(l.g) }
        })
        .catch(() => {})
        .finally(() => (loading = false))
    }
    act = f.reduced ? (hovering ? 1 : 0) : damp(act, hovering ? 1 : 0, f.dt, hovering ? 6 : 9)
    if (hovering || act > 0.02) clock += f.dt
    else clock = 0 // faded out: the next hover starts a fresh pass from the top

    const panel = el?.getBoundingClientRect()
    if (!panel || !logos.length || act < 0.01) {
      for (const l of logos) l.g.visible = false
      return
    }
    const W = innerWidth
    const H = innerHeight
    const k = (2 * 6 * Math.tan((50 / 2) * (Math.PI / 180))) / H // world units per CSS pixel at z = 0
    const top = Math.max(panel.top, 56) + 24
    const bot = Math.min(panel.bottom, H) - 24
    const pass = Math.floor(clock / PASS)
    const u = (clock % PASS) / PASS
    const left = f.reduced || pass % 2 === 0 // even passes: left gutter, travelling down. Odd: right gutter, travelling up
    const side = left ? -1 : 1
    const n = logos.length

    logos.forEach((logo, i) => {
      // s = progress of this logo along the track (0 at its entry, 1 at its exit); neighbours trail by GAP
      const s = f.reduced ? 0.5 + (i - (n - 1) / 2) * GAP * 1.6 : u * (1 + (n - 1) * GAP) - i * GAP
      const edge = sm(0, 0.12, s) * sm(1, 0.88, s)
      const v = act * edge
      logo.v = v
      logo.d = f.reduced ? 1 : sm(0, 0.45, s)
      logo.g.visible = v > 0.01
      if (!logo.g.visible) return

      const down = left
      const y = down || f.reduced ? top + s * (bot - top) : bot - s * (bot - top)
      const gutter = left ? panel.left : W - panel.right
      const L = fine ? Math.min(170, Math.max(110, gutter * 0.62)) * 0.82 : Math.min(W * 0.46, 200)
      const half = L * 0.64 + 10
      const cx0 = !fine ? W / 2 : gutter - L >= 28 ? (left ? gutter / 2 : W - gutter / 2) : left ? panel.left - L / 2 + L * 0.35 : panel.right + L / 2 - L * 0.35
      const cx = Math.min(W - half, Math.max(half, cx0))
      logo.g.scale.setScalar(L * k)
      logo.g.position.set((cx - W / 2) * k, (H / 2 - y) * k, 0)
      const t = f.reduced ? 0 : f.time
      logo.g.rotation.set(f.reduced ? 0 : f.pointer.y * 0.08, (fine ? -side * 0.3 : 0) + Math.sin(t * 0.9 + i) * 0.12, Math.sin(t * 0.7 + i * 1.7) * 0.04)
      look(logo, v, logo.d, fine ? 1 : BACK)
    })
  }

  return {
    id: 'ai',
    ink: false,
    group,
    update,
    dispose() {
      document.removeEventListener('pointerover', onOver)
      root.removeEventListener('pointerleave', onLeave)
      logos.forEach(dispose)
    },
  } satisfies Scene
}

export default factory
