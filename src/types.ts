import type { Group, PerspectiveCamera } from 'three'

/** Cursor state shared by every scene. x/y are smoothed NDC (-1..1, y up). */
export interface Pointer {
  x: number
  y: number
  active: boolean // a fine pointer is currently over the page
  clicks: number // increments on every press, so scenes can detect new ones
}

/** Per-frame state the engine hands to a visible scene. */
export interface Frame {
  progress: number // 0..1 through the scene's own <section id={scene.id}> (see engine/section.ts)
  enter: number // 0..1 smoothed: how far the section has scrolled into view (1 once its top reaches the viewport top)
  leave: number // 0..1 smoothed: how far the section has scrolled out (1 once its bottom passes the viewport top)
  velocity: number // smoothed page scroll speed, ~0..1
  time: number // seconds
  dt: number // seconds since last frame
  quality: 0 | 1 | 2 // 0 = low (mobile / slow GPU), 2 = high
  reduced: boolean // prefers-reduced-motion: render one static pose, no motion
  pointer: Pointer
  camera: PerspectiveCamera // engine resets it to (0,0,6) looking at origin before each update; scene may override
}

/**
 * Scenes share ONE canvas/renderer but each is drawn in its own pass with its own camera, so two scenes can be
 * on screen at once (the hand-off between sections) without fighting over the camera.
 */
export interface Scene {
  id: string // id of the page <section> that drives this scene
  ink?: boolean // false: this scene does not want the fluid-ink backdrop while it is the only one on screen
  group: Group
  update(f: Frame): void
  dispose(): void // free geometries/materials
}

/** Each src/scenes/*.ts default-exports one of these. */
export type SceneFactory = (quality: 0 | 1 | 2) => Scene
