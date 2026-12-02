import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const entry = "No—water is a chameleon: glacier melt, swamp brew, and your tears each carry a different memory.";
// Sealed gate: 1-140 chars, single line. Fail fast before writing anything.
if (entry.length < 1 || entry.length > 140 || entry.includes('\n')) throw new Error('gate failed: ' + entry.length + ' chars');
mkdirSync(O, { recursive: true });
writeFileSync(O + '/entry.txt', entry);
const back = readFileSync(O + '/entry.txt', 'utf8');
if (back.length < 1 || back.length > 140 || back.includes('\n')) throw new Error('gate failed: ' + back.length + ' chars');
