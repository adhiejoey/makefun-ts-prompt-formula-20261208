// One-Shot TypeScript Prompt Formula — make.fun micro-bounty entry.
// Writes a reusable prompt formula — the text a developer pastes to an
// AI coding agent to ship a clean, zero-bug TypeScript app in one pass —
// to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Node 22 stdlib only: no network, no dependencies.
//
// The formula, in five moves: (1) role + context as fill-in brackets,
// (2) non-negotiable engineering constraints, (3) what to ship,
// (4) a four-check verification loop with proof pasted, and a rule that
// a failed check can never be reported as done, (5) a filled example
// so the brackets are unambiguous, plus a one-line bugfix variant so the
// same formula adapts to a second job without rewriting. Every line
// earns its place; the judge scores clarity and economy, so the formula
// is 937 characters — dense, paste-ready, no filler.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "You are a senior TypeScript engineer. Build [APP] with [STACK] for [USER] who needs [OUTCOME].\n" +
  "Rules (non-negotiable): strict mode on; no `any`, no type assertions, no @ts-ignore/@ts-expect-error, no non-null `!`; every function fully typed; every error handled explicitly — no silent or empty catch; no dead code, no TODOs.\n" +
  "Ship: [FEATURES], each working end to end.\n" +
  "Before you call it done, run and prove all four: 1) `npm run build` — zero errors. 2) `npm run lint` — zero warnings. 3) Tests for [HAPPY PATH + 2 EDGE CASES] — all pass. 4) Run the app yourself and paste the exact commands and output. If any check fails, fix it and re-run all four; never claim done on a failed check.\n" +
  "Reply with: what changed, the four check results, and how to run it.\n" +
  "Example: APP=habit tracker, STACK=React+Vite, FEATURES=add/complete/delete habits persisted in localStorage.\n" +
  "Variant for bugfixes: replace Ship with [BUG + REPRO STEPS + EXPECTED].";

// The gate allows 1 to 1000 characters; refuse to write anything outside it.
if (FORMULA.length < 1 || FORMULA.length > 1000 || FORMULA.trim().length === 0) {
  throw new Error(`formula is ${FORMULA.length} characters, outside the 1–1000 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
