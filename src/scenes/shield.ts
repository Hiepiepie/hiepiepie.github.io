import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Color, Group, IcosahedronGeometry,
  LineBasicMaterial, LineSegments, Mesh, Points, ShaderMaterial, Vector3, Vector4, WireframeGeometry,
} from 'three'
import type { SceneFactory } from '../types'

const COUNTS = [900, 2500, 6000]
const GREEN = 0x39ff88, RED = 0xff4d4f, CYAN = 0x38bdf8
const HIT_LIFE = 1.2 // seconds a surface ripple / click shockwave lives
const sm = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
/** Frame-rate independent exponential smoothing. */
const damp = (cur: number, target: number, dt: number, rate: number) => cur + (target - cur) * (1 - Math.exp(-dt * rate))

// ---- particle stream: cyan traffic flows in, red threats deflect off the shield, survivors turn green ----
const streamVert = /* glsl */ `
uniform float uTime, uShield, uDensity, uVel, uClear, uVis, uPtrOn, uBurst;
uniform vec3 uGreen, uRed, uCyan, uPtrO, uPtrD, uCenter;
attribute vec4 aSeed; // phase, rank, radius, angle (all 0..1)
attribute float aMal;
varying vec3 vCol;
varying float vA;
const float R = 1.5;
void main() {
  if (aSeed.y > uDensity) { gl_Position = vec4(2., 2., 2., 1.); gl_PointSize = 0.; vCol = vec3(0.); vA = 0.; return; }
  bool mal = aMal > 0.5;
  float spd = 0.047 * (0.8 + 0.4 * fract(aSeed.y * 13.7 + aSeed.x * 7.3));
  float ph = fract(aSeed.x + uTime * spd);
  float x = mix(-9., 9., ph);
  float ang = aSeed.w * 6.2832;
  float r = (mal ? 1.35 : 2.6) * sqrt(aSeed.z);
  vec2 dir = vec2(cos(ang), sin(ang));
  vec3 p = vec3(x, dir * r);
  float alpha = smoothstep(0., .08, ph) * (1. - smoothstep(.85, 1., ph));
  vec3 col = mix(uCyan, uGreen, smoothstep(-1.5, -.3, x) * uShield);
  float flash = 0.;
  if (mal) {
    float hitX = -sqrt(max(R * R - r * r, 0.));
    float d = max(x - hitX, 0.);
    vec2 side = dir + vec2(-dir.y, dir.x) * (aSeed.y - .5) * 2.;
    vec3 defl = vec3(hitX, dir * r) + normalize(vec3(.12, side)) * d * 1.3;
    p = mix(p, defl, uShield * step(0.001, d));
    alpha *= mix(1., 1. - smoothstep(.2, 2.2, d), uShield);
    flash = (1. - smoothstep(0., .45, d)) * step(0.001, d) * uShield;
    col = mix(mix(uRed, uGreen, uClear), vec3(1.), flash);
  }

  // World space from here on: the cursor ray and the click shockwave are authored in the world.
  vec3 wp = (modelMatrix * vec4(p, 1.)).xyz;

  // Cursor: particles bend away from the line of sight through the pointer, and glow as they pass it.
  vec3 w = wp - uPtrO;
  vec3 perp = w - uPtrD * dot(w, uPtrD);
  float pd = length(perp);
  float near = uPtrOn * exp(-pd * pd * 1.1);
  wp += perp / max(pd, 1e-3) * near * 0.9;

  // Click: a spherical shockwave leaves the shield and shoves the field outward.
  vec3 rel = wp - uCenter;
  float rr = length(rel);
  float wave = uBurst >= 0. ? exp(-pow((rr - uBurst * 9.) * 1.3, 2.)) * (1. - uBurst) : 0.;
  wp += rel / max(rr, 1e-3) * wave * 1.4;

  float hot = near * .55 + wave;
  col = mix(col, vec3(1.), min(1., hot));
  vec4 mv = viewMatrix * vec4(wp, 1.);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = (mal ? 2.8 : 2.0) * (1. + flash * 1.5 + hot * 1.2) * (1. + uVel * .8) * 18. / -mv.z;
  vCol = col;
  vA = alpha * uVis;
}`

const streamFrag = /* glsl */ `
varying vec3 vCol;
varying float vA;
void main() {
  float a = smoothstep(.5, 0., length(gl_PointCoord - .5));
  gl_FragColor = vec4(vCol, a * vA);
}`

