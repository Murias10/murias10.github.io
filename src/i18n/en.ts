import type { Dictionary } from './types';

// Textos en inglés, traducidos desde es.ts.
// PENDIENTE DE REVISIÓN: traducción sin revisar por Diego.
export const en = {
  meta: {
    title: 'Diego Murias Suárez · Software Engineer',
    description: 'I turn real problems into software, from analysis to deployment.',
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
    project: { id: 'project', title: 'Featured project', nav: 'Projects' },
    otherProjects: { id: 'other-projects', title: 'Other projects' },
    tech: { id: 'technologies', title: 'Technologies', nav: 'Technologies' },
    experience: { id: 'experience', title: 'Experience', nav: 'Experience' },
    education: { id: 'education', title: 'Education', nav: 'Education' },
    contact: { id: 'contact', title: 'Contact', nav: 'Contact' },
  },
  nextPrefix: 'Next:',
  hero: {
    role: 'Software Engineer · Full Stack Developer',
    tagline: 'I turn real problems into software, from analysis to deployment.',
    photoAlt: 'Photo of Diego Murias Suárez',
    photoPlaceholder: '[photo]',
    projectCta: 'View project',
    cvCta: 'Download CV',
    cvHref: '/cv/diego-murias-suarez-cv-en.pdf',
    email: 'Email',
  },
  about: {
    body: 'Software engineer from the University of Oviedo and Java developer at Seresco since March 2025. I start from analysing the problem and take the solution all the way to production, as I did in my thesis project, TeachingPlanner: I analysed it, built it and deployed it for the School itself.',
    softSkills: [
      {
        title: 'Client-facing work',
        proof:
          'My thesis was a real commission from the School, developed with its director and head of studies, my supervisors. I replaced the email flow to the head of studies with in-app requests.',
      },
      {
        title: 'Team & communication',
        proof:
          'At Seresco I work within a team and coordinate with my colleagues. I defended my thesis in English, in person, at the University of Oviedo.',
      },
      {
        title: 'Autonomy',
        proof:
          'I planned and carried out my thesis from start to finish on my own. My supervisors reviewed it in occasional meetings and added requirements.',
      },
    ],
    languagesLabel: 'Languages',
    languages: 'English B2 (Cambridge certificate)',
    learningLabel: 'Currently learning',
    learning: 'Systems, networking and hardware with my home lab. New technologies, to know which one to choose for each project.',
  },
  project: {
    subtitle: 'Academic scheduling for the School of Computer Engineering at the University of Oviedo',
    summary:
      'My thesis, commissioned by the School itself: a microservices web app for planning university timetables, which replaces its legacy system based on manually editing plain-text files.',
    role: 'My role: analysis, design, development and deployment.',
    imageAlt: 'TeachingPlanner weekly calendar showing the timetable of a semester',
    imageCta: 'Enlarge screenshot',
    imageClose: 'Close',
    imageZoomIn: 'Zoom in',
    imageZoomOut: 'Zoom out',
    tags: ['react', 'typescript', 'nodejs', 'express', 'mariadb', 'docker', 'githubActions', 'sonarqube'],
    demoCta: 'View the demo',
    demoHref: '[demo URL]',
    codeCta: 'View the code',
    demoNote: 'Demo hosted on a University of Oviedo server.',
    demoSoon: 'The demo will be available soon, hosted on a University of Oviedo server.',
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
    features: {
      title: 'Features',
      items: [
        'Real-time detection of timetable conflicts',
        'Change requests from teaching staff, instead of emails',
        'Import and export of the legacy format',
        'Google Calendar synchronisation',
        'Public timetable access, no login required',
      ],
    },
    quality: {
      title: 'Quality and deployment',
      items: [
        'Integration and E2E tests',
        'Quality analysis with SonarQube',
        'CI/CD with GitHub Actions',
        'Docker Compose across 3 environments',
        'Private network behind a VPN: deployed through a self-hosted runner on the virtual machine',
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
    ],
  },
  tech: {
    categories: [
      { name: 'Backend', items: ['java', 'spring', 'nodejs', 'express'] },
      { name: 'Frontend', items: ['typescript', 'react', 'jsf'] },
      { name: 'Mobile', items: ['kotlin'] },
      { name: 'Data', items: ['mariadb', 'jpa'] },
      { name: 'DevOps', items: ['docker', 'githubActions', 'jenkins'] },
      { name: 'Quality', items: ['playwright', 'jest', 'sonarqube'] },
      { name: 'Version control', items: ['git', 'svn', 'github', 'gitlab', 'bitbucket'] },
      { name: 'Systems', items: ['linux', 'debian'] },
    ],
  },
  experience: [
    {
      company: 'Seresco',
      role: 'Web Developer',
      location: 'Oviedo, Principality of Asturias, Spain · Hybrid',
      positions: [
        { type: 'Full-time', period: 'Sep 2025 – Present' },
        { type: 'Apprenticeship', period: 'Mar 2025 – Jul 2025' },
      ],
      rolesLabel: 'Responsibilities',
      roles:
        'development and deployment of web applications for the Xunta de Galicia (Galician regional government) with Java, Spring and JSF/PrimeFaces, across three projects.',
    },
  ],
  education: [
    {
      institution: 'University of Oviedo',
      school: 'University of Oviedo · School of Computer Engineering',
      degree: 'Bachelor’s Degree in Software Engineering',
      period: '2021 – 2026',
      note: 'Degree taught in English',
      thesis: { label: 'Final project', grade: '9/10' },
    },
  ],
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
