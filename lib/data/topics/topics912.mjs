// Textbook topics for Class 9 - 12, by class and chapter name: [topic title, explanation].
import { mergeByClass } from './topics18.mjs';
import { TOPICS_9_10 } from './sci910.mjs';
import { TOPICS_11_12 } from './sci1112.mjs';
import { SST_9_10 } from './sst910.mjs';
import { SST_11_12 } from './sst1112.mjs';
import { COMMERCE_912 } from './commerce912.mjs';
import { COMPUTER_912 } from './computer912.mjs';
import { LANG_912 } from './lang912.mjs';
import { GANITA_MANJARI_9_TOPICS } from '../more/maths9_ganita.mjs';
import { GANGA_9_TOPICS } from '../more/hindi9_ganga.mjs';
import { ADDED_2026 } from '../study912.mjs';
import { PCM_11_TOPICS } from '../more/class11_2026.mjs';
import { IED_NAMES } from '../more/class12_2026.mjs';
import { DEEP_11 } from './class11_deep.mjs';

// chapters added for 2026-27 carry their topics in the fifth place of the chapter
const ADDED_TOPICS = Object.fromEntries(Object.entries(ADDED_2026).map(([cls, bySubject]) => [cls, Object.fromEntries(Object.values(bySubject).flat().map((c) => [c[0], c[4]]))]));

export const TOPICS_912 = mergeByClass(TOPICS_9_10, TOPICS_11_12, SST_9_10, SST_11_12, COMMERCE_912, COMPUTER_912, LANG_912, GANITA_MANJARI_9_TOPICS, GANGA_9_TOPICS, ADDED_TOPICS);

// Class 11: deeper topics after the short ones of the same chapter
for (const [name, topics] of Object.entries(mergeByClass(PCM_11_TOPICS, DEEP_11)['11'])) TOPICS_912['11'][name] = [...(TOPICS_912['11'][name] || []), ...topics];
for (const n of IED_NAMES) TOPICS_912['12'][n] = TOPICS_912['11'][n];