// ---- shield surface: fresnel rim + scanlines + ripples that travel from impact points ----
const fillVert = /* glsl */ `
varying vec3 vN; varying vec3 vV; varying vec3 vP;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.);
  vN = normalize(normalMatrix * normal);
  vV = normalize(-mv.xyz);
  vP = position;
  gl_Position = projectionMatrix * mv;
}`

const fillFrag = /* glsl */ `
uniform float uGlow, uTime, uVis; uniform vec3 uColor; uniform vec4 uHit[4]; // xyz = local impact direction, w = age 0..1 (<0 idle)
varying vec3 vN; varying vec3 vV; varying vec3 vP;
void main() {
  float f = pow(1. - abs(dot(normalize(vN), normalize(vV))), 2.5);
  vec3 dir = normalize(vP);
  float rip = 0.;
  for (int i = 0; i < 4; i++) {
    vec4 h = uHit[i];
    if (h.w >= 0.) {
      float ang = acos(clamp(dot(dir, h.xyz), -1., 1.));
      // A ring that expands from the impact; fades in from a point and out again so overlapping hits never pile into a blob.
      rip += exp(-pow((ang - h.w * 2.6) * 5.5, 2.)) * smoothstep(0., .12, h.w) * (1. - h.w);
    }
  }
  rip = min(rip, 1.);
  float scan = 0.88 + 0.12 * sin(vP.y * 38. - uTime * 2.4);
  float a = f * scan * uGlow + rip * (0.22 + 0.18 * uGlow) * uVis;
  gl_FragColor = vec4(mix(uColor, vec3(1.), rip * .35), a);
}`

// ---- vertex dust: the shield assembles out of scattered points as you scroll in ----
const dustVert = /* glsl */ `
uniform float uAssemble, uTime;
attribute vec3 aFrom;
varying float vK;
void main() {
  float e = 1. - pow(1. - uAssemble, 3.);
  vec3 p = mix(aFrom, position, e);
  p += normalize(position) * 0.05 * sin(uTime * 2. + position.x * 5. + position.y * 3.) * e;
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = (3.4 + 2.4 * (1. - e)) * 18. / -mv.z;
  vK = e;
}`

const dustFrag = /* glsl */ `
uniform vec3 uColor; uniform float uOpacity;
varying float vK;
void main() {
  float a = smoothstep(.5, 0., length(gl_PointCoord - .5));
  gl_FragColor = vec4(uColor, a * uOpacity * (1. - vK * .35));
}`

