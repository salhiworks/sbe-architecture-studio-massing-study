#!/usr/bin/env node
// Measures the `size-adjust` of each metric-matched fallback face in
// src/styles/index.css: the width of sample text in the web font divided by
// its width in the local fallback at the same size. Run against a served
// build (it loads the site's own fonts):
//
//   npm run build:demo && node scripts/serve.mjs dist --port 4190 &
//   node scripts/measure-fonts.mjs [http://127.0.0.1:4190/]
//
// Needs Playwright's Chromium. Copy the percentages into the @font-face rules.
import { chromium } from '@playwright/test';

const url = process.argv[2] ?? 'http://127.0.0.1:4190/';
const HEADLINES = ['Good buildings begin with', 'We start with what is already there.', 'A massing study of your own', 'What we do', 'Tell us what you have in mind.'];
const ITALIC = ['a good brief.', 'Rear extension', 'A gable glazed to the ridge', 'A house that lifts over the slope'];
const TEXT = [
  'A small architecture practice in Glasgow for houses, extensions, conversions and interiors — from the first question of what is possible to the drawings a builder works from.',
  'Start a project brief Try a massing study Services Projects About Areas Contact',
];
const LABELS = ['ARCHITECTS · GLASGOW AND THE WEST OF SCOTLAND', 'DEMONSTRATION', 'PRACTICE STUDY SERVICES WORK'];
const CASES = [
  { use: 'display (Geist 300)', family: "'Geist Variable'", weight: 300, style: 'normal', fallback: 'Arial', fallbackWeight: 400, samples: HEADLINES },
  { use: 'text (Geist 400-500)', family: "'Geist Variable'", weight: 400, style: 'normal', fallback: 'Arial', fallbackWeight: 400, samples: TEXT },
  { use: 'labels (Geist 550+)', family: "'Geist Variable'", weight: 550, style: 'normal', fallback: 'Arial', fallbackWeight: 700, samples: LABELS },
  { use: 'italic (Bodoni Moda 400 italic)', family: "'Bodoni Moda Variable'", weight: 400, style: 'italic', fallback: 'Georgia', fallbackWeight: 400, samples: ITALIC },
];

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(url, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
const results = await page.evaluate(async (CASES) => {
  const measure = (family, weight, style, text) => {
    const span = document.createElement('span');
    span.textContent = text;
    Object.assign(span.style, { position: 'absolute', whiteSpace: 'nowrap', fontFamily: family, fontWeight: String(weight), fontStyle: style, fontSize: '100px' });
    document.body.append(span);
    const w = span.getBoundingClientRect().width;
    span.remove();
    return w;
  };
  const out = [];
  for (const c of CASES) {
    await document.fonts.load(`${c.style} ${c.weight} 100px ${c.family}`);
    let web = 0;
    let local = 0;
    for (const t of c.samples) {
      web += measure(c.family, c.weight, c.style, t);
      local += measure(c.fallback, c.fallbackWeight, c.style, t);
    }
    out.push({ use: c.use, fallback: c.fallback, sizeAdjust: `${((web / local) * 100).toFixed(1)}%` });
  }
  return out;
}, CASES);
console.table(results);
await browser.close();
