import { describe, expect, test } from '@jest/globals';
import ArrayO from '../core/object';

const EXAMPLE_A = [
  { a: 1, b: 'foo', c: 2 },
  { a: 3, b: 'bar', c: 4 },
  { a: 5, b: 'baz', c: 6 },
  { a: 7, b: 'qux', c: 8 },
  { a: 9, b: 'quux', c: 10 },
];
const EXAMPLE_B = [{ a: 5, b: 'baz', c: 6 }];
const EXAMPLE_C = [
  { a: 1, b: 'foo', c: 2 },
  { a: 3, b: 'bar', c: 4 },
  { a: 5, b: 'baz', c: 6 },
  { a: 7, b: 'foo', c: 8 },
  { a: 9, b: 'bar', c: 10 },
];

describe('ArrayO.constructor', () => {
  test('Empty', () => {
    expect(new ArrayO()).toStrictEqual([]);
  });
  test('From array', () => {
    const a = ArrayO.fromO(...EXAMPLE_A);
    expect(a).toStrictEqual([...EXAMPLE_A]);
  });
  test('From another ArrayN object', () => {
    const a = ArrayO.fromO(...EXAMPLE_A);
    expect(ArrayO.fromO(...a)).toStrictEqual([...EXAMPLE_A]);
  });
});

describe('ArrayO.pick', () => {
  test('Empty', () => {
    expect(new ArrayO().pick('' as never)).toStrictEqual([]);
  });
  test('1 item', () => {
    expect(ArrayO.fromO(...EXAMPLE_B).pick('a')).toStrictEqual([5]);
  });
  test('Some items', () => {
    expect(ArrayO.fromO(...EXAMPLE_A).pick('b')).toStrictEqual(['foo', 'bar', 'baz', 'qux', 'quux']);
  });
});

describe('ArrayO.pickProps', () => {
  test('Empty', () => {
    expect(new ArrayO().pickProps(['' as never])).toStrictEqual([]);
  });
  test('1 item', () => {
    expect(ArrayO.fromO(...EXAMPLE_B).pickProps(['a', 'c'])).toStrictEqual([{ a: 5, c: 6 }]);
  });
  test('Some items', () => {
    expect(ArrayO.fromO(...EXAMPLE_A).pickProps(['b', 'c'])).toStrictEqual([
      { b: 'foo', c: 2 },
      { b: 'bar', c: 4 },
      { b: 'baz', c: 6 },
      { b: 'qux', c: 8 },
      { b: 'quux', c: 10 },
    ]);
  });
  test('No props', () => {
    expect(ArrayO.fromO(...EXAMPLE_A).pickProps([])).toStrictEqual([{}, {}, {}, {}, {}]);
  });
});

describe('ArrayO.removeProp', () => {
  test('Some items', () => {
    expect(ArrayO.fromO(...EXAMPLE_A).removeProp('a')).toStrictEqual([
      { b: 'foo', c: 2 },
      { b: 'bar', c: 4 },
      { b: 'baz', c: 6 },
      { b: 'qux', c: 8 },
      { b: 'quux', c: 10 },
    ]);
  });
});

describe('ArrayO.removeProps', () => {
  test('Some items', () => {
    expect(ArrayO.fromO(...EXAMPLE_A).removeProps(['b', 'c'])).toStrictEqual([{ a: 1 }, { a: 3 }, { a: 5 }, { a: 7 }, { a: 9 }]);
  });
  test('No props', () => {
    expect(ArrayO.fromO(...EXAMPLE_A).removeProps([])).toStrictEqual([...EXAMPLE_A]);
  });
  test('All props', () => {
    expect(ArrayO.fromO(...EXAMPLE_A).removeProps(['a', 'b', 'c'])).toStrictEqual([{}, {}, {}, {}, {}]);
  });
});

describe('ArrayO.renameProp', () => {
  test('Some items', () => {
    expect(ArrayO.fromO(...EXAMPLE_A).renameProp('a', 'd')).toStrictEqual([
      { d: 1, b: 'foo', c: 2 },
      { d: 3, b: 'bar', c: 4 },
      { d: 5, b: 'baz', c: 6 },
      { d: 7, b: 'qux', c: 8 },
      { d: 9, b: 'quux', c: 10 },
    ]);
  });
});

describe('ArrayO.sumProps', () => {
  test('Some items', () => {
    expect(ArrayO.fromO(...EXAMPLE_A).sumProps()).toStrictEqual({ a: 25, c: 30 });
  });
});

describe('ArrayO.uniqueBy', () => {
  test('Some items', () => {
    expect(ArrayO.fromO(...EXAMPLE_C).uniqueBy('b')).toStrictEqual([
      { a: 1, b: 'foo', c: 2 },
      { a: 3, b: 'bar', c: 4 },
      { a: 5, b: 'baz', c: 6 },
    ]);
  });
});

describe('ArrayO.aggregateBy', () => {
  test('Some items', () => {
    expect(ArrayO.fromO(...EXAMPLE_C).aggregateBy('b', (acc, cv) => ({ ...acc, a: acc.a + cv.a, c: acc.c + cv.c }))).toStrictEqual([
      { a: 8, b: 'foo', c: 10 },
      { a: 12, b: 'bar', c: 14 },
      { a: 5, b: 'baz', c: 6 },
    ]);
  });
});

describe('ArrayO.toObject', () => {
  test('Some items', () => {
    expect(ArrayO.fromO(...EXAMPLE_C).toObject('b')).toStrictEqual({
      foo: { a: 7, b: 'foo', c: 8 },
      bar: { a: 9, b: 'bar', c: 10 },
      baz: { a: 5, b: 'baz', c: 6 },
    });
  });
});

describe('ArrayO.toObjectMulti', () => {
  test('Some items', () => {
    expect(ArrayO.fromO(...EXAMPLE_C).toObjectMulti('b')).toStrictEqual({
      foo: [
        { a: 1, b: 'foo', c: 2 },
        { a: 7, b: 'foo', c: 8 },
      ],
      bar: [
        { a: 3, b: 'bar', c: 4 },
        { a: 9, b: 'bar', c: 10 },
      ],
      baz: [{ a: 5, b: 'baz', c: 6 }],
    });
  });
});
