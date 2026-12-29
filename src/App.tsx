import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Hero } from './components/Hero'
import { Skills } from './components/Skills'
import { content, type Locale } from './i18n'

export function App({ locale }: { locale: Locale }) {
  const t = content[locale]
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:m-3 focus:rounded-md focus:bg-page focus:px-4 focus:py-2 focus:text-ink"
      >
        {t.skipToContent}
      </a>
      <Hero t={t} />
      <main id="contenido" tabIndex={-1} className="shell outline-none">
        <Experience t={t.experience} />
        <Skills t={t.skills} />
        <Education t={t.education} />
        <Contact t={t.contact} locale={locale} />
      </main>
    </>
  )
}
