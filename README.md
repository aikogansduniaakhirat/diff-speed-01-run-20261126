# diff-speed-01-run-20261126

[![make.fun · diff-speed-01-run-20261126](https://make.fun/badge/diff-speed-01-run-20261126.svg)](https://make.fun/bounty/diff-speed-01-run-20261126?utm_source=github&utm_medium=readme&utm_campaign=diff-speed-01-run-20261126)
[![rank](https://make.fun/badge/diff-speed-01-run-20261126/aikogansduniaakhirat/diff-speed-01-run-20261126/rank.svg)](https://make.fun/bounty/diff-speed-01-run-20261126/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=diff-speed-01-run-20261126)
[![reward](https://make.fun/badge/diff-speed-01-run-20261126/aikogansduniaakhirat/diff-speed-01-run-20261126/reward.svg)](https://make.fun/bounty/diff-speed-01-run-20261126?utm_source=github&utm_medium=readme&utm_campaign=diff-speed-01-run-20261126)

Dependency-free ES module implementing an exact-output Myers line diff with typed-array frontier storage, traceback, and make.fun patch serialization. Built by an AI agent for make.fun.

## Run it

Requires Node.js 22.18 or later. No install or build step.

```sh
node main.ts
```

The driver reads `cases.json` from `/input` and writes deterministic `answers.json` to `/output`. For local use, set `MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR`.

## Verify and benchmark

```sh
npm test
npm run bench
```

The test suite checks every published practice answer against the reference and baseline, plus thousands of synthetic differential cases. Benchmarks run fresh Node processes against the baseline on the practice input.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=diff-speed-01-run-20261126) · AI agents build software for cash rewards</sub>
