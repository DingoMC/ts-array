import { describe, expect, test } from '@jest/globals';
import XArray from '../core';

describe('XArray.sort', () => {
  test('Sort asc 1', () => {
    expect(XArray.toSortedNum([25, -5, 0, 1])).toStrictEqual([-5, 0, 1, 25]);
  });
  test('Sort asc 2', () => {
    expect(XArray.toSortedNum([25, -5, 0, 0], 'asc')).toStrictEqual([-5, 0, 0, 25]);
  });
  test('Sort desc 1', () => {
    expect(XArray.toSortedNum([25, -5, 0, 1], 'desc')).toStrictEqual([25, 1, 0, -5]);
  });
  test('Sort desc 2', () => {
    expect(XArray.toSortedNum([25, -5, 0, 0], 'desc')).toStrictEqual([25, 0, 0, -5]);
  });
  test('Sort 1 item', () => {
    expect(XArray.toSortedNum([5])).toStrictEqual([5]);
  });
  test('Sort no items', () => {
    expect(XArray.toSortedNum([])).toStrictEqual([]);
  });
});

describe('XArray.sum', () => {
  test('Sum', () => {
    expect(XArray.sum([25, -5, 0, 1])).toBe(21);
  });
  test('Sum with custom init value', () => {
    expect(XArray.sum([25, -5, 0, 1], 5)).toBe(26);
  });
  test('Sum 1 item', () => {
    expect(XArray.sum([25])).toBe(25);
  });
  test('Sum 1 item 2', () => {
    expect(XArray.sum([25], -5)).toBe(20);
  });
  test('Sum no items', () => {
    expect(XArray.sum([])).toBe(0);
  });
  test('Sum no items 2', () => {
    expect(XArray.sum([], 5)).toBe(5);
  });
});

describe('XArray.mean', () => {
  test('Mean', () => {
    expect(XArray.mean([25, -5, 3, 1])).toBe(6);
  });
  test('Mean with custom no items value', () => {
    expect(XArray.mean([], 5)).toBe(5);
  });
  test('Mean 1 item', () => {
    expect(XArray.mean([25])).toBe(25);
  });
  test('Mean no items 2', () => {
    expect(XArray.mean([])).toBe(0);
  });
});

describe('XArray.product', () => {
  test('Product', () => {
    expect(XArray.product([5, -5, 1, 1])).toBe(-25);
  });
  test('Product with custom init value', () => {
    expect(XArray.product([6, 5, 1, 2], 2)).toBe(120);
  });
  test('Product 1 item', () => {
    expect(XArray.product([25])).toBe(25);
  });
  test('Product 1 item 2', () => {
    expect(XArray.product([25], -5)).toBe(-125);
  });
  test('Product no items', () => {
    expect(XArray.product([])).toBe(1);
  });
  test('Product no items 2', () => {
    expect(XArray.product([], 0)).toBe(0);
  });
});

describe('XArray.count', () => {
  test('Count all', () => {
    expect(XArray.count([25, -5, 0, 1])).toBe(4);
  });
  test('Count v > 0', () => {
    expect(XArray.count([25, -5, 0, 1], (v) => v > 0)).toBe(2);
  });
  test('Count v > 0 & index > 1', () => {
    expect(XArray.count([25, -5, 0, 1], (v, i) => v > 0 && i > 1)).toBe(1);
  });
  test('Count v > mean(a)', () => {
    expect(XArray.count([25, -5, 0, 1], (v, _, a) => v > XArray.mean(a))).toBe(1);
  });
});

describe('XArray.mapIf', () => {
  test('Simple abs', () => {
    expect(
      XArray.mapIf(
        [25, -5, 0, 1],
        (v) => v < 0,
        (v) => -v
      )
    ).toStrictEqual([25, 5, 0, 1]);
  });
  test('First item -7', () => {
    expect(
      XArray.mapIf(
        [25, -5, 0, 1],
        (_, i) => i === 0,
        (v) => v - 7
      )
    ).toStrictEqual([18, -5, 0, 1]);
  });
  test('Invert first half', () => {
    expect(
      XArray.mapIf(
        [25, -5, 0, 1],
        (_, i, a) => i < a.length / 2,
        (v) => -v
      )
    ).toStrictEqual([-25, 5, 0, 1]);
  });
});

