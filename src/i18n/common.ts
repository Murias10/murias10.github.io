import type { TechId } from './types';

// Textos y enlaces que no cambian con el idioma.
export const common = {
  name: 'Diego Murias Suárez',
  monogram: 'DMS',
  links: {
    github: { label: 'GitHub', href: 'https://github.com/murias10' },
    linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/diego-murias-su%C3%A1rez-48b339370/' },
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
    express: 'Express',
    typescript: 'TypeScript',
    react: 'React',
    jsf: 'JSF / PrimeFaces',
    mariadb: 'MariaDB',
    jpa: 'JPA',
    docker: 'Docker',
    githubActions: 'GitHub Actions',
    jenkins: 'Jenkins',
    kotlin: 'Kotlin',
    git: 'Git',
    svn: 'SVN',
    github: 'GitHub',
    gitlab: 'GitLab',
    bitbucket: 'Bitbucket',
    playwright: 'Playwright',
    jest: 'Jest',
    sonarqube: 'SonarQube',
    debian: 'Debian',
    linux: 'Linux',
  } satisfies Record<TechId, string>,
} as const;
