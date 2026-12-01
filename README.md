# Diego Murias · Portfolio

Mi portfolio personal como desarrollador full stack.

**Web:** [murias10.github.io](https://murias10.github.io) · [English](https://murias10.github.io/en/)

## Tecnologías

- [Astro](https://astro.build) con TypeScript: sitio estático, casi sin JavaScript.
- [Tailwind CSS](https://tailwindcss.com) para los estilos.
- GitHub Pages y GitHub Actions para el despliegue.

## Ejecutar en local

Necesita Node 26 (ver `.nvmrc`).

```bash
npm install
npm run dev      # servidor de desarrollo en http://localhost:4321
npm run build    # genera el sitio en dist/
npm run check    # comprueba los tipos
```

## Dónde está cada cosa

- `src/i18n/`: todos los textos, en español (`es.ts`) e inglés (`en.ts`).
- `src/components/`: las secciones y piezas de la página.
- `src/pages/`: las rutas (`/`, `/en/`, 404, imagen de vista previa y `robots.txt`).
- `public/`: ficheros que se sirven tal cual (favicon, CV).

## Despliegue

Manual: pestaña **Actions** → **Despliegue en GitHub Pages** → **Run workflow**.
