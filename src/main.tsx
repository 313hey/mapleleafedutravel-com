import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Pages the build rendered to HTML (scripts/prerender.mjs) are picked up as
// they are. Anything else, such as the empty 404 page or a server that answers
// an unknown address with another page's HTML, is rendered from scratch.
const normalise = (path: string) => path.replace(/\/(index\.html)?$/, '') || '/'
if (root.dataset.route && normalise(root.dataset.route) === normalise(window.location.pathname)) {
  hydrateRoot(root, app)
} else {
  root.replaceChildren()
  createRoot(root).render(app)
}
