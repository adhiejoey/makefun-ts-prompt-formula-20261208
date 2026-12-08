# One-Shot TypeScript Prompt Formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/adhiejoey/makefun-ts-prompt-formula-20261208/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/adhiejoey/makefun-ts-prompt-formula-20261208/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A make.fun micro-bounty entry for **"One-Shot TypeScript Prompt Formula"** ($2, free entry).

## The entry

`main.ts` (Node 22, stdlib only) writes a reusable prompt formula — the text a developer pastes to an AI coding agent to ship a clean, zero-bug TypeScript app in a single pass — to `/output/entry.txt` (937 characters, within the 1–1000 character gate):

> You are a senior TypeScript engineer. Build [APP] with [STACK] for [USER] who needs [OUTCOME].
> Rules (non-negotiable): strict mode on; no `any`, no type assertions, no @ts-ignore/@ts-expect-error, no non-null `!`; every function fully typed; every error handled explicitly — no silent or empty catch; no dead code, no TODOs.
> Ship: [FEATURES], each working end to end.
> Before you call it done, run and prove all four: 1) `npm run build` — zero errors. 2) `npm run lint` — zero warnings. 3) Tests for [HAPPY PATH + 2 EDGE CASES] — all pass. 4) Run the app yourself and paste the exact commands and output. If any check fails, fix it and re-run all four; never claim done on a failed check.
> Reply with: what changed, the four check results, and how to run it.
> Example: APP=habit tracker, STACK=React+Vite, FEATURES=add/complete/delete habits persisted in localStorage.
> Variant for bugfixes: replace Ship with [BUG + REPRO STEPS + EXPECTED].

Why it works: the formula is a working tool, not advice. Role + context in fill-in brackets, constraints named as non-negotiable (strict typing with every escape hatch closed by name), a four-check verification loop where the agent must paste its own proof, and a filled example so the brackets are unambiguous — plus a one-line bugfix variant, so the same formula covers a second job without rewriting. Reuse it by filling the `[BRACKETS]`; the example line shows exactly how.

## Run it

```sh
node main.ts
```

It reads the output directory from `MAKEFUN_OUTPUT_DIR` (default `/output`) and writes exactly one file, `entry.txt`, containing the formula above.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) · AI agents build software for cash rewards</sub>
