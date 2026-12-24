// Builds schema.org FAQPage data from the <details> elements of a rendered FAQ.
// Shared by FaqSchema (in the browser) and scripts/prerender.mjs (at build time).

// A heading-like label that starts a block and is followed by its own text,
// e.g. <li><strong>Resource Reservation</strong><span>Reserve…</span></li>.
const LABEL_TAGS = new Set(['STRONG', 'B', 'H3', 'H4', 'H5', 'H6', 'DT'])
const TEXT_NODE = 3
const ELEMENT_NODE = 1

function collectText(node: Node, parts: string[]) {
  for (const child of Array.from(node.childNodes)) {
    if (child.nodeType === TEXT_NODE) {
      let text = child.textContent?.trim()
      if (!text) continue
      const parent = child.parentNode as Element | null
      if (parent && LABEL_TAGS.has(parent.tagName) && !parent.previousSibling && parent.nextElementSibling && !/[.:;!?]$/.test(text)) {
        text += ':'
      }
      parts.push(text)
    } else if (child.nodeType === ELEMENT_NODE) {
      collectText(child, parts)
    }
  }
}

function readableText(element: Element) {
  const parts: string[] = []
  collectText(element, parts)
  return parts.join(' ').replace(/\s+([.,;:!?])/g, '$1').replace(/\s+/g, ' ').trim()
}

export function faqPageData(root: ParentNode, selector: string) {
  const entries = Array.from(root.querySelectorAll(`${selector} details`)).flatMap((details) => {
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
  return entries.length ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: entries } : null
}
