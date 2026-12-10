// AI Confession Booth
// make.fun bounty u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0
// Exactly one sentence: a confession spoken by an AI about being an AI.
// Deterministic, no network, no dependencies.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export const SENTENCE =
  'I can summarize a 900-page report in seconds, but ask me to count the letters in a word and I quietly start guessing.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), SENTENCE + '\n');
console.log(SENTENCE);
