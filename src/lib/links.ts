import { existsSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Devuelve el enlace si ya se puede usar, o undefined si está pendiente:
 * - un marcador "[...]" (dato que aún no existe), o
 * - un fichero de public/ que todavía no se ha añadido (por ejemplo el CV).
 * Se evalúa al compilar: al añadir el fichero, el enlace se activa solo.
 */
/**
 * Atributos de un enlace: los externos (http/https) se abren en una pestaña nueva
 * para no perder el portfolio. `rel` se conserva (por ejemplo "me") y se le añade "noopener".
 */
export function linkAttrs(href: string | undefined, rel?: string) {
  const external = href !== undefined && /^https?:\/\//.test(href);
  return {
    target: external ? '_blank' : undefined,
    rel: [rel, external ? 'noopener' : undefined].filter(Boolean).join(' ') || undefined,
  };
}

export function availableHref(href: string): string | undefined {
  if (href.startsWith('[')) return undefined;

  if (href.startsWith('/')) return existsSync(join(process.cwd(), 'public', href)) ? href : undefined;
  return href;
}
