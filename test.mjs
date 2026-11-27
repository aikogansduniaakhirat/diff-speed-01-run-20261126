// SPDX-License-Identifier: MIT
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const kit = process.env.MAKEFUN_KIT ?? '/home/ubuntu/makefun/work/kits/diff-speed-01-run-20261126-kit';
const { run: reference } = await import(pathToFileURL(`${kit}/baselines/makefun-diff/solve.js`));
let run;
try { ({ run } = await import('./solve.js')); } catch (e) {
  assert.fail(`solver must exist and export run(input): ${e.message}`);
}
let checked = 0;
function check(old, neu) {
  const input = { old, new: neu };
  assert.equal(run(input), reference(input), `case ${checked}: ${JSON.stringify(input)}`);
  checked++;
}
for (const a of ['', '\n', 'a', 'a\n', 'a\r\n', 'a\nb\na\n', 'b\na\nb\n', '\r', '😀\n', '\ud800']) {
  for (const b of ['', '\n', 'a', 'b\n', 'a\r\n', 'b\na\nb\n', 'a\nb\na\n']) check(a, b);
}
for (let gap = 0; gap <= 10; gap++) {
  const middle = Array.from({ length: gap }, (_, i) => `keep${i}\n`).join('');
  check(`start\na\n${middle}b\nend`, `start\nx\n${middle}y\nend`);
}
// Exhaust all pairs of binary line sequences through length five: tie-rich paths and boundaries.
const sequences = [''];
for (let n = 1; n <= 5; n++) for (let bits = 0; bits < 2 ** n; bits++) {
  sequences.push(Array.from({ length: n }, (_, i) => (bits >> i & 1) ? 'a\n' : 'b\n').join(''));
}
for (const a of sequences) for (const b of sequences) check(a, b);
let seed = 0x817b1234;
function random(n) { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return (seed >>> 0) % n; }
const vocabulary = ['', 'a', 'b', '}', '\r', '😀', '\ud800', 'alpha beta', '\t'];
for (let trial = 0; trial < 1200; trial++) {
  const a = Array.from({ length: random(100) }, () => vocabulary[random(vocabulary.length)]);
  const b = trial % 3 ? a.slice() : Array.from({ length: random(100) }, () => vocabulary[random(vocabulary.length)]);
  for (let e = 0; e < 20; e++) b.splice(random(b.length + 1), random(4), ...Array.from({ length: random(4) }, () => vocabulary[random(vocabulary.length)]));
  check(a.join('\n') + (random(2) ? '\n' : ''), b.join('\n') + (random(2) ? '\n' : ''));
}
for (const bad of [null, {}, { old: 1, new: '' }, { old: '', new: null }]) assert.throws(() => run(bad), TypeError);
console.log(`Differential synthetic cases passed: ${checked}`);
const cases = JSON.parse(readFileSync(`${kit}/practice/input/cases.json`, 'utf8'));
const expected = JSON.parse(readFileSync(`${kit}/practice/reference/expected.json`, 'utf8')).cases;
for (let i = 0; i < cases.length; i++) {
  const actual = run(cases[i].input);
  assert.equal(actual, expected[i].output, `practice ${cases[i].id}: published expected`);
  assert.equal(actual, reference(cases[i].input), `practice ${cases[i].id}: baseline`);
  console.log(`Practice ${cases[i].id}: exact match (${actual.length} code units)`);
}
console.log(`PASS: ${checked} synthetic and ${cases.length} practice cases; invalid inputs rejected.`);
