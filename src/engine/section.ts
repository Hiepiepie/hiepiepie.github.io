/** Progress 0..1 of the viewport travelling through a tall section. Shared formula: engine and DOM both use it. */
export function sectionProgress(el: HTMLElement): number {
  const r = el.getBoundingClientRect()
  const span = r.height - innerHeight
  return span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0
}

export function sectionOnScreen(el: HTMLElement): boolean {
  const r = el.getBoundingClientRect()
  return r.bottom > 0 && r.top < innerHeight
}
