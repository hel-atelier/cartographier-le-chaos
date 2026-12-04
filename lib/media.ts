import type { StaticImageData } from 'next/image';
import { BASE_PATH } from '@/lib/data/meta';
import IMAGE_SIZES from '#site/image-sizes';

/*
 * Every image the site uses, in one place. Pages import from here, never from the files directly.
 * All images live in public/media/ and are referenced by path; `publicAsset` adds the GitHub Pages
 * prefix. Plates (public/media/plates/) are the site's own art, listed below with alt text and credit.
 * Credits are printed on the pages that use the image.
 *
 * Sizes: velite.config.ts writes .velite/image-sizes.json (lib/image-sizes.ts) on every content
 * build, and `image()` reads it, so next/image gets each file's real width and height. A path
 * that isn't in public/media/ fails the build.
 */

const SIZES: Record<string, readonly number[] | undefined> = IMAGE_SIZES;

export const publicAsset = (path: string) => `${BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;

export function image(path: string): StaticImageData {
  const size = SIZES[path];
  if (!size) {
    throw new Error(
      `${path} is not in public/media/ (or the size list is stale: run \`pnpm content\`). Check the path in lib/media.ts.`,
    );
  }
  return { src: publicAsset(path), width: size[0], height: size[1] };
}

export interface Plate {
  src: StaticImageData;
  alt: string;
  credit: string;
}

export const PLATES = {
  starChart: {
    src: image('/media/plates/star-chart.webp'),
    alt: 'Hand-coloured celestial chart: a ring of zodiac signs around the planetary orbits, with astronomers at work in the corners.',
    credit: 'Andreas Cellarius, Harmonia Macrocosmica (1660), public domain',
  },
  muchaZodiac: {
    src: image('/media/plates/mucha-zodiac.webp'),
    alt: 'Art nouveau poster: a woman in profile with a jewelled headdress, framed by a ring of zodiac signs.',
    credit: 'Alphonse Mucha, Zodiac (1896), public domain',
  },
  muchaJob: {
    src: image('/media/plates/mucha-job.webp'),
    alt: 'Art nouveau poster: a woman with long swirling golden hair against a patterned violet ground.',
    credit: 'Alphonse Mucha, Job (1896), public domain',
  },
  haeckelDiscomedusae: {
    src: image('/media/plates/haeckel-discomedusae.webp'),
    alt: 'Scientific plate of pale jellyfish and medusae drawn in white on deep green.',
    credit: 'Ernst Haeckel, Kunstformen der Natur, plate 88 (1904), public domain',
  },
  haeckelMedusae: {
    src: image('/media/plates/haeckel-medusae.webp'),
    alt: 'Scientific plate of jellyfish with long red and blue tentacles.',
    credit: 'Ernst Haeckel, Kunstformen der Natur, plate 8 (1904), public domain',
  },
  manuscript: {
    src: image('/media/plates/manuscript.webp'),
    alt: 'Illuminated gothic manuscript page with a painted initial and vine borders.',
    credit: 'Wenzel workshop, illuminated manuscript (c. 1390), public domain',
  },
  worldPlat: {
    src: image('/media/plates/world-plat.webp'),
    alt: 'Early printed world chart with rhumb lines and compass roses.',
    credit: 'A plat of all the world, Norman B. Leventhal Map Center, CC BY 2.0',
  },
  steamEngine: {
    src: image('/media/plates/steam-engine.webp'),
    alt: 'Engraved elevation, plan and section of a steam boat.',
    credit: 'Encyclopaedia Londinensis, steam engine plate (1810s), public domain',
  },
  sextant: {
    src: image('/media/plates/sextant.webp'),
    alt: 'Brass sextant with a compass set into its frame, resting on a wooden stand.',
    credit: 'Thomas Quine, brass sextant with compass, CC BY 2.0',
  },
  flammarion: {
    src: image('/media/plates/flammarion.webp'),
    alt: 'Engraving of a traveller kneeling at the edge of the world, pushing his head through the sky into the stars beyond.',
    credit: 'The Flammarion engraving (1888), public domain',
  },
} as const satisfies Record<string, Plate>;

export type PlateName = keyof typeof PLATES;

export const creditsFor = (names: readonly PlateName[]) =>
  [...new Set(names.map((n) => PLATES[n].credit))].join(' · ');
