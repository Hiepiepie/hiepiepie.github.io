import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Color, Group, IcosahedronGeometry,
  LineBasicMaterial, LineSegments, Mesh, Points, ShaderMaterial, WireframeGeometry,
} from 'three'
import type { SceneFactory } from '../types'

const COUNTS = [900, 2500, 6000]
const GREEN = 0x39ff88, RED = 0xff4d4f, CYAN = 0x38bdf8
const sm = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

const streamVert = /* glsl */ `
uniform float uTime, uShield, uDensity, uVel, uClear;
uniform vec3 uGreen, uRed, uCyan;
attribute vec4 aSeed; // phase, rank, radius, angle (all 0..1)
attribute float aMal;
varying vec3 vCol;
varying float vA;
const float R = 1.5;
void main() {
  if (aSeed.y > uDensity) { gl_Position = vec4(2., 2., 2., 1.); gl_PointSize = 0.; vCol = vec3(0.); vA = 0.; return; }
  bool mal = aMal > 0.5;
  float spd = 0.07 * (0.8 + 0.4 * fract(aSeed.y * 13.7 + aSeed.x * 7.3));
  float ph = fract(aSeed.x + uTime * spd);
  float x = mix(-6., 6., ph);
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
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = (mal ? 2.8 : 2.0) * (1. + flash * 1.5) * (1. + uVel * .8) * 18. / -mv.z;
  vCol = col;
  vA = alpha;
}`

const streamFrag = /* glsl */ `
varying vec3 vCol;
varying float vA;
void main() {
  float a = smoothstep(.5, 0., length(gl_PointCoord - .5));
  gl_FragColor = vec4(vCol, a * vA);
}`

const fillVert = /* glsl */ `
varying vec3 vN; varying vec3 vV;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.);
  vN = normalize(normalMatrix * normal);
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`

const fillFrag = /* glsl */ `
uniform float uGlow; uniform vec3 uColor;
varying vec3 vN; varying vec3 vV;
void main() {
  float f = pow(1. - abs(dot(normalize(vN), normalize(vV))), 2.5);
  gl_FragColor = vec4(uColor, f * uGlow);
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
  const fillMat = new ShaderMaterial({
    uniforms: { uGlow: { value: 0 }, uColor: { value: new Color(CYAN) } },
    vertexShader: fillVert, fragmentShader: fillFrag,
    transparent: true, depthWrite: false, blending: AdditiveBlending,
  })
  const shield = new Group()
  shield.add(new LineSegments(wireGeo, wireMat), new Mesh(shieldGeo, fillMat))
  group.add(shield)

  const cyan = new Color(CYAN), green = new Color(GREEN)
  let t = 0
  return {
    id: 'shield',
    group,
    update(f) {
      const p = f.progress
      const s = sm(0.05, 0.4, p)
      const clear = sm(0.9, 1, p)
      const pulse = p > 0.85 ? Math.sin(Math.min(1, (p - 0.85) / 0.15) * Math.PI) : 0
      if (!f.reduced) t += f.dt * (0.5 + 1.2 * sm(0.3, 1, p) + f.velocity * 3)
      const u = mat.uniforms
      u.uTime.value = f.reduced ? 4 : t
      u.uShield.value = s
      u.uDensity.value = 0.2 + 0.8 * sm(0.1, 0.85, p)
      u.uVel.value = f.velocity
      u.uClear.value = clear
      geo.setDrawRange(0, Math.min(count, COUNTS[f.quality]))

      shield.scale.setScalar(0.2 + 0.8 * s)
      shield.rotation.y = p * 2 + (f.reduced ? 0 : t * 0.1)
      shield.rotation.x = 0.3 * p
      const col = cyan.clone().lerp(green, clear)
      wireMat.color.copy(col)
      wireMat.opacity = 0.08 + 0.5 * s + 0.4 * pulse
      fillMat.uniforms.uColor.value.copy(col)
      fillMat.uniforms.uGlow.value = 0.15 + 0.9 * s + 1.2 * pulse
      group.rotation.set(0.12 * p, 0.25 * p, -0.1 * p)
      f.camera.position.z = 6 - 1.5 * p
    },
    dispose() {
      geo.dispose(); mat.dispose(); shieldGeo.dispose(); wireGeo.dispose(); wireMat.dispose(); fillMat.dispose()
    },
  }
}

export default factory
