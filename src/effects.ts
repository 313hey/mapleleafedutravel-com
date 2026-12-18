/* Scroll- and pointer-driven effects layered on top of MotionSystem.
   Only started when motion is allowed (MotionSystem checks prefers-reduced-motion). */

const tiltSelector = '.program-card-link, .trust-card, .language-facility-item, .campus-network-grid article, .language-highlight-item, .city-destination, .immersion-location-grid article'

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

const fillSelector = [
  '.moments-copy h2', '.programs-header h2', '.city-header h2', '.trust-header h2', '.journey-header h2',
  '.testimonial-header h2', '.immersion-learning-heading h2', '.campus-network-heading h2',
  '.campus-life-heading h2', '.language-section-header h2', '.language-highlights-header h2',
  '.language-maple-leaf-chinese-copy h2', '.cultural-structure h2', '.accommodation-campus h2',
  '.immersion-section-heading h2',
].join(', ')

/* Headings fill with ink from left to right as they scroll into view */
function startTextFill(root: HTMLElement, cleanups: Array<() => void>) {
  const headings = [...root.querySelectorAll<HTMLElement>(fillSelector)].filter((el) => {
    const bg = getComputedStyle(el).color
    return bg !== 'rgb(255, 255, 255)'
  })
  if (!headings.length) return
  headings.forEach((el) => el.classList.add('fx-fill'))
  let frame = 0
  const update = () => {
    frame = 0
    const vh = window.innerHeight
    for (const el of headings) {
      const rect = el.getBoundingClientRect()
      if (rect.bottom < -50 || rect.top > vh + 50) continue
      // 0 when the heading enters at 92% of the viewport, 1 by the time it reaches 45%
      const progress = Math.max(0, Math.min(1, (vh * 0.92 - rect.top) / (vh * 0.47)))
      el.style.setProperty('--fx-fill', `${(progress * 130 - 15).toFixed(1)}%`)
    }
  }
  const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
  update()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  cleanups.push(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
    if (frame) cancelAnimationFrame(frame)
    headings.forEach((el) => { el.classList.remove('fx-fill'); el.style.removeProperty('--fx-fill') })
  })
}

/* Buttons lean toward the cursor; clicks leave a ripple */
function startButtons(root: HTMLElement, cleanups: Array<() => void>) {
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const buttonSelector = '.button-primary, .button-secondary'
  const onMove = (event: PointerEvent) => {
    const button = (event.target as Element | null)?.closest<HTMLElement>(buttonSelector)
    if (!button) return
    const rect = button.getBoundingClientRect()
    const dx = (event.clientX - rect.left - rect.width / 2) / rect.width
    const dy = (event.clientY - rect.top - rect.height / 2) / rect.height
    button.style.translate = `${(dx * 10).toFixed(1)}px ${(dy * 8).toFixed(1)}px`
  }
  const onOut = (event: PointerEvent) => {
    const button = (event.target as Element | null)?.closest<HTMLElement>(buttonSelector)
    if (!button || button.contains(event.relatedTarget as Node | null)) return
    button.style.removeProperty('translate')
  }
  const onDown = (event: PointerEvent) => {
    const button = (event.target as Element | null)?.closest<HTMLElement>(buttonSelector)
    if (!button) return
    const rect = button.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height) * 2.2
    const ripple = document.createElement('span')
    ripple.className = 'fx-ripple'
    ripple.style.width = ripple.style.height = `${size}px`
    ripple.style.left = `${event.clientX - rect.left - size / 2}px`
    ripple.style.top = `${event.clientY - rect.top - size / 2}px`
    button.appendChild(ripple)
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true })
  }
  if (fine) {
    root.addEventListener('pointermove', onMove, { passive: true })
    root.addEventListener('pointerout', onOut, { passive: true })
  }
  root.addEventListener('pointerdown', onDown, { passive: true })
  cleanups.push(() => {
    root.removeEventListener('pointermove', onMove)
    root.removeEventListener('pointerout', onOut)
    root.removeEventListener('pointerdown', onDown)
    root.querySelectorAll<HTMLElement>(buttonSelector).forEach((b) => b.style.removeProperty('translate'))
    root.querySelectorAll('.fx-ripple').forEach((r) => r.remove())
  })
}

/* Dark call-to-action bands get a soft light that follows the cursor */
function startSpotlights(root: HTMLElement, cleanups: Array<() => void>) {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
  const sections = [...root.querySelectorAll<HTMLElement>('.cta-section, .immersion-cta, .language-cta, .stats-section')]
  const handlers = sections.map((section) => {
    const onMove = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect()
      section.style.setProperty('--fx-spot-x', `${event.clientX - rect.left}px`)
      section.style.setProperty('--fx-spot-y', `${event.clientY - rect.top}px`)
      section.classList.add('fx-spot-on')
    }
    const onLeave = () => section.classList.remove('fx-spot-on')
    section.classList.add('fx-spot')
    section.addEventListener('pointermove', onMove, { passive: true })
    section.addEventListener('pointerleave', onLeave, { passive: true })
    return { section, onMove, onLeave }
  })
  cleanups.push(() => handlers.forEach(({ section, onMove, onLeave }) => {
    section.removeEventListener('pointermove', onMove)
    section.removeEventListener('pointerleave', onLeave)
    section.classList.remove('fx-spot', 'fx-spot-on')
  }))
}

/* The city ticker speeds up while the page is being scrolled */
function startMarquee(root: HTMLElement, cleanups: Array<() => void>) {
  const marquee = root.querySelector<HTMLElement>('.fx-marquee')
  if (!marquee) return
  const tracks = [...marquee.querySelectorAll<HTMLElement>('.fx-marquee-track')]
  let lastY = window.scrollY
  let boost = 0
  let frame = 0
  const tick = () => {
    const y = window.scrollY
    boost = boost * 0.9 + Math.min(4, Math.abs(y - lastY) / 12) * 0.1
    lastY = y
    for (const track of tracks) track.getAnimations().forEach((a) => { a.playbackRate = 1 + boost })
    frame = requestAnimationFrame(tick)
  }
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !frame) { lastY = window.scrollY; frame = requestAnimationFrame(tick) }
    if (!entry.isIntersecting && frame) { cancelAnimationFrame(frame); frame = 0 }
  })
  observer.observe(marquee)
  cleanups.push(() => { observer.disconnect(); if (frame) cancelAnimationFrame(frame) })
}

export function startEffects(root: HTMLElement) {
  const cleanups: Array<() => void> = []
  document.documentElement.classList.add('fx-ready')
  startScrollEffects(root, cleanups)
  startCountUp(root, cleanups)
  startTilt(root, cleanups)
  startTextFill(root, cleanups)
  startButtons(root, cleanups)
  startSpotlights(root, cleanups)
  startMarquee(root, cleanups)
  return () => {
    document.documentElement.classList.remove('fx-ready')
    cleanups.forEach((fn) => fn())
  }
}
