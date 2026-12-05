import fs from 'node:fs';
import path from 'node:path';

const LOCALES_DIR = path.resolve('src/locales');
const FILES = ['en.json', 'am.json', 'om.json', 'ti.json'];

function collectKeys(obj, prefix = '') {
  const keys = [];
  if (Array.isArray(obj)) {
    obj.forEach((item, idx) => {
      const nextPrefix = `${prefix}[${idx}]`;
      if (item !== null && typeof item === 'object') {
        keys.push(...collectKeys(item, nextPrefix));
      } else {
        keys.push(nextPrefix);
      }
    });
    return keys;
  }
  for (const key of Object.keys(obj)) {
    const nextPrefix = prefix ? `${prefix}.${key}` : key;
    const val = obj[key];
    if (val !== null && typeof val === 'object') {
      keys.push(...collectKeys(val, nextPrefix));
    } else {
      keys.push(nextPrefix);
    }
  }
  return keys;
}

const loaded = {};
for (const file of FILES) {
  const fullPath = path.join(LOCALES_DIR, file);
  loaded[file] = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
}

const baseKeys = new Set(collectKeys(loaded['en.json']));
let hasErrors = false;

for (const file of FILES) {
  if (file === 'en.json') continue;
  const currentKeys = new Set(collectKeys(loaded[file]));
  const missing = [...baseKeys].filter((k) => !currentKeys.has(k));
  const extra = [...currentKeys].filter((k) => !baseKeys.has(k));

  if (missing.length > 0 || extra.length > 0) {
    hasErrors = true;
    console.error(`Translation parity mismatch in ${file}:`);
    if (missing.length > 0) console.error('  Missing keys:', missing);
    if (extra.length > 0) console.error('  Extra keys:', extra);
  } else {
    console.log(`${file}: OK (${currentKeys.size} keys match en.json)`);
  }
}

if (hasErrors) {
  process.exit(1);
}
console.log('All translation files have 100% key parity.');
