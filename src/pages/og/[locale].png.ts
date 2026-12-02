import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { APIRoute, GetStaticPaths } from 'astro';
import satori from 'satori';
import sharp from 'sharp';
import { common, getDictionary, type Locale } from '../../i18n';

// Imagen Open Graph (vista previa al compartir el enlace), 1200×630, una por idioma.
// Se genera al compilar con las fuentes del sitio: /og/es.png y /og/en.png.

export const getStaticPaths = (() => [
  { params: { locale: 'es' } },
  { params: { locale: 'en' } },
]) satisfies GetStaticPaths;

const fontFile = (pkg: string, file: string) =>
  readFileSync(join(process.cwd(), 'node_modules', '@fontsource', pkg, 'files', file));

const fonts = [
  { name: 'Archivo Black', data: fontFile('archivo-black', 'archivo-black-latin-400-normal.woff'), weight: 400 },
  { name: 'Work Sans', data: fontFile('work-sans', 'work-sans-latin-600-normal.woff'), weight: 600 },
  { name: 'Space Mono', data: fontFile('space-mono', 'space-mono-latin-400-normal.woff'), weight: 400 },
] as const;

// Nodo de satori sin React: { type, props: { style, children } }.
type Node = { type: string; props: { style?: Record<string, unknown>; children?: (Node | string)[] | Node | string } };
const el = (style: Record<string, unknown>, children: Node['props']['children']): Node => ({
  type: 'div',
  props: { style: { display: 'flex', ...style }, children },
});

export const GET: APIRoute = async ({ params, site }) => {
  const locale = params.locale as Locale;
  const t = getDictionary(locale);
  const host = site ? site.host : '';

  // Grosor del marco negro.
  const FRAME = 16;
  const tree = el(
    {
      width: 1200,
      height: 630,
      boxSizing: 'border-box',
      border: `${FRAME}px solid #000000`,
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: 56 - FRAME,
      backgroundColor: '#ffffff',
      color: '#000000',
    },
    [
      el(
        {
          width: 112,
          height: 112,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#000000',
          color: '#ffffff',
          fontFamily: 'Archivo Black',
          fontSize: 36,
        },
        common.monogram,
      ),
      el({ flexDirection: 'column', gap: 20 }, [
        el({ fontFamily: 'Archivo Black', fontSize: 84, lineHeight: 1 }, common.name),
        el({ fontFamily: 'Work Sans', fontWeight: 600, fontSize: 36, lineHeight: 1.25 }, t.hero.role),
      ]),
      el({ fontFamily: 'Space Mono', fontSize: 28 }, host),
    ],
  );

  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts: fonts.map((font) => ({ ...font, data: font.data.buffer.slice(font.data.byteOffset, font.data.byteOffset + font.data.byteLength) as ArrayBuffer })),
  });
  const png = await sharp(Buffer.from(svg)).png().toBuffer();

  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
