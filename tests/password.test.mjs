import test from 'node:test';
import assert from 'node:assert/strict';
import { TYPES, generatePassword, randomInt, strength } from '../lib/password.ts';

const all = { length: 16, uppercase: true, lowercase: true, numbers: true, symbols: true, skipLookAlikes: false, avoidRepeats: false };
const only = t => ({ ...all, uppercase: false, lowercase: false, numbers: false, symbols: false, [t]: true });
const many = (o, n = 300) => Array.from({ length: n }, () => generatePassword(o));

test('every length is respected and every chosen type is present', () => {
  for (let length = 4; length <= 64; length++) for (const p of many({ ...all, length }, 20)) {
    assert.equal(p.length, length);
    for (const set of Object.values(TYPES)) assert.ok([...p].some(c => set.includes(c)), p);
  }
});

test('only the chosen types are used', () => {
  for (const t of Object.keys(TYPES)) for (const p of many(only(t), 50)) assert.ok([...p].every(c => TYPES[t].includes(c)), p);
  assert.throws(() => generatePassword({ ...only('numbers'), numbers: false }), /at least one/);
});

test('look-alikes are skipped and repeats avoided while characters last', () => {
  for (const p of many({ ...all, length: 64, skipLookAlikes: true })) assert.doesNotMatch(p, /[0Oo1lI]/);
  for (const p of many({ ...all, length: 64, avoidRepeats: true })) assert.equal(new Set(p).size, 64);
  for (const p of many({ ...only('numbers'), length: 14, avoidRepeats: true })) assert.equal(new Set(p).size, 10);
});

test('random numbers are even, and biased values are drawn again', t => {
  const seen = Array(10).fill(0);
  for (let i = 0; i < 100_000; i++) seen[randomInt(10)]++;
  for (const n of seen) assert.ok(Math.abs(n - 10_000) < 600, String(seen)); // over six standard deviations
  // 2^32 - 1 is past the last multiple of 10, so it must be rejected.
  const values = [2 ** 32 - 1, 23];
  t.mock.method(crypto, 'getRandomValues', a => { a[0] = values.shift(); return a; });
  assert.equal(randomInt(10), 3);
  assert.equal(values.length, 0);
});

test('Math.random is never used for a password', t => {
  t.mock.method(Math, 'random', () => { throw new Error('Math.random was used'); });
  many(all, 50);
});

test('strength follows length and character types', () => {
  assert.deepEqual(['abcd', 'abcdefgh1', 'Abcdefgh1', 'Abcdefghijk1!', 'Abcdefghijklmn1!'].map(p => strength(p).score), [1, 2, 3, 4, 5]);
});
