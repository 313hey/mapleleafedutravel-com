import { useEffect, useRef, useState } from 'react'
import { globeDots } from './globeDots'
import './GlobeIntro.css'

/* Opening sequence for the home page: a dotted globe turns toward China while
   flight paths from around the world converge on it, then it zooms in and
   fades into the hero. Plays once per browser session and can be skipped. */

const STORAGE_KEY = 'ml-globe-intro-seen'
const DURATION = 4200

type LonLat = [number, number]

const destination: LonLat = [114.1, 22.6] // Shenzhen
const origins: LonLat[] = [
  [-0.1, 51.5], // London
  [-79.4, 43.7], // Toronto
  [-74.0, 40.7], // New York
  [-118.2, 34.1], // Los Angeles
  [37.6, 55.8], // Moscow
  [2.35, 48.9], // Paris
  [13.4, 52.5], // Berlin
  [151.2, -33.9], // Sydney
  [55.3, 25.2], // Dubai
  [103.8, 1.35], // Singapore
  [28.0, -26.2], // Johannesburg
  [-46.6, -23.5], // São Paulo
  [174.8, -36.8], // Auckland
  [-123.1, 49.3], // Vancouver
]

const rad = Math.PI / 180
const toVec = ([lon, lat]: LonLat) => {
  const cl = Math.cos(lat * rad)
  return [cl * Math.cos(lon * rad), cl * Math.sin(lon * rad), Math.sin(lat * rad)] as const
}
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
const clamp01 = (t: number) => Math.max(0, Math.min(1, t))

function shouldPlay() {
  if (typeof window === 'undefined') return false
  if (window.location.pathname !== '/' || window.location.hash) return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return !window.sessionStorage.getItem(STORAGE_KEY)
  } catch {
    return false
  }
}

