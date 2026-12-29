import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const content = fs.readFileSync('lib/content.ts', 'utf8');
const source = ['lib/content.ts', 'app/page.tsx', 'app/research/page.tsx', 'app/opengraph-image.tsx', 'app/projects/page.tsx', 'app/projects/[slug]/page.tsx']
  .map(f => fs.readFileSync(f, 'utf8')).join('\n');

test('unpublished research reveals no results or dataset details', () => {
  const enset = content.slice(content.indexOf('export const enset'), content.indexOf('// Software projects'));
  assert.match(enset, /Unpublished/);
  // Manuscript figures must stay out of the public source until the paper is out.
  for (const v of ['95.42', '97.5', '0.63', '7,545', '7545', '695803', '696k', '97.08', '1.37', '510', 'MobileNetV3', 'Gurage']) assert.ok(!source.includes(v), v);
  assert.doesNotMatch(source, /href="\/research"/);
});

test('no private repositories, offline demos or credentials are linked', () => {
  assert.doesNotMatch(content, /Gosa5497\/qr_menu|hopeloungemenu\.com/);
  assert.doesNotMatch(source, /API_KEY|SECRET_KEY|ACCESS_TOKEN/);
});

test('a configured resume must exist and be a PDF', () => {
  const m = content.match(/resume: (null|'([^']+)')/);
  assert.ok(m, 'profile.resume is declared');
  if (m[1] === 'null') return;
  const pdf = fs.readFileSync('public' + m[2]);
  assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
});

test('every logo belongs to a listed skill and has its files', () => {
  const logos = fs.readFileSync('lib/logos.ts', 'utf8');
  const table = logos.slice(logos.indexOf('const LOGOS'), logos.indexOf('// Near-black'));
  const skills = content.slice(content.indexOf('export const skills'));
  for (const [, quoted, bare] of table.matchAll(/(?:'([^']+)'|(\w+)): \[/g)) assert.ok(skills.includes(`'${quoted ?? bare}'`), quoted ?? bare);
  const files = [...table.matchAll(/'([a-z]+\.(?:svg|webp))'/g)].map(m => m[1]);
  const night = [...logos.slice(logos.indexOf('const NIGHT')).matchAll(/'([a-z]+)\.svg'/g)].map(m => m[1] + '-night.svg');
  assert.deepEqual(fs.readdirSync('public/logos').filter(f => f !== 'LICENSE.txt').sort(), [...files, ...night].sort());
});
