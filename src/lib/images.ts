import type { ImageMetadata } from 'astro';

// Imágenes opcionales de src/assets: se usan en cuanto existe el fichero.

const profiles = import.meta.glob<{ default: ImageMetadata }>('../assets/profile.{jpg,jpeg,png,webp}', {
  eager: true,
});
const screenshots = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/teachingplanner.{jpg,jpeg,png,webp}',
  { eager: true },
);

/** Foto de perfil (src/assets/profile.*), si existe. */
export const profilePhoto: ImageMetadata | undefined = Object.values(profiles)[0]?.default;

/** Captura de TeachingPlanner (src/assets/teachingplanner.*), si existe. */
export const projectScreenshot: ImageMetadata | undefined = Object.values(screenshots)[0]?.default;
