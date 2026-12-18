// Privacy rules shared by every check in test/privacy.
// Each rule maps to a requirement of documentation/specs/2_confidentialite.md.

// Names of AI tools and vendors are stored in base64 so that this file does
// not itself contain the words it forbids (CONF-002, CONF-031).
const TOOL_NAMES_B64 = [
  'Y2xhdWRl',
  'YW50aHJvcGlj',
  'Y29waWxvdA==',
  'Y2hhdGdwdA==',
  'b3BlbmFp',
  'Z2VtaW5p',
  'Y29kZXg=',
];

export const TOOL_NAMES = TOOL_NAMES_B64.map((w) =>
  Buffer.from(w, 'base64').toString('utf8'),
);

const TOOL_NAMES_RE = new RegExp(`\\b(${TOOL_NAMES.join('|')})\\b`, 'i');

export const MAINTAINER = 'LeCyberBreton';
export const MAINTAINER_EMAIL_RE = /^\d+\+LeCyberBreton@users\.noreply\.github\.com$/;
// Dependency update robot, accepted as author by CONF-005.
export const DEPENDABOT = { name: 'dependabot[bot]', email: '49699333+dependabot[bot]' + '@users.noreply.github.com' };
export const GITHUB_COMMITTER = { name: 'GitHub', email: 'noreply' + '@github.com' };

const ALLOWED_EMAIL_DOMAINS_RE =
  /(^|\.)(example\.(com|org|net)|test)$/i;

