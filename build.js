#!/usr/bin/env node
/*
 * Injects shared header/footer partials into every page in ui_kits/tank-shop/.
 * Run this after editing any file in partials/ so the change propagates
 * to every page that uses it. Usage: node build.js
 */
const fs = require('fs');
const path = require('path');

const SHOP_DIR = path.join(__dirname, 'ui_kits', 'tank-shop');
const PARTIALS_DIR = path.join(__dirname, 'partials');

const MARKERS = [
  { name: 'HEADER', start: '<!-- HEADER:START', end: '<!-- HEADER:END -->' },
  { name: 'FOOTER', start: '<!-- FOOTER:START', end: '<!-- FOOTER:END -->' },
];

function injectRegion(content, marker) {
  const startIdx = content.indexOf(marker.start);
  if (startIdx === -1) return { content, changed: false };
  const startLineEnd = content.indexOf('\n', startIdx);
  const partialNameMatch = content.slice(startIdx, startLineEnd).match(/partials\/([\w-]+\.html)/);
  if (!partialNameMatch) {
    throw new Error(`Could not find partial filename in ${marker.name} marker`);
  }
  const partialPath = path.join(PARTIALS_DIR, partialNameMatch[1]);
  const partialContent = fs.readFileSync(partialPath, 'utf8').replace(/\n+$/, '');

  const endIdx = content.indexOf(marker.end, startLineEnd);
  if (endIdx === -1) throw new Error(`${marker.name} start found without matching end`);
  const endLineEnd = endIdx + marker.end.length;

  const after = content.slice(endLineEnd);
  const markerStartLine = content.slice(startIdx, startLineEnd);

  const newRegion = `${markerStartLine}\n${partialContent}\n${marker.end}`;
  const newContent = content.slice(0, startIdx) + newRegion + after;
  return { content: newContent, changed: true, partial: partialNameMatch[1] };
}

const pages = fs.readdirSync(SHOP_DIR).filter((f) => f.endsWith('.html'));
let totalInjections = 0;

for (const page of pages) {
  const pagePath = path.join(SHOP_DIR, page);
  let content = fs.readFileSync(pagePath, 'utf8');
  let pageChanged = false;
  const used = [];

  for (const marker of MARKERS) {
    const result = injectRegion(content, marker);
    content = result.content;
    if (result.changed) {
      pageChanged = true;
      used.push(`${marker.name}<-${result.partial}`);
      totalInjections++;
    }
  }

  if (pageChanged) {
    fs.writeFileSync(pagePath, content, 'utf8');
    console.log(`updated ${page}: ${used.join(', ')}`);
  }
}

console.log(`\nDone. ${totalInjections} region(s) synced across ${pages.length} page(s).`);
