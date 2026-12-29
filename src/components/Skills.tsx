import type { Content } from '../i18n'
import { Section } from './Section'

export function Skills({ t }: { t: Content['skills'] }) {
  return (
    <Section id="skills" title={t.title}>
      <dl className="grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {t.groups.map((group) => (
          <div key={group.name}>
            <dt className="text-lg font-bold text-accent">{group.name}</dt>
            <dd className="mt-2">
              <ul className="gap-x-6 leading-relaxed max-sm:columns-2">
                {group.items.map((item) => (
                  <li key={item} className="mb-1 break-inside-avoid">{item}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
