import type { APIRoute } from 'astro';

// robots.txt generado al compilar: permite todo e indica el sitemap.
// La URL sale de `site` (astro.config.mjs), así que cambia sola con el dominio propio.
export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL('sitemap-index.xml', site).href;
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
