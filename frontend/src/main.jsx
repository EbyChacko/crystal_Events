import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import App from './App.jsx'

// Pre-rendered pages (see scripts/prerender.mjs) ship their SEO tags in <head>
// for crawlers. React re-creates the same tags from each page's <Helmet>, so
// drop the static copies first to avoid duplicates.
document.querySelectorAll('head [data-prerendered]').forEach((el) => el.remove())

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>,
)
