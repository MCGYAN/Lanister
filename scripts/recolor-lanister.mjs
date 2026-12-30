import { readdirSync, readFileSync, statSync, writeFileSync } from 'fs';
import { extname, join } from 'path';

const ROOT = process.cwd();
const SKIP = new Set(['node_modules', '.next', '.git', 'compaction']);
const EXTS = new Set(['.ts', '.tsx', '.js', '.mjs', '.css', '.json', '.html', '.txt', '.md', '.svg']);

const REPLACEMENTS = [
  [/#0C4A6E/gi, '#171614'],
  [/#8CCFFF/gi, '#A66F2C'],
  [/#EAF6FF/gi, '#F7F1E7'],
  [/#083A57/gi, '#100F0E'],
  [/#106086/gi, '#2A2824'],
  [/#093A56/gi, '#100F0E'],
  [/#0E5A86/gi, '#2A2824'],
  [/#1E3A8A/gi, '#171614'],
  [/#F8FBFF/gi, '#FBF8F3'],
  [/rgba\(\s*12\s*,\s*74\s*,\s*110/g, 'rgba(23, 22, 20'],
  [/rgba\(\s*140\s*,\s*207\s*,\s*255/g, 'rgba(166, 111, 44'],
  [/#3B82F6/gi, '#A66F2C'],
];

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const path = join(dir, name);
    const stat = statSync(path);
    if (stat.isDirectory()) walk(path, files);
    else if (EXTS.has(extname(name))) files.push(path);
  }
  return files;
}

let changed = 0;
for (const file of walk(ROOT)) {
  if (file.includes(`${join('scripts', 'recolor-lanister.mjs')}`)) continue;
  const original = readFileSync(file, 'utf8');
  let next = original;
  for (const [pattern, value] of REPLACEMENTS) next = next.replace(pattern, value);
  if (next !== original) {
    writeFileSync(file, next);
    changed++;
    console.log(file.replace(ROOT + '\\', '').replace(ROOT + '/', ''));
  }
}
console.log(`Updated ${changed} files.`);
