import { describe, expect, test } from '@jest/globals';
import ArrayX from '../core';

const EXAMPLE_STRING_ARRAY = [
  'foo',
  'a',
  'bar',
  'baz',
  'foo',
  'qux',
  'a',
  'quux',
  'corge',
  'grault',
  'garply',
  'waldo',
  'fred',
  'plugh',
  'xyzzy',
  'thud',
];
const EXAMPLE_STRING_ARRAY_2 = ['foo', 'a', 'bar', 'baz', 'foo', 'sjkwkw', 'woprp', 'wkisns', 'e', 'a'];

const EXAMPLE_OBJECT_ARRAY = [
  { a: 1, b: 'foo', c: true },
  { a: 2, b: 'bar', c: false },
  { a: 3, b: 'baz', c: true },
  { a: 1, b: 'foo', c: false },
  { a: 2, b: 'bar', c: true },
  { a: 5, b: 'baz', c: false },
  { a: 1, b: 'foo', c: true },
  { a: 2, b: 'ejjjw', c: false },
  { a: 0, b: 'baz', c: true },
];
const EXAMPLE_OBJECT_ARRAY_2 = [
  { a: 2, b: 'bar', c: false },
  { a: 7, b: 'baz', c: false },
  { a: 3, b: 'foo', c: true },
  { a: 2, b: 'e', c: false },
  { a: 5, b: 'baz', c: false },
];

describe('ArrayX.constructor', () => {
  test('Empty', () => {
    expect(new ArrayX<string>()).toStrictEqual([]);
  });
  test('Some items', () => {
    expect(ArrayX.from('a', 'b', 'c')).toStrictEqual(['a', 'b', 'c']);
  });
  test('From array', () => {
    const a = ['a', 'b', 'c'];
    expect(ArrayX.from(...a)).toStrictEqual(['a', 'b', 'c']);
  });
  test('From another ArrayX object', () => {
    const a = ArrayX.from('a', 'b', 'c');
    expect(ArrayX.from(...a)).toStrictEqual(['a', 'b', 'c']);
  });
});

describe('ArrayX overrides concatenate', () => {
  const a = ArrayX.from(...EXAMPLE_STRING_ARRAY);
  test('Map then filter', () => {
    expect(a.map((v) => v.length).filter((v) => v <= 3)).toStrictEqual([3, 1, 3, 3, 3, 3, 1]);
    expect(a).toStrictEqual(EXAMPLE_STRING_ARRAY);
  });
  test('Slice then reverse', () => {
    expect(a.slice(2, 5).toReversed()).toStrictEqual(['foo', 'baz', 'bar']);
    expect(a).toStrictEqual(EXAMPLE_STRING_ARRAY);
  });
  test('Splice then sort', () => {
    expect(a.toSpliced(2, 10, 'g').toSorted()).toStrictEqual(['a', 'foo', 'fred', 'g', 'plugh', 'thud', 'xyzzy']);
    expect(a).toStrictEqual(EXAMPLE_STRING_ARRAY);
  });
});

describe('ArrayX.count', () => {
  const a = ArrayX.from(...EXAMPLE_STRING_ARRAY);
  const b = new ArrayX<string>();
  test('Non-empty, no condition', () => {
    expect(a.count()).toStrictEqual(16);
    expect(a).toStrictEqual(EXAMPLE_STRING_ARRAY);
  });
  test('Non-empty, with condition', () => {
    expect(a.count((v) => v.length <= 3)).toStrictEqual(7);
    expect(a).toStrictEqual(EXAMPLE_STRING_ARRAY);
  });
  test('Empty, no condition', () => {
    expect(b.count()).toStrictEqual(0);
    expect(b).toStrictEqual([]);
  });
  test('Empty, with condition', () => {
    expect(b.count((v) => v.length <= 3)).toStrictEqual(0);
    expect(b).toStrictEqual([]);
  });
});

