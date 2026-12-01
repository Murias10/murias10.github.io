import type { TechId } from './types';

// Textos y enlaces que no cambian con el idioma.
export const common = {
  name: 'Diego Murias Suárez',
  brand: 'Diego Murias',
  links: {
    github: { label: 'GitHub', href: 'https://github.com/murias10' },
    linkedin: { label: 'LinkedIn', href: '[URL de LinkedIn]' },
    email: 'murias101010@gmail.com',
  },
  project: {
    name: 'TeachingPlanner',
    codeHref: 'https://github.com/murias10/teachingplanner',
  },
  tech: {
    java: 'Java',
    spring: 'Spring',
    nodejs: 'Node.js',
    typescript: 'TypeScript',
    react: 'React',
    jsf: 'JSF / PrimeFaces',
    mariadb: 'MariaDB',
    jpa: 'JPA',
    docker: 'Docker',
    githubActions: 'GitHub Actions',
    playwright: 'Playwright',
    jest: 'Jest',
    debian: 'Debian',
    linux: 'Linux',
  } satisfies Record<TechId, string>,
} as const;
