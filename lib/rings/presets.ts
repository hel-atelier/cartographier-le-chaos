import type { RingSpec, WordRingsOptions } from '@/lib/rings/engine';

export const FOOTER_RINGS: readonly RingSpec[] = [
  { speed: 0.07, words: ['CARTOGRAPHIER', 'LE', 'CHAOS'] },
  { speed: -0.054, words: ['UN', 'ATLAS', 'PERSONNEL'] },
  { speed: 0.044, words: ['TENU', 'À', 'LA', 'MAIN'] },
  { speed: -0.037, words: ['BOOKS', 'ESSAYS', 'LITERATURE', 'INTERPRETATIONS'] },
  { speed: 0.032, words: ['FILED', 'BY', 'HAND'] },
  { speed: -0.028, words: ['NORTH', 'EAST', 'SOUTH', 'WEST'] },
];

const NOT_FOUND_WORDS: readonly (readonly string[])[] = [
  ['LOST', 'IN', 'THE', 'ARCHIVES'],
  ['PAGE', 'NOT', 'FOUND'],
  ['404', 'MISFILED'],
  ['THE', 'SHELF', 'IS', 'EMPTY'],
  ['NO', 'SUCH', 'ENTRY'],
  ['CATALOGUE', 'ERROR'],
];

const NOT_FOUND_RING_COUNT = 16;

export const NOT_FOUND_RINGS: readonly RingSpec[] = Array.from({ length: NOT_FOUND_RING_COUNT }, (_, i) => ({
  words: NOT_FOUND_WORDS[i % NOT_FOUND_WORDS.length] ?? [],
  speed: (i % 2 ? -1 : 1) * (0.24 / (1 + i * 0.12)),
}));

export const NOT_FOUND_RING_OPTIONS: Omit<WordRingsOptions, 'rings'> = {
  innerRadius: 230,
  ringStep: 72,
  centerYRatio: 0.5,
  glitchBand: 0.09,
};
