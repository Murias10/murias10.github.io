import type { Dictionary } from './types';

// Textos en español (idioma principal).
export const es = {
  meta: {
    title: 'Diego Murias Suárez · Ingeniero informático del software',
    description: 'Convierto problemas reales en software, del análisis al despliegue.',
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
    project: { id: 'proyecto', title: 'Proyecto destacado', nav: 'Proyectos' },
    otherProjects: { id: 'otros-proyectos', title: 'Otros proyectos' },
    tech: { id: 'tecnologias', title: 'Tecnologías', nav: 'Tecnologías' },
    experience: { id: 'experiencia', title: 'Experiencia', nav: 'Experiencia' },
    education: { id: 'formacion', title: 'Formación', nav: 'Formación' },
    contact: { id: 'contacto', title: 'Contacto', nav: 'Contacto' },
  },
  nextPrefix: 'Siguiente:',
  hero: {
    role: 'Ingeniero informático del software · Desarrollador Full Stack',
    tagline: 'Convierto problemas reales en software, del análisis al despliegue.',
    photoAlt: 'Foto de Diego Murias Suárez',
    photoPlaceholder: '[foto]',
    projectCta: 'Ver proyecto',
    cvCta: 'Descargar CV',
    cvHref: '/cv/diego-murias-suarez-cv-es.pdf',
    email: 'Correo',
  },
  about: {
    body: 'Ingeniero informático del software por la Universidad de Oviedo y desarrollador Java en Seresco desde marzo de 2025. Parto del análisis del problema y llevo la solución hasta producción, como hice en mi TFG, TeachingPlanner: lo analicé, lo desarrollé y lo desplegué para la propia Escuela.',
    softSkills: [
      {
        title: 'Trabajo con cliente',
        proof:
          'Mi TFG fue un encargo real de la Escuela, trabajado con el director y el jefe de estudios, mis tutores. Sustituí el flujo de correos a jefatura por solicitudes dentro de la aplicación.',
      },
      {
        title: 'Comunicación y equipo',
        proof:
          'En Seresco trabajo dentro de un equipo y me coordino con mis compañeros. Defendí el TFG en inglés, de forma presencial, en la Universidad de Oviedo.',
      },
      {
        title: 'Autonomía',
        proof:
          'Planifiqué y llevé el TFG de principio a fin por mi cuenta. Mis tutores lo revisaban en reuniones puntuales y aportaban requisitos.',
      },
    ],
    languagesLabel: 'Idiomas',
    languages: 'Inglés B2 (certificado de Cambridge)',
    learningLabel: 'Ahora estoy aprendiendo',
    learning: 'Sistemas, redes y hardware con mi home lab. Nuevas tecnologías, para saber cuál elegir según el proyecto.',
  },
  project: {
    subtitle:
      'Planificación académica para la Escuela de Ingeniería Informática de la Universidad de Oviedo',
    summary:
      'Mi TFG, encargado por la propia Escuela: una aplicación web con microservicios para planificar horarios universitarios, que sustituye a su sistema heredado basado en la edición manual de ficheros de texto.',
    role: 'Mi rol: análisis, diseño, desarrollo y despliegue.',
    imageAlt: 'Calendario semanal de TeachingPlanner con los horarios de un semestre',
    imageCta: 'Ampliar captura',
    imageClose: 'Cerrar',
    imageZoomIn: 'Acercar',
    imageZoomOut: 'Alejar',
    tags: ['react', 'typescript', 'nodejs', 'express', 'mariadb', 'docker', 'githubActions', 'sonarqube'],
    demoCta: 'Ver la demo',
    demoHref: '[URL de la demo]',
    codeCta: 'Ver el código',
    demoNote: 'Demo alojada en un servidor de la Universidad de Oviedo.',
    demoSoon: 'La demo estará disponible próximamente, alojada en un servidor de la Universidad de Oviedo.',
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
    features: {
      title: 'Funcionalidades',
      items: [
        'Detección de conflictos de horarios en tiempo real',
        'Solicitudes de cambio del profesorado, en lugar de correos',
        'Importación y exportación del formato heredado',
        'Sincronización con Google Calendar',
        'Consulta pública de horarios, sin iniciar sesión',
      ],
    },
    quality: {
      title: 'Calidad y despliegue',
      items: [
        'Tests de integración y E2E',
        'Análisis de calidad con SonarQube',
        'CI/CD con GitHub Actions',
        'Docker Compose en 3 entornos',
        'Red privada tras VPN: despliegue con un runner self-hosted en la máquina virtual',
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
    ],
  },
  tech: {
    categories: [
      { name: 'Backend', items: ['java', 'spring', 'nodejs', 'express'] },
      { name: 'Frontend', items: ['typescript', 'react', 'jsf'] },
      { name: 'Móvil', items: ['kotlin'] },
      { name: 'Datos', items: ['mariadb', 'jpa'] },
      { name: 'DevOps', items: ['docker', 'githubActions', 'jenkins'] },
      { name: 'Calidad', items: ['playwright', 'jest', 'sonarqube'] },
      { name: 'Control de versiones', items: ['git', 'svn', 'github', 'gitlab', 'bitbucket'] },
      { name: 'Sistemas', items: ['linux', 'debian'] },
    ],
  },
  experience: [
    {
      company: 'Seresco',
      role: 'Desarrollador web',
      location: 'Oviedo, Principado de Asturias, España · Híbrido',
      positions: [
        { type: 'Jornada completa', period: 'sept. de 2025 – actualidad' },
        { type: 'Contrato de formación', period: 'mar. de 2025 – jul. de 2025' },
      ],
      rolesLabel: 'Funciones',
      roles:
        'desarrollo y despliegue de aplicaciones web para la Xunta de Galicia con Java, Spring y JSF/PrimeFaces, en tres proyectos.',
    },
  ],
  education: [
    {
      institution: 'Universidad de Oviedo',
      school: 'Universidad de Oviedo · Escuela de Ingeniería Informática',
      degree: 'Grado en Ingeniería Informática del Software',
      period: '2021 – 2026',
      note: 'Titulación cursada en inglés',
      thesis: { label: 'TFG', grade: '9' },
    },
  ],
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