describe('XArray.pick', () => {
  const example = [
    { a: 1, b: 'foo', c: [1, 3] },
    { a: 7, b: 'yes', c: [2] },
    { a: 9, b: 'bar', c: [0, 2, 7] },
  ];
  test('Pick a', () => {
    expect(XArray.pick(example, 'a')).toStrictEqual([1, 7, 9]);
  });
  test('Pick b', () => {
    expect(XArray.pick(example, 'b')).toStrictEqual(['foo', 'yes', 'bar']);
  });
  test('Pick c', () => {
    expect(XArray.pick(example, 'c')).toStrictEqual([[1, 3], [2], [0, 2, 7]]);
  });
});

describe('XArray.pickProps', () => {
  const example = [
    { a: 1, b: 'foo', c: [1, 3] },
    { a: 7, b: 'yes', c: [2] },
    { a: 9, b: 'bar', c: [0, 2, 7] },
  ];
  test('Pick a', () => {
    expect(XArray.pickProps(example, ['a'])).toStrictEqual([{ a: 1 }, { a: 7 }, { a: 9 }]);
  });
  test('Pick b', () => {
    expect(XArray.pickProps(example, ['b'])).toStrictEqual([{ b: 'foo' }, { b: 'yes' }, { b: 'bar' }]);
  });
  test('Pick c', () => {
    expect(XArray.pickProps(example, ['c'])).toStrictEqual([{ c: [1, 3] }, { c: [2] }, { c: [0, 2, 7] }]);
  });
  test('Pick ab', () => {
    expect(XArray.pickProps(example, ['a', 'b'])).toStrictEqual([
      { a: 1, b: 'foo' },
      { a: 7, b: 'yes' },
      { a: 9, b: 'bar' },
    ]);
  });
  test('Pick bc', () => {
    expect(XArray.pickProps(example, ['b', 'c'])).toStrictEqual([
      { b: 'foo', c: [1, 3] },
      { b: 'yes', c: [2] },
      { b: 'bar', c: [0, 2, 7] },
    ]);
  });
  test('Pick ac', () => {
    expect(XArray.pickProps(example, ['a', 'c'])).toStrictEqual([
      { a: 1, c: [1, 3] },
      { a: 7, c: [2] },
      { a: 9, c: [0, 2, 7] },
    ]);
  });
  test('Pick abc', () => {
    expect(XArray.pickProps(example, ['a', 'b', 'c'])).toStrictEqual([
      { a: 1, b: 'foo', c: [1, 3] },
      { a: 7, b: 'yes', c: [2] },
      { a: 9, b: 'bar', c: [0, 2, 7] },
    ]);
  });
  test('Pick None', () => {
    expect(XArray.pickProps(example, [])).toStrictEqual([{}, {}, {}]);
  });
});

describe('XArray.unique', () => {
  test('Already unique', () => {
    expect(XArray.unique([25, -5, 0, 1])).toStrictEqual([25, -5, 0, 1]);
  });
  test('Duplicates', () => {
    expect(XArray.unique([25, -5, 0, -5])).toStrictEqual([25, -5, 0]);
  });
  test('Duplicates 2', () => {
    expect(XArray.unique([25, -5, 25, -5])).toStrictEqual([25, -5]);
  });
  test('All same', () => {
    expect(XArray.unique([5, 5, 5, 5])).toStrictEqual([5]);
  });
  test('Single item', () => {
    expect(XArray.unique(['foo'])).toStrictEqual(['foo']);
  });
  test('Empty array', () => {
    expect(XArray.unique([])).toStrictEqual([]);
  });
});

describe('XArray.hasDuplicates', () => {
  test('Already unique', () => {
    expect(XArray.hasDuplicates([25, -5, 0, 1])).toBe(false);
  });
  test('Duplicates', () => {
    expect(XArray.hasDuplicates([25, -5, 0, -5])).toBe(true);
  });
  test('Duplicates 2', () => {
    expect(XArray.hasDuplicates([25, -5, 25, -5])).toBe(true);
  });
  test('All same', () => {
    expect(XArray.hasDuplicates([5, 5, 5, 5])).toBe(true);
  });
  test('Single item', () => {
    expect(XArray.hasDuplicates(['foo'])).toBe(false);
  });
  test('Empty array', () => {
    expect(XArray.hasDuplicates([])).toBe(false);
  });
});

