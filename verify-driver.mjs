// SPDX-License-Identifier: MIT
import assert from 'node:assert/strict';
import { mkdirSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
const kit = process.env.MAKEFUN_KIT ?? '/home/ubuntu/makefun/work/kits/diff-speed-01-run-20261126-kit';
const output = new URL('./out/driver-practice/', import.meta.url).pathname;
mkdirSync(output, { recursive: true });
const child = spawnSync(process.execPath, [new URL('./main.ts', import.meta.url).pathname], {
  encoding: 'utf8', env: { ...process.env, MAKEFUN_INPUT_DIR: `${kit}/practice/input`, MAKEFUN_OUTPUT_DIR: output }
});
assert.equal(child.status, 0, child.stderr || 'main.ts failed');
const actual = JSON.parse(readFileSync(`${output}/answers.json`, 'utf8'));
const expected = JSON.parse(readFileSync(`${kit}/practice/reference/expected.json`, 'utf8')).cases.map(c => c.output);
assert.deepEqual(actual, expected);
console.log(`main.ts driver passed: ${actual.length} practice answers match exactly; answers.json written (${readFileSync(`${output}/answers.json`).length} bytes).`);
