import { Group } from 'three'
import type { Frame, Scene, SceneFactory } from '../types'
import { damp, dispose, loadLogo, look, sm } from './logo-kit'
import type { Logo } from './logo-kit'

/**
 * Hover a job or a certification in the experience section and its logo is drawn in the gutter beside the card:
 * the outline traces itself, then the extruded face fills in. Sides alternate in DOM order (right, left, right ...).
 * Move away and it fades out. Geometry comes from logos-data.ts, fetched the first time a logo is needed.
 */
const factory: SceneFactory = () => {
  const group = new Group()
  const root = document.documentElement
  const logos = new Map<string, Logo>()
  const pending = new Set<string>()
  let wantKey: string | null = null
  let wantEl: HTMLElement | null = null
  let side: 1 | -1 = 1

  const ensure = (key: string) => {
    if (logos.has(key) || pending.has(key)) return
    pending.add(key)
    loadLogo(key)
      .then((logo) => {
        if (!logo) return
        logos.set(key, logo)
        group.add(logo.g)
      })
      .catch(() => {})
      .finally(() => pending.delete(key))
  }

  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches
  const onOver = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return
    const el = (e.target as Element | null)?.closest<HTMLElement>('[data-logo]') ?? null
    if (el === wantEl) return
    wantEl = el
    wantKey = el?.dataset.logo ?? null
    if (el && wantKey) {
      side = [...document.querySelectorAll('#experience [data-logo]')].indexOf(el) % 2 === 0 ? 1 : -1
      ensure(wantKey)
      root.setAttribute('data-logo-on', wantKey) // lets the card behind thin out a little so the logo reads through it
    } else root.removeAttribute('data-logo-on')
  }
  const onLeave = () => {
    wantEl = null
    wantKey = null
    root.removeAttribute('data-logo-on')
  }
  if (fine) {
    document.addEventListener('pointerover', onOver, { passive: true })
    root.addEventListener('pointerleave', onLeave)
  }

  const update = (f: Frame) => {
    if (wantEl && !wantEl.matches(':hover')) onLeave() // belt and braces: scrolling can move content under a still cursor
    const W = innerWidth
    const H = innerHeight
    const k = (2 * 6 * Math.tan((50 / 2) * (Math.PI / 180))) / H // world units per CSS pixel at z = 0
    const panel = document.getElementById('experience')?.getBoundingClientRect()
    const r = wantEl?.getBoundingClientRect()
    const inView = !!r && r.bottom > 0 && r.top < H
    const cur = wantKey && inView ? logos.get(wantKey) : undefined

    for (const logo of logos.values()) {
      const on = logo === cur
      if (f.reduced) {
        logo.v = on ? 1 : 0
        logo.d = on ? 1 : 0
      } else {
        logo.v = damp(logo.v, on ? 1 : 0, f.dt, on ? 5 : 8)
        if (on) logo.d = damp(logo.d, 1, f.dt, 2.2)
        else if (logo.v < 0.02) logo.d = 0
      }
      logo.g.visible = logo.v > 0.01
      if (!logo.g.visible) {
        logo.placed = false
        continue
      }

      if (on && r && panel) {
        const aspect = Math.min(logo.w, logo.h) / Math.max(logo.w, logo.h)
        const gutter = side > 0 ? W - panel.right : panel.left
        // px, the logo's longest side; 0.82 leaves room for the tilt, which perspective makes larger on its near edge
        const L = Math.min(330, Math.max(190, gutter * 0.95 + 30)) * 0.82 * (aspect > 0.7 ? 0.78 : 1)
        const wpx = (L * logo.w) / Math.max(logo.w, logo.h)
        const hpx = (L * logo.h) / Math.max(logo.w, logo.h)
        const vis = Math.min(wpx, Math.max(wpx * 0.3, gutter - 18)) // how much of it sits in the gutter
        const half = wpx * 0.64 + 10 // keep the whole drawing on screen, tilt included
        const cx0 = side > 0 ? panel.right - (wpx - vis) + wpx / 2 : panel.left + (wpx - vis) - wpx / 2
        const cx = Math.min(W - half, Math.max(half, cx0))
        const cy = Math.min(H - hpx / 2 - 16, Math.max(hpx / 2 + 60, r.top + r.height / 2))
        const slide = (1 - sm(0, 1, logo.v)) * 70 * side
        const tx = cx + slide
        if (!logo.placed || f.reduced) {
          logo.x = tx
          logo.y = cy
          logo.placed = true
        } else {
          logo.x = damp(logo.x, tx, f.dt, 12)
          logo.y = damp(logo.y, cy, f.dt, 12)
        }
        logo.g.scale.setScalar(L * k)
      }
      logo.g.position.set((logo.x - W / 2) * k, (H / 2 - logo.y) * k, 0)
      const sway = f.reduced ? 0 : Math.sin(f.time * 0.7) * 0.06
      logo.g.rotation.set(f.reduced ? 0 : f.pointer.y * 0.1, -side * 0.3 + sway + (f.reduced ? 0 : f.pointer.x * 0.1), 0)
      look(logo, logo.v, logo.d)
    }
  }

  return {
    id: 'experience',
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
