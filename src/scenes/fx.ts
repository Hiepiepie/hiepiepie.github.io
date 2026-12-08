/**
 * Shader effects for the pipeline scene. Everything here is driven by one shared uniform set (`Shared`), so scroll
 * velocity, the active stage and the cursor push the pipe, the particle stream, the dust and the morph cloud together.
 */
import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Color, DataTexture, FloatType, InstancedBufferAttribute,
  InstancedBufferGeometry, Line, LineBasicMaterial, NearestFilter, PlaneGeometry, Points, RGBAFormat, ShaderMaterial,
  Vector2, Vector3,
} from 'three'
import type { CatmullRomCurve3 } from 'three'

export const makeShared = () => ({
  uTime: { value: 0 },
  uPhase: { value: 0 }, // time integrated with scroll speed: flow speeds up smoothly instead of jumping
  uVel: { value: 0 },
  uAspect: { value: 1.6 },
  uStage: { value: 0 }, // smoothed pipeline progress 0..1 (= arc-length position of the camera along the pipe)
  uFade: { value: 1 },
  uFunnel: { value: 0 }, // 0..1: pull the stream toward the shield on exit
  uFunnelTo: { value: new Vector2() },
  uPtr: { value: new Vector3() }, // x, y in NDC, z = how present the cursor is
  uPx: { value: 800 }, // pixels per world unit at distance 1 (point sizes)
})
export type Shared = ReturnType<typeof makeShared>

export const rng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

// ---- the pipeline curve as a texture, so vertex shaders can walk it ----
const PN = 512
export function pathTexture(curve: CatmullRomCurve3): DataTexture {
  const d = new Float32Array(PN * 4), v = new Vector3()
  for (let i = 0; i < PN; i++) {
    curve.getPointAt(i / (PN - 1), v)
    d.set([v.x, v.y, v.z, 1], i * 4)
  }
  const t = new DataTexture(d, PN, 1, RGBAFormat, FloatType)
  t.minFilter = t.magFilter = NearestFilter
  t.needsUpdate = true
  return t
}
const PATH = `uniform sampler2D uPath;
vec3 pathAt(float u){ float f = clamp(u, 0., 1.) * ${PN - 1}.; int i = int(floor(f)); int j = min(i + 1, ${PN - 1});
  return mix(texelFetch(uPath, ivec2(i, 0), 0).xyz, texelFetch(uPath, ivec2(j, 0), 0).xyz, fract(f)); }`

/** One quad per instance; the vertex shader stretches and orients it, so particles can streak with speed. */
function quads(n: number, attrs: Record<string, [number, Float32Array]>) {
  const g = new InstancedBufferGeometry(), q = new PlaneGeometry(1, 1)
  g.index = q.index
  g.setAttribute('position', q.getAttribute('position'))
  g.setAttribute('uv', q.getAttribute('uv'))
  g.instanceCount = n
  for (const k in attrs) g.setAttribute(k, new InstancedBufferAttribute(attrs[k][1], attrs[k][0]))
  return g
}
const pick = (U: Shared, ...keys: (keyof Shared)[]) => Object.fromEntries(keys.map((k) => [k, U[k]]))
const additive = { transparent: true, depthWrite: false, blending: AdditiveBlending } as const

// ---- 1. liquid pipe ----
export function pipeMaterial(U: Shared, color: number): ShaderMaterial {
  return new ShaderMaterial({
    uniforms: { ...pick(U, 'uPhase', 'uVel', 'uStage', 'uFade'), uColor: { value: new Color(color) } },
    transparent: true,
    depthWrite: false,
    vertexShader: `varying vec2 vUv; varying vec3 vN, vV;
      void main(){ vUv = uv; vN = normalMatrix * normal; vec4 mv = modelViewMatrix * vec4(position, 1.); vV = -mv.xyz; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform float uPhase, uVel, uStage, uFade; uniform vec3 uColor; varying vec2 vUv; varying vec3 vN, vV;
      void main(){
        float fres = pow(1. - abs(dot(normalize(vN), normalize(vV))), 2.);
        // bands that stream along the pipe and wobble around it; scroll speed pushes them harder
        float band = sin(vUv.x * 260. - uPhase * 7. + sin(vUv.y * 12.566 + uPhase) * 1.6) * .5 + .5;
        float far = sin(vUv.x * 41. - uPhase * 2.3) * .5 + .5;
        float pulse = exp(-pow((vUv.x - uStage) * 16., 2.));
        vec3 c = uColor * (.45 + .55 * band * (.5 + uVel) + .25 * far) + fres * .3 + pulse * vec3(.2, .55, .35);
        float a = (.32 + .45 * fres + .35 * band * (.4 + uVel) + .6 * pulse) * uFade;
        gl_FragColor = vec4(c, clamp(a, 0., 1.));
      }`,
  })
}

