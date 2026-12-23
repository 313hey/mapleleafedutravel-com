import { useEffect } from 'react'
import './MotionSystem.css'
import { startEffects } from './effects'

const revealSelectors = [
  '.moments-copy', '.moments-collage', '.programs-header', '.program-video-copy', '.city-header',
  '.trust-header', '.journey-header', '.testimonial-header', '.cta-content',
  '.language-overview-copy', '.language-highlights-header',
  '.language-maple-leaf-chinese-copy', '.language-section-header',
  '.language-facilities-header', '.language-faq-header',
  '.immersion-section-heading', '.immersion-learning-heading', '.immersion-intro-image',
  '.campus-network-heading', '.campus-life-heading',
  '.student-support-heading', '.accommodation-campus-heading',
  '.program-card', '.trust-card', '.city-destination',
  '.immersion-learning article', '.immersion-location-grid article',
  '.language-location-card', '.language-facility-item',
  '.campus-network-grid article', '.campus-picker-card', '.campus-life-grid figure',
  '.accommodation-campus',
].join(', ')

export default function MotionSystem() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.site-page')
    if (!root || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const targets = [...root.querySelectorAll<HTMLElement>(revealSelectors)]
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px 22% 0px', threshold: 0.01 })

    for (const target of targets) {
      target.classList.add('motion-reveal')
      if (target.matches('.moments-collage, .immersion-intro-image')) target.classList.add('motion-image-reveal')
      const bounds = target.getBoundingClientRect()
      if (bounds.top < window.innerHeight * 0.9) {
        target.classList.add('is-visible')
      } else {
        const peers = target.parentElement?.children
        if (peers && peers.length < 12) {
          target.style.setProperty('--motion-delay', `${Math.min([...peers].indexOf(target), 4) * 65}ms`)
        }
        observer.observe(target)
      }
    }
    root.classList.add('motion-ready')
    const stopEffects = startEffects(root)

    const heroImage = root.querySelector<HTMLElement>('.immersion-hero-image')
    const desktopMotion = window.matchMedia('(min-width: 900px) and (pointer: fine)')
    let frame = 0
    const updateParallax = () => {
      frame = 0
      if (!heroImage || !desktopMotion.matches) return
      const hero = heroImage.closest<HTMLElement>('.immersion-hero')
      if (!hero) return
      const offset = Math.max(0, Math.min(18, -hero.getBoundingClientRect().top * 0.035))
      heroImage.style.setProperty('--motion-parallax', `${offset.toFixed(1)}px`)
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateParallax)
    }
    if (heroImage && desktopMotion.matches) window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      stopEffects()
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
      root.classList.remove('motion-ready')
      for (const target of targets) {
        target.classList.remove('motion-reveal', 'motion-image-reveal', 'is-visible')
        target.style.removeProperty('--motion-delay')
      }
      heroImage?.style.removeProperty('--motion-parallax')
    }
  }, [])
  return null
}
