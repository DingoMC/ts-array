import ArrayX from './core';
import ArrayN from './core/number';
import ArrayO from './core/object';

const base = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];
const a = ArrayX.from(...base);
const b = a.map((v) => v.toUpperCase());
const c = a.filter((v) => v < 'e');
const d = a.slice(2, 5);
const e = a.toSorted((a, b) => b.localeCompare(a));
const f = a.toReversed();
const g = a.toSpliced(2, 3, 'x', 'y', 'z');
const h = a.count((v) => v < 'e');
const i = a.mapIf(
  (v) => v < 'e',
  (v) => v.toUpperCase()
);
const j = a.toSpliced(2, 3, 'x', 'x', 'x').unique();
const k = a.countOccurences();
const l = a.intersection(['a', 'b', 'x', 'y']);
const m = a.symmetricDifference(['a', 'b', 'x', 'y']);
const n = a.toShuffled();
console.log('base:', base);
console.log('a:', a);
console.log('b:', b);
console.log('c:', c);
console.log('d:', d);
console.log('e:', e);
console.log('f:', f);
console.log('g:', g);
console.log('h:', h);
console.log('i:', i);
console.log('j:', j);
console.log('k:', k);
console.log('l:', l);
console.log('m:', m);
console.log('n:', n);
console.log('a.isEmpty:', a.isEmpty);
console.log('a.isNotEmpty:', a.isNotEmpty);
console.log('a.hasDuplicates:', a.hasDuplicates);
console.log('a.isUnique:', a.isUnique);

const baseN = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const aN = new ArrayN(...baseN);
const bN = aN.mapN((v) => v * 2);
const cN = aN.filter((v) => v % 2 === 0);
const dN = aN.slice(2, 5);
const eN = aN.toSorted((a, b) => b - a);
const fN = aN.toReversed();
const gN = aN.toSpliced(2, 3, 20, 30, 40);
const hN = aN.count((v) => v % 2 === 0);
const iN = aN.mapIf(
  (v) => v % 2 === 0,
  (v) => v * 2
);
const jN = aN.toSpliced(2, 3, 20, 20, 20).unique();
const kN = aN.countOccurences();
const lN = aN.intersection([1, 2, 20, 30]);
const mN = aN.symmetricDifference([1, 2, 20, 30]);
const nN = aN.toShuffled();
const aSum = aN.sum();
const aMean = aN.mean();
const aProduct = aN.product();

console.log('baseN:', baseN);
console.log('aN:', aN);
console.log('bN:', bN);
console.log('cN:', cN);
console.log('dN:', dN);
console.log('eN:', eN);
console.log('fN:', fN);
console.log('gN:', gN);
console.log('hN:', hN);
console.log('iN:', iN);
console.log('jN:', jN);
console.log('kN:', kN);
console.log('lN:', lN);
console.log('mN:', mN);
console.log('nN:', nN);
console.log('aN.sum():', aSum);
console.log('aN.mean():', aMean);
console.log('aN.product():', aProduct);
console.log('aN.isEmpty:', aN.isEmpty);
console.log('aN.isNotEmpty:', aN.isNotEmpty);
console.log('aN.hasDuplicates:', aN.hasDuplicates);
console.log('aN.isUnique:', aN.isUnique);

const aO = ArrayO.fromO(
  { a: 1, b: 'foo', c: 2 },
  { a: 3, b: 'bar', c: 4 },
  { a: 5, b: 'baz', c: 6 },
  { a: 7, b: 'qux', c: 8 },
  { a: 9, b: 'quux', c: 10 }
);
const bO = aO.mapO((v) => ({ ...v, c: v.c * 2 }));
const cO = aO.filter((v) => v.a < 5);
const dO = aO.slice(1, 4);
const eO = aO.toSorted((a, b) => b.a - a.a);
const fO = aO.toReversed();
const gO = aO.toSpliced(1, 2, { a: 11, b: 'new', c: 12 });
const hO = aO.count((v) => v.a < 5);
const iO = aO.mapIf(
  (v) => v.a < 5,
  (v) => ({ ...v, c: v.c * 2 })
);
const jO = aO.toSpliced(1, 2, { a: 11, b: 'new', c: 12 }, { a: 11, b: 'new', c: 12 }).unique();
const kO = aO.countOccurences();
const lO = aO.intersection([
  { a: 1, b: 'foo', c: 2 },
  { a: 11, b: 'new', c: 12 },
]);
const mO = aO.symmetricDifference([
  { a: 1, b: 'foo', c: 2 },
  { a: 11, b: 'new', c: 12 },
]);
const nO = aO.toShuffled();
const oO = aO.pick('b');
const pO = aO.pickProps(['a', 'c']);
const qO = aO.renameProp('b', 'newB');
const rO = aO.removeProp('c');
const sO = aO.removeProps(['a', 'b']);
const tO = aO.toSpliced(1, 2, { a: 11, b: 'new', c: 13 }, { a: 10, b: 'new', c: 12 }).uniqueBy('b');
console.log('aO:', aO);
console.log('bO:', bO);
console.log('cO:', cO);
console.log('dO:', dO);
console.log('eO:', eO);
console.log('fO:', fO);
console.log('gO:', gO);
console.log('hO:', hO);
console.log('iO:', iO);
console.log('jO:', jO);
console.log('kO:', kO);
console.log('lO:', lO);
console.log('mO:', mO);
console.log('nO:', nO);
console.log('aO.isEmpty:', aO.isEmpty);
console.log('aO.isNotEmpty:', aO.isNotEmpty);
console.log('aO.hasDuplicates:', aO.hasDuplicates);
console.log('aO.isUnique:', aO.isUnique);
console.log('oO:', oO);
console.log('pO:', pO);
console.log('qO:', qO);
console.log('rO:', rO);
console.log('sO:', sO);
console.log('tO:', tO);
console.log('aO.sumProps():', aO.sumProps());
console.log('aO.toObject("a"):', aO.toObject('a'));
console.log('aO.toObjectMulti("a"):', aO.toObjectMulti('a'));