export default function GlobeIntro() {
  const [visible, setVisible] = useState(shouldPlay)
  const [leaving, setLeaving] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const finishRef = useRef<() => void>(() => {})

  useEffect(() => {
    if (!visible) return
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    try { window.sessionStorage.setItem(STORAGE_KEY, '1') } catch { /* private mode */ }
    const html = document.documentElement
    html.classList.add('globe-intro-playing')

    // Precompute unit vectors for land dots and flight arcs
    const count = globeDots.length / 3
    const dots = new Float32Array(count * 3)
    const china = new Uint8Array(count)
    for (let i = 0; i < count; i++) {
      const v = toVec([globeDots[i * 3] / 10, globeDots[i * 3 + 1] / 10])
      dots.set(v, i * 3)
      china[i] = globeDots[i * 3 + 2]
    }
    const dest = toVec(destination)
    const arcs = origins.map((origin, index) => {
      const a = toVec(origin)
      const omega = Math.acos(Math.max(-1, Math.min(1, a[0] * dest[0] + a[1] * dest[1] + a[2] * dest[2])))
      const points: number[] = []
      const steps = 64
      for (let s = 0; s <= steps; s++) {
        const t = s / steps
        const k1 = Math.sin((1 - t) * omega) / Math.sin(omega)
        const k2 = Math.sin(t * omega) / Math.sin(omega)
        const lift = 1 + Math.sin(Math.PI * t) * Math.min(0.32, omega * 0.14)
        points.push((a[0] * k1 + dest[0] * k2) * lift, (a[1] * k1 + dest[1] * k2) * lift, (a[2] * k1 + dest[2] * k2) * lift)
      }
      return { points, start: 450 + index * 85 }
    })

    let width = 0
    let height = 0
    let dpr = 1
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
    }
    resize()
    window.addEventListener('resize', resize)

    let frame = 0
    let finished = false
    const startTime = performance.now()

    const finish = () => {
      if (finished) return
      finished = true
      setLeaving(true)
      html.classList.remove('globe-intro-playing')
      window.setTimeout(() => setVisible(false), 700)
    }
    finishRef.current = finish

    const draw = (now: number) => {
      const t = now - startTime
      const p = clamp01(t / DURATION)

      // Camera: turn from the Atlantic toward China, then push in
      const turn = easeInOut(clamp01(t / 2900))
      const lon0 = (-30 + (114 + 30) * turn) * rad
      const lat0 = (18 + 8 * turn) * rad
      const zoom = easeInOut(clamp01((t - 2900) / 1100))
      const baseR = Math.min(width, height) * (width < 700 ? 0.4 : 0.31)
      const R = baseR * (0.86 + 0.14 * easeOut(clamp01(t / 900))) * (1 + zoom * 2.4)
      const cx = width / 2
      const cy = height * (width < 700 ? 0.5 : 0.45) + zoom * baseR * 0.55

      const sinL = Math.sin(lon0), cosL = Math.cos(lon0)
      const sinP = Math.sin(lat0), cosP = Math.cos(lat0)
      // Orthographic projection centred on (lon0, lat0); returns [x, y, depth]
      const project = (x: number, y: number, z: number) => {
        const x1 = x * cosL + y * sinL
        const y1 = -x * sinL + y * cosL
        const depth = x1 * cosP + z * sinP
        const up = -x1 * sinP + z * cosP
        return [cx + y1 * R, cy - up * R, depth] as const
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      // Atmosphere glow
      const glow = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.35)
      glow.addColorStop(0, 'rgba(90, 140, 255, 0.18)')
      glow.addColorStop(1, 'rgba(90, 140, 255, 0)')
      ctx.fillStyle = glow
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.35, 0, Math.PI * 2); ctx.fill()

      // Ocean disc
      const ocean = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R)
      ocean.addColorStop(0, '#16213a')
      ocean.addColorStop(1, '#070b16')
      ctx.fillStyle = ocean
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill()

      // Land dots
      const dotSize = Math.max(1.1, Math.min(R, baseR * 1.5) * 0.0105)
      for (let i = 0; i < count; i++) {
        const [x, y, depth] = project(dots[i * 3], dots[i * 3 + 1], dots[i * 3 + 2])
        if (depth <= 0.02) continue
        if (x < -10 || x > width + 10 || y < -10 || y > height + 10) continue
        const shade = 0.25 + depth * 0.75
        if (china[i]) {
          ctx.fillStyle = `rgba(235, 64, 52, ${0.55 + 0.45 * shade})`
          ctx.fillRect(x - dotSize * 0.7, y - dotSize * 0.7, dotSize * 1.4, dotSize * 1.4)
        } else {
          ctx.fillStyle = `rgba(190, 210, 240, ${0.18 + 0.5 * shade})`
          ctx.fillRect(x - dotSize / 2, y - dotSize / 2, dotSize, dotSize)
        }
      }

      // Flight paths
      ctx.lineCap = 'round'
      const fade = 1 - clamp01((t - 3000) / 600)
      for (const arc of arcs) {
        const local = clamp01((t - arc.start) / 1500)
        if (local <= 0) continue
        const head = easeInOut(local)
        const last = Math.floor(head * 64)
        const tail = Math.max(0, last - 26)
        let prev: readonly [number, number, number] | null = null
        for (let s = tail; s <= last; s++) {
          const pt = project(arc.points[s * 3], arc.points[s * 3 + 1], arc.points[s * 3 + 2])
          const outside = Math.hypot(pt[0] - cx, pt[1] - cy) > R
          const shown = pt[2] > 0 || outside
          if (prev && shown) {
            const alpha = ((s - tail) / Math.max(1, last - tail)) * 0.9 * fade
            ctx.strokeStyle = `rgba(255, 120, 100, ${alpha})`
            ctx.lineWidth = 1.6
            ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(pt[0], pt[1]); ctx.stroke()
          }
          prev = shown ? pt : null
        }
        if (prev && local < 1) {
          ctx.fillStyle = `rgba(255, 230, 220, ${fade})`
          ctx.beginPath(); ctx.arc(prev[0], prev[1], 2.4, 0, Math.PI * 2); ctx.fill()
        }
      }

      // Destination pulse
      const d = project(dest[0], dest[1], dest[2])
      if (d[2] > 0 && t > 1400) {
        const pulse = ((t - 1400) % 1100) / 1100
        ctx.strokeStyle = `rgba(255, 90, 70, ${(1 - pulse) * 0.8 * fade})`
        ctx.lineWidth = 2
        ctx.beginPath(); ctx.arc(d[0], d[1], 4 + pulse * 26, 0, Math.PI * 2); ctx.stroke()
        ctx.fillStyle = `rgba(255, 90, 70, ${fade})`
        ctx.beginPath(); ctx.arc(d[0], d[1], 3.6, 0, Math.PI * 2); ctx.fill()
      }

      if (t >= DURATION - 500) finish()
      if (p < 1) frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)

    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') finish() }
    window.addEventListener('keydown', onKey)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('keydown', onKey)
      html.classList.remove('globe-intro-playing')
    }
  }, [visible])

  if (!visible) return null

  return (
    <div
      className={leaving ? 'globe-intro is-leaving' : 'globe-intro'}
      role="presentation"
      onClick={() => finishRef.current()}
    >
      <canvas ref={canvasRef} className="globe-intro-canvas" aria-hidden="true" />
      <div className="globe-intro-copy">
        <p className="globe-intro-kicker">Maple Leaf Edu-Travel</p>
        <p className="globe-intro-line">
          <span>From around the world,</span> <span>to China.</span>
        </p>
      </div>
      <button type="button" className="globe-intro-skip" onClick={() => finishRef.current()}>
        Skip
      </button>
    </div>
  )
}