// ---- 2. GPU particle stream along the pipe (also: 4. cursor push, 7. funnel into the shield) ----
export function flowParticles(n: number, U: Shared, path: DataTexture, amber: number, green: number, scanAt: number) {
  const r = rng(7), seed = new Float32Array(n * 4)
  for (let i = 0; i < seed.length; i++) seed[i] = r()
  const mat = new ShaderMaterial({
    uniforms: {
      ...pick(U, 'uTime', 'uPhase', 'uVel', 'uAspect', 'uStage', 'uFunnel', 'uFunnelTo', 'uPtr', 'uFade'),
      uPath: { value: path }, uCA: { value: new Color(amber) }, uCG: { value: new Color(green) }, uScan: { value: scanAt },
    },
    ...additive,
    vertexShader: `uniform float uTime, uPhase, uVel, uAspect, uStage, uFunnel, uFade, uScan; uniform vec2 uFunnelTo; uniform vec3 uPtr;
      ${PATH}
      attribute vec4 aSeed; varying vec2 vUv; varying float vU, vA;
      void main(){
        float u = fract(aSeed.y + uPhase * (.026 + aSeed.x * .018));
        vec3 p0 = pathAt(u), p1 = pathAt(min(u + .004, 1.));
        vec3 tg = normalize(p1 - p0 + 1e-5), up = abs(tg.y) < .95 ? vec3(0., 1., 0.) : vec3(1., 0., 0.);
        vec3 b1 = normalize(cross(tg, up)), b2 = cross(tg, b1);
        // particles spiral around the pipe, and swirl harder around the stage the camera is at
        float near = exp(-pow((u - uStage) * 12., 2.));
        float rad = .07 + aSeed.z * .12 + near * aSeed.z * .5;
        float ang = aSeed.w * 6.2832 + uTime * (.5 + aSeed.x) + near * uTime * 2.2;
        vec3 wob = (b1 * cos(ang) + b2 * sin(ang)) * rad;
        vec4 c0 = projectionMatrix * viewMatrix * modelMatrix * vec4(p0 + wob, 1.);
        vec4 c1 = projectionMatrix * viewMatrix * modelMatrix * vec4(p1 + wob, 1.);
        vA = 0.;
        if (c0.w < .2 || c1.w < .2) { gl_Position = vec4(2., 2., 2., 1.); return; }
        vec2 n0 = c0.xy / c0.w, n1 = c1.xy / c1.w;
        vec2 sd = normalize(vec2((n1.x - n0.x) * uAspect, n1.y - n0.y) + vec2(1e-5, 0.));
        // the cursor shoves nearby particles aside (screen space)
        vec2 d = vec2((n0.x - uPtr.x) * uAspect, n0.y - uPtr.y); float dl = length(d) + 1e-4;
        n0 += vec2(d.x / dl / uAspect, d.y / dl) * uPtr.z * exp(-dl * dl * 14.) * .3;
        // exit: everything streams into the shield
        float fa = clamp(uFunnel * 1.5 - aSeed.x * .5, 0., 1.); fa = fa * fa * (3. - 2. * fa);
        vec2 to = uFunnelTo + (aSeed.zw - .5) * .14;
        vec2 tf = vec2((to.x - n0.x) * uAspect, to.y - n0.y);
        sd = normalize(mix(sd, normalize(tf + vec2(1e-5)), fa));
        n0 = mix(n0, to, fa * fa);
        float depth = clamp(6. / c0.w, .35, 1.5);
        float len = (.01 + uVel * .08 + fa * .09) * (.6 + aSeed.x) * depth, wid = .005 * (.6 + aSeed.z) * depth;
        vec2 o = sd * position.x * len * 2. + vec2(-sd.y, sd.x) * position.y * wid * 2.;
        gl_Position = vec4((n0 + vec2(o.x / uAspect, o.y)) * c0.w, c0.z, c0.w);
        vUv = position.xy + .5; vU = u;
        // amber (pre-scan) particles are kept sparse and faint so the pipe stays the star; the green stream is untouched
        float amber = 1. - smoothstep(uScan - .02, uScan + .02, u);
        float keep = mix(1., step(aSeed.x, .22) * .55, amber);
        vA = uFade * keep * (.5 + .5 * aSeed.z) * smoothstep(0., .03, u) * smoothstep(1., .96, u) * (1. - fa * .35);
      }`,
    fragmentShader: `uniform vec3 uCA, uCG; uniform float uScan; varying vec2 vUv; varying float vU, vA;
      void main(){
        vec2 q = (vUv - .5) * 2.; float a = exp(-dot(q, q) * 3.2);
        vec3 c = mix(uCA, uCG, smoothstep(uScan - .02, uScan + .02, vU)); // amber before the scan stage, green after
        gl_FragColor = vec4(c * (.8 + 1.2 * a), a * vA);
      }`,
  })
  return { geo: quads(n, { aSeed: [4, seed] }), mat }
}

