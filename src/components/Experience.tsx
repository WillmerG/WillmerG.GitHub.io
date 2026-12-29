import type { Content, Job } from '../i18n/types'
import { Section } from './Section'

// Barra de trayectoria, de lo más antiguo a lo más reciente. El ancho es proporcional a los meses:
// LUSAXWEB 29, LA Sistemas 42 y Cenora 60 (hasta diciembre de 2026).
const segments: { id: Job['id']; from: string; grow: string; color: string }[] = [
  { id: 'lusaxweb', from: '2016', grow: 'grow-[29]', color: 'bg-accent/35' },
  { id: 'la-sistemas', from: '2018', grow: 'grow-[42]', color: 'bg-accent/60' },
  { id: 'cenora', from: '2021', grow: 'grow-[60]', color: 'bg-accent' },
]

export function Experience({ t }: { t: Content['experience'] }) {
  return (
    <Section id="experience" title={t.title}>
      <div className="mb-14" role="group" aria-label={t.barLabel}>
        <div className="flex gap-1">
          {segments.map(({ id, from, grow, color }, i) => {
            const job = t.jobs.find((j) => j.id === id)!
            const last = i === segments.length - 1
            return (
              <a key={id} href={`#${id}`} className={`group min-w-0 basis-0 rounded-sm ${grow}`}>
                <span
                  className={`block h-3 transition-[height,margin] group-hover:-mt-1 group-hover:h-4 motion-reduce:transition-none ${
                    i === 0 ? 'rounded-l-full' : ''
                  } ${last ? 'rounded-r-full' : ''} ${color}`}
                />
                <span className="mt-3 flex justify-between text-sm text-muted tabular-nums">
                  <span>{from}</span>
                  {last && <span>{t.now}</span>}
                </span>
                <span className="font-semibold group-hover:underline max-sm:sr-only">
                  {job.company}
                </span>
              </a>
            )
          })}
        </div>
      </div>

      <ol className="space-y-14">
        {t.jobs.map((job) => (
          <li key={job.id} id={job.id} className="grid gap-x-10 gap-y-3 md:grid-cols-[13rem_1fr]">
            <p className="text-muted md:pt-1">{job.period}</p>
            <div>
              <h3 className="text-xl font-bold sm:text-2xl">{job.company}</h3>
              <p className="mt-1 text-lg text-accent">{job.role}</p>
              <ul className="mt-4 max-w-[65ch] list-disc space-y-2.5 pl-5 leading-relaxed marker:text-control">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