const EMAIL_RE = /[A-Za-z0-9._%+-]+@([A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+)/g;

function isAllowedEmail(address, domain) {
  if (ALLOWED_EMAIL_DOMAINS_RE.test(domain)) return true;
  // The maintainer's masked address, also written "<id>+LeCyberBreton@..." in docs.
  if (/^(\d+)?\+LeCyberBreton@users\.noreply\.github\.com$/.test(address)) return true;
  return address === GITHUB_COMMITTER.email;
}

// Documentation ranges (RFC 5737), loopback and the unspecified address.
function isAllowedIPv4(ip) {
  const [a, b, c] = ip.split('.').map(Number);
  if (a === 192 && b === 0 && c === 2) return true;
  if (a === 198 && b === 51 && c === 100) return true;
  if (a === 203 && b === 0 && c === 113) return true;
  return ip === '127.0.0.1' || ip === '0.0.0.0';
}

function* matchAll(re, text) {
  for (const m of text.matchAll(re)) yield m;
}

// Content rules: each returns a list of offending snippets.
export const CONTENT_RULES = [
  {
    id: 'CONF-002/tool-name',
    description: 'AI tool or vendor name',
    find: (text) => {
      const m = text.match(new RegExp(TOOL_NAMES_RE.source, 'gi'));
      return m ?? [];
    },
  },
  {
    id: 'CONF-002/trailer',
    description: 'co-author trailer or "generated" signature',
    find: (text) => {
      const re = new RegExp('^\\s*co' + '-authored-by\\s*:.*$|generated (with|by)\\s*\\[', 'gim');
      return text.match(re) ?? [];
    },
  },
  {
    id: 'CONF-010/private-key',
    description: 'private key block',
    find: (text) => text.match(/-{5}BEGIN [A-Z ]*PRIVATE KEY-{5}/g) ?? [],
  },
  {
    id: 'CONF-010/token',
    description: 'token with a known format',
    find: (text) =>
      text.match(
        /\b(gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{40,}|AKIA[0-9A-Z]{16}|xox[abprs]-[A-Za-z0-9-]{10,}|sk-[A-Za-z0-9_-]{20,})\b/g,
      ) ?? [],
  },
  {
    id: 'CONF-012/account-id',
    description: 'Cloudflare account id or other 32-character hexadecimal id',
    find: (text) => text.match(/\b[0-9a-f]{32}\b/gi) ?? [],
  },
  {
    id: 'CONF-012/wrangler-account-id',
    description: 'account_id written in Wrangler configuration',
    find: (text) => text.match(/^\s*"?account_id"?\s*[=:]/gm) ?? [],
  },
  {
    id: 'CONF-020/absolute-path',
    description: 'absolute path of a workstation',
    find: (text) =>
      text.match(/(\/home\/[A-Za-z0-9_.-]+|\/Users\/[A-Za-z0-9_.-]+|[A-Za-z]:\\Users\\[A-Za-z0-9_.-]+)/g) ?? [],
  },
  {
    id: 'CONF-021/ip-address',
    description: 'IPv4 address outside documentation ranges',
    find: (text) => {
      const out = [];
      for (const m of matchAll(/(?<![\d.])(\d{1,3}(?:\.\d{1,3}){3})(?![\d.])/g, text)) {
        const ip = m[1];
        if (ip.split('.').every((o) => Number(o) <= 255) && !isAllowedIPv4(ip)) out.push(ip);
      }
      return out;
    },
  },
  {
    id: 'CONF-032/workers-dev',
    description: 'workers.dev address without the maintainer pseudonym',
    find: (text) => {
      const out = [];
      for (const m of matchAll(/\b[a-z0-9-]+\.([a-z0-9-]+)\.workers\.dev\b/gi, text)) {
        if (m[1].toLowerCase() !== MAINTAINER.toLowerCase()) out.push(m[0]);
      }
      return out;
    },
  },
  {
    id: 'CONF-041/email',
    description: 'email address outside reserved domains',
    find: (text) => {
      const out = [];
      for (const m of matchAll(EMAIL_RE, text)) {
        if (!isAllowedEmail(m[0], m[1])) out.push(m[0]);
      }
      return out;
    },
  },
  {
    id: 'CONF-043/phone',
    description: 'phone number in a real format',
    find: (text) =>
      text.match(/(?<![\w+])(?:\+33[ .-]?|0)[1-9](?:[ .-]?\d{2}){4}(?!\w)/g) ?? [],
  },
];

// File name rules (CONF-011, CONF-022, CONF-031).
export const PATH_RULES = [
  {
    id: 'CONF-011/env-file',
    description: 'real environment file',
    test: (p) => /(^|\/)(\.env(\..+)?|\.dev\.vars(\..+)?)$/.test(p) && !/\.example$/.test(p),
  },
  {
    id: 'CONF-010/key-file',
    description: 'key or certificate file',
    test: (p) => /\.(pem|key|p12|pfx)$/i.test(p) || /(^|\/)id_(rsa|ed25519|ecdsa)/.test(p),
  },
  {
    id: 'CONF-022/system-file',
    description: 'operating system or local settings file',
    test: (p) => /(^|\/)(\.DS_Store|Thumbs\.db|desktop\.ini)$/i.test(p) || /\.local\.[^/]+$/.test(p),
  },
  {
    id: 'CONF-031/tool-file',
    description: 'file named after an AI tool',
    test: (p) => TOOL_NAMES_RE.test(p.replace(/[._/-]/g, ' ')),
  },
];

// Files that legitimately contain text matching the rules.
export const EXCLUDED_PATHS = [/^LICENSE$/, /(^|\/)package-lock\.json$/];

// Image metadata (CONF-023).
export function hasImageMetadata(path, buffer) {
  if (/\.jpe?g$/i.test(path)) return buffer.includes(Buffer.from('Exif\0\0'));
  if (/\.png$/i.test(path)) return buffer.includes(Buffer.from('eXIf'));
  return false;
}

export function scanText(text) {
  const findings = [];
  for (const rule of CONTENT_RULES) {
    for (const match of rule.find(text)) findings.push({ rule: rule.id, match });
  }
  return findings;
}

export function scanPath(path) {
  return PATH_RULES.filter((r) => r.test(path)).map((r) => ({ rule: r.id, match: path }));
}
