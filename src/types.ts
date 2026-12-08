import type { Group, PerspectiveCamera } from 'three'

/** Per-frame state the engine hands to a visible scene. */
export interface Frame {
  progress: number // 0..1 through the scene's own <section id={scene.id}> (see engine/section.ts)
  velocity: number // smoothed page scroll speed, ~0..1
  time: number // seconds
  dt: number // seconds since last frame
  quality: 0 | 1 | 2 // 0 = low (mobile / slow GPU), 2 = high
  reduced: boolean // prefers-reduced-motion: render one static pose, no motion
  camera: PerspectiveCamera // engine resets it to (0,0,6) looking at origin before each update; scene may override
}

/** Scenes share ONE canvas/renderer. Engine toggles group.visible by whether the section is on screen. */
export interface Scene {
  id: string // id of the page <section> that drives this scene
  group: Group
  update(f: Frame): void
  dispose(): void // free geometries/materials
}

/** Each src/scenes/*.ts default-exports one of these. */
export type SceneFactory = (quality: 0 | 1 | 2) => Scene
