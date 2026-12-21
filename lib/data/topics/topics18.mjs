// Textbook topics for Play School - Class 8 (all subjects), by class and chapter name: [topic title, explanation].
// Written as "Topic title:: explanation" in the subject files.
import { MATHS_TOPICS } from './maths18.mjs';
import { SCIENCE_TOPICS } from './science18.mjs';
import { SST_TOPICS } from './sst18.mjs';
import { PRE_TOPICS } from './pre18.mjs';
import { COMPUTER_TOPICS } from './computer18.mjs';
import { DRAWING_TOPICS } from './drawing18.mjs';
import { ENGLISH_TOPICS } from './english18.mjs';
import { HINDI_TOPICS } from './hindi18.mjs';
import { SYLLABUS_78_TOPICS } from '../more/class78_syllabus.mjs';
import { SCIENCE_7_BILINGUAL } from './science7_bilingual.mjs';
import { MATHS_7_BILINGUAL } from './maths7_bilingual.mjs';
import { HINDI_7_DETAILED } from './hindi7_detailed.mjs';
import { SANSKRIT_TOPICS } from './sanskrit18.mjs';

export const toPairs = (lines) => lines.map((l) => { const i = l.indexOf(':: '); return [l.slice(0, i).trim(), l.slice(i + 3).trim()]; });
export function mergeByClass(...groups) {
  const out = {};
  for (const g of groups) for (const [cls, chapters] of Object.entries(g)) {
    out[cls] = out[cls] || {};
    for (const [name, lines] of Object.entries(chapters)) out[cls][name] = toPairs(lines);
  }
  return out;
}
export const TOPICS_18 = mergeByClass(MATHS_TOPICS, SCIENCE_TOPICS, SST_TOPICS, PRE_TOPICS, COMPUTER_TOPICS, DRAWING_TOPICS, ENGLISH_TOPICS, HINDI_TOPICS, SANSKRIT_TOPICS, SYLLABUS_78_TOPICS, SCIENCE_7_BILINGUAL, MATHS_7_BILINGUAL, HINDI_7_DETAILED);
