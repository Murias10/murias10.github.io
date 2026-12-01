import { en } from './en';
import { es } from './es';
import type { Dictionary, Locale } from './types';

const dictionaries: Record<Locale, Dictionary> = { es, en };

// Devuelve los textos del idioma pedido.
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary, Locale };
