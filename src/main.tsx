import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import { localeFromPath } from './i18n'
import './index.css'

const root = document.getElementById('root')!
const locale = localeFromPath(location.pathname)
const app = (
  <StrictMode>
    <App locale={locale} />
  </StrictMode>
)

// En desarrollo la página llega vacía; en producción llega pregenerada.
if (root.firstElementChild) {
  hydrateRoot(root, app)
} else {
  document.documentElement.lang = locale
  createRoot(root).render(app)
}
