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
