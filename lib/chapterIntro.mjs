// Full chapter introduction shown on the first topic of every chapter (Play School - Class 12, all subjects).
// Every chapter has its own written introduction: Play School, Nursery and KG lessons in lib/data/intros/pre18.mjs,
// their poems and stories in preschool.mjs, Class 1-12 in class1-12.mjs. The rest of the box (and the text of a chapter added later) is
// put together from the chapter itself (its topics, example, formula and question), so chapters edited in the
// Admin Panel get an up-to-date introduction too.
import { PRE_INTROS } from './data/intros/pre18.mjs';
import { CLASS_INTROS } from './data/intros/index.mjs';

const CLASS_HI = { 'Play School': 'प्ले स्कूल', Nursery: 'नर्सरी', KG: 'के.जी.' };
const SUBJECT_HI = { Hindi: 'हिंदी', Sanskrit: 'संस्कृत' };
const LABELS = {
  en: { title: '📘 Full Introduction', learn: 'What you will learn in this chapter', life: 'In our daily life', remember: 'Remember this', think: 'Think about this question', home: 'Try it yourself', study: 'How to study this chapter', prev: 'Before this', next: 'After this' },
  hi: { title: '📘 पाठ का पूरा परिचय', learn: 'इस पाठ में आप क्या-क्या सीखेंगे', life: 'हमारे जीवन में', remember: 'यह याद रखिए', think: 'इस प्रश्न पर सोचिए', home: 'घर पर करके देखिए', study: 'इस पाठ को कैसे पढ़ें', prev: 'इससे पहले', next: 'इसके बाद' },
};
const STUDY = {
  Hindi: 'पहले पाठ को ज़ोर से पढ़िए, नए शब्दों पर निशान लगाइए और उनके अर्थ लिखिए। फिर हर विषय खोलकर पढ़िए और अंत में मुख्य बातें बिना देखे अपने शब्दों में बताइए।',
  Sanskrit: 'पहले शब्दों को सुनकर साफ़ उच्चारण में दोहराइए, फिर उनके हिंदी अर्थ याद कीजिए। हर विषय के उदाहरण कॉपी में लिखिए और वैसे ही नए वाक्य बनाइए।',
  English: 'Read aloud once, then read again slowly and underline the new words. Write each new word in a sentence of your own. At the end, tell the main points without looking.',
  Maths: 'Read the idea first, then look at the solved example and do it again on paper without looking. Try the practice questions next. If an answer is wrong, find the step where it went wrong.',
  Science: 'Read one topic at a time and ask "why?" and "how?". Look at the diagram, draw it yourself and label it. Then find an example of the same thing around you.',
  SST: 'Read the topics in order. Write the important names, places and dates on a small card, and find the places on a map. Then tell the chapter to someone like a story.',
  Computer: 'Read one topic, then try it yourself on a computer or in the Computer Lab. Doing it once teaches more than reading it many times.',
  Drawing: 'Look at the steps first. Draw very lightly with a pencil, starting with the big shapes, and add the small parts later. Colour only when the outline looks right.',
  Physics: 'Understand the idea and the units first, and then the formula. Draw a diagram for every situation, derive the main results once on paper and solve numericals step by step.',
  Chemistry: 'Understand the concept first, then write the reactions or formulas by hand until you can do them without looking. Practise numericals with units and revise exceptions separately.',
  Biology: 'Read the NCERT lines carefully and draw each diagram with its labels. Make a short list of the new terms and revise them after a day and again after a week.',
  Accounts: 'Learn the rule and the format first, then solve each type of question with full working notes. Check that the totals agree before you move to the next question.',
  Commerce: 'Learn the headings of each topic in order and link each one with a real business you know. In answers, write the heading first and then explain it in one or two lines.',
  Notes: 'Read the main idea first and then each topic in order. Write the key terms, names and dates in your own words, and practise one long answer without looking at the book.',
};
const studyTip = (subject) => STUDY[subject] || (/business/i.test(subject) ? STUDY.Commerce : STUDY.Notes);

