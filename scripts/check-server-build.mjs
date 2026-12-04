#!/usr/bin/env node

import { existsSync, readFileSync } from 'node:fs';

const FILE = '.next/required-server-files.json';

if (!existsSync(FILE)) {
  console.error('No server build in .next/. Run `pnpm build` first.');
  process.exit(1);
}

const { config } = JSON.parse(readFileSync(FILE, 'utf8'));
if (config?.output === 'export') {
  console.error(
    '.next/ holds a GitHub Pages export build (from `pnpm build:pages`), not a server build.\n' +
      'Run `pnpm build`, then `pnpm start`. To preview the export itself, serve out/ with any static server.',
  );
  process.exit(1);
}