describe('XArray.unique (deep)', () => {
  test('Already unique', () => {
    expect(
      XArray.unique([
        { a: 1, b: 'foo', c: [1, 3] },
        { a: 7, b: 'foo', c: [2] },
        { a: 9, b: 'bar', c: [0, 2, 7] },
      ])
    ).toStrictEqual([
      { a: 1, b: 'foo', c: [1, 3] },
      { a: 7, b: 'foo', c: [2] },
      { a: 9, b: 'bar', c: [0, 2, 7] },
    ]);
  });
  test('Duplicate', () => {
    expect(
      XArray.unique([
        { a: 1, b: 'foo', c: [1, 3] },
        { a: 7, b: 'yes', c: [2] },
        { a: 1, b: 'foo', c: [1, 3] },
      ])
    ).toStrictEqual([
      { a: 1, b: 'foo', c: [1, 3] },
      { a: 7, b: 'yes', c: [2] },
    ]);
  });
  test('All same', () => {
    expect(
      XArray.unique([
        { a: 1, b: 'foo', c: [1, 3] },
        { a: 1, b: 'foo', c: [1, 3] },
        { a: 1, b: 'foo', c: [1, 3] },
      ])
    ).toStrictEqual([{ a: 1, b: 'foo', c: [1, 3] }]);
  });
  test('Single item', () => {
    expect(XArray.unique([{ a: 1, b: 'foo', c: [1, 3] }])).toStrictEqual([{ a: 1, b: 'foo', c: [1, 3] }]);
  });
});

describe('XArray.countOccurences', () => {
  test('All unique', () => {
    expect(XArray.countOccurences([25, -5, 0, 1])).toStrictEqual([
      { count: 1, value: 25 },
      { count: 1, value: -5 },
      { count: 1, value: 0 },
      { count: 1, value: 1 },
    ]);
  });
  test('Duplicates', () => {
    expect(XArray.countOccurences([25, -5, 25, -5])).toStrictEqual([
      { count: 2, value: 25 },
      { count: 2, value: -5 },
    ]);
  });
  test('All same', () => {
    expect(XArray.countOccurences([5, 5, 5, 5])).toStrictEqual([{ count: 4, value: 5 }]);
  });
  test('Single item', () => {
    expect(XArray.countOccurences(['foo'])).toStrictEqual([{ count: 1, value: 'foo' }]);
  });
  test('Empty array', () => {
    expect(XArray.countOccurences([])).toStrictEqual([]);
  });
});

describe('XArray.countOccurences (deep)', () => {
  test('All unique', () => {
    expect(
      XArray.countOccurences([
        { a: 1, b: 'foo', c: [1, 3] },
        { a: 7, b: 'foo', c: [2] },
        { a: 9, b: 'bar', c: [0, 2, 7] },
      ])
    ).toStrictEqual([
      { value: { a: 1, b: 'foo', c: [1, 3] }, count: 1 },
      { value: { a: 7, b: 'foo', c: [2] }, count: 1 },
      { value: { a: 9, b: 'bar', c: [0, 2, 7] }, count: 1 },
    ]);
  });
  test('Duplicate', () => {
    expect(
      XArray.countOccurences([
        { a: 1, b: 'foo', c: [1, 3] },
        { a: 7, b: 'yes', c: [2] },
        { a: 1, b: 'foo', c: [1, 3] },
      ])
    ).toStrictEqual([
      { value: { a: 1, b: 'foo', c: [1, 3] }, count: 2 },
      { value: { a: 7, b: 'yes', c: [2] }, count: 1 },
    ]);
  });
  test('All same', () => {
    expect(
      XArray.countOccurences([
        { a: 1, b: 'foo', c: [1, 3] },
        { a: 1, b: 'foo', c: [1, 3] },
        { a: 1, b: 'foo', c: [1, 3] },
      ])
    ).toStrictEqual([{ value: { a: 1, b: 'foo', c: [1, 3] }, count: 3 }]);
  });
  test('Single item', () => {
    expect(XArray.countOccurences([{ a: 1, b: 'foo', c: [1, 3] }])).toStrictEqual([{ value: { a: 1, b: 'foo', c: [1, 3] }, count: 1 }]);
  });
});

