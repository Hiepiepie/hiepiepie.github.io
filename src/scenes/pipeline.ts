import {
  AdditiveBlending, BoxGeometry, BufferGeometry, CatmullRomCurve3, CircleGeometry, Color, ConeGeometry,
  Group, IcosahedronGeometry, Line, LineBasicMaterial, LineLoop, Material, Mesh,
  MeshBasicMaterial, NormalBlending, OctahedronGeometry, PlaneGeometry, SphereGeometry, TorusGeometry,
  TubeGeometry, Vector3,
} from 'three'
import type { ShaderMaterial } from 'three'
import type { Scene, SceneFactory } from '../types'
import { stages } from '../content'
import { dust, flowParticles, haloMaterial, makeShared, morphCloud, pathTexture, pipeMaterial, trail } from './fx'

const GREEN = 0x39ff88, CYAN = 0x38bdf8, AMBER = 0xfbbf24, RED = 0xff4d4f
const SCAN_AT = 2 / 5 // pipeline fraction of the Scan stage (index 2 of 6)
const cl = (x: number) => Math.min(1, Math.max(0, x))
const sm = (a: number, b: number, x: number) => {
  const t = cl((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
const ease = (x: number) => 1 - (1 - cl(x)) ** 3
/** Ease-out with a small overshoot: things land and settle. */
const back = (x: number) => {
  const u = cl(x) - 1
  return 1 + 2.70158 * u ** 3 + 1.70158 * u * u
}
const CY = new Color(CYAN), CA = new Color(AMBER), CG = new Color(GREEN), CR = new Color(RED)
/**
 * Stage clock -> looping demo time. A negative clock means "not playing": show the finished pose instead, so idle
 * stages (and reduced motion) read as a completed state rather than an empty one.
 */
const cyc = (c: number, period: number, rest: number) => (c < 0 ? rest : c % period)

type Demo = (c: number, t: number) => void
const STAGE_COLORS = [CYAN, AMBER, GREEN, CYAN, GREEN, CYAN]
/** Length of each demo's loop in seconds (Observe scrolls continuously, so it has none). Used to crossfade the loop seam. */
const PERIOD = [4.8, 5, 3.8, 5, 5.5, Infinity]

const factory: SceneFactory = (quality) => {
  const group = new Group()
  const geos: BufferGeometry[] = []
  const mats: Material[] = []
  const S = quality === 0 ? 8 : quality === 1 ? 14 : 24
  const N = stages.length
  const U = makeShared()
  const fxMats: Material[] = [] // shader materials live outside `mats`: they fade through uniforms, not opacity
  const halos: ShaderMaterial[] = []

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
  // One unit cube shared by every flat "bar": demos animate bars by scaling and moving them.
  const unit = new BoxGeometry(1, 1, 1)
  geos.push(unit)
  const bar = (color: number, a = 1) => new Mesh(unit, M(color, { a }))
  const dot = (r: number, color: number, a = 1) => mesh(new SphereGeometry(r, 8, 6), M(color, { a }))

  // Authored opacities (everything fades with the scene on exit). Demos that fade a part set it through setA.
  let base: number[] = []
  const bidx = new Map<Material, number>()
  const setA = (m: Material, a: number) => { base[bidx.get(m)!] = a }

  // ---- paths: pipeline + offset camera rail ----
  const pts = [V(-13, 0, 0), V(-8, 1.4, -2), V(-3, -0.9, 1), V(2, 1.1, -1.5), V(7, -0.6, 1.2), V(11, 0.9, -0.5), V(14, 0.2, 0)]
  const pipe = new CatmullRomCurve3(pts)
  const rail = new CatmullRomCurve3(pts.map((p, i) => p.clone().add(V(i % 2 ? 0.9 : 0.3, 0.9 + (i % 3) * 0.15, 4.6))))

  const path = pathTexture(pipe)
  const pipeMat = pipeMaterial(U, CYAN)
  fxMats.push(pipeMat)
  group.add(mesh(new TubeGeometry(pipe, quality === 0 ? 60 : 200, 0.03, quality === 0 ? 4 : 8, false), pipeMat))
  group.add(mesh(new TubeGeometry(pipe, quality === 0 ? 40 : 100, 0.09, 6, false), M(CYAN, { a: 0.05, add: true })))

  // ---- stage nodes ----
  // Every stage plays a short looping demo of what it does while it is the active stage (or the cursor is on it).
  // demos[i](clock, time): clock < 0 = not playing, show the finished pose.
  const demos: Demo[] = []
  const builders: ((g: Group, i: number) => void)[] = [
    (g, i) => { // Code: an editor types, the commit flies off down the pipeline
      const W = 1.9, H = 1.35, left = -W / 2 + 0.2, top = H / 2 - 0.45
      const frame = line([V(-W / 2, H / 2), V(W / 2, H / 2), V(W / 2, -H / 2), V(-W / 2, -H / 2)], CYAN, true)
      g.add(frame, line([V(-W / 2, H / 2 - 0.2), V(W / 2, H / 2 - 0.2)], CYAN))
      ;[RED, AMBER, GREEN].forEach((c, k) => { const d = dot(0.035, c); d.position.set(-W / 2 + 0.15 + k * 0.12, H / 2 - 0.1, 0); g.add(d) })
      const widths = [0.9, 1.3, 0.7, 1.1, 0.5], indent = [0, 0.2, 0.2, 0, 0]
      const rows = widths.map((_, k) => { const b = bar(k === 1 ? GREEN : CYAN, 0.85); g.add(b); return b })
      const caret = bar(AMBER); caret.scale.set(0.06, 0.12, 0.02); g.add(caret)
      const commit = mesh(new BoxGeometry(0.22, 0.22, 0.22), M(GREEN, { wire: true })); g.add(commit)
      const fm = frame.material as LineBasicMaterial
      demos[i] = (c, t) => {
        const k = cyc(c, 4.8, 2.9)
        let cur = -1, endX = left
        widths.forEach((w, n) => {
          const p = cl((k - 0.3 - n * 0.5) / 0.5)
          rows[n].scale.set(Math.max(1e-3, w * p), 0.07, 0.02)
          rows[n].position.set(left + indent[n] + (w * p) / 2, top - n * 0.18, 0)
          if (p > 0 && p < 1) { cur = n; endX = left + indent[n] + w * p }
        })
        caret.visible = cur >= 0 && Math.sin(t * 30) > -0.3
        caret.position.set(endX + 0.06, top - Math.max(cur, 0) * 0.18, 0)
        const push = Math.sin(cl((k - 3) / 0.6) * Math.PI) // border flashes green on "git push"
        fm.color.lerpColors(CY, CG, push)
        const fly = ease((k - 3.3) / 1.2)
        commit.visible = k > 3.3
        commit.position.set(W / 2 + 0.1 + fly * 1.7, 0, 0)
        commit.scale.setScalar(1 - 0.5 * fly)
        commit.rotation.set(fly * 5, fly * 4, 0)
      }
    },
    (g, i) => { // Build: layers land and stack, the build bar fills, the tagged image ships
      const stack = new Group(), ms: { b: MeshBasicMaterial; f: MeshBasicMaterial; m: Mesh[] }[] = []
      for (let n = 0; n < 3; n++) {
        const bm = M(AMBER, { wire: true }), fm = M(AMBER, { a: 0.22 })
        const b = mesh(new BoxGeometry(1, 0.28, 0.62), bm)
        const f = mesh(new BoxGeometry(0.94, 0.22, 0.56), fm)
        stack.add(b, f)
        ms.push({ b: bm, f: fm, m: [b, f] })
      }
      g.add(stack)
      const track = line([V(-0.7, -0.95), V(0.7, -0.95)], CYAN), fill = bar(AMBER, 0.9)
      g.add(track, fill)
      demos[i] = (c) => {
        const k = cyc(c, 5, 3.4)
        const ship = ease((k - 3.8) / 0.9)
        const tag = Math.sin(cl((k - 3.2) / 0.6) * Math.PI)
        ms.forEach((s, n) => {
          const p = back((k - 0.3 - n * 0.7) / 0.6), rest = (n - 1) * 0.36
          s.m.forEach((o) => o.position.set((n - 1) * 0.08, rest + (1 - p) * 1.8, 0))
          setA(s.b, cl(p * 2) * (1 - ship))
          setA(s.f, (0.22 + 0.35 * tag) * cl(p * 2) * (1 - ship))
        })
        stack.position.x = ship * 2.2
        const w = Math.max(1e-3, 1.4 * cl(k / 3))
        fill.scale.set(w, 0.05, 0.02)
        fill.position.set(-0.7 + w / 2, -0.95, 0)
      }
    },
    (g, i) => { // Scan: the beam sweeps, three findings light up red, each turns green as the beam reaches it
      g.add(mesh(new TorusGeometry(0.75, 0.035, 6, S * 3), M(GREEN)))
      g.add(mesh(new CircleGeometry(0.75, S * 2), M(GREEN, { a: 0.07, add: true })))
      const trail = [1, 0.45, 0.2, 0.08].map((a) => {
        const pivot = new Group(), beam = bar(GREEN, a)
        beam.scale.set(0.75, 0.03, 0.03); beam.position.x = 0.375
        pivot.add(beam); g.add(pivot)
        return pivot
      })
      const at = [1.1, 3.2, 5.0] // sweep angle (rad) at which the beam reaches each finding
      const finds = at.map((s) => {
        const m = M(RED), o = mesh(new OctahedronGeometry(0.075, 0), m)
        o.position.set(Math.cos(-s) * 0.75, Math.sin(-s) * 0.75, 0.02); g.add(o)
        return { o, m, s }
      })
      demos[i] = (c, t) => {
        const k = cyc(c, 3.8, 3.5), sweep = k * 2.4
        trail.forEach((p, n) => (p.rotation.z = -sweep + n * 0.16))
        finds.forEach((f, n) => {
          const age = (sweep - f.s) / 2.4 // seconds since the beam passed (negative = not yet)
          const born = back((k - 0.15 - n * 0.12) / 0.4)
          const hit = age >= 0
          f.m.color.lerpColors(CR, CG, cl(age / 0.15))
          const pulse = hit ? 1 + Math.max(0, 1 - age / 0.5) : 1 + 0.25 * Math.sin(t * 14 + n)
          f.o.scale.setScalar(Math.max(1e-3, born * pulse))
          f.o.rotation.set(t * 2 + n, t * 1.6, 0)
        })
      }
    },
    (g, i) => { // Deploy: the arrow thrusts, replicas roll from the old version to the new one, one by one
      const arrow = new Group()
      const c = mesh(new ConeGeometry(0.38, 0.95, S), M(CYAN)); c.rotation.z = -Math.PI / 2; c.position.x = 0.3
      const rm = M(CYAN, { a: 0.6 }), r = mesh(new TorusGeometry(0.5, 0.025, 6, S * 2), rm); r.rotation.y = Math.PI / 2; r.position.x = -0.45
      const tail = mesh(new BoxGeometry(0.5, 0.08, 0.08), M(CYAN, { a: 0.8 })); tail.position.x = -0.5
      arrow.add(c, r, tail); arrow.position.y = 0.3; arrow.scale.setScalar(0.7); g.add(arrow)
      const reps = [-0.65, 0, 0.65].map((x) => {
        const wm = M(AMBER, { wire: true }), fm = M(AMBER, { a: 0.3 })
        const w = mesh(new BoxGeometry(0.42, 0.3, 0.3), wm), f = mesh(new BoxGeometry(0.36, 0.24, 0.24), fm)
        const rep = new Group(); rep.add(w, f); rep.position.set(x, -0.7, 0); g.add(rep)
        return { rep, wm, fm }
      })
      demos[i] = (cl0) => {
        const k = cyc(cl0, 5, 4)
        const thrust = ease((k - 0.4) / 0.5) - ease((k - 1.1) / 0.6)
        arrow.position.x = thrust * 0.6
        const wave = cl((k - 0.8) / 0.9)
        r.scale.setScalar(1 + wave * 1.4)
        setA(rm, 0.6 * (1 - wave))
        reps.forEach((p, n) => {
          const u = cl((k - (1 + n * 0.5)) / 0.25)
          p.wm.color.lerpColors(CA, CY, u)
          p.fm.color.lerpColors(CA, CY, u)
          p.rep.scale.setScalar(1 + 0.45 * Math.sin(u * Math.PI))
        })
      }
    },
    (g, i) => { // Run: a pod crashes (red), is recreated (amber) and runs again (green); a heartbeat ring pulses
      const ring: Vector3[] = [], pods: { s: Mesh; m: MeshBasicMaterial; p: Vector3 }[] = []
      for (let n = 0; n < 6; n++) {
        const a = (n / 6) * Math.PI * 2, p = V(Math.cos(a) * 0.8, Math.sin(a) * 0.8)
        ring.push(p)
        const m = M(GREEN), s = mesh(new SphereGeometry(0.13, S / 2 | 0 || 6, 6), m); s.position.copy(p); g.add(s)
        pods.push({ s, m, p })
      }
      const core = mesh(new IcosahedronGeometry(0.28, 0), M(GREEN, { wire: true }))
      const hm = M(GREEN, { a: 0.5 }), heart = mesh(new TorusGeometry(0.8, 0.012, 4, S * 3), hm)
      g.add(line(ring, GREEN, true), core, heart)
      demos[i] = (c, t) => {
        const k = cyc(c, 5.5, 4.8), v = pods[3]
        const crash = sm(1, 1.1, k) * (1 - sm(1.6, 1.7, k)) // red + shaking
        const gone = ease((k - 1.6) / 0.6), back0 = back((k - 2.3) / 0.7)
        const alive = k < 1.6 ? 1 : k < 2.3 ? 1 - gone : back0
        v.s.scale.setScalar(Math.max(1e-3, alive))
        v.s.position.set(v.p.x + crash * Math.sin(k * 60) * 0.05, v.p.y + crash * Math.cos(k * 53) * 0.05, 0)
        if (k < 2.3) v.m.color.lerpColors(CG, CR, crash)
        else v.m.color.lerpColors(CA, CG, sm(3.2, 3.5, k))
        core.scale.setScalar(1 + 0.5 * Math.sin(cl((k - 2.3) / 0.7) * Math.PI))
        const beat = c < 0 ? 1 : (t * 0.7) % 1
        heart.scale.setScalar(0.3 + beat * 1.1)
        setA(hm, c < 0 ? 0 : 0.5 * (1 - beat))
      }
    },
    (g, i) => { // Observe: a live metric scrolls by, a spike crosses the threshold and raises an alarm
      const NP = 24, gp = Array.from({ length: NP }, (_, n) => V(-0.9 + (n / (NP - 1)) * 1.8, 0))
      const graph = line(gp, CYAN), attr = graph.geometry.attributes.position
      const THR = 0.42
      const thr = line([V(-1, THR), V(1, THR)], AMBER)
      g.add(graph, thr, line([V(-1, 0.8), V(-1, -0.5), V(1, -0.5)], CYAN))
      // Histogram under the line: much easier to read than a 1px stroke, and the bars over the threshold turn red.
      const cols = gp.map((q) => { const b = bar(CYAN, 0.3); b.position.x = q.x; g.add(b); return b })
      const tip = dot(0.07, AMBER), alarm = dot(0.09, RED)
      g.add(tip, alarm)
      const tm = thr.material as LineBasicMaterial
      demos[i] = (c, t) => {
        const cc = c < 0 ? 0.2 : c
        let top = -1, topX = 0, topY = -9
        for (let n = 0; n < NP; n++) {
          const x = gp[n].x, tau = cc * 1.1 + (x + 0.9)
          const d = ((((tau % 6.5) + 6.5) % 6.5) - 3) // distance (s) from the spike
          const y = 0.05 + 0.13 * Math.sin(tau * 2.6) + 0.05 * Math.sin(tau * 6.3 + 1) + 0.55 * Math.exp(-(d * d) / 0.06)
          attr.setXYZ(n, x, y, 0)
          const col = cols[n], h = y + 0.5
          col.scale.set(0.055, h, 0.02)
          col.position.y = -0.5 + h / 2
          ;(col.material as MeshBasicMaterial).color.lerpColors(CY, CR, sm(THR - 0.02, THR + 0.1, y))
          if (y > topY) { topY = y; topX = x; top = n }
        }
        attr.needsUpdate = true
        tip.position.set(gp[NP - 1].x, attr.getY(NP - 1), 0)
        const hot = topY > THR ? 1 : 0
        tm.color.lerpColors(CA, CR, hot)
        alarm.visible = hot > 0 && top >= 0
        alarm.position.set(topX, topY + 0.14, 0)
        alarm.scale.setScalar(1 + 0.4 * Math.sin(t * 16))
      }
    },
  ]

  const nodes: Group[] = [], inners: Group[] = [], ranges: [number, number][] = []
  const haloGeo = new PlaneGeometry(2, 2)
  geos.push(haloGeo)
  const hl = stages.map(() => 0)
  stages.forEach((_, i) => {
    const node = new Group(), inner = new Group()
    node.position.copy(pipe.getPointAt(i / (N - 1)))
    const m0 = mats.length
    builders[i % builders.length](inner, i)
    ranges.push([m0, mats.length])
    const hm = haloMaterial(i === 2 ? GREEN : CYAN)
    halos.push(hm); fxMats.push(hm)
    const halo = new Mesh(haloGeo, hm)
    halo.renderOrder = -1; halo.frustumCulled = false // drawn first, behind everything, so it reads as light and not as an object
    node.add(inner, halo)
    nodes.push(node); inners.push(inner); group.add(node)
  })

  // ---- effects: particle stream, dust, morphing cloud, cursor wake ----
  const flowN = [500, 1400, 3600][quality], dustN = [120, 300, 700][quality], morphN = [450, 1100, 2200][quality]
  const flow = flowParticles(flowN, U, path, AMBER, GREEN, SCAN_AT)
  const dst = dust(dustN, U)
  const morph = morphCloud(morphN, U)
  const wake = trail()
  const flowMesh = new Mesh(flow.geo, flow.mat), dustMesh = new Mesh(dst.geo, dst.mat)
  flowMesh.frustumCulled = dustMesh.frustumCulled = false
  dustMesh.renderOrder = -2
  group.add(dustMesh, flowMesh, morph.points, wake.line)
  geos.push(flow.geo, dst.geo, morph.geo, wake.geo)
  fxMats.push(flow.mat, dst.mat, morph.mat, wake.mat)

  // Every material fades with the scene on exit: remember authored opacities (glow ones are re-authored per frame).
  base = mats.map((m) => m.opacity)
  mats.forEach((m, i) => bidx.set(m, i))
  // Which node owns each material, so a demo's loop seam can crossfade just that demo's parts.
  const owner = mats.map(() => -1)
  ranges.forEach(([a, b], i) => { for (let j = a; j < b; j++) owner[j] = i })
  const seamS = stages.map(() => 1)
  const hv = stages.map(() => 0) // cursor-hover amount per node
  const clock = stages.map(() => -1) // per-stage demo clock: < 0 = idle, otherwise seconds since it started playing
  const ndc = new Vector3(), tan = new Vector3(), tan2 = new Vector3()

  let p = 0, pv = 0, active = -1, ox = 0, oy = 0 // scroll position + its velocity; smoothed framing offset
  let bank = 0, fovS = 50, ptrAmt = 0 // camera roll, smoothed FOV, how present the cursor is
  const look = new Vector3(), pos = new Vector3()

  const scene: Scene = {
    id: 'pipeline',
    group,
    update(f) {
      const target = f.progress
      if (f.reduced) { p = target; pv = 0 } else {
        // Critically damped spring: velocity changes gradually, so a wheel tick eases the camera in instead of kicking it.
        const w = 6, dt = Math.min(f.dt, 0.05)
        pv += (w * w * (target - p) - 2 * w * pv) * dt
        p = cl(p + pv * dt)
      }
      const t = f.reduced ? 0 : f.time
      const vel = f.reduced ? 0 : f.velocity
      const fade = 1 - sm(0.05, 0.8, f.leave)

      // camera flight: looks a little further ahead the faster you scroll, widens the FOV with speed and banks into curves
      rail.getPointAt(p, pos)
      pipe.getPointAt(Math.min(1, p + 0.07 + vel * 0.025), look)
      if (!f.reduced) pos.y += Math.sin(t * 0.4) * 0.08
      // Past Observe the camera keeps flying down the pipe instead of freezing while the overlay scrolls away.
      if (f.leave > 0 && !f.reduced) {
        const ahead = f.leave * f.leave * 12
        rail.getTangentAt(1, tan)
        pos.addScaledVector(tan, ahead)
        look.addScaledVector(tan, ahead + 4)
      }
      fovS += ((f.reduced ? 50 : 50 + 8 * vel) - fovS) * (1 - Math.exp(-f.dt * 4))
      if (Math.abs(f.camera.fov - fovS) > 0.01) { f.camera.fov = fovS; f.camera.updateProjectionMatrix() }
      f.camera.position.copy(pos)
      f.camera.lookAt(look)
      rail.getTangentAt(p, tan)
      rail.getTangentAt(Math.min(1, p + 0.03), tan2)
      const turn = (tan.z * tan2.x - tan.x * tan2.z) / 0.03 // > 0 turning left
      const bankT = f.reduced ? 0 : Math.max(-0.12, Math.min(0.12, turn * 0.06)) * cl(Math.abs(pv) * 6)
      bank += (bankT - bank) * (1 - Math.exp(-f.dt * 5))
      f.camera.rotateZ(bank)
      f.camera.updateMatrixWorld()
      // The pipe rises and falls, so on its own the active node would drift around the screen (behind the card, off an edge).
      // Near a node, slide the camera so that node lands in the open area above the card; between nodes the free flight returns.
      // The blend spans the whole half-step to the neighbouring node (it is 0 exactly at the midpoint, so switching nodes is
      // seamless) and the resulting offset is damped in time, so the camera glides instead of snapping to each node.
      const near0 = Math.round(p * (N - 1))
      const pin = (1 - sm(0, 0.1, Math.abs(p - near0 / (N - 1)))) * (1 - sm(0, 0.2, f.leave))
      ndc.copy(nodes[near0].position).project(f.camera)
      const h = f.camera.position.distanceTo(nodes[near0].position) * Math.tan((f.camera.fov * Math.PI) / 360)
      const wx = (ndc.x - (f.camera.aspect < 1 ? 0 : -0.32)) * h * f.camera.aspect * pin
      const wy = (ndc.y - (f.camera.aspect < 1 ? 0.3 : 0.2)) * h * pin
      const ks = f.reduced ? 1 : 1 - Math.exp(-f.dt * 3.5)
      ox += (wx - ox) * ks
      oy += (wy - oy) * ks
      f.camera.translateX(ox)
      f.camera.translateY(oy)
      if (!f.reduced) { // cursor parallax
        f.camera.translateX(f.pointer.x * 0.3)
        f.camera.translateY(f.pointer.y * 0.18)
      }
      f.camera.updateMatrixWorld()

      // active stage
      // Hysteresis: the stage only changes once p is clearly past the midpoint, so jitter there cannot flip it back and forth.
      const raw = p * (N - 1), idx = active < 0 || Math.abs(raw - active) > 0.6 ? Math.round(raw) : active
      if (idx !== active) { active = idx; document.documentElement.dataset.stage = stages[idx].id }

      // nodes
      const k = f.reduced ? 1 : 1 - Math.exp(-f.dt * 6)
      const fit = Math.min(1, 0.35 + 0.55 * f.camera.aspect) // narrower than ~1.2:1, shrink so the demo stays inside the viewport

      // shared shader state: scroll speed, the active stage, the cursor, and the hand-off into the shield
      U.uTime.value = t
      U.uPhase.value += f.reduced ? 0 : f.dt * (1 + vel * 4)
      U.uVel.value = vel
      U.uAspect.value = f.camera.aspect
      U.uStage.value = p
      U.uFade.value = fade
      U.uFunnel.value = f.reduced ? 0 : sm(0.05, 0.85, f.leave)
      U.uFunnelTo.value.set(Math.min(2.3, Math.max(0, (f.camera.aspect - 1.15) * 2.6)) / (2.8 * f.camera.aspect), 0) // where the shield forms
      U.uPx.value = (innerHeight * Math.min(devicePixelRatio, [1, 1.5, 2][quality])) / (2 * Math.tan((f.camera.fov * Math.PI) / 360))
      ptrAmt += ((f.pointer.active && !f.reduced ? 1 : 0) - ptrAmt) * (1 - Math.exp(-f.dt * 6))
      U.uPtr.value.set(f.pointer.x, f.pointer.y, ptrAmt)
      if (ptrAmt > 0.01) { // the wake: a comet tail behind the cursor, re-projected from the camera every frame
        wake.update(f.pointer.x, f.pointer.y, (nx, ny, out) => out.set(nx, ny, 0.5).unproject(f.camera).sub(f.camera.position).normalize().multiplyScalar(5.5).add(f.camera.position))
      }
      wake.mat.opacity = ptrAmt * fade * 0.85

      // the cloud morphs between stage silhouettes as the scroll position moves between nodes
      const fi = Math.min(N - 1 - 1e-3, Math.max(0, p * (N - 1))), sg = Math.floor(fi), mx = sm(0.2, 0.8, fi - sg)
      morph.segment(sg, STAGE_COLORS)
      const mu = morph.mat.uniforms
      mu.uMix.value = mx
      mu.uScale.value = fit * 0.72 * 1.45
      mu.uCenter.value.lerpVectors(nodes[sg].position, nodes[sg + 1].position, mx).z -= 0.35

      nodes.forEach((n, i) => {
        // Cursor near a node (in screen space) wakes it up: bigger, brighter, tilts toward you.
        let near = 0
        if (f.pointer.active && !f.reduced) {
          ndc.copy(n.position).project(f.camera)
          if (ndc.z < 1) near = 1 - sm(0.1, 0.22, Math.hypot((ndc.x - f.pointer.x) * f.camera.aspect, ndc.y - f.pointer.y))
        }
        hv[i] += (near - hv[i]) * k
        hl[i] += ((i === idx ? 1 : 0) - hl[i]) * k
        const sc = fit * 0.72 * (1 + 0.3 * hl[i] + 0.2 * hv[i]) // demos are flat "screens": sized to sit in the open area above the card
        n.scale.setScalar(sc)
        halos[i].uniforms.uA.value = (0.1 + 0.3 * hl[i] + 0.35 * hv[i]) * fade
        halos[i].uniforms.uR.value = 1.7 * sc
        // Gentle sway keeps every flat demo facing the camera instead of spinning edge-on.
        inners[i].rotation.y = f.reduced ? 0.3 : Math.sin(t * 0.6 + i) * 0.3
        inners[i].rotation.x = hv[i] * 0.5
        // The demo starts from the top each time its stage becomes active (or is hovered), and settles to its finished pose when idle.
        const w = Math.max(hl[i], hv[i])
        if (f.reduced) clock[i] = -1
        else if (w > 0.5) clock[i] = clock[i] < 0 ? 0 : clock[i] + f.dt
        else if (w < 0.2) clock[i] = -1
        demos[i](clock[i], t)
        // Loop seam: the demo dips while it resets (and while it starts), so it never visibly pops.
        const cc = clock[i], P = PERIOD[i]
        const want = cc < 0 ? 1 : 0.4 + 0.6 * (P === Infinity ? sm(0, 0.4, cc) : Math.min(sm(0, 0.3, cc % P), 1 - sm(P - 0.3, P, cc % P)))
        seamS[i] += (want - seamS[i]) * (f.reduced ? 1 : 1 - Math.exp(-f.dt * 12))
      })

      mats.forEach((m, i) => (m.opacity = base[i] * fade * (owner[i] < 0 ? 1 : seamS[owner[i]])))
    },
    dispose() {
      geos.forEach((g) => g.dispose())
      mats.forEach((m) => m.dispose())
      fxMats.forEach((m) => m.dispose())
      path.dispose()
      group.clear()
    },
  }
  return scene
}

export default factory
