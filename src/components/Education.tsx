import type { Content } from '../i18n'
import { Section } from './Section'

export function Education({ t }: { t: Content['education'] }) {
  return (
    <Section id="education" title={t.title}>
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h3 className="text-xl font-bold text-balance">{t.degree}</h3>
          <p className="mt-2 max-w-[45ch] leading-relaxed text-muted">{t.school}</p>
        </div>
        <div className="space-y-8">
          <div>
            <h3 className="text-xl font-bold">{t.languagesTitle}</h3>
            <dl className="mt-2 space-y-1 leading-relaxed">
              {t.languages.map(({ name, level }) => (
                <div key={name} className="flex gap-3">
                  <dt className="w-20 shrink-0">{name}</dt>
                  <dd className="text-muted">{level}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="text-xl font-bold">{t.learningTitle}</h3>
            <p className="mt-2">{t.learning}</p>
          </div>
        </div>
      </div>
    </Section>
  )
}
