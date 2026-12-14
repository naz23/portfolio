import en from '../src/content/en.js';
import ms from '../src/content/ms.js';

const IGNORE_KEYS = new Set(['lang', 'htmlLang', 'ogLocale']);
const errors = [];

function compare(a, b, path = 'root') {
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b)) {
      errors.push(`${path}: array mismatch`);
      return;
    }
    if (a.length !== b.length) {
      errors.push(`${path}: array length differs (en=${a.length}, ms=${b.length})`);
    }
    const len = Math.min(a.length, b.length);
    for (let i = 0; i < len; i += 1) {
      compare(a[i], b[i], `${path}[${i}]`);
    }
    return;
  }

  if (a && b && typeof a === 'object' && typeof b === 'object') {
    const keysA = Object.keys(a).filter((k) => !IGNORE_KEYS.has(k));
    const keysB = Object.keys(b).filter((k) => !IGNORE_KEYS.has(k));
    for (const k of keysA) {
      if (!(k in b)) errors.push(`${path}.${k}: missing in ms.js`);
    }
    for (const k of keysB) {
      if (!(k in a)) errors.push(`${path}.${k}: missing in en.js`);
    }
    for (const k of keysA) {
      if (k in b) compare(a[k], b[k], `${path}.${k}`);
    }
    return;
  }

  if (typeof a !== typeof b) {
    errors.push(`${path}: type mismatch (${typeof a} vs ${typeof b})`);
  }
}

compare(en, ms);

for (const [name, dict] of [['en', en], ['ms', ms]]) {
  if (dict.meta.title.length > 60) {
    errors.push(`${name}.meta.title exceeds 60 chars (${dict.meta.title.length})`);
  }
  const descLen = dict.meta.description.length;
  if (descLen < 120 || descLen > 160) {
    errors.push(`${name}.meta.description should be 120–160 chars (got ${descLen})`);
  }
}

if (errors.length > 0) {
  console.error('i18n check failed:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

console.log(
  `i18n check passed: en.js and ms.js match strictly (en title=${en.meta.title.length}c, desc=${en.meta.description.length}c; ms title=${ms.meta.title.length}c, desc=${ms.meta.description.length}c).`
);
