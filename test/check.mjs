import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const main = join(here, '..', 'main.ts');
const run = () => {
  const out = mkdtempSync(join(tmpdir(), 'ai-confession-'));
  const stdout = execFileSync('node', [main], {
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: out },
    encoding: 'utf8',
  });
  return { stdout, file: readFileSync(join(out, 'entry.txt'), 'utf8') };
};
const a = run();
const b = run();
const line = a.stdout.trim();
const sentenceEnders = (line.match(/[.!?]/g) || []).length;
const checks = [
  ['stdout equals entry.txt', a.stdout === a.file],
  ['deterministic across runs', a.stdout === b.stdout && a.file === b.file],
  ['not blank', line.length > 0],
  ['exactly one line', !line.includes('\n')],
  ['exactly one sentence', sentenceEnders === 1 && line.endsWith('.')],
  ['first-person AI confession voice', /^I can /.test(line) && /I quietly start guessing\.$/.test(line)],
  ['concrete detail present', /900-page report/.test(line) && /count the letters/.test(line)],
];
let failed = 0;
for (const [name, ok] of checks) {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`);
  if (!ok) failed++;
}
console.log(`chars=${line.length}`);
console.log(line);
if (failed) process.exit(1);
