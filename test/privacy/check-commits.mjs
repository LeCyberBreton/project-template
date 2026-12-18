#!/usr/bin/env node
// Checks the identity and message of every commit in a range.
// Usage: node test/privacy/check-commits.mjs <base>..<head>
import { execFileSync } from 'node:child_process';
import { DEPENDABOT, GITHUB_COMMITTER, MAINTAINER, MAINTAINER_EMAIL_RE, scanText } from './rules.mjs';

const range = process.argv[2];
if (!range) {
  console.error('Usage: check-commits.mjs <base>..<head>');
  process.exit(2);
}

const SEP = '\u001e';
const raw = execFileSync(
  'git',
  ['log', '--format=%H%x1f%an%x1f%ae%x1f%cn%x1f%ce%x1f%ai%x1f%B' + SEP, range],
  { maxBuffer: 64 * 1024 * 1024 },
).toString('utf8');

const errors = [];
const warnings = [];
const commits = raw.split(SEP).map((c) => c.trim()).filter(Boolean);
for (const c of commits) {
  const [sha, an, ae, cn, ce, date, body] = c.split('\u001f');
  const id = sha.slice(0, 12);
  const isDependabot = an === DEPENDABOT.name && ae === DEPENDABOT.email;
  if (!isDependabot && (an !== MAINTAINER || !MAINTAINER_EMAIL_RE.test(ae))) {
    errors.push(`${id}  [CONF-001]  author is "${an} <${ae}>"`);
  }
  const isGitHub = cn === GITHUB_COMMITTER.name && ce === GITHUB_COMMITTER.email;
  if (!isGitHub && (cn !== MAINTAINER || !MAINTAINER_EMAIL_RE.test(ce))) {
    errors.push(`${id}  [CONF-001]  committer is "${cn} <${ce}>"`);
  }
  if (!isGitHub && !date.endsWith('+0000')) {
    warnings.push(`${id}  [CONF-003]  author date is not UTC`);
  }
  for (const f of scanText(body)) errors.push(`${id}  [${f.rule}]  ${f.match}`);
}

for (const w of warnings) console.warn(`warning: ${w}`);
for (const e of errors) console.error(e);
if (errors.length > 0) {
  console.error(`\n${errors.length} commit finding(s). See documentation/specs/6_commits.md`);
  process.exit(1);
}
console.log(`Commit check passed (${commits.length} commit(s)).`);
