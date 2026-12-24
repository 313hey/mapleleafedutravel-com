import { useEffect } from 'react'
import { faqPageData } from './faqData'

// Publishes a page's visible FAQ as schema.org FAQPage data for search engines.
// It reads the questions from the rendered <details> elements, so the FAQ text
// only lives in one place. The build writes the same data into each page's
// HTML (scripts/prerender.mjs); in the browser this only fills in when missing.

export default function FaqSchema({ selector }: { selector: string }) {
  useEffect(() => {
    if (document.querySelector('script[data-faq-schema]')) return
    const data = faqPageData(document, selector)
    if (!data) return

    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.dataset.faqSchema = ''
    script.textContent = JSON.stringify(data)
    document.head.appendChild(script)
    return () => script.remove()
  }, [selector])

  return null
}
