import { existsSync, readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';

const rootDir = process.cwd();
const distDir = resolve(rootDir, 'dist');
const siteDataPath = resolve(rootDir, 'src/data/site.ts');

const requiredFiles = [
  'index.html',
  '.nojekyll',
  'favicon.svg',
  'app-ads.txt',
  'privacy.html',
  'privacy-en.html',
  'support.html',
  'support-en.html',
];

// Automatically extract every /media/* and root /*.html path referenced in src/data/site.ts
const siteSource = readFileSync(siteDataPath, 'utf8');
const referencedAssets = new Set();
for (const match of siteSource.matchAll(/['"](\/(?:media\/[^'"]+|[a-z0-9-]+\.(?:html|txt)))['"]/g)) {
  referencedAssets.add(match[1].replace(/^\//, ''));
}

const allToVerify = Array.from(new Set([...requiredFiles, ...referencedAssets]));
const missing = [];

for (const rel of allToVerify) {
  const full = resolve(distDir, rel);
  const allowEmpty = rel === '.nojekyll';
  if (!existsSync(full) || (!allowEmpty && statSync(full).size === 0)) {
    missing.push(rel);
  }
}

if (missing.length > 0) {
  console.error('Missing or empty required build artifacts:', missing.join(', '));
  process.exit(1);
}

const appAds = readFileSync(resolve(distDir, 'app-ads.txt'), 'utf8').trim();
if (!appAds.includes('pub-9480875669355585')) {
  console.error('app-ads.txt missing expected AdMob publisher ID pub-9480875669355585');
  process.exit(1);
}

const builtHtml = readFileSync(resolve(distDir, 'index.html'), 'utf8');
if (!builtHtml.includes('/assets/') || !builtHtml.includes('id="app"')) {
  console.error('dist/index.html missing expected Vite bundle mount or asset links');
  process.exit(1);
}

console.log(
  `Verified ${allToVerify.length} dist artifacts (${referencedAssets.size} referenced from site.ts), app-ads.txt, and built index.html OK.`,
);
