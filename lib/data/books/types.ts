export interface Character {
  name: string;
  role: string;
  image: string;
  credit?: string;
}

export type Quote =
  | { kind: 'book'; text: string; speaker?: string; chapter?: number }
  | { kind: 'outside'; text: string; author: string; source?: string };
