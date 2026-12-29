import type { Content } from './types'

export const es: Content = {
  meta: {
    title: 'Willmer González | Desarrollador Fullstack JavaScript',
    description:
      'Desarrollador fullstack con 10 años de experiencia en Node.js, NestJS, TypeScript y React. En Bogotá, Colombia, disponible en remoto.',
  },
  skipToContent: 'Saltar al contenido',
  nav: {
    label: 'Secciones',
    experience: 'Experiencia',
    skills: 'Habilidades',
    education: 'Formación',
    contact: 'Contacto',
  },
  otherLocale: { label: 'English', locale: 'en' },
  hero: {
    role: 'Desarrollador Fullstack JavaScript',
    stack: 'Node.js, NestJS, TypeScript y React',
    summary:
      'Desarrollador fullstack con 10 años de experiencia creando aplicaciones web, API REST y procesos de extracción de datos. Actualmente automatizo procesos de negocio en Cenora con web scraping y soluciones basadas en IA.',
    location: 'Bogotá, Colombia. Disponible en remoto.',
    cta: 'Contactar',
    photoAlt: 'Willmer González',
  },
  experience: {
    title: 'Experiencia',
    barLabel: 'Tiempo en cada empresa, de 2016 a hoy',
    now: 'Hoy',
    jobs: [
      {
        id: 'cenora',
        role: 'Desarrollador Web Fullstack',
        company: 'Cenora',
        period: 'dic. 2021 – actualidad',
        points: [
          'Desarrollo soluciones de web scraping en Node.js que automatizan la recopilación y el procesamiento de datos de fuentes externas y sustituyen tareas manuales.',
          'Optimicé y automaticé procesos del área de comunicación, con una reducción significativa de los tiempos de entrega y del trabajo manual.',
          'Investigo y creo prototipos de soluciones basadas en IA para mejorar los flujos de trabajo de distintas áreas de la empresa.',
        ],
      },
      {
        id: 'la-sistemas',
        role: 'Desarrollador Web Fullstack',
        company: 'LA Sistemas Delphi',
        period: 'jun. 2018 – dic. 2021',
        points: [
          'Desarrollé aplicaciones web en Angular para clientes, según sus requisitos.',
          'Diseñé y publiqué librerías de componentes Angular reutilizables que estandarizaron el desarrollo de interfaces en los proyectos de la empresa.',
          'Definí los estándares de programación de servicios REST en Delphi para el equipo de desarrollo.',
          'Modernicé aplicaciones de escritorio heredadas mediante parches y refactorización en Delphi, JavaScript y PL/SQL.',
          'Optimicé consultas y di soporte a bases de datos Oracle, MySQL y SQL Server, mejorando el rendimiento de las aplicaciones.',
        ],
      },
      {
        id: 'lusaxweb',
        role: 'Desarrollador Web',
        company: 'LUSAXWEB',
        period: 'ene. 2016 – may. 2018',
        points: [
          'Diseñé e implementé bases de datos PostgreSQL para proyectos web de clientes.',
          'Desarrollé aplicaciones web en Vue.js conectadas a PostgreSQL.',
        ],
      },
    ],
  },
  skills: {
    title: 'Habilidades',
    groups: [
      {
        name: 'Backend',
        items: ['Node.js', 'NestJS', 'TypeScript', 'JavaScript', 'API REST', 'JWT / Passport', 'Kafka', 'Python'],
      },
      { name: 'Frontend', items: ['React', 'Angular', 'Vue.js', 'HTML5', 'CSS3', 'Pug'] },
      { name: 'Bases de datos', items: ['PostgreSQL', 'MySQL', 'Oracle (PL/SQL)', 'SQL Server'] },
      {
        name: 'Scraping y automatización',
        items: ['Web scraping', 'Extracción de datos', 'Automatización de procesos', 'Soluciones basadas en IA'],
      },
      { name: 'DevOps', items: ['Docker', 'CI/CD (GitHub Actions, GitLab)'] },
      { name: 'Otros', items: ['Delphi'] },
    ],
  },
  education: {
    title: 'Formación e idiomas',
    degree: 'Técnico Superior Universitario en Informática',
    school: 'Instituto Universitario de Administración Industrial (IUTA), Caracas, Venezuela. 2007.',
    languagesTitle: 'Idiomas',
    languages: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'Básico (A1), estudiando actualmente' },
    ],
    learningTitle: 'Aprendiendo ahora',
    learning: 'Kotlin',
  },
  contact: {
    title: 'Contacto',
    intro: 'Déjame tus datos y un mensaje, y me pondré en contacto contigo.',
    name: 'Nombre',
    email: 'Email',
    phone: 'Teléfono',
    phoneHint: 'Incluye el indicativo del país, por ejemplo +57 300 000 0000.',
    message: 'Mensaje',
    optional: 'opcional',
    privacy: 'Tus datos se usan solo para responderte. Se envían mediante Web3Forms, y hCaptcha evita el spam.',
    submit: 'Enviar mensaje',
    sending: 'Enviando…',
    successTitle: 'Mensaje enviado',
    success: 'Gracias por escribir. Te responderé con los datos que dejaste.',
    another: 'Enviar otro mensaje',
    subject: 'Nuevo contacto desde tu web (español)',
    errors: {
      name: 'Escribe tu nombre.',
      email: 'Escribe un email válido, por ejemplo nombre@empresa.com.',
      phone: 'Escribe un teléfono válido o deja el campo vacío.',
      message: 'Escribe un mensaje.',
      captcha: 'Completa la verificación antispam.',
      captchaLoad: 'No se pudo cargar la verificación antispam. Desactiva el bloqueador de contenido o recarga la página.',
      send: 'No se pudo enviar el mensaje. Tu texto sigue aquí: inténtalo de nuevo en unos minutos o escríbeme por LinkedIn.',
    },
  },
}
