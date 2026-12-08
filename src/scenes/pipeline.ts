import {
  AdditiveBlending, BoxGeometry, BufferGeometry, CatmullRomCurve3, CircleGeometry, Color, ConeGeometry,
  Group, IcosahedronGeometry, InstancedMesh, Line, LineBasicMaterial, LineLoop, Material, Mesh,
  MeshBasicMaterial, NormalBlending, Object3D, OctahedronGeometry, SphereGeometry, TorusGeometry,
  TubeGeometry, Vector3,
} from 'three'
import type { Scene, SceneFactory } from '../types'
import { stages } from '../content'

const GREEN = 0x39ff88, CYAN = 0x38bdf8, AMBER = 0xfbbf24, RED = 0xff4d4f
const SCAN_AT = 2 / 5 // pipeline fraction of the Scan stage (index 2 of 6)
const sm = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

const factory: SceneFactory = (quality) => {
  const group = new Group()
  const geos: BufferGeometry[] = []
  const mats: Material[] = []
  const S = quality === 0 ? 8 : quality === 1 ? 14 : 24
  const N = stages.length

  const mesh = (g: BufferGeometry, m: Material) => { geos.push(g); return new Mesh(g, m) }
  const M = (color: number, o: { wire?: boolean; a?: number; add?: boolean } = {}) => {
    const m = new MeshBasicMaterial({
      color, wireframe: o.wire, transparent: true, opacity: o.a ?? 1,
      blending: o.add ? AdditiveBlending : NormalBlending, depthWrite: !o.add,
    })
    mats.push(m)
    return m
  }
  const line = (pts: Vector3[], color: number, loop = false) => {
    const g = new BufferGeometry().setFromPoints(pts)
    const m = new LineBasicMaterial({ color, transparent: true }) // transparent so the whole scene can fade out on exit
    geos.push(g); mats.push(m)
    return loop ? new LineLoop(g, m) : new Line(g, m)
  }
  const V = (x: number, y: number, z = 0) => new Vector3(x, y, z)

  // ---- paths: pipeline + offset camera rail ----
  const pts = [V(-13, 0, 0), V(-8, 1.4, -2), V(-3, -0.9, 1), V(2, 1.1, -1.5), V(7, -0.6, 1.2), V(11, 0.9, -0.5), V(14, 0.2, 0)]
  const pipe = new CatmullRomCurve3(pts)
  const rail = new CatmullRomCurve3(pts.map((p, i) => p.clone().add(V(i % 2 ? 0.9 : 0.3, 0.9 + (i % 3) * 0.15, 4.6))))

  group.add(mesh(new TubeGeometry(pipe, quality === 0 ? 60 : 160, 0.022, quality === 0 ? 4 : 6, false), M(CYAN, { a: 0.35 })))
  group.add(mesh(new TubeGeometry(pipe, quality === 0 ? 40 : 100, 0.09, 6, false), M(CYAN, { a: 0.05, add: true })))

  // ---- stage nodes ----
  const ticks: ((t: number, reduced: boolean) => void)[] = []
  const builders: ((g: Group) => void)[] = [
    (g) => { // Code: wireframe box + < > brackets
      g.add(mesh(new BoxGeometry(0.8, 0.8, 0.8), M(CYAN, { wire: true })))
      g.add(mesh(new BoxGeometry(0.28, 0.28, 0.28), M(CYAN, { a: 0.7 })))
      g.add(line([V(-0.95, 0.35), V(-1.3, 0), V(-0.95, -0.35)], CYAN), line([V(0.95, 0.35), V(1.3, 0), V(0.95, -0.35)], CYAN))
    },
    (g) => { // Build: stacked container boxes
      for (let i = 0; i < 3; i++) {
        const b = mesh(new BoxGeometry(1, 0.28, 0.62), M(AMBER, { wire: true }))
        const f = mesh(new BoxGeometry(0.94, 0.22, 0.56), M(AMBER, { a: 0.22 }))
        b.position.set((i - 1) * 0.08, (i - 1) * 0.36, 0); f.position.copy(b.position)
        g.add(b, f)
      }
    },
    (g) => { // Scan: ring + sweeping line (+ a single red finding)
      g.add(mesh(new TorusGeometry(0.75, 0.035, 6, S * 3), M(GREEN)))
      g.add(mesh(new CircleGeometry(0.75, S * 2), M(GREEN, { a: 0.07, add: true })))
      const pivot = new Group()
      const beam = mesh(new BoxGeometry(0.75, 0.03, 0.03), M(GREEN)); beam.position.x = 0.375
      const dot = mesh(new SphereGeometry(0.06, 8, 6), M(RED)); dot.position.x = 0.75
      pivot.add(beam, dot); g.add(pivot)
      ticks.push((t, r) => { pivot.rotation.z = r ? 0.9 : -t * 2 })
    },
    (g) => { // Deploy: arrow
      const c = mesh(new ConeGeometry(0.38, 0.95, S), M(CYAN)); c.rotation.z = -Math.PI / 2; c.position.x = 0.3
      const r = mesh(new TorusGeometry(0.5, 0.025, 6, S * 2), M(CYAN, { a: 0.6 })); r.rotation.y = Math.PI / 2; r.position.x = -0.45
      const tail = mesh(new BoxGeometry(0.5, 0.08, 0.08), M(CYAN, { a: 0.8 })); tail.position.x = -0.5
      g.add(c, r, tail)
    },
    (g) => { // Run: hex ring of pods
      const ring: Vector3[] = []
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2, p = V(Math.cos(a) * 0.8, Math.sin(a) * 0.8)
        ring.push(p)
        const s = mesh(new SphereGeometry(0.13, S / 2 | 0 || 6, 6), M(GREEN)); s.position.copy(p); g.add(s)
      }
      g.add(line(ring, GREEN, true), mesh(new IcosahedronGeometry(0.28, 0), M(GREEN, { wire: true })))
    },
    (g) => { // Observe: line graph
      const gp: Vector3[] = []
      for (let i = 0; i <= 20; i++) { const x = -0.9 + i * 0.09; gp.push(V(x, Math.sin(i * 0.9) * 0.2 + Math.sin(i * 2.3) * 0.1 + i * 0.012)) }
      g.add(line(gp, CYAN), line([V(-1, 0.6), V(-1, -0.5), V(1, -0.5)], CYAN, false))
      const tip = mesh(new SphereGeometry(0.07, 8, 6), M(AMBER)); tip.position.copy(gp[20]); g.add(tip)
    },
  ]

  const nodes: Group[] = [], inners: Group[] = [], glowMats: MeshBasicMaterial[] = []
  const hl = stages.map(() => 0)
  stages.forEach((_, i) => {
    const node = new Group(), inner = new Group()
    node.position.copy(pipe.getPointAt(i / (N - 1)))
    builders[i % builders.length](inner)
    const gm = M(i === 2 ? GREEN : CYAN, { a: 0.08, add: true }); glowMats.push(gm)
    node.add(inner, mesh(new SphereGeometry(1.1, S / 2 | 0 || 6, S / 2 | 0 || 6), gm))
    nodes.push(node); inners.push(inner); group.add(node)
  })

  // ---- packets ----
  const count = [24, 50, 120][quality]
  const pk = new InstancedMesh(new OctahedronGeometry(0.06, 0), M(0xffffff), count)
  geos.push(pk.geometry); pk.frustumCulled = false
  group.add(pk)
  const dummy = new Object3D(), cA = new Color(AMBER), cG = new Color(GREEN), tmp = new Vector3()
  const off = Array.from({ length: count }, (_, i) => V(Math.sin(i * 12.99) * 0.13, Math.sin(i * 78.23) * 0.13, Math.sin(i * 37.7) * 0.13))

  // Every material fades with the scene on exit: remember authored opacities (glow ones are re-authored per frame).
  const base = mats.map((m) => m.opacity)
  const glowAt = glowMats.map((m) => mats.indexOf(m))
  const hv = stages.map(() => 0) // cursor-hover amount per node
  const ndc = new Vector3(), tan = new Vector3()

  let p = 0, active = -1
  const look = new Vector3(), pos = new Vector3()

  const scene: Scene = {
    id: 'pipeline',
    group,
    update(f) {
      const target = f.progress
      p = f.reduced ? target : p + (target - p) * (1 - Math.exp(-f.dt * 5))
      const t = f.reduced ? 0 : f.time

      // camera flight
      rail.getPointAt(p, pos)
      pipe.getPointAt(Math.min(1, p + 0.07), look)
      if (!f.reduced) pos.y += Math.sin(t * 0.4) * 0.08
      // Past Observe the camera keeps flying down the pipe instead of freezing while the overlay scrolls away.
      if (f.leave > 0 && !f.reduced) {
        const ahead = f.leave * f.leave * 12
        rail.getTangentAt(1, tan)
        pos.addScaledVector(tan, ahead)
        look.addScaledVector(tan, ahead + 4)
      }
      f.camera.position.copy(pos)
      f.camera.lookAt(look)
      if (!f.reduced) { // cursor parallax
        f.camera.translateX(f.pointer.x * 0.3)
        f.camera.translateY(f.pointer.y * 0.18)
      }
      f.camera.updateMatrixWorld()

      // active stage
      const idx = Math.round(p * (N - 1))
      if (idx !== active) { active = idx; document.documentElement.dataset.stage = stages[idx].id }

      // nodes
      const k = f.reduced ? 1 : 1 - Math.exp(-f.dt * 6)
      nodes.forEach((n, i) => {
        // Cursor near a node (in screen space) wakes it up: bigger, brighter, tilts toward you.
        let near = 0
        if (f.pointer.active && !f.reduced) {
          ndc.copy(n.position).project(f.camera)
          if (ndc.z < 1) near = 1 - sm(0.1, 0.22, Math.hypot((ndc.x - f.pointer.x) * f.camera.aspect, ndc.y - f.pointer.y))
        }
        hv[i] += (near - hv[i]) * k
        hl[i] += ((i === idx ? 1 : 0) - hl[i]) * k
        n.scale.setScalar(1 + 0.4 * hl[i] + 0.3 * hv[i])
        base[glowAt[i]] = 0.05 + 0.2 * hl[i] + 0.25 * hv[i]
        inners[i].rotation.y = i === 5 ? (f.reduced ? 0.3 : Math.sin(t * 0.8) * 0.35) : f.reduced ? 0.5 : t * 0.4
        inners[i].rotation.x = hv[i] * 0.7
      })
      ticks.forEach((fn) => fn(t, f.reduced))

      const fade = 1 - sm(0.05, 0.8, f.leave)
      mats.forEach((m, i) => (m.opacity = base[i] * fade))

      // packets
      for (let i = 0; i < count; i++) {
        const u = (i / count + t * 0.035) % 1
        pipe.getPoint(u, tmp)
        dummy.position.copy(tmp).add(off[i])
        dummy.rotation.set(t * 2 + i, t * 1.5, 0)
        dummy.scale.setScalar(u > SCAN_AT ? 1 : 0.85)
        dummy.updateMatrix()
        pk.setMatrixAt(i, dummy.matrix)
        pk.setColorAt(i, u > SCAN_AT ? cG : cA)
      }
      pk.instanceMatrix.needsUpdate = true
      if (pk.instanceColor) pk.instanceColor.needsUpdate = true
    },
    dispose() {
      geos.forEach((g) => g.dispose())
      mats.forEach((m) => m.dispose())
      pk.dispose()
      group.clear()
    },
  }
  return scene
}

export default factory
