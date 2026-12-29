// The rules of the owner's Secure Password Generator (github.com/gashahundemise21/secure-password-generator-app),
// used by the demo on its project page: Web Crypto only, no modulo bias, one character of every
// chosen type, then a Fisher–Yates shuffle from the same source.

export const TYPES = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()_+~`|}{[]:;?><,./-=',
};
export type CharType = keyof typeof TYPES;
export type Options = Record<CharType, boolean> & { length: number; skipLookAlikes: boolean; avoidRepeats: boolean };

export const MIN = 4, MAX = 64;
const LOOK_ALIKES = '0Oo1lI';

/** A random integer from 0 up to, not including, `range`. */
export function randomInt(range: number) {
  // Values past the last full multiple of `range` would favour the low numbers, so they are drawn again.
  const limit = Math.floor(2 ** 32 / range) * range, box = new Uint32Array(1);
  do crypto.getRandomValues(box); while (box[0] >= limit);
  return box[0] % range;
}

export function generatePassword(o: Options) {
  const sets = (Object.keys(TYPES) as CharType[]).filter(t => o[t])
    .map(t => [...TYPES[t]].filter(c => !o.skipLookAlikes || !LOOK_ALIKES.includes(c)));
  if (!sets.length) throw new Error('Choose at least one character type.');
  const out: string[] = [];
  const draw = (from: string[]) => {
    const unused = o.avoidRepeats ? from.filter(c => !out.includes(c)) : from;
    const pool = unused.length ? unused : from; // longer than the characters available: repeats are needed
    out.push(pool[randomInt(pool.length)]);
  };
  sets.slice(0, o.length).forEach(draw);
  while (out.length < o.length) draw(sets.flat());
  for (let i = out.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out.join('');
}

/** 1 (weak) to 5 (very strong), from length and character types only. */
export function strength(password: string) {
  const n = password.length;
  const points = [8, 12, 16].filter(l => n >= l).length + [/[A-Z]/, /[a-z]/, /[0-9]/, /[^A-Za-z0-9]/].filter(r => r.test(password)).length;
  const score = points >= 6 && n >= 16 ? 5 : points >= 5 && n >= 12 ? 4 : points >= 4 && n >= 8 ? 3 : points >= 3 ? 2 : 1;
  return { score, label: ['Weak', 'Fair', 'Good', 'Strong', 'Very strong'][score - 1] };
}
