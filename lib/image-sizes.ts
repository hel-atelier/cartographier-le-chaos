import { readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

// Build-time only (Node). Reads the pixel size of every image under public/media/ and writes
// .velite/image-sizes.json as { "/media/plates/x.webp": [width, height] }. velite.config.ts calls
// it in its `complete` hook, so `pnpm dev`, `pnpm build` and `pnpm content` refresh it.
// lib/media.ts reads the file so next/image gets real dimensions for images in public/.

const ROOT = 'public';
const DIR = 'media';
const IMAGE = /\.(webp|avif|png|jpe?g|gif|svg)$/i;

export const IMAGE_SIZES_FILE = '.velite/image-sizes.json';

async function* walk(dir: string): AsyncGenerator<string> {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (IMAGE.test(entry.name)) yield full;
  }
}

export async function writeImageSizes() {
  const sizes: Record<string, [number, number]> = {};
  for await (const file of walk(path.join(ROOT, DIR))) {
    const { width, height } = await sharp(file).metadata();
    if (!width || !height) throw new Error(`${file}: could not read the image size`);
    const url = '/' + path.relative(ROOT, file).split(path.sep).join('/');
    sizes[url] = [width, height];
  }
  const sorted = Object.fromEntries(Object.entries(sizes).sort(([a], [b]) => a.localeCompare(b)));
  await writeFile(IMAGE_SIZES_FILE, JSON.stringify(sorted, null, 2) + '\n');
}
