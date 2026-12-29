export type Locale = 'es' | 'en'

export interface Job {
  id: 'cenora' | 'la-sistemas' | 'lusaxweb'
  role: string
  company: string
  period: string
  points: string[]
}

export interface Content {
  meta: { title: string; description: string }
  skipToContent: string
  nav: { label: string; experience: string; skills: string; education: string; contact: string }
  /** Enlace a la otra versión, escrito en el idioma de destino. */
  otherLocale: { label: string; locale: Locale }
  hero: { role: string; stack: string; summary: string; location: string; cta: string; photoAlt: string }
  experience: { title: string; barLabel: string; now: string; jobs: Job[] }
  skills: { title: string; groups: { name: string; items: string[] }[] }
  education: {
    title: string
    degree: string
    school: string
    languagesTitle: string
    languages: { name: string; level: string }[]
    learningTitle: string
    learning: string
  }
  contact: {
    title: string
    intro: string
    name: string
    email: string
    phone: string
    phoneHint: string
    message: string
    optional: string
    privacy: string
    submit: string
    sending: string
    successTitle: string
    success: string
    another: string
    subject: string
    errors: {
      name: string
      email: string
      phone: string
      message: string
      captcha: string
      captchaLoad: string
      send: string
    }
  }
}
