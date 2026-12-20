import { describe, expect, test } from '@jest/globals';
import ArrayN from '../core/number';

const EXAMPLE_A = [2, 0, 1, 3, 4, 5, 6, 7, 8, 9];
const EXAMPLE_C = [1, 1, 1, 1, 1, 1];
const EXAMPLE_E = [1];

describe('ArrayN.constructor', () => {
  test('Empty', () => {
    expect(new ArrayN()).toStrictEqual([]);
  });
  test('Some items', () => {
    expect(ArrayN.fromN(0, 1, 2)).toStrictEqual([0, 1, 2]);
  });
  test('From array', () => {
    const a = ArrayN.fromN(...EXAMPLE_E);
    expect(a).toStrictEqual([1]);
  });
  test('From another ArrayN object', () => {
    const a = ArrayN.fromN(...EXAMPLE_A);
    expect(ArrayN.fromN(...a)).toStrictEqual([...EXAMPLE_A]);
  });
});

describe('ArrayN.sum', () => {
  test('Empty', () => {
    expect(new ArrayN().sum()).toStrictEqual(0);
  });
  test('1 item', () => {
    expect(ArrayN.fromN(...EXAMPLE_E).sum()).toStrictEqual(1);
  });
  test('Some items', () => {
    expect(ArrayN.fromN(...EXAMPLE_A).sum()).toStrictEqual(45);
  });
  test('Initial value', () => {
    expect(ArrayN.fromN(...EXAMPLE_A).sum(5)).toStrictEqual(50);
  });
});

describe('ArrayN.toSortedNum', () => {
  test('Empty', () => {
    expect(new ArrayN().toSortedNum()).toStrictEqual([]);
  });
  test('1 item', () => {
    expect(ArrayN.fromN(...EXAMPLE_E).toSortedNum()).toStrictEqual([1]);
  });
  test('Some items', () => {
    expect(ArrayN.fromN(...EXAMPLE_A).toSortedNum()).toStrictEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });
  test('Descending', () => {
    expect(ArrayN.fromN(...EXAMPLE_A).toSortedNum('desc')).toStrictEqual([9, 8, 7, 6, 5, 4, 3, 2, 1, 0]);
  });
});

describe('ArrayN.mean', () => {
  test('Empty', () => {
    expect(new ArrayN().mean()).toStrictEqual(0);
  });
  test('Empty - custom onNoItems', () => {
    expect(new ArrayN().mean(-1)).toStrictEqual(-1);
  });
  test('1 item', () => {
    expect(ArrayN.fromN(...EXAMPLE_E).mean()).toStrictEqual(1);
  });
  test('Some items', () => {
    expect(ArrayN.fromN(...EXAMPLE_A).mean()).toStrictEqual(4.5);
  });
});

describe('ArrayN.product', () => {
  test('Empty', () => {
    expect(new ArrayN().product()).toStrictEqual(1);
  });
  test('1 item', () => {
    expect(ArrayN.fromN(...EXAMPLE_E).product()).toStrictEqual(1);
  });
  test('Some items', () => {
    expect(ArrayN.fromN(...EXAMPLE_C).product()).toStrictEqual(1);
  });
  test('Empty - Initial value', () => {
    expect(new ArrayN().product(0)).toStrictEqual(0);
  });
});
