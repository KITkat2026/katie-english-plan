import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  QUIZ_QUESTIONS,
  PROOFREADING_ITEMS,
  UNSCRAMBLE_ITEMS,
  UPGRADE_ITEMS,
} from '../src/data/questions.js';
import { generateConfusingBank } from './generators/confusing.mjs';
import { generateTensesBank } from './generators/tenses.mjs';
import { generatePrepositionsBank } from './generators/prepositions.mjs';
import { generateProofreadingBank } from './generators/proofreading.mjs';
import { generateUnscrambleBank } from './generators/unscramble.mjs';
import { generateUpgradeBank } from './generators/upgrade.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../public/bank');
fs.mkdirSync(outDir, { recursive: true });

const banks = {
  confusing: generateConfusingBank(QUIZ_QUESTIONS.filter((q) => q.category === 'confusing')),
  tenses: generateTensesBank(QUIZ_QUESTIONS.filter((q) => q.category === 'tenses')),
  prepositions: generatePrepositionsBank(QUIZ_QUESTIONS.filter((q) => q.category === 'prepositions')),
  proofreading: generateProofreadingBank(PROOFREADING_ITEMS),
  unscramble: generateUnscrambleBank(UNSCRAMBLE_ITEMS),
  upgrade: generateUpgradeBank(UPGRADE_ITEMS),
};

let totalItems = 0;
let totalErrors = 0;

for (const [cat, items] of Object.entries(banks)) {
  // Strict quality validation
  const seenIds = new Set();
  const levelCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

  for (const q of items) {
    if (seenIds.has(q.id)) {
      console.error(`Duplicate ID in ${cat}: ${q.id}`);
      totalErrors++;
    }
    seenIds.add(q.id);
    levelCounts[q.level] = (levelCounts[q.level] || 0) + 1;

    if (!q.zh || !q.example || !q.contrast?.bad || !q.contrast?.good || !q.tip || !q.hint) {
      console.error(`Incomplete 4-in-1 feedback in ${cat}:${q.id}`);
      totalErrors++;
    }
    if ((q.type === 'mc' || q.category === 'upgrade') && (!q.options?.includes(q.answer) || new Set(q.options).size !== 4)) {
      console.error(`Invalid MC options in ${cat}:${q.id}`);
      totalErrors++;
    }
    if (q.category === 'proofreading' && (q.wrongIndex < 0 || q.wrongIndex >= q.tokens.length)) {
      console.error(`Invalid wrongIndex in ${cat}:${q.id}`);
      totalErrors++;
    }
    if (q.category === 'unscramble' && (!Array.isArray(q.words) || q.words.length < 4)) {
      console.error(`Invalid words in ${cat}:${q.id}`);
      totalErrors++;
    }
  }

  if (items.length !== 1000) {
    console.error(`${cat}: expected 1000 items, got ${items.length}`);
    totalErrors++;
  }

  const outPath = path.join(outDir, `${cat}.json`);
  fs.writeFileSync(outPath, JSON.stringify(items), 'utf8');
  const kb = (fs.statSync(outPath).size / 1024).toFixed(1);
  console.log(`✓ ${cat}.json -> ${items.length} items (${kb} KB) | tiers:`, levelCounts);
  totalItems += items.length;
}

if (totalErrors > 0) {
  console.error(`\nFAILED with ${totalErrors} validation errors.`);
  process.exit(1);
}
console.log(`\nSUCCESS! Generated ${totalItems} validated progressive questions across 6 banks.`);
