// SPDX-License-Identifier: MIT
// Fresh-process benchmark; measures driver import, input parsing, solving, and output writing.
import { spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const kit = process.env.MAKEFUN_KIT ?? '/home/ubuntu/makefun/work/kits/diff-speed-01-run-20261126-kit';
if (process.argv[2] === '--worker') {
  const start = process.cpuUsage();
  const wall = performance.now();
  const target = process.argv[3] === 'baseline' ? `${kit}/baselines/makefun-diff/main.ts` : new URL('./main.ts', import.meta.url).pathname;
  await import(pathToFileURL(target));
  const cpu = process.cpuUsage(start);
  console.log(JSON.stringify({ cpu_us: cpu.user + cpu.system, wall_ms: performance.now() - wall }));
} else {
  const samples = { entry: [], baseline: [] };
  for (const name of Object.keys(samples)) mkdirSync(`out/bench-${name}`, { recursive: true });
  const rounds = Number(process.env.BENCH_ROUNDS ?? 9);
  for (let round = -1; round < rounds; round++) {
    for (const name of round % 2 === 0 ? ['entry', 'baseline'] : ['baseline', 'entry']) {
      const child = spawnSync(process.execPath, [new URL(import.meta.url).pathname, '--worker', name], {
        encoding: 'utf8', env: { ...process.env, MAKEFUN_INPUT_DIR: `${kit}/practice/input`, MAKEFUN_OUTPUT_DIR: `out/bench-${name}` }
      });
      if (child.status !== 0) throw new Error(child.stderr || child.error || `child status ${child.status}`);
      const sample = JSON.parse(child.stdout);
      if (round >= 0) samples[name].push(sample.cpu_us);
      console.log(`${round < 0 ? 'warmup' : `round ${round + 1}`} ${name}: ${sample.cpu_us} CPU us, ${sample.wall_ms.toFixed(1)} ms wall`);
    }
  }
  function trimmed(values) {
    const sorted = values.slice().sort((a, b) => a - b);
    const trim = sorted.length >= 9 ? 2 : 0;
    const kept = sorted.slice(trim, sorted.length - trim);
    return kept.reduce((a, b) => a + b, 0) / kept.length;
  }
  const entry = trimmed(samples.entry), baseline = trimmed(samples.baseline);
  console.log(JSON.stringify({ node: process.version, rounds, samples, trimmed_mean_cpu_us: { entry, baseline }, speedup: baseline / entry }, null, 2));
}
