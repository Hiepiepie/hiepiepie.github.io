import { BufferGeometry, Color, ExtrudeGeometry, Float32BufferAttribute, Group, Line, LineBasicMaterial, Mesh, MeshBasicMaterial, Path, Shape, Vector2 } from 'three'
import type { LogoData } from './logos-data'

/** Shared by the logo scenes: turns a logo's polygons (logos-data.ts, 0..1000 grid) into an extruded mesh plus a traceable outline. */
export const DEPTH = 0.05 // extrusion, in units where the logo's longest side is 1
export const sm = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
export const damp = (cur: number, target: number, dt: number, rate: number) => cur + (target - cur) * (1 - Math.exp(-dt * rate))
const pts = (a: number[]) => {
  const r: Vector2[] = []
  for (let i = 0; i < a.length; i += 2) r.push(new Vector2(a[i] / 1000, a[i + 1] / 1000))
  return r
}

export interface Logo {
  g: Group
  w: number
  h: number
  lines: { l: Line; n: number }[]
  face: MeshBasicMaterial[]
  side: MeshBasicMaterial[]
  edge: LineBasicMaterial[]
  v: number // presence 0..1
  d: number // outline progress 0..1
  x: number
  y: number
  placed: boolean
  geos: BufferGeometry[]
}

export function build(data: LogoData): Logo {
  const g = new Group()
  const faces = new Map<string, MeshBasicMaterial>()
  const sides = new Map<string, MeshBasicMaterial>()
  const edges = new Map<string, LineBasicMaterial>()
  const lines: Logo['lines'] = []
  const geos: BufferGeometry[] = []
  const mat = (c: string) => {
    let f = faces.get(c)
    if (!f) {
      const col = new Color(c)
      f = new MeshBasicMaterial({ color: col, transparent: true, opacity: 0, depthWrite: false })
      faces.set(c, f)
      sides.set(c, new MeshBasicMaterial({ color: col.clone().multiplyScalar(0.35), transparent: true, opacity: 0, depthWrite: false }))
      edges.set(c, new LineBasicMaterial({ color: col.clone().lerp(new Color(1, 1, 1), 0.45), transparent: true, opacity: 0, depthWrite: false }))
    }
    return { f, s: sides.get(c)!, e: edges.get(c)! }
  }
  // Transparent objects are depth-sorted by each geometry's centre, so a tilted logo would draw its letters behind its own background.
  // An explicit order (shape by shape, fill then outline) keeps the layering as authored.
  let order = 0
  for (const s of data.shapes) {
    const m = mat(s.c)
    const shape = new Shape(pts(s.o))
    for (const h of s.h) shape.holes.push(new Path(pts(h)))
    const geo = new ExtrudeGeometry(shape, { depth: DEPTH, bevelEnabled: false, curveSegments: 1 })
    geos.push(geo)
    const mesh = new Mesh(geo, [m.f, m.s])
    mesh.position.z = -DEPTH / 2
    mesh.renderOrder = order++
    g.add(mesh)
    for (const ring of [s.o, ...s.h]) {
      const n = ring.length / 2
      const pos = new Float32Array((n + 1) * 3)
      for (let i = 0; i <= n; i++) {
        const k = (i % n) * 2
        pos.set([ring[k] / 1000, ring[k + 1] / 1000, DEPTH / 2 + 0.002], i * 3)
      }
      const lg = new BufferGeometry()
      lg.setAttribute('position', new Float32BufferAttribute(pos, 3))
      geos.push(lg)
      const l = new Line(lg, m.e)
      l.frustumCulled = false
      l.renderOrder = order++
      g.add(l)
      lines.push({ l, n: n + 1 })
    }
  }
  g.visible = false
  return { g, w: data.w, h: data.h, lines, face: [...faces.values()], side: [...sides.values()], edge: [...edges.values()], v: 0, d: 0, x: 0, y: 0, placed: false, geos }
}

/** Outline traces itself (d), the face fills in (v). `a` caps the overall opacity (background use behind text). */
export function look(logo: Logo, v: number, d: number, a = 1): void {
  const draw = sm(0, 1, d)
  for (const { l, n } of logo.lines) l.geometry.setDrawRange(0, Math.floor(n * draw))
  const fill = sm(0.4, 1, v)
  for (const m of logo.face) m.opacity = fill * 0.92 * a
  for (const m of logo.side) m.opacity = fill * 0.92 * a
  for (const m of logo.edge) m.opacity = v * (1 - 0.55 * sm(0.5, 1, d)) * a
}

export function dispose(logo: Logo): void {
  logo.geos.forEach((g) => g.dispose())
  ;[...logo.face, ...logo.side, ...logo.edge].forEach((m) => m.dispose())
}

let mod: Promise<typeof import('./logos-data')> | null = null
/** Builds a fresh Logo for `key`; the data chunk is fetched once, on first use. */
export async function loadLogo(key: string): Promise<Logo | null> {
  const m = await (mod ??= import('./logos-data'))
  const d = m.logoData[key]
  return d ? build(d) : null
}
