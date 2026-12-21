// Class 7 and 8 chapters of the NCERT syllabus that were missing (SST, English, Hindi), ready for the chapter list, the topics and the introductions
import { SST_78, ENGLISH_78 } from './class78_sst_english.mjs';
import { HINDI_78 } from './class78_hindi.mjs';

export const SYLLABUS_78 = { SST: SST_78, English: ENGLISH_78, Hindi: HINDI_78 };
export const SYLLABUS_78_TOPICS = { '7': {}, '8': {} };
export const SYLLABUS_78_INTROS = {};
for (const [subject, byClass] of Object.entries(SYLLABUS_78)) {
  for (const [cls, items] of Object.entries(byClass)) {
    for (const [name, , , , topics, intro] of items) {
      SYLLABUS_78_TOPICS[cls][name] = topics;
      (SYLLABUS_78_INTROS[`${cls}|${subject}`] ||= {})[name] = intro;
    }
  }
}