// The text of a topic for the overview list: complete, only very long topics are cut at the end of a sentence
export function firstLines(text, max = 900) {
  const s = String(text || '').replace(/[^\S\n]+/g, ' ').replace(/\n\s*/g, '\n').trim();
  if (s.length <= max) return s;
  const head = s.slice(0, max);
  const end = Math.max(head.lastIndexOf('। '), head.lastIndexOf('. '), head.lastIndexOf('! '), head.lastIndexOf('? '));
  return end > 40 ? head.slice(0, end + 1) : `${head.slice(0, head.lastIndexOf(' ')).replace(/[,;:\s-]+$/, '')}...`;
}

export function chapterIntro(ch, topics, siblings = []) {
  const hi = ch.subject === 'Hindi' || ch.subject === 'Sanskrit';
  const t = LABELS[hi ? 'hi' : 'en'];
  const senior = Number(ch.class) >= 9;
  const name = ch.chapterName;
  const key = `${ch.class}|${ch.subject}`;
  const own = PRE_INTROS[key]?.[name] || (CLASS_INTROS[key]?.[name] && [CLASS_INTROS[key][name]]);
  const isExample = (x) => !!ch.examples && x.text === ch.examples;
  const learn = topics.map((x, i) => ({ t: i + 1, title: x.title, text: firstLines(x.text), skip: i === 0 || isExample(x) || (senior && (x.text === ch.formulas || /^(Connect, Practise and Revise|जीवन से जोड़िए और अभ्यास कीजिए)$/.test(x.title))) })).filter((x) => !x.skip).map(({ skip, ...x }) => x);

  const isStory = /^(Story|कहानी|कथा)/.test(name); const isPoem = /^(Poem|कविता)/.test(name);
  const parts = learn.map((x) => x.title).join(', ');
  let about = own?.[0];
  if (!about) {
    about = hi
      ? `"${name}" ${CLASS_HI[ch.class] || `कक्षा ${ch.class}`} ${SUBJECT_HI[ch.subject]} का पाठ ${ch.chapterNo} है। ${isPoem ? 'यह एक कविता है। पहले इसे लय के साथ पढ़िए, फिर उसका अर्थ और संदेश समझिए।' : isStory ? 'यह एक कहानी है। पहले पूरी कहानी पढ़िए, फिर सोचिए कि पात्रों ने क्या किया और उससे क्या सीख मिलती है।' : `इस पाठ के भाग हैं: ${parts}। नीचे हर भाग समझाया गया है।`}`
      : `"${name}" is Chapter ${ch.chapterNo} of ${/^\d/.test(ch.class) ? `Class ${ch.class}` : ch.class} ${ch.subject}. ${isPoem ? 'It is a poem. Read it aloud with rhythm first, and then understand its meaning and message.' : isStory ? 'It is a story. Read the complete story first, and then think about what the characters did and what we learn from it.' : `The parts of this chapter are: ${parts}. Each part is explained below.`}`;
  }

  const blocks = [];
  const add = (icon, title, text) => { if (text) blocks.push({ icon, title, text: String(text).trim() }); };
  if (!senior) add('🏙️', t.life, ch.examples);
  if (senior) add('🧠', t.remember, ch.formulas);
  // the chapter's own question: "... (Answer: X)" in Class 1-8, the first 1-mark question in Class 9-12
  const qs = ch.importantQuestions || [];
  const qa = qs.map((q) => String(q).match(/^([\s\S]*?)\s*\((?:Answer|उत्तर|उत्तरम्):\s*([\s\S]*)\)$/)).find(Boolean);
  if (!senior && qa) add('🧠', t.remember, `${qa[1]} → ${qa[2]}`);
  if (senior && qs[0]) add('🤔', t.think, String(qs[0]).replace(/^\((?:1 mark|1 अंक)\)\s*/, ''));
  add('🏠', t.home, own?.[1]);
  if (!own?.[1]) add('✏️', t.study, studyTip(ch.subject));
  const near = (no) => siblings.find((c) => c.chapterNo === no)?.chapterName;
  const link = [[t.prev, near(ch.chapterNo - 1)], [t.next, near(ch.chapterNo + 1)]].filter(([, n]) => n).map(([k, n]) => `${k}: ${n}`).join('\n');
  return { title: t.title, about, learnTitle: t.learn, learn, blocks, link };
}

// Adds the full introduction to the first topic of a chapter
export const withIntro = (ch, topics, siblings) => topics.map((x, i) => (i === 0 ? { ...x, about: chapterIntro(ch, topics, siblings) } : x));
