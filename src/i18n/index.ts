import { common } from './common';
import { en } from './en';
import { es } from './es';
import type { Dictionary, Locale, SectionKey } from './types';

const dictionaries: Record<Locale, Dictionary> = { es, en };

// Idiomas en el orden en que se muestran (selector, 404).
export const locales: Locale[] = ['es', 'en'];

// Ruta de la página principal de cada idioma.
export const localePaths: Record<Locale, string> = {
  es: '/',
  en: '/en/',
};

// Código hreflang de cada idioma.
export const hreflangs: Record<Locale, string> = {
  es: 'es',
  en: 'en',
};

// Código de idioma y región para Open Graph.
export const ogLocales: Record<Locale, string> = {
  es: 'es_ES',
  en: 'en_US',
};

// Orden de las secciones tras la cabecera.
export const sectionOrder: SectionKey[] = [
  'about',
  'project',
  'otherProjects',
  'tech',
  'experience',
  'education',
  'contact',
];

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export { common };
export type { Dictionary, Locale, SectionKey };
export type { TechId } from './types';
