// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // URL pública: sitio de usuario de GitHub Pages, servido en la raíz (sin `base`).
  // Cambiar aquí cuando exista dominio propio.
  site: 'https://murias10.github.io',

  // Todas las URL acaban en barra (/en/) para que la canónica sea siempre la misma.
  trailingSlash: 'always',

  // Español sin prefijo en `/` e inglés en `/en/`.
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  integrations: [
    // Genera sitemap-index.xml con los enlaces hreflang entre idiomas.
    sitemap({
      i18n: {
        defaultLocale: 'es',
        locales: {
          es: 'es-ES',
          en: 'en',
        },
      },
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