// ---- 9. dust: distant motes that streak with scroll speed ----
export function dust(n: number, U: Shared) {
  const r = rng(21), pos = new Float32Array(n * 3), seed = new Float32Array(n * 2)
  for (let i = 0; i < n; i++) {
    pos.set([-18 + r() * 38, -6 + r() * 12, -10 + r() * 16], i * 3)
    seed.set([r(), r()], i * 2)
  }
  const mat = new ShaderMaterial({
    uniforms: pick(U, 'uTime', 'uVel', 'uAspect', 'uFade'),
    ...additive,
    vertexShader: `uniform float uTime, uVel, uAspect, uFade; attribute vec3 aPos; attribute vec2 aSeed; varying vec2 vUv; varying float vA;
      void main(){
        vec4 c = projectionMatrix * viewMatrix * modelMatrix * vec4(aPos, 1.); vA = 0.;
        if (c.w < .3) { gl_Position = vec4(2., 2., 2., 1.); return; }
        vec2 n = c.xy / c.w; float depth = clamp(6. / c.w, .2, 1.6);
        float len = (.003 + uVel * .11 * aSeed.x) * depth, wid = .0024 * depth * (.6 + aSeed.y);
        gl_Position = vec4((n + vec2(position.x * len * 2. / uAspect, position.y * wid * 2.)) * c.w, c.z, c.w);
        vUv = position.xy + .5;
        vA = uFade * (.3 + .25 * sin(uTime * (.6 + aSeed.x) + aSeed.y * 40.)) * clamp(depth, .3, 1.);
      }`,
    fragmentShader: `varying vec2 vUv; varying float vA;
      void main(){ vec2 q = (vUv - .5) * 2.; float a = exp(-dot(q, q) * 3.); gl_FragColor = vec4(vec3(.65, .88, 1.), a * vA); }`,
  })
  return { geo: quads(n, { aPos: [3, pos], aSeed: [2, seed] }), mat }
}

// ---- 8. soft halo (replaces the chunky glow sphere) ----
export function haloMaterial(color: number) {
  return new ShaderMaterial({
    uniforms: { uColor: { value: new Color(color) }, uA: { value: 0 }, uR: { value: 1.6 } },
    ...additive,
    depthTest: false,
    vertexShader: `uniform float uR; varying vec2 vUv;
      void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * uR; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform vec3 uColor; uniform float uA; varying vec2 vUv;
      void main(){ float d = length(vUv - .5) * 2.; gl_FragColor = vec4(uColor, pow(clamp(1. - d, 0., 1.), 2.2) * uA); }`,
  })
}

