import { WebGLRenderer, PerspectiveCamera, Scene as ThreeScene } from 'three'
import type { Scene, SceneFactory } from '../types'
import { sectionOnScreen, sectionProgress } from './section'

type Q = 0 | 1 | 2
const DPR_CAP = [1, 1.5, 2]
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))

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
  const camera = new PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 100)
  const three = new ThreeScene()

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
  await Promise.all([load(() => import('../scenes/pipeline')), load(() => import('../scenes/shield'))])

  let raf = 0
  let last = 0
  let avg = 16
  let slow = 0
  let vel = 0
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
    lastY = y

    let any = false
    for (const s of scenes) {
      const el = document.getElementById(s.id)
      const visible = !!el && sectionOnScreen(el)
      s.group.visible = visible
      if (!visible) continue
      any = true
      camera.position.set(0, 0, 6)
      camera.lookAt(0, 0, 0)
      s.update({ progress: sectionProgress(el), velocity: vel, time: now / 1000, dt, quality, reduced, camera })
    }

    // Render when something is visible; once more after the last one hides, to clear the canvas.
    if (any || drawn) {
      renderer.render(three, camera)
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
