import { useEffect } from 'react'

// Publishes a page's visible FAQ as schema.org FAQPage data for search engines.
// It reads the questions from the rendered <details> elements, so the FAQ text
// only lives in one place.

// A heading-like label that starts a block and is followed by its own text,
// e.g. <li><strong>Resource Reservation</strong><span>Reserve…</span></li>.
const LABEL_TAGS = new Set(['STRONG', 'B', 'H3', 'H4', 'H5', 'H6', 'DT'])

function readableText(element: Element) {
  const parts: string[] = []
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    let text = node.textContent?.trim()
    if (!text) continue
    const parent = node.parentElement
    if (parent && LABEL_TAGS.has(parent.tagName) && !parent.previousSibling && parent.nextElementSibling && !/[.:;!?]$/.test(text)) {
      text += ':'
    }
    parts.push(text)
  }
  return parts.join(' ').replace(/\s+([.,;:!?])/g, '$1').replace(/\s+/g, ' ').trim()
}

export default function FaqSchema({ selector }: { selector: string }) {
  useEffect(() => {
    const entries = Array.from(document.querySelectorAll(`${selector} details`)).flatMap((details) => {
      const summary = details.querySelector('summary')
      const question = summary ? readableText(summary) : ''
      const answer = Array.from(details.children)
        .filter((child) => child !== summary)
        .map(readableText)
        .join(' ')
        .trim()
      return question && answer
        ? [{ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } }]
        : []
    })
    if (!entries.length) return

    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: entries })
    document.head.appendChild(script)
    return () => script.remove()
  }, [selector])

  return null
}
