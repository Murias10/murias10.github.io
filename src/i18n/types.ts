// Forma común de los textos de cada idioma. es.ts y en.ts deben cumplirla.
export type Locale = 'es' | 'en';

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    name: string;
  };
}
