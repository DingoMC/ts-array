import ArrayX from '.';
import { SumPropsResult, ValidObjectKeys } from './types';
import { objectDeepEqual, objectEntries } from './utils';

export default class ArrayO<T extends object> extends ArrayX<T> {
  constructor(len?: number) {
    super(len);
    Object.setPrototypeOf(this, ArrayO.prototype);
  }

  /**
   * Initialize ArrayO using spread list items
   * @param items
   */
  static fromO<T extends object>(...items: T[]) {
    const arr = new ArrayO<T>();
    arr.push(...items);
    return arr;
  }

  // Array methods overriding native Array methods to return ArrayO instead of ArrayX
  /**
   * Same as `map` but returns `ArrayO` instead of `ArrayX`.
   */
  mapO<U extends object>(mapper: (value: T, index: number, array: T[]) => U) {
    return ArrayO.fromO<U>(...super.map(mapper));
  }

  filter(predicate: (value: T, index: number, array: T[]) => boolean): ArrayO<T> {
    return ArrayO.fromO(...super.filter(predicate));
  }

  slice(start?: number, end?: number) {
    return ArrayO.fromO(...super.slice(start, end));
  }

  toSorted(compareFn?: (a: T, b: T) => number) {
    return ArrayO.fromO(...super.toSorted(compareFn));
  }

  toReversed() {
    return ArrayO.fromO<T>(...super.toReversed());
  }

  toSpliced(start: number, deleteCount: number, ...items: T[]) {
    return ArrayO.fromO<T>(...super.toSpliced(start, deleteCount, ...items));
  }

  // ArrayX methods overriding native ArrayX methods to return ArrayO instead of ArrayX

  mapIf(condition: (value: T, index: number, array: T[]) => boolean, mapper: (value: T, index: number, array: T[]) => T) {
    return ArrayO.fromO<T>(
      ...this.map((v, i, a) => {
        if (condition(v, i, a)) return { ...mapper(v, i, a) };
        return { ...v };
      })
    );
  }

  unique() {
    return ArrayO.fromO<T>(...super.unique());
  }

  intersection(other: T[]) {
    return ArrayO.fromO<T>(...super.intersection(other));
  }

  symmetricDifference(other: T[]) {
    return ArrayO.fromO<T>(...super.symmetricDifference(other));
  }

  toShuffled() {
    return ArrayO.fromO<T>(...super.toShuffled());
  }

  /**
   * Return array of values using given object property
   * @param propKey Key property to pick from
   * @returns Array of values under `propKey` property
   */
  pick<K extends keyof T>(propKey: K) {
    return ArrayX.from(...this.map((v) => v[propKey] as T[K]));
  }

  /**
   * Return array of objects with `propKeys`
   * @param propKeys Key properties to pick from
   * @returns Array of objects with `propKeys` properties
   */
  pickProps<K extends keyof T>(propKeys: K[]) {
    return ArrayO.fromO(...this.map((v) => Object.fromEntries(propKeys.map((key) => [key, v[key]])) as Pick<T, K>));
  }

  /**
   * Remove object property in array of objects. Returns new array of objects without removed property.
   * @param propKey Key property to remove
   * @returns Array of objects without `propKey` property
   */
  removeProp<K extends keyof T>(propKey: K) {
    return ArrayO.fromO(
      ...this.map((v) => {
        const { [propKey]: _, ...rest } = v;
        return rest as Omit<T, K>;
      })
    );
  }

  /**
   * Remove object properties in array of objects. Returns new array of objects without removed properties.
   * @param propKeys Property keys to remove
   * @returns Array of objects without `propKeys` properties
   */
  removeProps<K extends keyof T>(propKeys: K[]) {
    return ArrayO.fromO(
      ...this.map((v) => {
        const rest = { ...v };
        for (const key of propKeys) {
          delete rest[key];
        }
        return rest as Omit<T, K>;
      })
    );
  }

  /**
   * Rename object property in array of objects. Returns new array of objects with renamed property.
   * @param oldKey Old property key to rename
   * @param newKey New property key
   * @returns Array of objects with renamed property
   */
  renameProp<K extends keyof T, N extends string>(oldKey: K, newKey: N) {
    return ArrayO.fromO(
      ...this.map((v) => {
        const { [oldKey]: oldValue, ...rest } = v;
        return { ...rest, [newKey]: oldValue } as Omit<T, K> & Record<N, T[K]>;
      })
    );
  }

  /**
   * Sum numeric properties of array of objects.
   * @returns Object containing summed up numeric properties from array
   * @example
   * ```ts
   * const array = new XArray(
   *   { a: 1, b: 'foo', c: 2 },
   *   { a: 3, b: 'bar', c: 4 },
   * );
   * console.log(array.sumProps()); // { a: 4, c: 6 }
   * ```
   */
  sumProps(): SumPropsResult<T> {
    const result: Record<string, number> = {};
    const filteredKeys = ArrayX.from<keyof T>(
      ...this.flatMap((v) =>
        objectEntries(v)
          .filter(([, v]) => typeof v === 'number')
          .map(([k]) => k)
      )
    ).unique();
    for (const obj of this) {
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
   * Return unique array of elements by given object property (deep comparison)
   * In case of duplicate values, first value is kept.
   * @param key Property key to compare by
   * @returns Unique array of elements by given object property
   */
  uniqueBy<K extends keyof T>(key: K) {
    const result: T[] = [];
    for (const item of this) {
      if (!result.some((other) => objectDeepEqual(item[key], other[key]))) {
        result.push(item);
      }
    }
    return ArrayX.from<T>(...result);
  }

  aggregateBy<K extends keyof T>(key: K, aggregator: (acc: T, item: T) => T) {
    const result: Record<string, T[]> = {};
    for (const item of this) {
      const keyValue = item[key];
      if (typeof keyValue === 'string' || typeof keyValue === 'number') {
        const keyString = typeof keyValue === 'number' ? keyValue.toString() : keyValue;
        if (!result[keyString]) {
          result[keyString] = [];
        }
        result[keyString].push(item);
      }
    }
    return ArrayO.fromO<T>(...Object.values(result).map((group) => group.reduce(aggregator)));
  }

  /**
   * Return an object created from array where keys are taken from `keyProp` element property.
   * When duplicate values exist under `keyProp` only last value is stored.
   * @param keyProp array element object key, which values are either `string` or `number`
   * @returns Object with entries `{ [key: string]: T }`
   */
  toObject(keyProp: ValidObjectKeys<T>) {
    return Object.fromEntries(this.map((v) => (typeof v[keyProp] === 'number' ? [v[keyProp].toFixed(0), v] : [v[keyProp], v]))) as {
      [key: string]: T;
    };
  }

  /**
   * Return an object created from array where keys are taken from `keyProp` element property.
   * All values matching by `keyProp` value are stored for each key in an array `T[]`
   * @param keyProp array element object key, which values are either `string` or `number`
   * @returns Object with entries `{ [key: string]: T[] }`
   */
  toObjectMulti(keyProp: ValidObjectKeys<T>) {
    return Object.fromEntries(
      this.pick(keyProp)
        .unique()
        .map((key) => [key, this.filter((v) => v[keyProp] === key)])
    ) as {
      [key: string]: T[];
    };
  }
}
