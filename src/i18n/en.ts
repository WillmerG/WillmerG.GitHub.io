import type { Content } from './types'

export const en: Content = {
  meta: {
    title: 'Willmer González | Fullstack JavaScript Developer',
    description:
      'Fullstack developer with 10 years of experience in Node.js, NestJS, TypeScript and React. Based in Bogotá, Colombia, open to remote.',
  },
  skipToContent: 'Skip to content',
  nav: {
    label: 'Sections',
    experience: 'Experience',
    skills: 'Skills',
    education: 'Education',
    contact: 'Contact',
  },
  otherLocale: { label: 'Español', locale: 'es' },
  hero: {
    role: 'Fullstack JavaScript Developer',
    stack: 'Node.js, NestJS, TypeScript and React',
    summary:
      'Fullstack developer with 10 years of experience building web applications, REST APIs and data-extraction pipelines. Currently automating business processes at Cenora with web scraping and AI-based solutions.',
    location: 'Bogotá, Colombia. Open to remote.',
    cta: 'Get in touch',
    photoAlt: 'Willmer González',
  },
  experience: {
    title: 'Experience',
    barLabel: 'Time at each company, from 2016 to today',
    now: 'Today',
    jobs: [
      {
        id: 'cenora',
        role: 'Fullstack Web Developer',
        company: 'Cenora',
        period: 'Dec 2021 – Present',
        points: [
          'Build Node.js web scraping solutions that automate the collection and processing of data from external sources, replacing manual data-gathering tasks.',
          'Optimized and automated communication-area processes, significantly reducing turnaround times and manual workload.',
          'Research and prototype AI-based solutions to improve workflows across different company areas.',
        ],
      },
      {
        id: 'la-sistemas',
        role: 'Fullstack Web Developer',
        company: 'LA Sistemas Delphi',
        period: 'Jun 2018 – Dec 2021',
        points: [
          'Developed client-facing web applications in Angular based on customer requirements.',
          'Designed and published reusable Angular component libraries that standardized UI development across company projects.',
          'Defined REST service programming standards in Delphi for the development team.',
          'Modernized legacy desktop applications through patches and refactoring in Delphi, JavaScript and PL/SQL.',
          'Optimized queries and supported Oracle, MySQL and SQL Server databases, improving application performance.',
        ],
      },
      {
        id: 'lusaxweb',
        role: 'Web Developer',
        company: 'LUSAXWEB',
        period: 'Jan 2016 – May 2018',
        points: [
          'Designed and implemented PostgreSQL databases for client web projects.',
          'Developed web applications in Vue.js connected to PostgreSQL back ends.',
        ],
      },
    ],
  },
  skills: {
    title: 'Skills',
    groups: [
      {
        name: 'Backend',
        items: ['Node.js', 'NestJS', 'TypeScript', 'JavaScript', 'REST APIs', 'JWT / Passport', 'Kafka', 'Python'],
      },
      { name: 'Frontend', items: ['React', 'Angular', 'Vue.js', 'HTML5', 'CSS3', 'Pug'] },
      { name: 'Databases', items: ['PostgreSQL', 'MySQL', 'Oracle (PL/SQL)', 'SQL Server'] },
      {
        name: 'Scraping & automation',
        items: ['Web scraping', 'Data extraction', 'Process automation', 'AI-based solutions'],
      },
      { name: 'DevOps', items: ['Docker', 'CI/CD (GitHub Actions, GitLab)'] },
      { name: 'Other', items: ['Delphi'] },
    ],
  },
  education: {
    title: 'Education and languages',
    degree: 'Associate Degree in Computer Science',
    school: 'Instituto Universitario de Administración Industrial (IUTA), Caracas, Venezuela. 2007.',
    languagesTitle: 'Languages',
    languages: [
      { name: 'Spanish', level: 'Native' },
      { name: 'English', level: 'Basic (A1), currently studying' },
    ],
    learningTitle: 'Currently learning',
    learning: 'Kotlin',
  },
  contact: {
    title: 'Contact',
    intro: 'Leave me your details and a message, and I will get back to you.',
    name: 'Name',
    email: 'Email',
    phone: 'Phone',
    phoneHint: 'Include the country code, for example +1 555 010 0000.',
    message: 'Message',
    optional: 'optional',
    privacy: 'Your details are used only to reply to you. They are sent through Web3Forms, and hCaptcha blocks spam.',
    submit: 'Send message',
    sending: 'Sending…',
    successTitle: 'Message sent',
    success: 'Thank you for writing. I will reply using the details you left.',
    another: 'Send another message',
    subject: 'New contact from your website (English)',
    errors: {
      name: 'Enter your name.',
      email: 'Enter a valid email, for example name@company.com.',
      phone: 'Enter a valid phone number, or leave this field empty.',
      message: 'Write a message.',
      captcha: 'Complete the anti-spam check.',
      captchaLoad: 'The anti-spam check could not load. Turn off your content blocker or reload the page.',
      send: 'The message could not be sent. Your text is still here: try again in a few minutes, or write to me on LinkedIn.',
    },
  },
}
