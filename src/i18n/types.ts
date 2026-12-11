// Forma común de los textos de cada idioma. es.ts y en.ts deben cumplirla.
// Los marcadores [...] son datos pendientes (ver TODO.md).

export type Locale = 'es' | 'en';

// Secciones de la página tras la cabecera, en orden.
export type SectionKey =
  | 'about'
  | 'project'
  | 'otherProjects'
  | 'tech'
  | 'experience'
  | 'education'
  | 'contact';

// Tecnologías que pueden aparecer como etiqueta. Sus nombres están en common.ts.
export type TechId =
  | 'java'
  | 'spring'
  | 'nodejs'
  | 'express'
  | 'typescript'
  | 'react'
  | 'jsf'
  | 'mariadb'
  | 'jpa'
  | 'docker'
  | 'githubActions'
  | 'jenkins'
  | 'kotlin'
  | 'git'
  | 'svn'
  | 'github'
  | 'gitlab'
  | 'bitbucket'
  | 'playwright'
  | 'jest'
  | 'sonarqube'
  | 'debian'
  | 'linux';

export interface Section {
  /** Ancla en la URL (#id). */
  id: string;
  /** Título h2 de la sección. */
  title: string;
  /** Texto en la barra superior; si falta, la sección no aparece en ella. */
  nav?: string;
}

export interface TitledList {
  title: string;
  items: string[];
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  a11y: {
    skipLink: string;
    mainNav: string;
    languageNav: string;
  };
  header: {
    menu: string;
  };
  language: {
    /** Código visible del idioma actual (ES). */
    current: string;
    /** Código visible del otro idioma (EN). */
    other: string;
    /** Nombre accesible del enlace al otro idioma, escrito en ese idioma. */
    otherLabel: string;
  };
  sections: Record<SectionKey, Section>;
  /** Prefijo de los enlaces al siguiente paso ("Siguiente:"). */
  nextPrefix: string;
  hero: {
    role: string;
    tagline: string;
    photoAlt: string;
    /** Marcador mientras no haya foto. */
    photoPlaceholder: string;
    projectCta: string;
    cvCta: string;
    cvHref: string;
    email: string;
  };
  about: {
    body: string;
    softSkills: { title: string; proof: string }[];
    languagesLabel: string;
    languages: string;
    learningLabel: string;
    learning: string;
  };
  project: {
    subtitle: string;
    summary: string;
    role: string;
    imageAlt: string;
    /** Enlace que abre la captura ampliada. */
    imageCta: string;
    imageClose: string;
    /** Botón del visor: ver a tamaño real. */
    imageActual: string;
    /** Botón del visor: ajustar a la pantalla. */
    imageFit: string;
    tags: TechId[];
    demoCta: string;
    demoHref: string;
    codeCta: string;
    /** Aviso cuando la demo ya está disponible. */
    demoNote: string;
    /** Aviso mientras la demo aún no tiene URL. */
    demoSoon: string;
    detailsToggle: string;
    architecture: {
      title: string;
      diagramLabel: string;
      nodes: {
        browser: string;
        web: string;
        gateway: string;
        auth: string;
        users: string;
        planner: string;
        usersDb: string;
        plannerDb: string;
      };
      caption: string;
    };
    features: TitledList;
    quality: TitledList;
  };
  otherProjects: {
    inProgress: string;
    codeLabel: string;
    items: {
      name: string;
      description: string;
      tags: TechId[];
      /** Sin repositorio, no se muestra el enlace al código. */
      codeHref?: string;
      inProgress: boolean;
    }[];
  };
  tech: {
    categories: { name: string; items: TechId[] }[];
  };
  /** Empresas, la más reciente primero; cada una con su puesto y sus etapas (tipo de contrato). */
  experience: {
    company: string;
    role: string;
    location: string;
    positions: { type: string; period: string }[];
    rolesLabel: string;
    roles: string;
  }[];
  /** Estudios, el más reciente primero (un máster futuro iría arriba). */
  education: {
    /** Nombre de la universidad (para los datos estructurados). */
    institution: string;
    school: string;
    degree: string;
    period: string;
    note: string;
    /** Trabajo de fin de estudios: enlaza a la sección del proyecto. */
    thesis?: { label: string; grade: string };
  }[];
  notFound: {
    title: string;
    message: string;
    homeLink: string;
  };
  footer: {
    updated: string;
    backToTop: string;
  };
}
