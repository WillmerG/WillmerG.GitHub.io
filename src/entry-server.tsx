import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './App'
import { content, localePath, type Locale } from './i18n'

export { SITE_URL, GITHUB_URL, LINKEDIN_URL, WEB3FORMS_KEY } from './config'
export { content, localePath }

export const render = (locale: Locale) =>
  renderToString(
    <StrictMode>
      <App locale={locale} />
    </StrictMode>,
  )
