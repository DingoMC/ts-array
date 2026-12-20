export type ArraySortOrder = 'asc' | 'desc';

export type ValidObjectKeys<T> = {
  [K in keyof T]: T[K] extends number | string ? K : never;
}[keyof T];

export type NumericKeys<T> = {
  [K in keyof T]: T[K] extends number ? K : never;
}[keyof T];

export type SumPropsResult<T> = {
  [K in NumericKeys<T>]: number;
};
