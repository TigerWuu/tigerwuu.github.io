import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const publicDir = path.join(root, 'public');
const srcDir = path.join(root, 'src');

/**
 * Checks whether a relative path exists under baseDir with EXACT case-sensitive
 * matching for every path segment (critical for Linux / GitHub Pages).
 */
function existsCaseSensitive(baseDir, relPath) {
  const normalized = relPath.replace(/^\.\//, '').replace(/^\//, '');
  const segments = normalized.split('/').filter(Boolean);
  let current = baseDir;

  for (const seg of segments) {
    if (!fs.existsSync(current)) return { ok: false, reason: `Missing parent dir: ${current}` };
    const entries = fs.readdirSync(current);
    if (!entries.includes(seg)) {
      const ciMatch = entries.find((e) => e.toLowerCase() === seg.toLowerCase());
      if (ciMatch) {
        return {
          ok: false,
          reason: `Case mismatch: referenced "${seg}" but disk has "${ciMatch}"`,
        };
      }
      return { ok: false, reason: `Missing segment "${seg}" in ${path.relative(root, current)}` };
    }
    current = path.join(current, seg);
  }
  return { ok: true };
}

function collectFiles(dir, exts) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

const sourceFiles = [
  ...collectFiles(srcDir, ['.js', '.jsx', '.css']),
  path.join(root, 'index.html'),
];

const assetPattern = /(?:\.\/|\/)?((?:images|videos|profiles|projects)\/[A-Za-z0-9._\-/() ]+\.(?:jpg|jpeg|png|gif|webp|svg|mp4|webm|pdf|html|mp3))/gi;

const refs = new Map();

for (const file of sourceFiles) {
  if (!fs.existsSync(file)) continue;
  const content = fs.readFileSync(file, 'utf-8');
  let match;
  while ((match = assetPattern.exec(content)) !== null) {
    const rel = match[1];
    if (!refs.has(rel)) refs.set(rel, new Set());
    refs.get(rel).add(path.relative(root, file));
  }
}

// Expand programmatic activity media lists from src/data/activities.js if present
const activitiesPath = path.join(srcDir, 'data', 'activities.js');
if (fs.existsSync(activitiesPath)) {
  const mod = await import(`file://${activitiesPath.replace(/\\/g, '/')}`);
  const activities = mod.activities ?? [];
  for (const act of activities) {
    if (act.media) {
      for (const m of act.media) {
        if (!refs.has(m.src)) refs.set(m.src, new Set());
        refs.get(m.src).add('src/data/activities.js (expanded)');
      }
    }
    if (act.tabs) {
      for (const tab of act.tabs) {
        for (const m of tab.media ?? []) {
          if (!refs.has(m.src)) refs.set(m.src, new Set());
          refs.get(m.src).add('src/data/activities.js (expanded)');
        }
      }
    }
  }
}

let missingCount = 0;
let checkedCount = 0;

for (const [assetPath, callers] of [...refs.entries()].sort()) {
  // Ignore template strings with ${...}
  if (assetPath.includes('$')) continue;
  checkedCount++;
  const res = existsCaseSensitive(publicDir, assetPath);
  if (!res.ok) {
    missingCount++;
    console.error(`[FAIL] ${assetPath} -> ${res.reason}`);
    console.error(`       Referenced in: ${[...callers].join(', ')}`);
  }
}

console.log(
  `verify-assets: checked ${checkedCount} unique asset path(s), ${missingCount} issue(s) found.`
);

if (missingCount > 0) {
  process.exit(1);
}
