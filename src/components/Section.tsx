import type { ReactNode } from 'react'

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-16 first:border-t-0 sm:py-20">
      <h2 id={`${id}-title`} className="mb-10 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {children}
    </section>
  )
}
