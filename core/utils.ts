export function objectDeepEqual(a: unknown, b: unknown) {
  if (a === b) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (!objectDeepEqual(a[i], b[i])) return false;
    }
    return true;
  }
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const aKeys = Object.keys(a as object);
  const bKeys = Object.keys(b as object);
  if (aKeys.length !== bKeys.length) return false;
  for (const key of aKeys) {
    if (!bKeys.includes(key)) return false;
    if (!objectDeepEqual((a as any)[key], (b as any)[key])) return false;
  }
  return true;
}

export function objectEntries<T extends object>(o: T) {
  return Object.entries(o) as Array<[keyof T, (typeof o)[keyof T]]>;
}