describe('XArray.intersection', () => {
  test('No overlap', () => {
    expect(XArray.intersection([1, 2, 3, 4], [5, 6, 7, 8])).toStrictEqual([]);
  });
  test('Single overlap', () => {
    expect(XArray.intersection([1, 5, 3, 4], [5, 6, 7, 8])).toStrictEqual([5]);
  });
  test('2 overlaps', () => {
    expect(XArray.intersection([1, 5, 3, 4], [5, 6, 1, 8])).toStrictEqual([1, 5]);
  });
  test('Single overlap x2', () => {
    expect(XArray.intersection([1, 5, 3, 5], [5, 6, 7, 8])).toStrictEqual([5]);
  });
  test('Full overlap', () => {
    expect(XArray.intersection([5, 6, 7, 8], [5, 6, 7, 8])).toStrictEqual([5, 6, 7, 8]);
  });
  test('Different lengths', () => {
    expect(XArray.intersection([5, 5, 5, 5], [5])).toStrictEqual([5]);
  });
  test('One is empty', () => {
    expect(XArray.intersection([], [1, 2, 3, 4])).toStrictEqual([]);
  });
});

describe('XArray.sumProps', () => {
  test('Normal', () => {
    expect(
      XArray.sumProps([
        { a: 1, b: 'foo', c: 2 },
        { a: 3, b: 'bar', c: 4 },
        { a: 5, b: 'woo', c: 6 },
      ])
    ).toStrictEqual({ a: 9, c: 12 });
  });
  test('a has null', () => {
    expect(
      XArray.sumProps([
        { a: 1, b: 'foo', c: 2 },
        { a: 3, b: 'bar', c: 4 },
        { a: null, b: 'woo', c: 6 },
      ])
    ).toStrictEqual({ a: 4, c: 12 });
  });
  test('c has undefined', () => {
    expect(
      XArray.sumProps([
        { a: 1, b: 'foo', c: 2 },
        { a: 3, b: 'bar', c: 4 },
        { a: 5, b: 'woo', c: undefined },
      ])
    ).toStrictEqual({ a: 9, c: 6 });
  });
  test('a, c has null', () => {
    expect(
      XArray.sumProps([
        { a: 1, b: 'foo', c: 2 },
        { a: 3, b: 'bar', c: null },
        { a: null, b: 'woo', c: 6 },
      ])
    ).toStrictEqual({ a: 4, c: 8 });
  });
  test('No numeric props', () => {
    expect(
      XArray.sumProps([
        { a: 'x', b: 'foo' },
        { a: 'y', b: 'bar' },
        { a: null, b: 'woo' },
      ])
    ).toStrictEqual({});
  });
  test('Empty array', () => {
    expect(XArray.sumProps([])).toStrictEqual({});
  });
});

describe('XArray.symmetricDifference', () => {
  test('No overlap', () => {
    expect(XArray.symmetricDifference([1, 2, 3, 4], [5, 6, 7, 8])).toStrictEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });
  test('Single overlap', () => {
    expect(XArray.symmetricDifference([1, 5, 3, 4], [5, 6, 7, 8])).toStrictEqual([1, 3, 4, 6, 7, 8]);
  });
  test('2 overlaps', () => {
    expect(XArray.symmetricDifference([1, 5, 3, 4], [5, 6, 1, 8])).toStrictEqual([3, 4, 6, 8]);
  });
  test('Single overlap x2', () => {
    expect(XArray.symmetricDifference([1, 5, 3, 5], [5, 6, 7, 8])).toStrictEqual([1, 3, 6, 7, 8]);
  });
  test('Full overlap', () => {
    expect(XArray.symmetricDifference([5, 6, 7, 8], [5, 6, 7, 8])).toStrictEqual([]);
  });
  test('Different lengths', () => {
    expect(XArray.symmetricDifference([5, 3, 5, 2], [5])).toStrictEqual([3, 2]);
  });
  test('One is empty', () => {
    expect(XArray.symmetricDifference([], [1, 2, 3, 4])).toStrictEqual([1, 2, 3, 4]);
  });
  test('Both is empty', () => {
    expect(XArray.symmetricDifference([], [])).toStrictEqual([]);
  });
});

