import { localePath, type Content } from '../i18n'
import { ProfileLinks } from './ProfileLinks'

export function Hero({ t }: { t: Content }) {
  const { nav, hero, otherLocale } = t
  const sections = [
    { href: '#experience', label: nav.experience },
    { href: '#skills', label: nav.skills },
    { href: '#education', label: nav.education },
    { href: '#contact', label: nav.contact },
  ]
  return (
    <header className="bg-hero text-hero-ink">
      <div className="shell">
        <div className="flex items-center justify-between gap-6 py-3">
          <nav aria-label={nav.label} className="hidden sm:block">
            <ul className="flex gap-6">
              {sections.map(({ href, label }) => (
                <li key={href}>
                  <a href={href} className="inline-flex min-h-11 items-center text-hero-muted hover:text-hero-ink">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={localePath[otherLocale.locale]}
            hrefLang={otherLocale.locale}
            lang={otherLocale.locale}
            className="ml-auto inline-flex min-h-11 items-center font-semibold text-hero-accent underline-offset-4 hover:underline"
          >
            {otherLocale.label}
          </a>
        </div>

        <div className="grid gap-8 pt-8 pb-16 sm:pt-14 sm:pb-24 md:grid-cols-[1fr_auto] md:gap-14">
          <img
            src="/perfil.jpg"
            alt={hero.photoAlt}
            width={144}
            height={144}
            className="size-24 rounded-2xl sm:size-36 md:order-last md:mt-2"
          />
          <div>
            <h1 className="text-5xl leading-none font-extrabold tracking-tight text-balance sm:text-7xl">
              Willmer González
            </h1>
            <p className="mt-6 text-xl font-semibold text-balance sm:text-2xl">
              {hero.role}
              <span className="block text-hero-accent">{hero.stack}</span>
            </p>
            <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-pretty text-hero-muted">{hero.summary}</p>
            <p className="mt-3 text-lg text-hero-muted">{hero.location}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 font-semibold">
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center rounded-lg bg-hero-accent px-6 text-hero hover:bg-hero-ink"
              >
                {hero.cta}
              </a>
              <ProfileLinks />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