// ---- 4. cursor wake: a short comet tail that follows the screen, so it never stretches when the camera flies ----
export function trail(n = 28) {
  const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), hist = new Float32Array(n * 2) // hist: NDC x, y
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(pos, 3))
  g.setAttribute('color', new BufferAttribute(col, 3))
  const mat = new LineBasicMaterial({ vertexColors: true, ...additive })
  const line = new Line(g, mat)
  line.frustumCulled = false
  const c = new Color(0x38bdf8)
  for (let i = 0; i < n; i++) { const k = (1 - i / (n - 1)) ** 1.6; col.set([c.r * k, c.g * k, c.b * k], i * 3) }
  let primed = false
  return {
    line, geo: g, mat,
    /** Record the cursor (NDC), then place every history point on a ray from the *current* camera. */
    update(x: number, y: number, place: (nx: number, ny: number, out: Vector3) => void) {
      if (!primed) { for (let i = 0; i < n; i++) hist.set([x, y], i * 2); primed = true }
      hist.copyWithin(2, 0, (n - 1) * 2)
      hist.set([x, y], 0)
      const v = new Vector3()
      for (let i = 0; i < n; i++) { place(hist[i * 2], hist[i * 2 + 1], v); pos.set([v.x, v.y, v.z], i * 3) }
      g.attributes.position.needsUpdate = true
    },
  }
}

// ---- 5. a point cloud that morphs between the stage silhouettes as you scroll ----
type P3 = [number, number, number]
type Sampler = (r: () => number) => P3
type Gen = [number, Sampler] // weight, sampler
const seg = (ax: number, ay: number, bx: number, by: number): Sampler => (r) => { const t = r(); return [ax + (bx - ax) * t, ay + (by - ay) * t, (r() - 0.5) * 0.06] }
const rectOutline = (w: number, h: number): Sampler => (r) => {
  const t = r() * 2 * (w + h)
  const [x, y] = t < w ? [t - w / 2, h / 2] : t < w + h ? [w / 2, h / 2 - (t - w)] : t < 2 * w + h ? [w / 2 - (t - w - h), -h / 2] : [-w / 2, -h / 2 + (t - 2 * w - h)]
  return [x, y, (r() - 0.5) * 0.06]
}
const boxSurface = (cx: number, cy: number, sx: number, sy: number, sz: number): Sampler => (r) => {
  const a = Math.floor(r() * 3), s = r() < 0.5 ? -0.5 : 0.5, p: P3 = [r() - 0.5, r() - 0.5, r() - 0.5]
  p[a] = s
  return [cx + p[0] * sx, cy + p[1] * sy, p[2] * sz]
}
const sphere = (cx: number, cy: number, rad: number): Sampler => (r) => {
  const z = r() * 2 - 1, a = r() * 6.2832, q = Math.sqrt(1 - z * z)
  return [cx + Math.cos(a) * q * rad, cy + Math.sin(a) * q * rad, z * rad]
}
const ring = (rad: number): Sampler => (r) => { const a = r() * 6.2832; return [Math.cos(a) * rad, Math.sin(a) * rad, (r() - 0.5) * 0.06] }
const codeLines: [number, number][] = [[0.9, 0], [1.3, 0.2], [0.7, 0.2], [1.1, 0], [0.5, 0]]
const shapes: Gen[][] = [
  // code: editor window + five lines
  [[3, rectOutline(1.9, 1.35)], ...codeLines.map(([w, ind], n): Gen => [1, seg(-0.75 + ind, 0.22 - n * 0.18, -0.75 + ind + w, 0.22 - n * 0.18)])],
  // build: three stacked containers
  [0, 1, 2].map((n): Gen => [1, boxSurface((n - 1) * 0.08, (n - 1) * 0.36, 1, 0.28, 0.62)]),
  // scan: ring + radial sweep
  [[3, ring(0.75)], [1, seg(0, 0, 0.75, 0)], [1, seg(0, 0, 0.5, -0.55)]],
  // deploy: arrow + three replicas
  [[3, (r) => { const t = r(), a = r() * 6.2832, rad = 0.38 * (1 - t); return [-0.17 + t * 0.95, Math.cos(a) * rad + 0.3, Math.sin(a) * rad] }], ...[-0.65, 0, 0.65].map((x): Gen => [1, boxSurface(x, -0.7, 0.42, 0.3, 0.3)])],
  // run: six pods around a core
  [[1, sphere(0, 0, 0.28)], [1, ring(0.8)], ...[0, 1, 2, 3, 4, 5].map((n): Gen => [1, sphere(Math.cos((n / 6) * 6.2832) * 0.8, Math.sin((n / 6) * 6.2832) * 0.8, 0.13)])],
  // observe: axes + a wavy line + bars
  [[2, seg(-1, 0.8, -1, -0.5)], [2, seg(-1, -0.5, 1, -0.5)],
    [3, (r) => { const t = r(); return [-0.9 + t * 1.8, 0.05 + 0.13 * Math.sin(t * 9) + 0.05 * Math.sin(t * 22), (r() - 0.5) * 0.06] }],
    [3, (r) => { const t = r(); return [-0.9 + t * 1.8, -0.5 + r() * (0.55 + 0.13 * Math.sin(t * 9)), 0] }]],
]

