import type { Dictionary } from './types';

// Textos en inglés, traducidos desde es.ts.
// PENDIENTE DE REVISIÓN: traducción sin revisar por Diego.
export const en = {
  meta: {
    title: 'Diego Murias Suárez · Software Engineer',
    description: 'I build web applications, from the database to deployment.',
  },
  a11y: {
    skipLink: 'Skip to content',
    mainNav: 'Main navigation',
    languageNav: 'Language',
  },
  header: {
    menu: 'Menu',
  },
  language: {
    current: 'EN',
    other: 'ES',
    otherLabel: 'Leer en español',
  },
  sections: {
    about: { id: 'about', title: 'About me', nav: 'About' },
    project: { id: 'project', title: 'Featured project', nav: 'Project' },
    otherProjects: { id: 'other-projects', title: 'Other projects' },
    tech: { id: 'technologies', title: 'Technologies', nav: 'Technologies' },
    experience: { id: 'experience', title: 'Experience', nav: 'Experience' },
    education: { id: 'education', title: 'Education', nav: 'Education' },
    contact: { id: 'contact', title: 'Contact', nav: 'Contact' },
  },
  nextPrefix: 'Next:',
  hero: {
    role: 'Software Engineer · Full Stack Developer',
    tagline: 'I build web applications, from the database to deployment.',
    photoAlt: 'Photo of Diego Murias Suárez',
    photoPlaceholder: '[photo]',
    projectCta: 'View project',
    cvCta: 'Download CV',
    cvHref: '/cv/diego-murias-suarez-cv-en.pdf',
    email: 'Email',
  },
  about: {
    body: '[“About me” text, three lines]',
    softSkills: [
      { title: 'Client-facing work', proof: '[concrete evidence]' },
      { title: 'Communication', proof: '[concrete evidence]' },
      { title: 'Autonomy', proof: '[concrete evidence]' },
    ],
    languagesLabel: 'Languages',
    languages: 'English B2 (Cambridge certificate)',
    learningLabel: 'Currently learning',
    learning: '[...]',
  },
  project: {
    subtitle: 'Academic scheduling for the School of Computer Engineering at the University of Oviedo',
    summary:
      'My final degree project: a microservices web app for planning university timetables. It imports and exports the legacy text format, synchronises with Google Calendar, and separates administrators from teaching staff through change requests.',
    role: 'My role: analysis, development and deployment.',
    imageAlt: '[TeachingPlanner screenshot]',
    tags: ['react', 'typescript', 'nodejs', 'mariadb', 'docker', 'githubActions'],
    videoCta: 'Watch the video',
    videoHref: '[video URL]',
    codeCta: 'View the code',
    demoNote: 'Demo hosted on a university server, reachable only through the university VPN.',
    detailsToggle: 'View details',
    architecture: {
      title: 'Architecture',
      diagramLabel:
        'Diagram: the browser loads the web app, which calls the gateway; the gateway routes to the auth, users and planner services, which use two databases.',
      nodes: {
        browser: 'Browser',
        web: 'Web',
        gateway: 'Gateway',
        auth: 'Auth',
        users: 'Users',
        planner: 'Planner',
        usersDb: 'Users DB',
        plannerDb: 'Planner DB',
      },
      caption: 'Microservices with an API Gateway',
    },
    decisions: {
      title: 'Key decisions',
      items: [
        'Microservices over a monolith',
        'MariaDB over MongoDB',
        'Vite SPA over Next.js',
      ],
    },
    quality: {
      title: 'Quality and deployment',
      items: [
        'Integration and E2E tests',
        'CI/CD with GitHub Actions',
        'Docker Compose across 3 environments',
      ],
    },
  },
  otherProjects: {
    inProgress: 'In progress',
    codeLabel: 'Code',
    items: [
      {
        name: 'Home lab',
        description: 'Debian home server with Docker for learning networking, security and deployment.',
        tags: ['debian', 'docker', 'linux'],
        inProgress: true,
      },
      {
        name: '[Project]',
        description: '[One-line description]',
        tags: [],
        inProgress: false,
      },
    ],
  },
  tech: {
    categories: [
      { name: 'Backend', items: ['java', 'spring', 'nodejs'] },
      { name: 'Frontend', items: ['typescript', 'react', 'jsf'] },
      { name: 'Data', items: ['mariadb', 'jpa'] },
      { name: 'DevOps', items: ['docker', 'githubActions'] },
      { name: 'Quality', items: ['playwright', 'jest'] },
    ],
  },
  experience: {
    role: 'Java Developer',
    company: 'Seresco',
    start: 'March 2025',
    current: 'present',
    description:
      'Building web applications for the Xunta de Galicia (Galician regional government) with Java, Spring and JSF/PrimeFaces.',
    rolesLabel: 'Roles',
    roles: 'development and deployment across three projects',
  },
  education: {
    institution: 'University of Oviedo',
    degree: 'Bachelor’s Degree in Software Engineering',
    school: 'University of Oviedo · School of Computer Engineering',
    years: '2021 – 2026',
  },
  contact: {
    cvCta: 'Download CV',
  },
  notFound: {
    title: 'Page not found',
    message: 'This address does not exist or has changed.',
    homeLink: 'Go to the home page',
  },
  footer: {
    updated: 'Updated',
    backToTop: 'Back to top',
  },
} satisfies Dictionary;
