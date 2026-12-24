import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'

// Used by scripts/prerender.mjs to write each page's content into its HTML,
// so search engines and AI tools can read it without running the app.
export function render(path: string) {
  return renderToString(
    <StrictMode>
      <App path={path} />
    </StrictMode>,
  )
}

export { faqPageData } from './faqData'
