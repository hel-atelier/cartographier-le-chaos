#!/usr/bin/env node
// Optimize images in public/media/: resize to a sane size and convert to WebP.
//
//   pnpm images                      # every image in public/media/
//   pnpm images public/media/books   # only these files or folders
//   pnpm images --dry                # show what would change, write nothing
//   pnpm images --max 1000 --quality 70 --keep
//
// What it does, per file:
// JPEG, PNG, TIFF, AVIF, GIF (first frame), HEIC: converted to <name>.webp, original deleted
//   (unless --keep). Code and content that point at the old name are listed.
// - WebP: re-encoded only if it is larger than --max on its long edge or heavier than --budget KB,
//   and only kept if the result is at least 10% smaller. Running it twice changes nothing.
// - SVG and anything else: left alone.
// Images are never upscaled. EXIF rotation is applied, then metadata is stripped.

import { readdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOTS = ['public/media'];
const CONVERT = new Set(['.jpg', '.jpeg', '.png', '.tif', '.tiff', '.avif', '.gif', '.heic', '.heif']);
const REF_DIRS = ['app', 'components', 'lib', 'content'];
const REF_EXT = new Set(['.ts', '.tsx', '.mdx', '.md', '.css']);

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const option = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? fallback : Number(args[i + 1]);
};
const MAX = option('max', 1400);
const QUALITY = option('quality', 75);
const BUDGET = option('budget', 300) * 1024;
const DRY = flag('dry');
const KEEP = flag('keep');
const targets = args.filter(
  (a, i) => !a.startsWith('--') && !['--max', '--quality', '--budget'].includes(args[i - 1]),
);

const kb = (n) => `${Math.round(n / 1024)} KB`;

async function* walk(p) {
  const s = await stat(p);
  if (s.isFile()) return yield p;
  for (const entry of await readdir(p, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    yield* walk(path.join(p, entry.name));
  }
}

async function* refFiles(dir) {
  if (!existsSync(dir)) return;
  for await (const f of walk(dir)) if (REF_EXT.has(path.extname(f))) yield f;
}

// Files that mention the old file name
async function findRefs(oldFile) {
  const name = path.basename(oldFile);
  const hits = [];
  for (const dir of REF_DIRS) {
    for await (const f of refFiles(dir)) {
      const lines = (await readFile(f, 'utf8')).split('\n');
      lines.forEach((line, i) => line.includes(name) && hits.push(`${f}:${i + 1}`));
    }
  }
  return hits;
}

async function encode(file) {
  const img = sharp(file, { animated: false }).rotate();
  const { width = 0, height = 0 } = await img.metadata();
  const buffer = await img
    .resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: QUALITY, effort: 6 })
    .toBuffer({ resolveWithObject: true });
  return { before: { width, height }, buffer: buffer.data, after: buffer.info };
}

let changed = 0;
let saved = 0;
const renames = [];

const inputs = targets.length ? targets : ROOTS.filter((r) => existsSync(r));
for (const root of inputs) {
  if (!existsSync(root)) {
    console.error(`skip: ${root} does not exist`);
    continue;
  }
  for await (const file of walk(root)) {
    const ext = path.extname(file).toLowerCase();
    const size = (await stat(file)).size;

    if (ext === '.webp') {
      const { width = 0, height = 0 } = await sharp(file).metadata();
      if (Math.max(width, height) <= MAX && size <= BUDGET) continue;
      const { buffer, after } = await encode(file);
      if (buffer.length > size * 0.9) continue;
      console.log(
        `${file}: ${width}x${height} ${kb(size)} -> ${after.width}x${after.height} ${kb(buffer.length)}`,
      );
      if (!DRY) await writeFile(file, buffer);
      changed++;
      saved += size - buffer.length;
      continue;
    }

    if (!CONVERT.has(ext)) continue;
    const out = file.slice(0, -ext.length) + '.webp';
    if (existsSync(out)) {
      console.warn(`skip: ${file} (${path.basename(out)} already exists; delete one of them)`);
      continue;
    }
    const { before, buffer, after } = await encode(file);
    console.log(
      `${file}: ${before.width}x${before.height} ${kb(size)} -> ${out} ${after.width}x${after.height} ${kb(buffer.length)}`,
    );
    if (!DRY) {
      await writeFile(out, buffer);
      if (!KEEP) await rm(file);
    }
    changed++;
    saved += size - buffer.length;
    renames.push(file);
  }
}

console.log(`\n${DRY ? 'Would change' : 'Changed'} ${changed} file(s), ${kb(saved)} saved.`);

for (const file of renames) {
  const refs = await findRefs(file);
  if (refs.length) {
    console.log(`\nUpdate references to ${path.basename(file)} (now .webp):`);
    for (const r of refs) console.log(`  ${r}`);
  }
}
