import { objectDeepEqual } from './utils';

export default class ArrayX<T> extends Array<T> {
  // Initialize ArrayX with a length (default 0)
  constructor(len?: number) {
    super(len ?? 0);
    Object.setPrototypeOf(this, ArrayX.prototype);
  }

  /**
   * Initialize ArrayX using spread list items
   * @param items
   */
  static from<T>(...items: T[]) {
    const arr = new ArrayX<T>();
    arr.push(...items);
    return arr;
  }

  // Methods overriding native Array methods to return ArrayX instead of Array

  map<U>(mapper: (value: T, index: number, array: T[]) => U) {
    return ArrayX.from<U>(...super.map(mapper));
  }

  filter(predicate: (value: T, index: number, array: T[]) => boolean) {
    return ArrayX.from<T>(...super.filter(predicate));
  }

  slice(start?: number, end?: number) {
    return ArrayX.from<T>(...super.slice(start, end));
  }

  toSorted(compareFn?: (a: T, b: T) => number) {
    return ArrayX.from<T>(...super.toSorted(compareFn));
  }

  toReversed() {
    return ArrayX.from<T>(...super.toReversed());
  }

  toSpliced(start: number, deleteCount: number, ...items: T[]) {
    return ArrayX.from<T>(...super.toSpliced(start, deleteCount, ...items));
  }

  /**
   * Return number of array items satisfying given predicate.
   * @param filterFn Filter function predicate
   * @returns Filtered items count or `array.length` if predicate was not provided
   */
  count(filterFn?: (value: T, index: number, array: T[]) => boolean) {
    if (filterFn === undefined) return this.length;
    return this.filter(filterFn).length;
  }

  /** Return modified copy of the array using `mapper` on items if `condition` is satisfied.
   * @param condition Condition for changing items
   * @param mapper Transform function (Must return same type)
   * @returns Modified array
   */
  mapIf(condition: (value: T, index: number, array: T[]) => boolean, mapper: (value: T, index: number, array: T[]) => T) {
    return ArrayX.from(
      ...this.map((v, i, a) => {
        if (condition(v, i, a)) return mapper(v, i, a);
        if (typeof v === 'object') return { ...v };
        return v;
      })
    );
  }

  /**
   * Return unique array of elements (deep comparison)
   * @returns Array with unique elements
   */
  unique() {
    const result: T[] = [];
    for (const item of this) {
      if (!result.some((other) => objectDeepEqual(item, other))) {
        result.push(item);
      }
    }
    return ArrayX.from(...result);
  }

  /**
   * Count number of occurences of each element in the array
   * @returns Array of value, count pairs
   */
  countOccurences() {
    const occ: { value: T; count: number }[] = [];
    for (const item of this) {
      const fIdx = occ.findIndex((o) => objectDeepEqual(item, o.value));
      if (fIdx === -1) occ.push({ value: item, count: 1 });
      else occ[fIdx].count++;
    }
    return occ;
  }

  /**
   * Return most common element(s) in the array (deep comparison)
   * @returns Array of most common element(s) or empty array if source array is empty
   */
  dominant() {
    const occ = this.countOccurences();
    if (!occ.length) return [];
    let max = Math.max(...occ.map((o) => o.count));
    return occ.filter((o) => o.count === max).map((o) => o.value);
  }

  /**
   * Return unique items, which exist in both `this` and `other` array.
   * @param other Other array
   * @returns Array intersection with unique items (items from `this` first)
   */
  intersection(other: T[]) {
    const result = new ArrayX<T>();
    for (const itmA of this) {
      if (other.find((itmB) => objectDeepEqual(itmA, itmB))) result.push(itmA);
    }
    for (const itmB of other) {
      if (this.find((itmA) => objectDeepEqual(itmA, itmB))) result.push(itmB);
    }
    return result.unique();
  }

  /**
   * Returns new array with elements from `this` and `other`, but not if they exist in both `this` & `other`
   * @param other Other array
   * @returns `a + b - (a x b)`
   */
  symmetricDifference(other: T[]) {
    const uA = this.unique();
    const uB = ArrayX.from(...other).unique();
    return ArrayX.from(
      ...uA.filter((itmA) => !uB.find((itmB) => objectDeepEqual(itmA, itmB))),
      ...uB.filter((itmB) => !uA.find((itmA) => objectDeepEqual(itmA, itmB)))
    );
  }

  /**
   * Return shuffled array using Fisher-Yates shuffle
   * @returns shuffled array
   */
  toShuffled() {
    const result = [...this];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return ArrayX.from(...result);
  }

  get isEmpty() {
    return !this.length;
  }

  get isNotEmpty() {
    return !!this.length;
  }

  get hasDuplicates() {
    return this.length > this.unique().length;
  }

  get isUnique() {
    return this.length === this.unique().length;
  }
}
