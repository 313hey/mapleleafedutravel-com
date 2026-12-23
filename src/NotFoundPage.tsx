import { useEffect } from 'react'
import './NotFoundPage.css'

const links = [
  { href: '/programs/school-immersion/', label: 'School Immersion Program' },
  { href: '/programs/travel-to-china/', label: 'Travel to China Program' },
  { href: '/programs/chinese-language/', label: 'Chinese Language Programs' },
  { href: '/services/accommodation/', label: 'Accommodation' },
  { href: '/past-programs/', label: 'Past Programs' },
]

export default function NotFoundPage() {
  useEffect(() => {
    document.title = 'Page Not Found | Maple Leaf Edu-Travel'
    const robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex'
    document.head.append(robots)
    return () => robots.remove()
  }, [])

  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <p className="not-found-code">404</p>
      <h1 id="not-found-title">We can’t find that page</h1>
      <p className="not-found-lede">The link may be out of date, or the address may have a typo. These pages may help:</p>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>
              {link.label} <span aria-hidden="true">→</span>
            </a>
          </li>
        ))}
      </ul>
      <a className="button-primary" href="/">Back to Home</a>
    </section>
  )
}
