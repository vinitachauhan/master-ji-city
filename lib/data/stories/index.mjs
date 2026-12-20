// Complete stories and poems of Play School - Class 8, by "Subject|class|chapter name".
// Used by topics18() for the first topic ("Read the full story / poem"); the chapter's own short notes
// in the database stay as they are (the moral / meaning still comes from them).
import { HINDI_STORIES_18 } from './hindiStories18.mjs';
import { HINDI_POEMS_18 } from './hindiPoems18.mjs';
import { ENGLISH_POEMS_18 } from './englishPoems18.mjs';
import { ENGLISH_STORIES_18 } from './englishStories18.mjs';

export const FULL_TEXT_18 = { ...HINDI_STORIES_18, ...HINDI_POEMS_18, ...ENGLISH_POEMS_18, ...ENGLISH_STORIES_18 };
// a chapter is a story / poem when its name starts like "कहानी - ", "Poem - ", "कथा - "
export const isStoryOrPoem = (name) => /^(Poem|Story|कविता|कहानी|कथा) - /.test(String(name || ''));

// Class 9-12 Hindi and English lessons: "Subject|class|chapter name" → { life, kind, text }
// life = जीवन परिचय / Life of the Writer; kind = 'poem' | 'prose' | 'meaning' | null (life only)
import { HINDI_LIFE, ENGLISH_LIFE } from './life912.mjs';
import { HINDI_912 } from './hindi912.mjs';
import { ENGLISH_912 } from './english912.mjs';
import { LIT_EN_2026, LIVES_EN_2026 } from './lit2026en.mjs';
import { LIT_HI_2026, LIVES_HI_2026 } from './lit2026hi.mjs';
import { LIT_COMPLETE, LIVES_COMPLETE } from '../more/hindi_complete_2026.mjs';

const resolve = (entries, lives) => Object.fromEntries(Object.entries(entries).map(([key, [writer, kind, text]]) => [key, { writer, life: lives[writer], kind, text: text || '' }]));
export const LIT_912 = { ...resolve(HINDI_912, HINDI_LIFE), ...resolve(ENGLISH_912, ENGLISH_LIFE), ...resolve(LIT_HI_2026, { ...HINDI_LIFE, ...LIVES_HI_2026 }), ...resolve(LIT_COMPLETE, { ...HINDI_LIFE, ...LIVES_HI_2026, ...LIVES_COMPLETE }), ...resolve(LIT_EN_2026, { ...ENGLISH_LIFE, ...LIVES_EN_2026 }) };
