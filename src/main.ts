import { init } from './dom'
import { initInteractions } from './interact'

init()
initInteractions()

const root = document.documentElement

function hasWebGL(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2') || document.createElement('canvas').getContext('webgl')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return !!gl
  } catch {
    return false
  }
}

if (!hasWebGL()) {
  root.classList.add('no-gl')
} else {
  const boot = () =>
    import('./engine/engine')
      .then((m) => m.start(() => root.classList.add('gl-ready')))
      .catch(() => root.classList.add('no-gl'))
  const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(boot) : setTimeout(boot, 200))
  if (document.readyState === 'complete') idle()
  else addEventListener('load', idle)
}