describe('ArrayX.mapIf', () => {
  const a = ArrayX.from(...EXAMPLE_STRING_ARRAY);
  const b = ArrayX.from(...EXAMPLE_OBJECT_ARRAY);
  const c = new ArrayX<string>();
  test('strings', () => {
    expect(
      a.mapIf(
        (v) => v.length <= 3,
        (v) => v.padStart(4, '-')
      )
    ).toStrictEqual([
      '-foo',
      '---a',
      '-bar',
      '-baz',
      '-foo',
      '-qux',
      '---a',
      'quux',
      'corge',
      'grault',
      'garply',
      'waldo',
      'fred',
      'plugh',
      'xyzzy',
      'thud',
    ]);
    expect(a).toStrictEqual(EXAMPLE_STRING_ARRAY);
  });
  test('objects', () => {
    expect(
      b.mapIf(
        (v) => v.a <= 2,
        (v) => ({ ...v, a: v.a + 3 })
      )
    ).toStrictEqual([
      { a: 4, b: 'foo', c: true },
      { a: 5, b: 'bar', c: false },
      { a: 3, b: 'baz', c: true },
      { a: 4, b: 'foo', c: false },
      { a: 5, b: 'bar', c: true },
      { a: 5, b: 'baz', c: false },
      { a: 4, b: 'foo', c: true },
      { a: 5, b: 'ejjjw', c: false },
      { a: 3, b: 'baz', c: true },
    ]);
    expect(b).toStrictEqual(EXAMPLE_OBJECT_ARRAY);
  });
  test('Empty', () => {
    expect(
      c.mapIf(
        (v) => v.length <= 3,
        (v) => v.padStart(4, '-')
      )
    ).toStrictEqual([]);
    expect(c).toStrictEqual([]);
  });
});

describe('ArrayX.unique', () => {
  const a = ArrayX.from(...EXAMPLE_STRING_ARRAY);
  const b = ArrayX.from(...EXAMPLE_OBJECT_ARRAY);
  const c = new ArrayX<string>();
  test('Non-empty, string', () => {
    expect(a.unique()).toStrictEqual([
      'foo',
      'a',
      'bar',
      'baz',
      'qux',
      'quux',
      'corge',
      'grault',
      'garply',
      'waldo',
      'fred',
      'plugh',
      'xyzzy',
      'thud',
    ]);
    expect(a).toStrictEqual(EXAMPLE_STRING_ARRAY);
  });
  test('Non-empty, object', () => {
    expect(b.unique()).toStrictEqual([
      { a: 1, b: 'foo', c: true },
      { a: 2, b: 'bar', c: false },
      { a: 3, b: 'baz', c: true },
      { a: 1, b: 'foo', c: false },
      { a: 2, b: 'bar', c: true },
      { a: 5, b: 'baz', c: false },
      { a: 2, b: 'ejjjw', c: false },
      { a: 0, b: 'baz', c: true },
    ]);
    expect(b).toStrictEqual(EXAMPLE_OBJECT_ARRAY);
  });
  test('Empty', () => {
    expect(c.unique()).toStrictEqual([]);
    expect(c).toStrictEqual([]);
  });
});

describe('ArrayX.countOccurences', () => {
  const a = ArrayX.from(...EXAMPLE_STRING_ARRAY.slice(0, 7));
  const b = ArrayX.from(...EXAMPLE_OBJECT_ARRAY);
  const c = new ArrayX<string>();
  test('Non-empty, string', () => {
    expect(a.countOccurences()).toStrictEqual([
      { value: 'foo', count: 2 },
      { value: 'a', count: 2 },
      { value: 'bar', count: 1 },
      { value: 'baz', count: 1 },
      { value: 'qux', count: 1 },
    ]);
    expect(a).toStrictEqual(EXAMPLE_STRING_ARRAY.slice(0, 7));
  });
  test('Non-empty, object', () => {
    expect(b.countOccurences()).toStrictEqual([
      { value: { a: 1, b: 'foo', c: true }, count: 2 },
      { value: { a: 2, b: 'bar', c: false }, count: 1 },
      { value: { a: 3, b: 'baz', c: true }, count: 1 },
      { value: { a: 1, b: 'foo', c: false }, count: 1 },
      { value: { a: 2, b: 'bar', c: true }, count: 1 },
      { value: { a: 5, b: 'baz', c: false }, count: 1 },
      { value: { a: 2, b: 'ejjjw', c: false }, count: 1 },
      { value: { a: 0, b: 'baz', c: true }, count: 1 },
    ]);
    expect(b).toStrictEqual(EXAMPLE_OBJECT_ARRAY);
  });
  test('Empty', () => {
    expect(c.countOccurences()).toStrictEqual([]);
    expect(c).toStrictEqual([]);
  });
});

