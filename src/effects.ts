/* Scroll- and pointer-driven effects layered on top of MotionSystem.
   Only started when motion is allowed (MotionSystem checks prefers-reduced-motion). */

const tiltSelector = '.program-card-link, .trust-card, .language-facility-item, .campus-network-grid article'

function formatCount(value: number, template: string) {
  const digits = Math.round(value).toString()
  return template.includes(',') ? Number(digits).toLocaleString('en-US') : digits
}

function startCountUp(root: HTMLElement, cleanups: Array<() => void>) {
  const numbers = [...root.querySelectorAll<HTMLElement>('.stats-row strong')]
  if (!numbers.length) return
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      observer.unobserve(entry.target)
      const node = entry.target.firstChild
      if (!node || node.nodeType !== Node.TEXT_NODE) continue
      const original = node.nodeValue ?? ''
      const match = original.match(/[\d,]+/)
      if (!match) continue
      const target = Number(match[0].replace(/,/g, ''))
      const duration = 1600
      const start = performance.now()
      entry.target.classList.add('is-counting')
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration)
        const eased = 1 - Math.pow(1 - t, 4)
        node.nodeValue = original.replace(match[0], formatCount(target * eased, match[0]))
        if (t < 1) {
          frames.set(node, requestAnimationFrame(tick))
        } else {
          node.nodeValue = original
          entry.target.classList.remove('is-counting')
          entry.target.classList.add('is-counted')
        }
      }
      node.nodeValue = original.replace(match[0], formatCount(0, match[0]))
      frames.set(node, requestAnimationFrame(tick))
      restores.set(node, original)
    }
  }, { threshold: 0.6 })
  const frames = new Map<ChildNode, number>()
  const restores = new Map<ChildNode, string>()
  numbers.forEach((n) => observer.observe(n))
  cleanups.push(() => {
    observer.disconnect()
    frames.forEach((id) => cancelAnimationFrame(id))
    restores.forEach((value, node) => { node.nodeValue = value })
    numbers.forEach((n) => n.classList.remove('is-counting', 'is-counted'))
  })
}

function startTilt(root: HTMLElement, cleanups: Array<() => void>) {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
  let frame = 0
  let pending: { el: HTMLElement; x: number; y: number } | null = null
  const apply = () => {
    frame = 0
    if (!pending) return
    const { el, x, y } = pending
    const rect = el.getBoundingClientRect()
    const px = (x - rect.left) / rect.width
    const py = (y - rect.top) / rect.height
    el.style.setProperty('--fx-x', `${(px * 100).toFixed(1)}%`)
    el.style.setProperty('--fx-y', `${(py * 100).toFixed(1)}%`)
    el.style.setProperty('--fx-rx', `${((0.5 - py) * 7).toFixed(2)}deg`)
    el.style.setProperty('--fx-ry', `${((px - 0.5) * 9).toFixed(2)}deg`)
  }
  const onMove = (event: PointerEvent) => {
    const el = (event.target as Element | null)?.closest<HTMLElement>(tiltSelector)
    if (!el || !root.contains(el)) return
    el.classList.add('fx-tilting')
    pending = { el, x: event.clientX, y: event.clientY }
    if (!frame) frame = requestAnimationFrame(apply)
  }
  const onOut = (event: PointerEvent) => {
    const el = (event.target as Element | null)?.closest<HTMLElement>(tiltSelector)
    if (!el || el.contains(event.relatedTarget as Node | null)) return
    el.classList.remove('fx-tilting')
    el.style.removeProperty('--motion-delay')
    for (const prop of ['--fx-x', '--fx-y', '--fx-rx', '--fx-ry']) el.style.removeProperty(prop)
  }
  root.querySelectorAll(tiltSelector).forEach((el) => el.classList.add('fx-tilt'))
  root.addEventListener('pointermove', onMove, { passive: true })
  root.addEventListener('pointerout', onOut, { passive: true })
  cleanups.push(() => {
    root.removeEventListener('pointermove', onMove)
    root.removeEventListener('pointerout', onOut)
    if (frame) cancelAnimationFrame(frame)
    root.querySelectorAll<HTMLElement>(tiltSelector).forEach((el) => {
      el.classList.remove('fx-tilt', 'fx-tilting')
      for (const prop of ['--fx-x', '--fx-y', '--fx-rx', '--fx-ry']) el.style.removeProperty(prop)
    })
  })
}

function startScrollEffects(root: HTMLElement, cleanups: Array<() => void>) {
  const bar = document.createElement('div')
  bar.className = 'fx-progress'
  bar.setAttribute('aria-hidden', 'true')
  document.body.appendChild(bar)

  const nav = root.querySelector<HTMLElement>('.nav-section')
  const hero = root.querySelector<HTMLElement>('.hero-section, .immersion-hero, .language-hero')
  let frame = 0
  const update = () => {
    frame = 0
    const doc = document.documentElement
    const max = doc.scrollHeight - window.innerHeight
    const y = window.scrollY
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`
    nav?.classList.toggle('fx-scrolled', y > 8)
    if (hero) {
      const height = hero.offsetHeight || 1
      const progress = Math.max(0, Math.min(1, y / height))
      hero.style.setProperty('--fx-hero', progress.toFixed(3))
    }
  }
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(update)
  }
  hero?.classList.add('fx-hero')
  update()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  cleanups.push(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
    if (frame) cancelAnimationFrame(frame)
    bar.remove()
    nav?.classList.remove('fx-scrolled')
    hero?.classList.remove('fx-hero')
    hero?.style.removeProperty('--fx-hero')
  })
}

export function startEffects(root: HTMLElement) {
  const cleanups: Array<() => void> = []
  document.documentElement.classList.add('fx-ready')
  startScrollEffects(root, cleanups)
  startCountUp(root, cleanups)
  startTilt(root, cleanups)
  return () => {
    document.documentElement.classList.remove('fx-ready')
    cleanups.forEach((fn) => fn())
  }
}
