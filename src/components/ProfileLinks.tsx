import { GITHUB_URL, LINKEDIN_URL } from '../config'

const links = [
  { label: 'GitHub', href: GITHUB_URL },
  { label: 'LinkedIn', href: LINKEDIN_URL },
]

export function ProfileLinks() {
  return links.map(({ label, href }) => (
    <a
      key={label}
      href={href}
      target="_blank"
      rel="me noopener noreferrer"
      className="inline-flex min-h-11 items-center underline decoration-1 underline-offset-4 hover:decoration-2"
    >
      {label}
    </a>
  ))
}
