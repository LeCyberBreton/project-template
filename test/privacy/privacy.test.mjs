// Tests of the privacy rules themselves: each rule must catch its bad
// samples and accept the fictional values allowed by the specs.
// Bad samples are built at run time so that this file passes the scan.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CONTENT_RULES, PATH_RULES, TOOL_NAMES, fixFor, hasImageMetadata, scanPath, scanText } from './rules.mjs';

const at = '@';
const rulesOf = (text) => scanText(text).map((f) => f.rule);

const BAD = {
  'CONF-002/tool-name': TOOL_NAMES.map((n) => `Built with ${n[0].toUpperCase()}${n.slice(1)}`),
  'CONF-002/trailer': [
    'Co' + '-Authored-By: Bot <bot' + at + 'example.com>',
    'Generated with ' + '[Some Tool](https://example.com)',
  ],
  'CONF-010/private-key': ['-----BEGIN ' + 'OPENSSH PRIVATE KEY-----'],
  'CONF-010/token': ['gh' + 'p_' + 'a'.repeat(36), 'AK' + 'IA' + 'A'.repeat(16)],
  'CONF-012/account-id': ['0123456789abcdef'.repeat(2)],
  'CONF-012/wrangler-account-id': ['account' + '_id = "x"'],
  'CONF-020/absolute-path': ['/ho' + 'me/martin/project', '/Us' + 'ers/jean/app', 'C:\\Us' + 'ers\\martin'],
  'CONF-021/ip-address': ['10.' + '1.2.3', '8.' + '8.8.8'],
  'CONF-032/workers-dev': ['app.someone' + '.workers.dev'],
  'CONF-041/email': ['jean' + at + 'exemple.invalid', 'martin' + at + 'mail.fr'],
  'CONF-043/phone': ['0' + '6 00 00 00 00', '+3' + '3 1 00 00 00 00'],
};

const GOOD = [
  'Bonjour Martin et Jean',
  'martin' + at + 'example.com, jean' + at + 'example.org, test' + at + 'shop.test',
  '354500279+LeCyberBreton' + at + 'users.noreply.github.com',
  'Server 192.0.2.10, 198.51.100.7, 203.0.113.42, 127.0.0.1',
  'Phone: +33 X XX XX XX XX',
  'api.LeCyberBreton.workers.dev',
  'Commit 3d3c42e5aac5ba805825da76410c181273ba90b1',
  'Paths: /home/… or ./src/index.ts',
  'Tokens: example-token-not-real',
  'go install example.com/tool/cmd/tool' + at + 'v1.7.12',
];

for (const [rule, samples] of Object.entries(BAD)) {
  for (const sample of samples) {
    test(`${rule} catches a bad sample`, () => {
      assert.ok(rulesOf(sample).includes(rule), `not caught: ${sample}`);
    });
  }
}

for (const sample of GOOD) {
  test(`accepts allowed value: ${sample.slice(0, 40)}`, () => {
    assert.deepEqual(rulesOf(sample), []);
  });
}

test('path rules catch forbidden files', () => {
  for (const p of ['.env', 'app/.dev.vars', 'id_ed25519', 'cert.pem', '.DS_Store', 'settings.local.json']) {
    assert.ok(scanPath(p).length > 0, `not caught: ${p}`);
  }
  assert.ok(scanPath(`${TOOL_NAMES[0].toUpperCase()}.md`).length > 0);
});

test('path rules accept allowed files', () => {
  for (const p of ['.env.example', '.dev.vars.example', 'AGENTS.md', 'src/index.ts']) {
    assert.deepEqual(scanPath(p), [], p);
  }
});

test('image metadata is detected', () => {
  assert.ok(hasImageMetadata('a.jpg', Buffer.from('\xff\xd8\xff\xe1..Exif\0\0', 'latin1')));
  assert.ok(!hasImageMetadata('a.jpg', Buffer.from('\xff\xd8\xff\xdb', 'latin1')));
});

test('every finding comes with a fix', () => {
  const ids = [...CONTENT_RULES, ...PATH_RULES].map((r) => r.id);
  for (const id of [...ids, 'CONF-001', 'CONF-003', 'CONF-023/image-metadata']) {
    assert.ok(fixFor(id), `no fix for ${id}`);
  }
});
