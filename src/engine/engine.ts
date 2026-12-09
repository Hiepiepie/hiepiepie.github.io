import { WebGLRenderer, PerspectiveCamera, Scene as ThreeScene } from 'three'
import type { Pointer, Scene, SceneFactory } from '../types'
import { sectionOnScreen, sectionProgress } from './section'
import { createInk } from './ink'
import type { Ink } from './ink'

type Q = 0 | 1 | 2
const DPR_CAP = [1, 1.5, 2]
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
/** Frame-rate independent exponential smoothing. */
const damp = (cur: number, target: number, dt: number, rate: number) => cur + (target - cur) * (1 - Math.exp(-dt * rate))

export async function start(onFirstFrame: () => void): Promise<void> {
  const canvas = document.getElementById('gl') as HTMLCanvasElement
  let quality: Q =
    matchMedia('(pointer: coarse)').matches || innerWidth < 700 || navigator.hardwareConcurrency <= 4 ? 0 : 2

  const renderer = new WebGLRenderer({
    canvas,
    antialias: quality === 2,
    alpha: true,
    powerPreference: 'high-performance',
  })
  // Scenes are drawn in separate passes (own camera each), so the canvas is cleared by hand once per frame.
  renderer.autoClear = false
  const camera = new PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 100)
  // Fluid ink behind the scenes: top tier only, and dropped again if the GPU struggles.
  let ink: Ink | null = quality === 2 ? createInk(renderer) : null
  const three = new ThreeScene()

  // Cursor: raw target in NDC, smoothed copy handed to scenes. A press snaps the smoothed copy so bursts land under the cursor.
  const ptr: Pointer = { x: 0, y: 0, active: false, clicks: 0 }
  let tx = 0
  let ty = 0
  const track = (e: PointerEvent) => {
    tx = (e.clientX / innerWidth) * 2 - 1
    ty = 1 - (e.clientY / innerHeight) * 2
  }
  addEventListener('pointermove', (e) => { track(e); ptr.active = e.pointerType !== 'touch' }, { passive: true })
  addEventListener('pointerdown', (e) => {
    track(e)
    ptr.x = tx
    ptr.y = ty
    if (!(e.target as Element | null)?.closest?.('a, button, input, textarea, select, summary')) ptr.clicks++
  }, { passive: true })
  document.documentElement.addEventListener('pointerleave', () => (ptr.active = false))

  const resize = () => {
    renderer.setPixelRatio(Math.min(devicePixelRatio, DPR_CAP[quality]))
    renderer.setSize(innerWidth, innerHeight, false)
    camera.aspect = innerWidth / innerHeight
    camera.updateProjectionMatrix()
  }
  resize()
  addEventListener('resize', resize)

  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let reduced = motion.matches
  motion.addEventListener('change', () => (reduced = motion.matches))

  const scenes: Scene[] = []
  const load = async (get: () => Promise<{ default: SceneFactory }>) => {
    try {
      const s = (await get()).default(quality)
      three.add(s.group)
      scenes.push(s)
    } catch (e) {
      console.error(e)
    }
  }
  await Promise.all([load(() => import('../scenes/pipeline')), load(() => import('../scenes/shield')), load(() => import('../scenes/logos')), load(() => import('../scenes/logos-ai'))])
  // Draw in page order: import resolution order is arbitrary, and later passes composite on top.
  const top = (s: Scene) => document.getElementById(s.id)?.getBoundingClientRect().top ?? 0
  scenes.sort((a, b) => top(a) - top(b))
  const edge = new Map<Scene, { enter: number; leave: number }>()

  let raf = 0
  let last = 0
  let avg = 16
  let slow = 0
  let vel = 0
  let sv = 0 // signed, smoothed scroll speed (+ = scrolling down)
  let lastY = scrollY
  let drawn = false
  let first = true
  let lost = false

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame)
    const ms = now - last
    last = now
    const dt = Math.min(ms, 100) / 1000

    const y = scrollY
    vel += (clamp01(Math.abs(y - lastY) / 80) - vel) * 0.15
    sv += (Math.max(-1, Math.min(1, (y - lastY) / 80)) - sv) * 0.15
    lastY = y

    ptr.x = reduced ? 0 : damp(ptr.x, tx, dt, 9)
    ptr.y = reduced ? 0 : damp(ptr.y, ty, dt, 9)

    const live: { s: Scene; el: HTMLElement }[] = []
    for (const s of scenes) {
      const el = document.getElementById(s.id)
      s.group.visible = false
      if (el && sectionOnScreen(el)) live.push({ s, el })
      else edge.delete(s) // snap to the true state on the next appearance (e.g. after an anchor jump)
    }
    const any = live.length > 0

    // Render when something is visible; once more after the last one hides, to clear the canvas.
    if (any || drawn) {
      renderer.clear()
      if (ink && live.some((l) => l.s.ink !== false) && !reduced) ink.render(dt, now / 1000, ptr.x, ptr.y, ptr.active, sv, camera.aspect)
      const vh = innerHeight
      for (const { s, el } of live) {
        // How far this section has scrolled in / out, smoothed so wheel ticks never read as steps.
        const r = el.getBoundingClientRect()
        const enterT = clamp01((vh - r.top) / vh)
        const leaveT = clamp01((vh - r.bottom) / vh)
        let e = edge.get(s)
        if (!e) edge.set(s, (e = { enter: enterT, leave: leaveT }))
        e.enter = reduced ? enterT : damp(e.enter, enterT, dt, 8)
        e.leave = reduced ? leaveT : damp(e.leave, leaveT, dt, 8)

        if (camera.fov !== 50) { camera.fov = 50; camera.updateProjectionMatrix() } // a scene may breathe the FOV; never leak it
        camera.position.set(0, 0, 6)
        camera.lookAt(0, 0, 0)
        s.group.visible = true
        s.update({
          progress: sectionProgress(el), enter: e.enter, leave: e.leave, velocity: vel,
          time: now / 1000, dt, quality, reduced, pointer: ptr, camera,
        })
        renderer.clearDepth()
        renderer.render(three, camera)
        s.group.visible = false
      }
      drawn = any
    }

    if (first) {
      first = false
      onFirstFrame()
      return
    }

    // Adaptive quality: sustained slow frames drop one tier, never recover.
    if (any && ms < 250) {
      avg += (ms - avg) * 0.1
      slow = avg > 24 ? slow + ms : 0
      if (slow > 2000 && quality > 0) {
        quality = (quality - 1) as Q
        if (ink) { ink.dispose(); ink = null }
        slow = 0
        avg = 16
        resize()
      }
    }
  }

  const run = () => {
    if (raf || lost || document.visibilityState === 'hidden') return
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }
  const stop = () => {
    cancelAnimationFrame(raf)
    raf = 0
  }

  document.addEventListener('visibilitychange', () => (document.visibilityState === 'hidden' ? stop() : run()))
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    lost = true
    stop()
  })
  canvas.addEventListener('webglcontextrestored', () => {
    lost = false
    run()
  })

  run()
}
