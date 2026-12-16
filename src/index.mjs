import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const loadJson = (rel) => JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'));

export const MAJOR_STARS = loadJson('data/major-stars.json');
export const PALACES = loadJson('data/palaces.json');
export const FOUR_TRANSFORMATIONS = loadJson('data/four-transformations.json');

export function findMajorStar(query) {
  const q = String(query || '').trim().toLowerCase();
  return MAJOR_STARS.find(
    (s) => s.id === q || s.zhHant === query || s.ja === query || s.en.toLowerCase().includes(q)
  ) || null;
}

export function getFourTransformations(stem) {
  return FOUR_TRANSFORMATIONS.find((row) => row.stem === stem) || null;
}
