#!/usr/bin/env node
// Checks free text: a commit message file, or the title and body of the
// pull request described by GITHUB_EVENT_PATH (--pull-request).
// Usage: node test/privacy/check-text.mjs <file> | --pull-request
import { readFileSync } from 'node:fs';
import { scanText } from './rules.mjs';

let label;
let text;
if (process.argv[2] === '--pull-request') {
  const event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'));
  const pr = event.pull_request;
  label = `pull request #${pr.number}`;
  text = `${pr.title}\n${pr.body ?? ''}`;
} else {
  label = process.argv[2];
  // Drop the comment lines git adds to the message template.
  text = readFileSync(label, 'utf8')
    .split('\n')
    .filter((l) => !l.startsWith('#'))
    .join('\n');
}

const findings = scanText(text);
for (const f of findings) console.error(`${label}  [${f.rule}]  ${f.match}`);
if (findings.length > 0) {
  console.error('\nRemove these mentions (see documentation/specs/2_confidentialite.md).');
  process.exit(1);
}
console.log(`Privacy check passed for ${label}.`);
