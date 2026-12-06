import {
  siBitbucket,
  siDebian,
  siDocker,
  siExpress,
  siGit,
  siGithub,
  siGithubactions,
  siGitlab,
  siJenkins,
  siJest,
  siKotlin,
  siLinux,
  siMariadb,
  siNodedotjs,
  siPrimefaces,
  siReact,
  siSonarqubeserver,
  siSpring,
  siSubversion,
  siTypescript,
} from 'simple-icons';
import type { TechId } from '../i18n';

// Trazado SVG de un icono monocromo (se pinta con currentColor).
interface IconData {
  viewBox: string;
  path: string;
}

const simple = (icon: { path: string }): IconData => ({ viewBox: '0 0 24 24', path: icon.path });

export const icons = {
  github: simple(siGithub),
  // LinkedIn no está en Simple Icons. Trazado de Bootstrap Icons (MIT).
  linkedin: {
    viewBox: '0 0 16 16',
    path: 'M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z',
  },
  // Sobre de correo, trazado propio.
  email: {
    viewBox: '0 0 16 16',
    path: 'M0 2v12h16V2H0Zm14.2 2L8 8.7 1.8 4h12.4ZM1.5 12.5V5.3L8 10.2l6.5-4.9v7.2h-13Z',
  },
  // Java no está en Simple Icons. Trazado de Devicon (MIT), sin su color.
  java: {
    viewBox: '0 0 128 128',
    path: 'M47.617 98.12c-19.192 5.362 11.677 16.439 36.115 5.969-4.003-1.556-6.874-3.351-6.874-3.351-10.897 2.06-15.952 2.222-25.844 1.092-8.164-.935-3.397-3.71-3.397-3.71zm33.189-10.46c-14.444 2.779-22.787 2.69-33.354 1.6-8.171-.845-2.822-4.805-2.822-4.805-21.137 7.016 11.767 14.977 41.309 6.336-3.14-1.106-5.133-3.131-5.133-3.131zm11.319-60.575c.001 0-42.731 10.669-22.323 34.187 6.024 6.935-1.58 13.17-1.58 13.17s15.289-7.891 8.269-17.777c-6.559-9.215-11.587-13.793 15.634-29.58zm9.998 81.144s3.529 2.91-3.888 5.159c-14.102 4.272-58.706 5.56-71.095.171-4.45-1.938 3.899-4.625 6.526-5.192 2.739-.593 4.303-.485 4.303-.485-4.952-3.487-32.013 6.85-13.742 9.815 49.821 8.076 90.817-3.637 77.896-9.468zM85 77.896c2.395-1.634 5.703-3.053 5.703-3.053s-9.424 1.685-18.813 2.474c-11.494.964-23.823 1.154-30.012.326-14.652-1.959 8.033-7.348 8.033-7.348s-8.812-.596-19.644 4.644C17.455 81.134 61.958 83.958 85 77.896zm5.609 15.145c-.108.29-.468.616-.468.616 31.273-8.221 19.775-28.979 4.822-23.725-1.312.464-2 1.543-2 1.543s.829-.334 2.678-.72c7.559-1.575 18.389 10.119-5.032 22.286zM64.181 70.069c-4.614-10.429-20.26-19.553.007-35.559C89.459 14.563 76.492 1.587 76.492 1.587c5.23 20.608-18.451 26.833-26.999 39.667-5.821 8.745 2.857 18.142 14.688 28.815zm27.274 51.748c-19.187 3.612-42.854 3.191-56.887.874 0 0 2.874 2.38 17.646 3.331 22.476 1.437 57-.8 57.816-11.436.001 0-1.57 4.032-18.575 7.231z',
  },
  spring: simple(siSpring),
  nodejs: simple(siNodedotjs),
  express: simple(siExpress),
  typescript: simple(siTypescript),
  react: simple(siReact),
  primefaces: simple(siPrimefaces),
  mariadb: simple(siMariadb),
  docker: simple(siDocker),
  githubActions: simple(siGithubactions),
  jenkins: simple(siJenkins),
  kotlin: simple(siKotlin),
  git: simple(siGit),
  subversion: simple(siSubversion),
  gitlab: simple(siGitlab),
  bitbucket: simple(siBitbucket),
  jest: simple(siJest),
  sonarqube: simple(siSonarqubeserver),
  debian: simple(siDebian),
  linux: simple(siLinux),
} satisfies Record<string, IconData>;

export type IconName = keyof typeof icons;

// Icono de cada tecnología; null = chip solo con texto.
export const techIcons: Record<TechId, IconName | null> = {
  java: 'java',
  spring: 'spring',
  nodejs: 'nodejs',
  express: 'express',
  typescript: 'typescript',
  react: 'react',
  jsf: 'primefaces',
  mariadb: 'mariadb',
  jpa: null,
  docker: 'docker',
  githubActions: 'githubActions',
  jenkins: 'jenkins',
  kotlin: 'kotlin',
  git: 'git',
  svn: 'subversion',
  github: 'github',
  gitlab: 'gitlab',
  bitbucket: 'bitbucket',
  playwright: null,
  jest: 'jest',
  sonarqube: 'sonarqube',
  debian: 'debian',
  linux: 'linux',
};
