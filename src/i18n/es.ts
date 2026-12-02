import type { Dictionary } from './types';

// Textos en español (idioma principal).
export const es = {
  meta: {
    title: 'Diego Murias Suárez · Ingeniero informático del software',
    description: 'Construyo aplicaciones web, de la base de datos al despliegue.',
  },
  a11y: {
    skipLink: 'Saltar al contenido',
    mainNav: 'Navegación principal',
    languageNav: 'Idioma',
  },
  header: {
    menu: 'Menú',
  },
  language: {
    current: 'ES',
    other: 'EN',
    otherLabel: 'Read in English',
  },
  sections: {
    about: { id: 'sobre-mi', title: 'Sobre mí', nav: 'Sobre mí' },
    project: { id: 'proyecto', title: 'Proyecto destacado', nav: 'Proyecto' },
    otherProjects: { id: 'otros-proyectos', title: 'Otros proyectos' },
    tech: { id: 'tecnologias', title: 'Tecnologías', nav: 'Tecnologías' },
    experience: { id: 'experiencia', title: 'Experiencia', nav: 'Experiencia' },
    education: { id: 'formacion', title: 'Formación', nav: 'Formación' },
    contact: { id: 'contacto', title: 'Contacto', nav: 'Contacto' },
  },
  nextPrefix: 'Siguiente:',
  hero: {
    role: 'Ingeniero informático del software · Desarrollador full stack',
    tagline: 'Construyo aplicaciones web, de la base de datos al despliegue.',
    photoAlt: 'Foto de Diego Murias Suárez',
    photoPlaceholder: '[foto]',
    projectCta: 'Ver proyecto',
    cvCta: 'Descargar CV',
    cvHref: '/cv/diego-murias-suarez-cv-es.pdf',
    email: 'Correo',
  },
  about: {
    body: '[Texto de «Sobre mí», tres líneas]',
    softSkills: [
      { title: 'Trabajo con cliente', proof: '[prueba concreta]' },
      { title: 'Comunicación', proof: '[prueba concreta]' },
      { title: 'Autonomía', proof: '[prueba concreta]' },
    ],
    languagesLabel: 'Idiomas',
    languages: 'Inglés B2 (certificado de Cambridge)',
    learningLabel: 'Ahora estoy aprendiendo',
    learning: '[...]',
  },
  project: {
    subtitle:
      'Planificación académica para la Escuela de Ingeniería Informática de la Universidad de Oviedo',
    summary:
      'Mi TFG: una aplicación web con microservicios para planificar horarios universitarios. Importa y exporta el formato de texto heredado, sincroniza con Google Calendar y separa a administradores y profesorado con solicitudes de cambio.',
    role: 'Mi rol: análisis, desarrollo y despliegue.',
    imageAlt: '[captura de TeachingPlanner]',
    tags: ['react', 'typescript', 'nodejs', 'mariadb', 'docker', 'githubActions'],
    videoCta: 'Ver el vídeo',
    videoHref: '[URL del vídeo]',
    codeCta: 'Ver el código',
    demoNote: 'Demo alojada en un servidor de la universidad, accesible solo por VPN.',
    detailsToggle: 'Ver detalles',
    architecture: {
      title: 'Arquitectura',
      diagramLabel:
        'Diagrama: el navegador accede a la web, que llama al gateway; el gateway reparte entre los servicios de autenticación, usuarios y planificador, que usan dos bases de datos.',
      nodes: {
        browser: 'Navegador',
        web: 'Web',
        gateway: 'Gateway',
        auth: 'Auth',
        users: 'Usuarios',
        planner: 'Planificador',
        usersDb: 'BD usuarios',
        plannerDb: 'BD planificador',
      },
      caption: 'Microservicios con API Gateway',
    },
    decisions: {
      title: 'Decisiones clave',
      items: [
        'Microservicios antes que monolito',
        'MariaDB antes que MongoDB',
        'SPA con Vite antes que Next.js',
      ],
    },
    quality: {
      title: 'Calidad y despliegue',
      items: [
        'Tests de integración y E2E',
        'CI/CD con GitHub Actions',
        'Docker Compose en 3 entornos',
      ],
    },
  },
  otherProjects: {
    inProgress: 'En curso',
    codeLabel: 'Código',
    items: [
      {
        name: 'Home lab',
        description: 'Servidor doméstico Debian con Docker para aprender redes, seguridad y despliegue.',
        tags: ['debian', 'docker', 'linux'],
        inProgress: true,
      },
      {
        name: '[Proyecto]',
        description: '[Descripción en una línea]',
        tags: [],
        inProgress: false,
      },
    ],
  },
  tech: {
    categories: [
      { name: 'Backend', items: ['java', 'spring', 'nodejs'] },
      { name: 'Frontend', items: ['typescript', 'react', 'jsf'] },
      { name: 'Datos', items: ['mariadb', 'jpa'] },
      { name: 'DevOps', items: ['docker', 'githubActions'] },
      { name: 'Calidad', items: ['playwright', 'jest'] },
    ],
  },
  experience: {
    role: 'Desarrollador Java',
    company: 'Seresco',
    start: 'marzo de 2025',
    current: 'actualidad',
    description:
      'Desarrollo de aplicaciones web para la Xunta de Galicia con Java, Spring y JSF/PrimeFaces.',
    rolesLabel: 'Roles',
    roles: 'desarrollo y despliegue en tres proyectos',
  },
  education: {
    institution: 'Universidad de Oviedo',
    degree: 'Grado en Ingeniería Informática del Software',
    school: 'Universidad de Oviedo · Escuela de Ingeniería Informática',
    years: '2021 – 2026',
  },
  contact: {
    cvCta: 'Descargar CV',
  },
  notFound: {
    title: 'Página no encontrada',
    message: 'Esta dirección no existe o ha cambiado.',
    homeLink: 'Ir a la página principal',
  },
  footer: {
    updated: 'Actualizado en',
    backToTop: 'Volver arriba',
  },
} satisfies Dictionary;
