import ArrayX from '.';
import { ArraySortOrder } from './types';

export default class ArrayN extends ArrayX<number> {
  constructor(len?: number) {
    super(len);
    Object.setPrototypeOf(this, ArrayN.prototype);
  }

  /**
   * Initialize ArrayN using spread list items
   * @param items
   */
  static fromN(...items: number[]) {
    const arr = new ArrayN();
    arr.push(...items);
    return arr;
  }

  // Array methods overriding native Array methods to return ArrayN instead of ArrayX
  /**
   * Same as `map` but returns `ArrayN` instead of `ArrayX`.
   */
  mapN(mapper: (value: number, index: number, array: number[]) => number) {
    return ArrayN.fromN(...super.map(mapper));
  }

  filter(predicate: (value: number, index: number, array: number[]) => boolean) {
    return ArrayN.fromN(...super.filter(predicate));
  }

  slice(start?: number, end?: number) {
    return ArrayN.fromN(...super.slice(start, end));
  }

  toSorted(compareFn?: (a: number, b: number) => number) {
    return ArrayN.fromN(...super.toSorted(compareFn));
  }

  toReversed() {
    return ArrayN.fromN(...super.toReversed());
  }

  toSpliced(start: number, deleteCount: number, ...items: number[]) {
    return ArrayN.fromN(...super.toSpliced(start, deleteCount, ...items));
  }

  // ArrayX methods overriding native ArrayX methods to return ArrayN instead of ArrayX

  mapIf(condition: (value: number, index: number, array: number[]) => boolean, mapper: (value: number, index: number, array: number[]) => number) {
    return ArrayN.fromN(
      ...this.map((v, i, a) => {
        if (condition(v, i, a)) return mapper(v, i, a);
        return v;
      })
    );
  }

  unique() {
    return ArrayN.fromN(...super.unique());
  }

  intersection(other: number[]) {
    return ArrayN.fromN(...super.intersection(other));
  }

  symmetricDifference(other: number[]) {
    return ArrayN.fromN(...super.symmetricDifference(other));
  }

  toShuffled() {
    return ArrayN.fromN(...super.toShuffled());
  }

  /**
   * Sum array of numbers
   * @param initialValue Initial value. Default `0`.
   * @returns Array sum
   */
  sum(initialValue: number = 0) {
    return this.reduce((acc, cv) => acc + cv, initialValue);
  }

  /**
   * Sorts an array of numbers by increasing/decreasing values
   * @param order Sort order. Default `'asc'`.
   * @returns Sorted array
   */
  toSortedNum(order: ArraySortOrder = 'asc') {
    return this.toSorted((a, b) => (order === 'asc' ? a - b : b - a));
  }

  /**
   * Get arithmetic mean of numbers
   * @param onNoItems Return value on no items. Default `0`.
   * @returns Array mean
   */
  mean(onNoItems: number = 0) {
    if (!this.length) return onNoItems;
    return this.sum() / this.length;
  }

  /**
   * Return product of array numbers
   * @param initialValue Initial value. Default `1`.
   * @returns Array product
   */
  product(initialValue: number = 1) {
    return this.reduce((acc, cv) => acc * cv, initialValue);
  }
}
