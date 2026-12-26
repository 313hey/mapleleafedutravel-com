import { useEffect, useRef, useState } from 'react'
import './GlobeIntro.css'

/* Opening sequence for the home page. The WebGL scene (three.js) is loaded on
   demand so it never weighs on the rest of the site. Plays once per browser
   session, can be skipped, and is never shown with reduced motion. */

const STORAGE_KEY = 'ml-globe-intro-seen'
/* The page is covered from the first paint. Never keep a visitor on a slow
   connection waiting for the scene longer than this, counted from the start. */
const MAX_WAIT = 4500

function webglAvailable() {
  try {
    const canvas = document.createElement('canvas')
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

// Skip the intro where it would stutter: data saver on, or clearly low-end hardware.
// deviceMemory is Chromium-only; elsewhere the scene's own frame-rate check covers it.
function lowEndDevice() {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
  if (nav.connection?.saveData) return true
  if (nav.deviceMemory !== undefined && nav.deviceMemory < 4) return true
  return nav.hardwareConcurrency !== undefined && nav.hardwareConcurrency > 0 && nav.hardwareConcurrency < 4
}

function shouldPlay() {
  if (typeof window === 'undefined') return false
  if (window.location.pathname !== '/' || window.location.hash) return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    if (window.sessionStorage.getItem(STORAGE_KEY)) return false
  } catch {
    return false
  }
  if (lowEndDevice() || performance.now() > MAX_WAIT - 500) return false
  return webglAvailable()
}

export default function GlobeIntro() {
  // Decided after the page has loaded, so the server-rendered HTML and the
  // first browser render match. index.html covers the page meanwhile.
  const [visible, setVisible] = useState(false)
  const [running, setRunning] = useState(false)
  const [still, setStill] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const labelsRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const finishRef = useRef<() => void>(() => {})

  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect -- deliberately decided after hydration
    if (shouldPlay()) setVisible(true)
    else document.documentElement.classList.remove('globe-pending')
  }, [])

  useEffect(() => {
    if (!visible) return
    const html = document.documentElement
    html.classList.add('globe-intro-playing')
    html.classList.remove('globe-pending')
    try { window.sessionStorage.setItem(STORAGE_KEY, '1') } catch { /* private mode */ }

    let disposed = false
    let dispose: (() => void) | null = null
    let finished = false
    const finish = () => {
      if (finished) return
      finished = true
      setLeaving(true)
      // The intro's words leave first, then the hero's words arrive
      window.setTimeout(() => html.classList.remove('globe-intro-playing'), 320)
      window.setTimeout(() => { dispose?.(); setVisible(false) }, 900)
    }
    finishRef.current = finish

    // If the scene cannot load quickly, get out of the way
    const budget = window.setTimeout(() => { if (!dispose) finish() }, Math.max(500, MAX_WAIT - performance.now()))

    import('./globeScene')
      .then(({ startGlobeScene }) => {
        if (disposed || finished || !canvasRef.current || !labelsRef.current) return
        window.clearTimeout(budget)
        dispose = startGlobeScene(canvasRef.current, labelsRef.current, {
          onDone: finish,
          onStill: () => {
            setStill(true)
            window.setTimeout(finish, 2000)
          },
        })
        setRunning(true)
      })
      .catch(() => finish())

    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') finish() }
    window.addEventListener('keydown', onKey)
    return () => {
      disposed = true
      window.clearTimeout(budget)
      window.removeEventListener('keydown', onKey)
      html.classList.remove('globe-intro-playing')
      dispose?.()
    }
  }, [visible])

  if (!visible) return null

  return (
    <div
      className={'globe-intro' + (running ? ' is-running' : '') + (still ? ' is-still' : '') + (leaving ? ' is-leaving' : '')}
      role="presentation"
      onClick={() => finishRef.current()}
    >
      <canvas ref={canvasRef} className="globe-intro-canvas" aria-hidden="true" />
      <div ref={labelsRef} className="globe-intro-labels" aria-hidden="true" />
      <div className="globe-intro-copy">
        <p className="globe-intro-line">From every corner of the world,</p>
        <p className="globe-intro-line globe-intro-dest">to China.</p>
      </div>
      <button type="button" className="globe-intro-skip" onClick={() => finishRef.current()}>
        Skip
      </button>
    </div>
  )
}