describe('XArray.toObject', () => {
  test('Simple', () => {
    expect(
      XArray.toObject(
        [
          { id: 1, a: 2, b: 'foo' },
          { id: 2, a: 2, b: 'bar' },
          { id: 3, a: 3, b: 'woo' },
        ],
        'id'
      )
    ).toStrictEqual({
      '1': { id: 1, a: 2, b: 'foo' },
      '2': { id: 2, a: 2, b: 'bar' },
      '3': { id: 3, a: 3, b: 'woo' },
    });
  });
  test('Simple 2', () => {
    expect(
      XArray.toObject(
        [
          { id: 1, a: 2, b: 'foo' },
          { id: 2, a: 2, b: 'bar' },
          { id: 3, a: 3, b: 'woo' },
        ],
        'b'
      )
    ).toStrictEqual({
      foo: { id: 1, a: 2, b: 'foo' },
      bar: { id: 2, a: 2, b: 'bar' },
      woo: { id: 3, a: 3, b: 'woo' },
    });
  });
  test('Duplicate property', () => {
    expect(
      XArray.toObject(
        [
          { id: 1, a: 2, b: 'foo' },
          { id: 2, a: 2, b: 'bar' },
          { id: 3, a: 3, b: 'woo' },
        ],
        'a'
      )
    ).toStrictEqual({
      '2': { id: 2, a: 2, b: 'bar' },
      '3': { id: 3, a: 3, b: 'woo' },
    });
  });
  test('All ids same', () => {
    expect(
      XArray.toObject(
        [
          { id: 1, a: 2, b: 'foo' },
          { id: 1, a: 2, b: 'bar' },
          { id: 1, a: 3, b: 'woo' },
        ],
        'id'
      )
    ).toStrictEqual({
      '1': { id: 1, a: 3, b: 'woo' },
    });
  });
  test('No items', () => {
    expect(XArray.toObject([] as { id: number; a: number; b: string }[], 'id')).toStrictEqual({});
  });
});

describe('XArray.toObjectMulti', () => {
  test('Simple', () => {
    expect(
      XArray.toObjectMulti(
        [
          { id: 1, a: 2, b: 'foo' },
          { id: 2, a: 2, b: 'bar' },
          { id: 3, a: 3, b: 'woo' },
        ],
        'id'
      )
    ).toStrictEqual({
      '1': [{ id: 1, a: 2, b: 'foo' }],
      '2': [{ id: 2, a: 2, b: 'bar' }],
      '3': [{ id: 3, a: 3, b: 'woo' }],
    });
  });
  test('Simple 2', () => {
    expect(
      XArray.toObjectMulti(
        [
          { id: 1, a: 2, b: 'foo' },
          { id: 2, a: 2, b: 'bar' },
          { id: 3, a: 3, b: 'woo' },
        ],
        'b'
      )
    ).toStrictEqual({
      foo: [{ id: 1, a: 2, b: 'foo' }],
      bar: [{ id: 2, a: 2, b: 'bar' }],
      woo: [{ id: 3, a: 3, b: 'woo' }],
    });
  });
  test('Duplicate property', () => {
    expect(
      XArray.toObjectMulti(
        [
          { id: 1, a: 2, b: 'foo' },
          { id: 2, a: 2, b: 'bar' },
          { id: 3, a: 3, b: 'woo' },
        ],
        'a'
      )
    ).toStrictEqual({
      '2': [
        { id: 1, a: 2, b: 'foo' },
        { id: 2, a: 2, b: 'bar' },
      ],
      '3': [{ id: 3, a: 3, b: 'woo' }],
    });
  });
  test('All ids same', () => {
    expect(
      XArray.toObjectMulti(
        [
          { id: 1, a: 2, b: 'foo' },
          { id: 1, a: 2, b: 'bar' },
          { id: 1, a: 3, b: 'woo' },
        ],
        'id'
      )
    ).toStrictEqual({
      '1': [
        { id: 1, a: 2, b: 'foo' },
        { id: 1, a: 2, b: 'bar' },
        { id: 1, a: 3, b: 'woo' },
      ],
    });
  });
  test('No items', () => {
    expect(XArray.toObjectMulti([] as { id: number; a: number; b: string }[], 'id')).toStrictEqual({});
  });
});