export function morphCloud(n: number, U: Shared) {
  const rnd = rng(99), targets = shapes.map((gens) => {
    const total = gens.reduce((s, g) => s + g[0], 0), out = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      let w = rnd() * total, k = 0
      while (k < gens.length - 1 && (w -= gens[k][0]) > 0) k++
      out.set(gens[k][1](rnd), i * 3)
    }
    return out
  })
  const seed = new Float32Array(n)
  for (let i = 0; i < n; i++) seed[i] = rnd()
  const g = new BufferGeometry(), a = new BufferAttribute(new Float32Array(targets[0]), 3), b = new BufferAttribute(new Float32Array(targets[1]), 3)
  g.setAttribute('position', a)
  g.setAttribute('aB', b)
  g.setAttribute('aSeed', new BufferAttribute(seed, 1))
  const mat = new ShaderMaterial({
    uniforms: {
      ...pick(U, 'uTime', 'uPx', 'uFade'),
      uMix: { value: 0 }, uScale: { value: 1 }, uSize: { value: 0.014 }, uCenter: { value: new Vector3() },
      uColA: { value: new Color() }, uColB: { value: new Color() },
    },
    ...additive,
    vertexShader: `uniform float uMix, uTime, uScale, uPx, uFade, uSize; uniform vec3 uCenter, uColA, uColB;
      attribute vec3 aB; attribute float aSeed; varying vec3 vC; varying float vA;
      void main(){
        float s = aSeed, e = uMix * uMix * (3. - 2. * uMix);
        vec3 p = mix(position, aB, clamp(e * 1.35 - s * .35, 0., 1.));   // points leave and arrive one after another
        float sw = sin(3.14159 * clamp(uMix, 0., 1.));
        p += vec3(sin(uTime * 1.3 + s * 40.), cos(uTime * 1.1 + s * 23.), sin(uTime * .9 + s * 31.)) * (.02 + .3 * sw * s);
        vec4 mv = viewMatrix * modelMatrix * vec4(p * uScale + uCenter, 1.);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(uSize * (.6 + s * .8) * uPx / max(-mv.z, .1), 1., 9.);
        vC = mix(uColA, uColB, e); vA = uFade * (.4 + .5 * s) * (1. - .45 * sw);
      }`,
    fragmentShader: `varying vec3 vC; varying float vA;
      void main(){ vec2 q = gl_PointCoord - .5; gl_FragColor = vec4(vC, exp(-dot(q, q) * 14.) * vA); }`,
  })
  const points = new Points(g, mat)
  points.frustumCulled = false
  let cur = -1
  const colA = new Color(), colB = new Color()
  return {
    points, geo: g, mat,
    /** Selects the shape pair for segment i (stage i -> i+1). Cheap no-op unless the segment changed. */
    segment(i: number, hex: number[]) {
      if (i === cur) return
      cur = i
      ;(a.array as Float32Array).set(targets[i])
      ;(b.array as Float32Array).set(targets[i + 1])
      a.needsUpdate = b.needsUpdate = true
      mat.uniforms.uColA.value.copy(colA.setHex(hex[i]))
      mat.uniforms.uColB.value.copy(colB.setHex(hex[i + 1]))
    },
  }
}
