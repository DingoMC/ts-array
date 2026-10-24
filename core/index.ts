export type ArraySortOrder = 'asc' | 'desc';

type ValidObjectKeys<T> = {
  [K in keyof T]: T[K] extends number | string ? K : never;
}[keyof T];

type NumericKeys<T> = {
  [K in keyof T]: T[K] extends number ? K : never;
}[keyof T];

type SumPropsResult<T> = {
  [K in NumericKeys<T>]: number;
};

export default class XArray {
  /**
   * Sorts an array of numbers by increasing/decreasing values
   * @param array Input array
   * @param order Sort order. Default `'asc'`.
   * @returns Sorted array
   */
  static toSortedNum(array: number[], order: ArraySortOrder = 'asc') {
    return array.toSorted((a, b) => (order === 'asc' ? a - b : b - a));
  }

  /**
   * Sum array of numbers
   * @param array Input array
   * @param initialValue Initial value. Default `0`.
   * @returns Array sum
   */
  static sum(array: number[], initialValue: number = 0) {
    return array.reduce((acc, cv) => acc + cv, initialValue);
  }

  /**
   * Get arithmetic mean of numbers
   * @param array Input array
   * @param onNoItems Return value on no items. Default `0`.
   * @returns Array mean
   */
  static mean(array: number[], onNoItems: number = 0) {
    if (!array.length) return onNoItems;
    return this.sum(array) / array.length;
  }

  /**
   * Return product of array numbers
   * @param array Input array
   * @param initialValue Initial value. Default `1`.
   * @returns Array product
   */
  static product(array: number[], initialValue: number = 1) {
    return array.reduce((acc, cv) => acc * cv, initialValue);
  }

  /**
   * Return number of array items satisfying given predicate.
   * @param array Input array
   * @param filterFn Filter function predicate
   * @returns Filtered items count or `array.length` if predicate was not provided
   */
  static count<T>(array: T[], filterFn?: (value: T, index: number, array: T[]) => boolean) {
    if (filterFn === undefined) return array.length;
    return array.filter(filterFn).length;
  }

  /**
   * Change item(s) in `array` using `mapper` if `condition` is satisfied.
   * @param array Input array
   * @param condition Condition for changing items
   * @param mapper Transform function (Must return same type)
   * @returns Modified array
   */
  static mapIf<T>(array: T[], condition: (value: T, index: number, array: T[]) => boolean, mapper: (value: T, index: number, array: T[]) => T) {
    return array.map((v, i, a) => {
      if (condition(v, i, a)) return mapper(v, i, a);
      if (typeof v === 'object') return { ...v };
      return v;
    });
  }

  /**
   * Returns `true` if array is empty. `false` otherwise.
   * @param array Input array
   */
  static isEmpty<T>(array: T[]) {
    return !array.length;
  }

  /**
   * Return array of values from given object property
   * @param array Input array
   * @param propKey Key property to pick from
   * @returns Array of values under `propKey` property
   */
  static pick<T extends object, K extends keyof T>(array: T[], propKey: K) {
    return array.map((v) => v[propKey] as T[K]);
  }

  /**
   * Return array of objects with `propKeys`
   * @param array Input array
   * @param propKeys Key properties to pick from
   * @returns Array of objects with `propKeys` properties
   */
  static pickProps<T extends object, K extends keyof T>(array: T[], propKeys: K[]): Pick<T, K>[] {
    return array.map((v) => Object.fromEntries(propKeys.map((key) => [key, v[key]])) as Pick<T, K>);
  }

  private static objectDeepEqual(a: unknown, b: unknown) {
    if (a === b) return true;
    if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false;
    if (Array.isArray(a) && Array.isArray(b)) {
      if (a.length !== b.length) return false;
      for (let i = 0; i < a.length; i++) {
        if (!this.objectDeepEqual(a[i], b[i])) return false;
      }
      return true;
    }
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    const aKeys = Object.keys(a as object);
    const bKeys = Object.keys(b as object);
    if (aKeys.length !== bKeys.length) return false;
    for (const key of aKeys) {
      if (!bKeys.includes(key)) return false;
      if (!this.objectDeepEqual((a as any)[key], (b as any)[key])) return false;
    }
    return true;
  }

  /**
   * Return unique array of elements (deep comparison)
   * @param array Input array
   * @returns Array with unique elements
   */
  static unique<T>(array: T[]) {
    const result: T[] = [];
    for (const item of array) {
      if (!result.some((other) => this.objectDeepEqual(item, other))) {
        result.push(item);
      }
    }
    return result;
  }

