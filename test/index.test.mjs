import test from 'node:test';
import assert from 'node:assert/strict';
import { MAJOR_STARS, PALACES, FOUR_TRANSFORMATIONS, findMajorStar, getFourTransformations } from '../src/index.mjs';

test('dataset cardinalities match classical Ziwei Doushu structure', () => {
  assert.equal(MAJOR_STARS.length, 14);
  assert.equal(PALACES.length, 12);
  assert.equal(FOUR_TRANSFORMATIONS.length, 10);
});

test('lookup helpers resolve star and four transformations', () => {
  assert.equal(findMajorStar('紫微')?.id, 'ziwei');
  assert.equal(getFourTransformations('甲')?.lu, '廉貞');
  assert.equal(getFourTransformations('癸')?.ji, '貪狼');
});