describe('ArrayX.dominant', () => {
  const a = ArrayX.from(...EXAMPLE_STRING_ARRAY);
  const b = ArrayX.from(...EXAMPLE_OBJECT_ARRAY);
  const c = new ArrayX<string>();
  test('Non-empty, string', () => {
    expect(a.dominant()).toStrictEqual(['foo', 'a']);
    expect(a).toStrictEqual(EXAMPLE_STRING_ARRAY);
  });
  test('Non-empty, object', () => {
    expect(b.dominant()).toStrictEqual([{ a: 1, b: 'foo', c: true }]);
    expect(b).toStrictEqual(EXAMPLE_OBJECT_ARRAY);
  });
  test('Empty', () => {
    expect(c.dominant()).toStrictEqual([]);
    expect(c).toStrictEqual([]);
  });
});

describe('ArrayX.intersection', () => {
  const a1 = ArrayX.from(...EXAMPLE_STRING_ARRAY);
  const a2 = ArrayX.from(...EXAMPLE_STRING_ARRAY_2);
  const b1 = ArrayX.from(...EXAMPLE_OBJECT_ARRAY);
  const b2 = ArrayX.from(...EXAMPLE_OBJECT_ARRAY_2);
  const c = new ArrayX<string>();
  test('Non-empty, string', () => {
    expect(a1.intersection(a2)).toStrictEqual(['foo', 'a', 'bar', 'baz']);
    expect(a1).toStrictEqual(EXAMPLE_STRING_ARRAY);
    expect(a2).toStrictEqual(EXAMPLE_STRING_ARRAY_2);
  });
  test('Non-empty, object', () => {
    expect(b1.intersection(b2)).toStrictEqual([
      { a: 2, b: 'bar', c: false },
      { a: 5, b: 'baz', c: false },
    ]);
    expect(b1).toStrictEqual(EXAMPLE_OBJECT_ARRAY);
    expect(b2).toStrictEqual(EXAMPLE_OBJECT_ARRAY_2);
  });
  test('Empty source', () => {
    expect(c.intersection(a1)).toStrictEqual([]);
    expect(c).toStrictEqual([]);
  });
  test('Empty target', () => {
    expect(a1.intersection(c)).toStrictEqual([]);
    expect(c).toStrictEqual([]);
  });
  test('Empty both', () => {
    expect(c.intersection(c)).toStrictEqual([]);
    expect(c).toStrictEqual([]);
  });
});

describe('ArrayX.symmetricDifference', () => {
  const a1 = ArrayX.from(...EXAMPLE_STRING_ARRAY);
  const a2 = ArrayX.from(...EXAMPLE_STRING_ARRAY_2);
  const b1 = ArrayX.from(...EXAMPLE_OBJECT_ARRAY);
  const b2 = ArrayX.from(...EXAMPLE_OBJECT_ARRAY_2);
  const c = new ArrayX<string>();
  test('Non-empty, string', () => {
    expect(a1.symmetricDifference(a2)).toStrictEqual([
      'qux',
      'quux',
      'corge',
      'grault',
      'garply',
      'waldo',
      'fred',
      'plugh',
      'xyzzy',
      'thud',
      'sjkwkw',
      'woprp',
      'wkisns',
      'e',
    ]);
    expect(a1).toStrictEqual(EXAMPLE_STRING_ARRAY);
    expect(a2).toStrictEqual(EXAMPLE_STRING_ARRAY_2);
  });
  test('Non-empty, object', () => {
    expect(b1.symmetricDifference(b2)).toStrictEqual([
      { a: 1, b: 'foo', c: true },
      { a: 3, b: 'baz', c: true },
      { a: 1, b: 'foo', c: false },
      { a: 2, b: 'bar', c: true },
      { a: 2, b: 'ejjjw', c: false },
      { a: 0, b: 'baz', c: true },
      { a: 7, b: 'baz', c: false },
      { a: 3, b: 'foo', c: true },
      { a: 2, b: 'e', c: false },
    ]);
    expect(b1).toStrictEqual(EXAMPLE_OBJECT_ARRAY);
    expect(b2).toStrictEqual(EXAMPLE_OBJECT_ARRAY_2);
  });
  test('Empty source', () => {
    expect(c.symmetricDifference(a1)).toStrictEqual([...a1.unique()]);
    expect(c).toStrictEqual([]);
  });
  test('Empty target', () => {
    expect(a1.symmetricDifference(c)).toStrictEqual([...a1.unique()]);
    expect(c).toStrictEqual([]);
  });
  test('Empty both', () => {
    expect(c.symmetricDifference(c)).toStrictEqual([]);
    expect(c).toStrictEqual([]);
  });
});