  /**
   * Returns `true` if array has duplicates. `false` otherwise.
   * @param array Input array
   */
  static hasDuplicates<T>(array: T[]) {
    return array.length > this.unique(array).length;
  }

  /**
   * Count number of occurences of each element in the array
   * @param array Input array
   * @returns Array of value, count pairs
   */
  static countOccurences<T>(array: T[]) {
    const occ: { value: T; count: number }[] = [];
    for (const item of array) {
      const fIdx = occ.findIndex((o) => this.objectDeepEqual(item, o.value));
      if (fIdx === -1) occ.push({ value: item, count: 1 });
      else occ[fIdx].count++;
    }
    return occ;
  }

  /**
   * Shuffle an array using Fisher-Yates shuffle
   * @param array Input array
   * @returns shuffled array
   */
  static shuffle<T>(array: T[]) {
    const result = [...array];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  /**
   * Return unique items, which exist in both `a` and `b` array.
   * @param a Input array a
   * @param b Input array b
   * @returns Array intersection with unique items (items from `a` first)
   */
  static intersection<T>(a: T[], b: T[]) {
    const result: T[] = [];
    for (const itmA of a) {
      if (b.find((itmB) => this.objectDeepEqual(itmA, itmB))) result.push(itmA);
    }
    for (const itmB of b) {
      if (a.find((itmA) => this.objectDeepEqual(itmA, itmB))) result.push(itmB);
    }
    return this.unique(result);
  }

  private static objectEntries<T extends object>(o: T) {
    return Object.entries(o) as Array<[keyof T, (typeof o)[keyof T]]>;
  }

  /**
   * Sum numeric properties of array of objects.
   * @param array Input array
   * @returns Object containing summed up numeric properties from array
   * @example
   * ```ts
   * const array: { a: number; b: string; c: number }[] = [
   *   { a: 1, b: 'foo', c: 2 },
   *   { a: 3, b: 'bar', c: 4 },
   * ];
   * console.log(XArray.sumProps(array)); // { a: 4, c: 6 }
   * ```
   */
  static sumProps<T extends object>(array: T[]): SumPropsResult<T> {
    const result: Record<string, number> = {};
    const filteredKeys = this.unique(
      array.flatMap((v) =>
        this.objectEntries(v)
          .filter(([, v]) => typeof v === 'number')
          .map(([k]) => k)
      )
    );
    for (const obj of array) {
      for (const key of filteredKeys) {
        const value = obj[key];
        if (typeof value === 'number' || value === undefined || value === null) {
          result[key as string] = (result[key as string] ?? 0) + (typeof value === 'number' ? value : 0);
        }
      }
    }
    return result as SumPropsResult<T>;
  }

  /**
   * Returns new array with elements from `a` and `b`, but not if they exist in both `a` & `b`
   * @param a Input array a
   * @param b Input array b
   * @returns `a + b - (a x b)`
   */
  static symmetricDifference<T>(a: T[], b: T[]) {
    const uA = this.unique(a);
    const uB = this.unique(b);
    return [
      ...uA.filter((itmA) => !uB.find((itmB) => this.objectDeepEqual(itmA, itmB))),
      ...uB.filter((itmB) => !uA.find((itmA) => this.objectDeepEqual(itmA, itmB))),
    ];
  }

  /**
   * Return an object created from `array` where keys are taken from `keyProp` element property.
   * When duplicate values exist under `keyProp` only last value is stored.
   * @param array Input array
   * @param keyProp array element object key, which values are either `string` or `number`
   * @returns Object with entries `{ [key: string]: T }`
   */
  static toObject<T extends object>(array: T[], keyProp: ValidObjectKeys<T>) {
    return Object.fromEntries(array.map((v) => (typeof v[keyProp] === 'number' ? [v[keyProp].toFixed(0), v] : [v[keyProp], v]))) as {
      [key: string]: T;
    };
  }

  /**
   * Return an object created from `array` where keys are taken from `keyProp` element property.
   * All values matching by `keyProp` value are stored for each key in an array `T[]`
   * @param array Input array
   * @param keyProp array element object key, which values are either `string` or `number`
   * @returns Object with entries `{ [key: string]: T[] }`
   */
  static toObjectMulti<T extends object>(array: T[], keyProp: ValidObjectKeys<T>) {
    return Object.fromEntries(this.unique(this.pick(array, keyProp)).map((key) => [key, array.filter((v) => v[keyProp] === key)])) as {
      [key: string]: T[];
    };
  }
}
