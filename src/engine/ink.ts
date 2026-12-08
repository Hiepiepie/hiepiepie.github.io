/**
 * Ink: a small fluid-ish background drawn behind the 3D scenes. A low-res half-float target holds velocity (rg) and dye (b).
 * Each frame the cursor and scroll stir it, it advects itself (semi-Lagrangian, no pressure solve: smoky rather than
 * physically exact), and a display pass tints the dye. Tier-2 GPUs only; returns null when float targets are unsupported.
 */
import {
  AdditiveBlending, ClampToEdgeWrapping, HalfFloatType, LinearFilter, Mesh, OrthographicCamera, PlaneGeometry, Scene,
  ShaderMaterial, Vector2, WebGLRenderTarget,
} from 'three'
import type { WebGLRenderer } from 'three'

const W = 256, H = 144
const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy * 2., 0., 1.); }'

export interface Ink {
  render(dt: number, time: number, ptrX: number, ptrY: number, ptrOn: boolean, scroll: number, aspect: number): void
  dispose(): void
}

export function createInk(renderer: WebGLRenderer): Ink | null {
  if (!renderer.extensions.has('EXT_color_buffer_float') && !renderer.extensions.has('EXT_color_buffer_half_float')) return null
  const mk = () => new WebGLRenderTarget(W, H, {
    type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter, wrapS: ClampToEdgeWrapping, wrapT: ClampToEdgeWrapping,
    depthBuffer: false,
  })
  let a = mk(), b = mk()
  const cam = new OrthographicCamera(-0.5, 0.5, 0.5, -0.5, 0, 1)
  const quad = new PlaneGeometry(1, 1)

  const sim = new ShaderMaterial({
    uniforms: {
      uPrev: { value: a.texture }, uPtr: { value: new Vector2() }, uPtrV: { value: new Vector2() }, uPtrOn: { value: 0 },
      uDt: { value: 0.016 }, uTime: { value: 0 }, uScroll: { value: 0 }, uAspect: { value: 1.7 },
    },
    depthTest: false, depthWrite: false,
    vertexShader: VS,
    fragmentShader: `uniform sampler2D uPrev; uniform vec2 uPtr, uPtrV; uniform float uPtrOn, uDt, uTime, uScroll, uAspect; varying vec2 vUv;
      void main(){
        vec2 v0 = texture2D(uPrev, vUv).xy;
        vec4 s = texture2D(uPrev, vUv - v0 * uDt);                    // follow the flow backwards
        vec2 vel = s.xy * .985; float dye = s.z * .989;
        vec2 q = vUv * vec2(uAspect, 1.) * 3.;                          // a little ambient swirl so it never goes dead
        vel += vec2(sin(q.y * 1.7 + uTime * .3), cos(q.x * 1.3 - uTime * .25)) * .0035;
        vel.y += uScroll * .05;                                          // scrolling drags the ink
        dye += abs(uScroll) * .05 * (.5 + .5 * sin(q.x * 2.4 + q.y * 1.7 + uTime));
        vec2 d = (vUv - uPtr) * vec2(uAspect, 1.);
        float g = exp(-dot(d, d) / .0032) * uPtrOn;                      // the cursor stirs and drops dye
        vel += uPtrV * g * .9;
        dye += g * clamp(length(uPtrV) * 5., 0., 1.) * .3;
        gl_FragColor = vec4(clamp(vel, vec2(-1.5), vec2(1.5)), min(dye, 1.6), 1.);
      }`,
  })
  const simMesh = new Mesh(quad, sim)

  const show = new ShaderMaterial({
    uniforms: { uTex: { value: b.texture } },
    transparent: true, depthTest: false, depthWrite: false, blending: AdditiveBlending,
    vertexShader: VS,
    fragmentShader: `uniform sampler2D uTex; varying vec2 vUv;
      void main(){
        vec4 s = texture2D(uTex, vUv); float d = clamp(s.z, 0., 1.5), sp = clamp(length(s.xy) * 1.4, 0., 1.);
        vec3 c = mix(vec3(.10, .55, .85), vec3(.22, 1., .53), smoothstep(.1, .9, d * .8 + sp * .6));
        gl_FragColor = vec4(c, d * .11 + sp * d * .06);
      }`,
  })
  const showMesh = new Mesh(quad, show)

  const scSim = new Scene(), scShow = new Scene()
  scSim.add(simMesh)
  scShow.add(showMesh)
  let lx = 0, ly = 0, first = true

  return {
    render(dt, time, px, py, on, scroll, aspect) {
      const u = sim.uniforms
      const ux = px * 0.5 + 0.5, uy = py * 0.5 + 0.5
      if (first) { lx = ux; ly = uy; first = false }
      const step = Math.max(dt, 1e-3)
      u.uPtrV.value.set(Math.max(-2, Math.min(2, (ux - lx) / step)), Math.max(-2, Math.min(2, (uy - ly) / step)))
      lx = ux; ly = uy
      u.uPtr.value.set(ux, uy)
      u.uPtrOn.value = on ? 1 : 0
      u.uDt.value = Math.min(dt, 0.033)
      u.uTime.value = time
      u.uScroll.value = scroll
      u.uAspect.value = aspect
      u.uPrev.value = a.texture
      const prev = renderer.getRenderTarget()
      renderer.setRenderTarget(b)
      renderer.render(scSim, cam)
      renderer.setRenderTarget(prev)
      ;[a, b] = [b, a] // `a` now holds the newest state
      show.uniforms.uTex.value = a.texture
      renderer.render(scShow, cam)
    },
    dispose() {
      a.dispose(); b.dispose(); sim.dispose(); show.dispose(); quad.dispose()
    },
  }
}
