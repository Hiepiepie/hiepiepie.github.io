/**
 * Cursor-reactive DOM effects. Fine pointers only, and never under reduced motion; every effect degrades to the
 * plain :hover styles in main.css.
 *  - spotlight: panels, cards and buttons track the cursor through --mx / --my (consumed by CSS)
 *  - decode:    tool chips and headings briefly scramble, then resolve to their real text
 * The hovered element itself never moves, so nothing slides out from under the pointer.
 */
const SPOT = '.panel, .proj, .badges li, .btn, .ai-row'
const DECODE = '.chips li, .hd, .hero h1'
const GLYPHS = '!<>-_\\/[]{}=+*^?#01'

const enabled = () =>
  matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches

/** The last non-blank text node, so a heading's leading `$` span is left alone. */
function lastText(el: Element): Text | null {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
  let found: Text | null = null
  for (let n = walker.nextNode(); n; n = walker.nextNode()) if (n.textContent?.trim()) found = n as Text
  return found
}

const running = new WeakMap<HTMLElement, number>()

function decode(el: HTMLElement): void {
  const node = lastText(el)
  if (!node) return
  const original = (el.dataset.orig ??= node.data) // survives a re-trigger mid-scramble
  cancelAnimationFrame(running.get(el) ?? 0)
  const start = performance.now()
  const duration = Math.min(520, 160 + original.length * 22)
  const tick = (now: number) => {
    const k = Math.min(1, (now - start) / duration)
    const keep = Math.floor(k * original.length)
    node.data = original
      .split('')
      .map((c, i) => (i < keep || c === ' ' ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
      .join('')
    if (k < 1) running.set(el, requestAnimationFrame(tick))
    else {
      node.data = original
      delete el.dataset.orig
    }
  }
  running.set(el, requestAnimationFrame(tick))
}

export function initInteractions(): void {
  let raf = 0
  let at: { x: number; y: number; target: Element } | null = null

  const flush = () => {
    raf = 0
    if (!at) return
    // Update every spotlight ancestor (a row inside a panel lights both).
    for (let el = at.target.closest<HTMLElement>(SPOT); el; el = el.parentElement?.closest<HTMLElement>(SPOT) ?? null) {
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${(at.x - r.left).toFixed(1)}px`)
      el.style.setProperty('--my', `${(at.y - r.top).toFixed(1)}px`)
    }
    at = null
  }

  document.addEventListener(
    'pointermove',
    (e) => {
      if (!enabled() || !(e.target as Element).closest?.(SPOT)) return
      at = { x: e.clientX, y: e.clientY, target: e.target as Element }
      raf ||= requestAnimationFrame(flush)
    },
    { passive: true },
  )

  document.addEventListener(
    'pointerover',
    (e) => {
      if (!enabled()) return
      const el = (e.target as Element).closest?.<HTMLElement>(DECODE)
      if (el && !el.contains(e.relatedTarget as Node | null)) decode(el)
    },
    { passive: true },
  )
}
