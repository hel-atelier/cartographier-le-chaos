#!/usr/bin/env node

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

const OUT = 'out';
const problems = [];
const fail = (msg) => problems.push(msg);

if (!existsSync(path.join(OUT, 'index.html'))) {
  console.error('out/index.html is missing. Run `pnpm build:pages` first.');
  process.exit(1);
}

const home = readFileSync(path.join(OUT, 'index.html'), 'utf8');
const BASE = home.match(/(?:src|href)="([^"]*)\/_next\/static\//)?.[1] ?? '';

for (const file of ['404.html', 'rss.xml', 'sitemap.xml', 'robots.txt', 'og.jpg']) {
  if (!existsSync(path.join(OUT, file))) fail(`missing generated file: ${file}`);
}

function fileFor(sitePath) {
  let p = decodeURIComponent(sitePath.split(/[?#]/)[0]);
  if (BASE && (p === BASE || p.startsWith(`${BASE}/`))) p = p.slice(BASE.length);
  else if (BASE) return null;
  if (p === '' || p.endsWith('/')) p += 'index.html';
  const full = path.join(OUT, p);
  if (existsSync(full) && statSync(full).isFile()) return full;
  if (existsSync(`${full}.html`)) return `${full}.html`;
  if (existsSync(path.join(full, 'index.html'))) return path.join(full, 'index.html');
  return null;
}

// 1. Every sitemap page exists and has its head tags.
const sitemap = existsSync(path.join(OUT, 'sitemap.xml'))
  ? readFileSync(path.join(OUT, 'sitemap.xml'), 'utf8')
  : '';
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
if (locs.length === 0) fail('sitemap.xml lists no pages');
for (const loc of locs) {
  const file = fileFor(loc);
  if (!file) {
    fail(`sitemap page not exported: ${loc}`);
    continue;
  }
  const html = readFileSync(file, 'utf8');
  if (!/<title>[^<]+<\/title>/.test(html)) fail(`${loc}: no <title>`);
  if (/<title>[^<]*undefined/.test(html)) fail(`${loc}: "undefined" in <title>`);
  if (!/<meta name="description" content="[^"]+"/.test(html)) fail(`${loc}: no description`);
  if (!/<meta property="og:image" content="https?:\/\//.test(html)) fail(`${loc}: no absolute og:image`);
  if (!html.includes('http-equiv="Content-Security-Policy"')) fail(`${loc}: no CSP meta tag`);
}

// 2. Every same-site reference in every exported page resolves.
function* htmlFiles(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(full);
    else if (entry.name.endsWith('.html')) yield full;
  }
}

let pages = 0;
let refs = 0;
const missing = new Map();
for (const file of htmlFiles(OUT)) {
  pages++;
  const html = readFileSync(file, 'utf8');
  for (const [, attr, value] of html.matchAll(/\s(src|href|srcSet|srcset)="([^"]+)"/g)) {
    const urls =
      attr.toLowerCase() === 'srcset' ? value.split(',').map((s) => s.trim().split(/\s+/)[0]) : [value];
    for (const url of urls) {
      if (!url.startsWith('/') || url.startsWith('//')) continue;
      refs++;
      if (!fileFor(url)) {
        const where = path.relative(OUT, file);
        if (!missing.has(url)) missing.set(url, where);
      }
    }
  }
}
for (const [url, where] of missing) fail(`broken reference ${url} (first seen in ${where})`);

if (problems.length) {
  console.error(`Export check failed (${problems.length} problem(s)):`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log(
  `Export check passed: ${locs.length} sitemap pages, ${pages} HTML files, ${refs} same-site references, base path "${BASE}".`,
);
