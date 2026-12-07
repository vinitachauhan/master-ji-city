// Textbook topics for Class 9 - 12, by class and chapter name: [topic title, explanation].
import { mergeByClass } from './topics18.mjs';
import { TOPICS_9_10 } from './sci910.mjs';
import { TOPICS_11_12 } from './sci1112.mjs';
import { SST_9_10 } from './sst910.mjs';
import { SST_11_12 } from './sst1112.mjs';

export const TOPICS_912 = mergeByClass(TOPICS_9_10, TOPICS_11_12, SST_9_10, SST_11_12);