const factory: SceneFactory = (quality) => {
  const group = new Group()
  const count = COUNTS[quality]
  const pos = new Float32Array(count * 3)
  const seed = new Float32Array(count * 4)
  const mal = new Float32Array(count)
  for (let i = 0; i < count; i++) {
    for (let k = 0; k < 4; k++) seed[i * 4 + k] = Math.random()
    mal[i] = Math.random() < 0.25 ? 1 : 0
  }
  const geo = new BufferGeometry()
  geo.setAttribute('position', new BufferAttribute(pos, 3))
  geo.setAttribute('aSeed', new BufferAttribute(seed, 4))
  geo.setAttribute('aMal', new BufferAttribute(mal, 1))
  const mat = new ShaderMaterial({
    uniforms: {
      uTime: { value: 4 }, uShield: { value: 0 }, uDensity: { value: 0.2 }, uVel: { value: 0 }, uClear: { value: 0 },
      uVis: { value: 0 }, uPtrOn: { value: 0 }, uBurst: { value: -1 },
      uPtrO: { value: new Vector3() }, uPtrD: { value: new Vector3(0, 0, -1) }, uCenter: { value: new Vector3() },
      uGreen: { value: new Color(GREEN) }, uRed: { value: new Color(RED) }, uCyan: { value: new Color(CYAN) },
    },
    vertexShader: streamVert, fragmentShader: streamFrag,
    transparent: true, depthWrite: false, blending: AdditiveBlending,
  })
  const points = new Points(geo, mat)
  points.frustumCulled = false
  group.add(points)

  const shieldGeo = new IcosahedronGeometry(1.5, 2)
  const wireGeo = new WireframeGeometry(shieldGeo)
  const wireMat = new LineBasicMaterial({ color: CYAN, transparent: true, opacity: 0.1, depthWrite: false, blending: AdditiveBlending })
  const hits = Array.from({ length: 4 }, () => new Vector4(0, 0, 0, -1))
  const fillMat = new ShaderMaterial({
    uniforms: { uGlow: { value: 0 }, uTime: { value: 0 }, uVis: { value: 0 }, uColor: { value: new Color(CYAN) }, uHit: { value: hits } },
    vertexShader: fillVert, fragmentShader: fillFrag,
    transparent: true, depthWrite: false, blending: AdditiveBlending,
  })

  // Unique icosphere vertices (the geometry is non-indexed) become dust that flies in from a random shell.
  const sp = shieldGeo.getAttribute('position')
  const uniq = new Map<string, [number, number, number]>()
  for (let i = 0; i < sp.count; i++) {
    const x = sp.getX(i), y = sp.getY(i), z = sp.getZ(i)
    uniq.set(`${x.toFixed(3)},${y.toFixed(3)},${z.toFixed(3)}`, [x, y, z])
  }
  const dustPos = new Float32Array(uniq.size * 3)
  const dustFrom = new Float32Array(uniq.size * 3)
  let n = 0
  for (const [x, y, z] of uniq.values()) {
    dustPos.set([x, y, z], n * 3)
    const a = Math.random() * Math.PI * 2, c = Math.random() * 2 - 1, s = Math.sqrt(1 - c * c), r = 3.5 + Math.random() * 3.5
    dustFrom.set([Math.cos(a) * s * r, c * r, Math.sin(a) * s * r], n * 3)
    n++
  }
  const dustGeo = new BufferGeometry()
  dustGeo.setAttribute('position', new BufferAttribute(dustPos, 3))
  dustGeo.setAttribute('aFrom', new BufferAttribute(dustFrom, 3))
  const dustMat = new ShaderMaterial({
    uniforms: { uAssemble: { value: 0 }, uTime: { value: 0 }, uColor: { value: new Color(CYAN) }, uOpacity: { value: 0 } },
    vertexShader: dustVert, fragmentShader: dustFrag,
    transparent: true, depthWrite: false, blending: AdditiveBlending,
  })
  const dust = new Points(dustGeo, dustMat)
  dust.frustumCulled = false

  const shield = new Group()
  shield.add(new LineSegments(wireGeo, wireMat), new Mesh(shieldGeo, fillMat), dust)
  group.add(shield)

  const cyan = new Color(CYAN), green = new Color(GREEN), col = new Color()
  // scratch + state
  const ro = new Vector3(), rd = new Vector3(), oc = new Vector3(), wc = new Vector3(), wh = new Vector3()
  const local = new Vector3(), lastDir = new Vector3(), tmp = new Vector3()
  let t = 0, pS = 0, first = true, pOn = 0, shift = 0
  let hitSlot = 0, lastHitAt = -1, nextAmbient = 0
  let burst = -1, seenClicks = -1, spin = 0, spinV = 0

  const addHit = (dir: Vector3) => {
    hits[hitSlot].set(dir.x, dir.y, dir.z, 0)
    hitSlot = (hitSlot + 1) % hits.length
  }

  return {
    id: 'shield',
    group,
    update(f) {
      if (first) { pS = f.progress; seenClicks = f.pointer.clicks; shift = 0; first = false }
      const live = !f.reduced
      const now = f.time
      // Raw scroll progress steps with every wheel tick; everything below reads the smoothed value.
      pS = live ? damp(pS, f.progress, f.dt, 4.5) : f.progress
      const vis = sm(0, 0.6, f.enter) * (1 - sm(0.15, 1, f.leave)) // fades in on arrival, dissolves on exit
      const s = sm(0.05, 0.4, pS)
      const clear = sm(0.9, 1, pS)
      const pulse = pS > 0.85 ? Math.sin(Math.min(1, (pS - 0.85) / 0.15) * Math.PI) : 0
      if (live) t += f.dt * (0.5 + 1.2 * sm(0.3, 1, pS) + f.velocity * 3)

      // Wide screens: the copy card owns the left, so the whole scene slides right to centre the shield in the free half.
      const wantShift = Math.min(2.3, Math.max(0, (f.camera.aspect - 1.15) * 2.6))
      shift = live ? damp(shift, wantShift, f.dt, 3) : wantShift
      group.position.x = shift

      // ---- transforms ----
      const asm = (sm(0.15, 1, f.enter) * 0.5 + sm(0, 0.3, pS) * 0.5) * (1 - f.leave)
      spinV *= Math.exp(-f.dt * 2.2)
      spin += spinV * f.dt
      shield.scale.setScalar((0.7 + 0.3 * s) * (1 + 0.3 * f.leave))
      shield.rotation.y = pS * 2 + (live ? t * 0.1 : 0) + spin + f.pointer.x * 0.5
      shield.rotation.x = 0.3 * pS - f.pointer.y * 0.35
      group.rotation.set(0.12 * pS, 0.25 * pS, -0.1 * pS)
      f.camera.position.z = 6 - 1.5 * pS - f.leave * 1.2
      if (live) { // cursor parallax
        f.camera.position.x += f.pointer.x * 0.25
        f.camera.position.y += f.pointer.y * 0.15
      }
      group.updateMatrixWorld(true)
      f.camera.updateMatrixWorld()

      // ---- cursor ray vs shield sphere ----
      pOn = damp(pOn, live && f.pointer.active ? vis : 0, f.dt, 6)
      ro.copy(f.camera.position)
      rd.set(f.pointer.x, f.pointer.y, 0.5).unproject(f.camera).sub(ro).normalize()
      shield.getWorldPosition(wc)
      const radius = 1.5 * shield.scale.x * 1.02
      let onShield = false
      if (pOn > 0.05) {
        oc.copy(ro).sub(wc)
        const b = oc.dot(rd), disc = b * b - (oc.lengthSq() - radius * radius)
        if (disc > 0 && -b - Math.sqrt(disc) > 0) {
          wh.copy(rd).multiplyScalar(-b - Math.sqrt(disc)).add(ro)
          local.copy(shield.worldToLocal(wh)).normalize()
          onShield = true
        }
      }
      // Sweeping the cursor across the shield leaves a trail of ripples.
      if (onShield && now - lastHitAt > 0.09 && local.distanceTo(lastDir) > 0.12) {
        addHit(local)
        lastDir.copy(local)
        lastHitAt = now
      }
      // Ambient impacts: threats keep hitting the side facing the stream.
      if (live && s > 0.6 && vis > 0.5 && now > nextAmbient) {
        nextAmbient = now + 0.45 + Math.random() * 0.7
        tmp.set(wc.x - 1.2 - Math.random() * 0.3, wc.y + (Math.random() - 0.5) * 1.6, wc.z + (Math.random() - 0.5) * 1.6)
        addHit(shield.worldToLocal(tmp).normalize())
      }
      // Click / tap: shockwave through the field, an impact where you pressed, and a kick of spin.
      if (f.pointer.clicks !== seenClicks) {
        seenClicks = f.pointer.clicks
        if (live && vis > 0.4) {
          burst = 0
          spinV += 3.5
          if (onShield) addHit(local)
          else addHit(tmp.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize())
        }
      }
      if (burst >= 0) { burst += f.dt / HIT_LIFE; if (burst >= 1) burst = -1 }
      let hitE = 0
      for (const h of hits) {
        if (h.w < 0) continue
        h.w += f.dt / HIT_LIFE
        if (h.w >= 1) h.w = -1
        else hitE = Math.max(hitE, 1 - h.w)
      }

      // ---- uniforms ----
      const u = mat.uniforms
      u.uTime.value = live ? t : 4
      u.uShield.value = s
      // The field is already busy on arrival (no empty valley after Observe), then keeps thickening with scroll.
      u.uDensity.value = Math.max(0.2 + 0.8 * sm(0.1, 0.85, pS), 0.6 * sm(0.1, 0.8, f.enter))
      u.uVel.value = f.velocity
      u.uClear.value = clear
      u.uVis.value = vis
      u.uPtrOn.value = pOn
      u.uBurst.value = burst
      u.uPtrO.value.copy(ro)
      u.uPtrD.value.copy(rd)
      u.uCenter.value.copy(wc)
      geo.setDrawRange(0, Math.min(count, COUNTS[f.quality]))

      col.copy(cyan).lerp(green, clear)
      wireMat.color.copy(col)
      wireMat.opacity = (0.08 + 0.14 * asm + 0.5 * s + 0.4 * pulse + 0.3 * hitE) * vis
      fillMat.uniforms.uColor.value.copy(col)
      fillMat.uniforms.uGlow.value = (0.15 + 0.9 * s + 1.2 * pulse + 0.25 * hitE) * vis
      fillMat.uniforms.uTime.value = live ? t : 0
      fillMat.uniforms.uVis.value = vis
      dustMat.uniforms.uAssemble.value = asm
      dustMat.uniforms.uTime.value = live ? t : 0
      dustMat.uniforms.uColor.value.copy(col)
      dustMat.uniforms.uOpacity.value = (0.8 + 0.2 * (1 - s)) * vis
    },
    dispose() {
      geo.dispose(); mat.dispose(); shieldGeo.dispose(); wireGeo.dispose(); wireMat.dispose(); fillMat.dispose()
      dustGeo.dispose(); dustMat.dispose()
    },
  }
}

export default factory
