// npm run check  ->  pre-push checks (run before every push to GitHub)
//   1. Every study chapter is complete and every test question is valid
//   2. No passwords / API keys / tokens in the files that would be pushed
//   3. No secret files (.env.local etc.) are tracked by git
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { buildSeed } from '../lib/seed.mjs';

let problems = 0;
const fail = (msg) => { problems++; console.log(`  ✖ ${msg}`); };
const pass = (msg) => console.log(`  ✔ ${msg}`);

// ---------- 1. content ----------
console.log('Content');
const seed = buildSeed();
const chapters = [...seed.study_1_8, ...seed.study_9_12];
let badQ = 0;
for (const d of chapters) {
  const need = 10;
  if (!d.chapterName || !d.notes || (Array.isArray(d.notes) && !d.notes.length)) fail(`empty chapter: ${d.class} ${d.subject} ${d.chapterNo}`);
  if (d.testQuestions.length !== need) { fail(`${d.class} ${d.subject} "${d.chapterName}" has ${d.testQuestions.length} test questions (needs ${need})`); continue; }
  const seen = new Set();
  for (const q of d.testQuestions) {
    if (!q.options.includes(q.correctAnswer) || new Set(q.options).size !== 4 || seen.has(q.question)) badQ++;
    seen.add(q.question);
  }
}
if (badQ) fail(`${badQ} invalid / duplicate test questions`);
else pass(`${chapters.length} chapters, every one with 10 valid test questions`);
const keys = new Set();
for (const d of seed.study_1_8) { const k = `${d.class}|${d.subject}|${d.chapterNo}`; if (keys.has(k)) fail(`duplicate chapter ${k}`); keys.add(k); }
pass(`${seed.collegeStudy.length} college units, ${seed.aptitudeQuestions.length} aptitude questions, ${seed.jobs.length} jobs`);

// Topics: every chapter / unit is split into topics (each topic has its own page); textbook topics must match a real chapter
const { topics18, topics912, topicsCollege } = await import('../lib/topics.mjs');
const { TOPICS_18 } = await import('../lib/data/topics/topics18.mjs');
const { TOPICS_912 } = await import('../lib/data/topics/topics912.mjs');
const allTopics = [...seed.study_1_8.map(topics18), ...seed.study_9_12.map(topics912), ...seed.collegeStudy.map((u) => (u.topics?.length ? u.topics : topicsCollege(u)))];
const badTopics = allTopics.filter((t) => !t.length || t.some((x) => !x.title || !x.text)).length;
const normName = (x) => String(x).toLowerCase().replace(/[’'?!.,()]/g, '').replace(/\s+/g, ' ').trim();
const chapterKeys = new Set(chapters.map((d) => `${d.class}|${normName(d.chapterName)}`));
const orphan = Object.entries({ ...TOPICS_18, ...TOPICS_912 }).flatMap(([c, ch]) => Object.keys(ch).filter((n) => !chapterKeys.has(`${c}|${normName(n)}`)).map((n) => `${c} ${n}`));
if (badTopics) fail(`${badTopics} chapters / units without proper topics`);
if (orphan.length) fail(`textbook topics for chapters that do not exist: ${orphan.join(', ')}`);
// College: every unit (except B.Sc, which keeps its own topics, and cooking recipes) has textbook topics; no topic list points at a missing unit
const { collegeBookTopics, COLLEGE_BOOK_KEYS, unitTitleOf } = await import('../lib/topics.mjs');
const collegeNorm = (x) => String(x || '').toLowerCase().replace(/[’'?!.,()]/g, '').replace(/\s+/g, ' ').trim();
const unitKeys = new Set(seed.collegeStudy.map((u) => `${u.course}|${u.subject}|${collegeNorm(unitTitleOf(u.unitName))}`));
const noBook = seed.collegeStudy.filter((u) => !u.topics?.length && u.course !== 'B.Sc' && u.course !== 'Cooking Classes' && !collegeBookTopics(u.course, u.subject, u.unitName).length);
const collegeOrphans = COLLEGE_BOOK_KEYS.filter((k) => !unitKeys.has(k));
if (noBook.length) fail(`${noBook.length} college units without textbook topics: ${noBook.slice(0, 5).map((u) => `${u.course} ${u.subject} ${u.unitName}`).join('; ')}`);
if (collegeOrphans.length) fail(`college topics for units that do not exist: ${collegeOrphans.join(', ')}`);
if (!badTopics && !orphan.length) pass(`${allTopics.reduce((a, t) => a + t.length, 0)} topics in ${allTopics.length} chapters / units, each topic with a title and text`);

// Pictures: when a topic teaches "अ से अनार, आ से आम" / "A for Apple", every one of those words must have its picture
const { topicPictures, letterWords, WORD_PICTURES, KID_PICTURES } = await import('../lib/topicPictures.mjs');
const drawn = new Set([...readFileSync('components/Pic.js', 'utf8').matchAll(/^  ([a-z]+): [(<]/gm)].map((m) => `svg:${m[1]}`));
const noPicture = [...WORD_PICTURES, ...KID_PICTURES, ...seed.study_1_8.flatMap((d) => (d.pictures || []).map((p) => [p.emoji]))]
  .filter(([e]) => e.startsWith('svg:') && !drawn.has(e)).map(([e]) => e);
let pairs = 0;
for (const d of seed.study_1_8) {
  const topics = topics18(d);
  topics.forEach((topic, i) => {
    const pics = topicPictures({ topic, topics, chapterName: d.chapterName, cards: d.pictures || [], kid: true });
    for (const [letter, word] of letterWords(topic.text)) {
      pairs++;
      if (!pics.some((p) => p.name.toLowerCase().includes(word.toLowerCase()))) noPicture.push(`${d.class} ${d.subject} ${d.chapterNo} topic ${i + 1}: ${letter} - ${word}`);
    }
  });
}
if (noPicture.length) fail(`letters / words without a picture: ${noPicture.slice(0, 8).join('; ')}`);
else pass(`${pairs} "letter - word" pairs in the early classes, every one with its picture`);

// Full introduction: every chapter has one, and every Play School / Nursery / KG lesson has its own written introduction
const { chapterIntro } = await import('../lib/chapterIntro.mjs');
const { PRE_INTROS } = await import('../lib/data/intros/pre18.mjs');
const badIntro = [...seed.study_1_8.map((d) => [d, topics18(d)]), ...seed.study_9_12.map((d) => [d, topics912(d)])]
  .filter(([d, t]) => { const a = chapterIntro(d, t); return !a.about || !a.learn.length || a.blocks.length < 3; }).map(([d]) => `${d.class} ${d.subject} ${d.chapterName}`);
const preLessons = new Set(seed.study_1_8.filter((d) => ['Play School', 'Nursery', 'KG'].includes(d.class) && !/^(Poem|कविता|Story|कहानी|कथा)/.test(d.chapterName)).map((d) => `${d.class}|${d.subject}|${d.chapterName}`));
const written = new Set(Object.entries(PRE_INTROS).flatMap(([k, v]) => Object.keys(v).map((n) => `${k}|${n}`)));
const noWritten = [...preLessons].filter((k) => !written.has(k)); const introOrphans = [...written].filter((k) => !preLessons.has(k));
// Every chapter of every class has its own written introduction, and every written one belongs to a real chapter
const { CLASS_INTROS } = await import('../lib/data/intros/index.mjs');
const introOf = (d) => PRE_INTROS[`${d.class}|${d.subject}`]?.[d.chapterName]?.[0] || CLASS_INTROS[`${d.class}|${d.subject}`]?.[d.chapterName];
const thin = chapters.filter((d) => !(introOf(d)?.length > 100)).map((d) => `${d.class} ${d.subject} ${d.chapterName}`);
const realNames = new Set(chapters.map((d) => `${d.class}|${d.subject}|${d.chapterName}`));
const classWritten = Object.entries(CLASS_INTROS).flatMap(([k, v]) => Object.keys(v).map((n) => `${k}|${n}`));
const classOrphans = classWritten.filter((k) => !realNames.has(k));
if (thin.length) fail(`${thin.length} chapters without a written introduction: ${thin.slice(0, 5).join('; ')}`);
if (classOrphans.length) fail(`introductions for chapters that do not exist: ${classOrphans.slice(0, 5).join('; ')}`);
if (!thin.length && !classOrphans.length) pass(`${classWritten.length} written introductions for Class 1-12 and the poems / stories of Play School, Nursery and KG - no chapter is left out`);
if (badIntro.length) fail(`${badIntro.length} chapters without a full introduction: ${badIntro.slice(0, 5).join('; ')}`);
if (noWritten.length) fail(`no written introduction for: ${noWritten.join('; ')}`);
if (introOrphans.length) fail(`introductions for chapters that do not exist: ${introOrphans.join('; ')}`);
if (!badIntro.length && !noWritten.length && !introOrphans.length) pass(`${chapters.length} chapters with a full introduction (${written.size} written for Play School, Nursery and KG)`);

// Play School - Class 8: every story and poem has its complete text, and no full text is left without a chapter
const { FULL_TEXT_18, isStoryOrPoem } = await import('../lib/data/stories/index.mjs');
const storyChapters = seed.study_1_8.filter((d) => isStoryOrPoem(d.chapterName));
const storyKeys = new Set(storyChapters.map((d) => `${d.subject}|${d.class}|${d.chapterName}`));
const noFull = storyChapters.filter((d) => !FULL_TEXT_18[`${d.subject}|${d.class}|${d.chapterName}`]);
const fullOrphans = Object.keys(FULL_TEXT_18).filter((k) => !storyKeys.has(k));
if (noFull.length) fail(`${noFull.length} stories / poems without full text: ${noFull.slice(0, 5).map((d) => `${d.class} ${d.chapterName}`).join('; ')}`);
if (fullOrphans.length) fail(`full text for stories / poems that do not exist: ${fullOrphans.join(', ')}`);
if (!noFull.length && !fullOrphans.length) pass(`${storyChapters.length} stories and poems (Play School - Class 8), each with its complete text`);

// Sanskrit: every shloka has a Hindi meaning and belongs to a real chapter
const { SHLOKAS_18, UNUSED_SHLOKAS } = await import('../lib/data/stories/shlokas18.mjs');
const { SHLOKAS_912 } = await import('../lib/data/more/sanskrit9_sharada.mjs');
const ALL_SHLOKAS = { ...SHLOKAS_18, ...SHLOKAS_912 };
const sanskritKeys = new Set([...seed.study_1_8, ...seed.study_9_12].filter((d) => d.subject === 'Sanskrit').map((d) => `${d.class}|${d.chapterName}`));
const shlokaBad = [...Object.keys(ALL_SHLOKAS).filter((k) => !sanskritKeys.has(k)), ...UNUSED_SHLOKAS, ...Object.entries(ALL_SHLOKAS).filter(([, v]) => v.some((s) => !s.shloka || !s.arth)).map(([k]) => k)];
if (shlokaBad.length) fail(`shlokas without a chapter or a meaning: ${shlokaBad.join('; ')}`);
else pass(`${new Set(Object.values(ALL_SHLOKAS).flat().map((s) => s.shloka)).size} Sanskrit shlokas with Hindi meaning in ${Object.keys(ALL_SHLOKAS).length} chapters`);

// Class 9-12 books: every chapter named in a book exists, and chapter names are unique inside a class (topics are found by name)
const { BOOKS_912, bookOf } = await import('../lib/data/books912.mjs');
const { subjectsFor912 } = await import('../lib/study912Nav.mjs');
const names912 = new Map();
for (const d of seed.study_9_12) { const k = `${d.class}|${d.subject}`; names912.set(k, [...(names912.get(k) || []), normName(d.chapterName)]); }
const lostInBook = Object.entries(BOOKS_912).flatMap(([c, bs]) => Object.entries(bs).flatMap(([s, books]) => books.flatMap(([, list]) => (list || []).filter((n) => !(names912.get(`${c}|${s}`) || []).some((x) => x.startsWith(normName(n)))).map((n) => `${c} ${s} ${n}`))));
const twice = [...names912].flatMap(([k, l]) => l.filter((n, i) => l.indexOf(n) !== i).map((n) => `${k} ${n}`));
const navGaps = [...names912.keys()].filter((k) => { const [c, s] = k.split('|'); return !subjectsFor912(c).some(([x]) => x === s); });
const emptyNav = ['9', '10', '11', '12'].flatMap((c) => subjectsFor912(c).map(([s]) => `${c}|${s}`)).filter((k) => !names912.has(k));
if (lostInBook.length) fail(`book chapters that do not exist: ${lostInBook.join('; ')}`);
if (twice.length) fail(`chapter names used twice in a subject: ${twice.join('; ')}`);
if (navGaps.length || emptyNav.length) fail(`Class 9-12 subjects and menu do not match: ${[...navGaps, ...emptyNav].join('; ')}`);
if (!lostInBook.length && !twice.length && !navGaps.length && !emptyNav.length) pass(`${seed.study_9_12.length} Class 9-12 chapters in ${new Set(seed.study_9_12.map((d) => `${d.class}|${bookOf(d.class, d.subject, d.chapterName)}`)).size} books / groups`);

// Class 9-12 Hindi / English lessons: every literature lesson has a जीवन परिचय; no entry points at a missing lesson or writer
const { LIT_912 } = await import('../lib/data/stories/index.mjs');
const isLit = (d) => (d.subject === 'Hindi' || d.subject === 'English') && !/^(Grammar|Writing|Reading|व्याकरण|लेखन|अपठित|रचना|जनसंचार)|लेखन$/.test(d.chapterName);
const litLessons = seed.study_9_12.filter(isLit);
const litKeys = new Set(litLessons.map((d) => `${d.subject}|${d.class}|${d.chapterName}`));
const noLife = litLessons.filter((d) => !LIT_912[`${d.subject}|${d.class}|${d.chapterName}`]?.life);
const litOrphans = Object.keys(LIT_912).filter((k) => !litKeys.has(k));
const badLit = Object.entries(LIT_912).filter(([, v]) => !v.life || (v.kind && !v.text) || (v.kind && !['poem', 'prose', 'meaning'].includes(v.kind))).map(([k]) => k);
if (noLife.length) fail(`${noLife.length} Class 9-12 lessons without जीवन परिचय: ${noLife.slice(0, 8).map((d) => `${d.class} ${d.chapterName}`).join('; ')}`);
if (litOrphans.length) fail(`जीवन परिचय / full text for lessons that do not exist: ${litOrphans.join(', ')}`);
if (badLit.length) fail(`incomplete Class 9-12 literature entries: ${badLit.join(', ')}`);
if (!noLife.length && !litOrphans.length && !badLit.length) pass(`${litLessons.length} Class 9-12 Hindi / English lessons, each with जीवन परिचय; ${Object.values(LIT_912).filter((v) => v.kind).length} with the complete poem / lesson / meaning`);

// CCSU paper cards: every B.Sc / B.A. / B.Com / co-curricular paper and every B.Tech Sem 8 card opens chapters with topics
const { ccsuUgNep2026 } = await import('../lib/data/ccsuNep.mjs');
const { CCSU_BTECH } = await import('../lib/data/ccsuBtech.mjs');
const { CCSU_UNITS } = await import('../lib/seed.mjs');
const { CCSU_BTECH_SEM8_UNITS } = await import('../lib/data/more/ccsu_btech_sem8_units.mjs');
const { btechCardUnits } = await import('../lib/data/more/ccsu_btech_units.mjs');
const ccsuTitles = new Set();
const walkCcsu = (o) => Object.values(o).forEach((v) => (Array.isArray(v) ? v.forEach((p) => ccsuTitles.add(p.title)) : walkCcsu(v)));
walkCcsu(ccsuUgNep2026);
const sem8 = new Set(Object.values(CCSU_BTECH).flatMap((b) => (b['Sem 8'] || []).map((c) => c.subtitle)));
const btechCards = new Set(Object.values(CCSU_BTECH).flatMap((b) => Object.entries(b).filter(([k]) => k !== 'Sem 8').flatMap(([, cards]) => cards.map((c) => c.subtitle))));
const ccsuMissing = [...[...ccsuTitles].filter((t) => !CCSU_UNITS[t]?.length), ...[...sem8].filter((t) => !CCSU_BTECH_SEM8_UNITS[t]?.length), ...[...btechCards].filter((t) => !btechCardUnits(t)?.length)];
const ccsuOrphans = [...Object.keys(CCSU_UNITS).filter((k) => !ccsuTitles.has(k)), ...Object.keys(CCSU_BTECH_SEM8_UNITS).filter((k) => !sem8.has(k))];
const ccsuDocs = seed.collegeStudy.filter((u) => u.course.startsWith('CCSU '));
if (ccsuMissing.length) fail(`CCSU papers without chapters: ${ccsuMissing.join('; ')}`);
if (ccsuOrphans.length) fail(`CCSU chapters for papers that do not exist: ${ccsuOrphans.join('; ')}`);
if (!ccsuMissing.length && !ccsuOrphans.length) pass(`${ccsuTitles.size + sem8.size + btechCards.size} CCSU paper cards open chapters and topics (${ccsuDocs.length} units)`);

// Every topic of every class, college paper and state has its own diagram
{
  const { hasDiagram } = await import('../lib/keyPoints.mjs');
  const tp = await import('../lib/topics.mjs');
  const { STATES, stateTopics } = await import('../lib/statesStudy.mjs');
  const all = [
    ...seed.study_1_8.flatMap((d) => tp.topics18(d)), ...seed.study_9_12.flatMap((d) => tp.topics912(d)),
    ...seed.collegeStudy.flatMap((d) => d.topics || []), ...STATES.flatMap((s) => stateTopics(s)),
  ];
  const bare = all.filter((x) => !hasDiagram(x)).map((x) => x.title);
  if (bare.length) fail(`${bare.length} topics without a diagram: ${bare.slice(0, 5).join('; ')}`); else pass(`${all.length} topics each have a diagram`);
}

// Computer Course: every module has lessons and a valid quiz
const { COMPUTER_COURSE } = await import('../lib/data/computerCourse.mjs');
const { REACT_COURSE } = await import('../lib/data/reactCourse.mjs');
const { JS_COURSE } = await import('../lib/data/jsCourse.mjs');
const { PYTHON_COURSE } = await import('../lib/data/pythonCourse.mjs');
const { HTML_COURSE } = await import('../lib/data/htmlCourse.mjs');
let badCourse = 0;
for (const [name, mods, lab] of [['JavaScript', JS_COURSE, 'js'], ['Python', PYTHON_COURSE, 'python'], ['HTML & CSS', HTML_COURSE, 'html']]) for (const l of mods.flatMap((m) => m.lessons)) if (!l.code || l.lab !== lab) { badCourse++; fail(`${name} lesson without runnable ${lab} code: ${l.title}`); }
for (const l of REACT_COURSE.flatMap((m) => m.lessons)) if (!l.code || !/function App\s*\(/.test(l.code)) { badCourse++; fail(`React lesson without a runnable App: ${l.title}`); }
for (const [name, mods] of [['Computer', COMPUTER_COURSE], ['React', REACT_COURSE], ['JavaScript', JS_COURSE], ['Python', PYTHON_COURSE], ['HTML & CSS', HTML_COURSE]]) if (new Set(mods.map((m) => m.id)).size !== mods.length) { badCourse++; fail(`duplicate module id in ${name} course`); }
for (const m of [...COMPUTER_COURSE, ...REACT_COURSE, ...JS_COURSE, ...PYTHON_COURSE, ...HTML_COURSE]) {
  if (!m.lessons.length || m.quiz.length < 5) { badCourse++; fail(`Computer Course module ${m.id} is incomplete`); }
  for (const q of m.quiz) if (q.length !== 5 || new Set(q.slice(1)).size !== 4) { badCourse++; fail(`bad quiz question in ${m.id}: ${q[0]}`); }
  for (const l of m.lessons) if (!l.title || !l.learn || !l.steps.length || !l.practice || !l.lab) { badCourse++; fail(`incomplete lesson in ${m.id}: ${l.title}`); }
}
if (!badCourse) for (const [name, mods] of [['Computer Course', COMPUTER_COURSE], ['React Course', REACT_COURSE], ['JavaScript Course', JS_COURSE], ['Python Course', PYTHON_COURSE], ['HTML & CSS Course', HTML_COURSE]]) pass(`${name}: ${mods.length} modules, ${mods.reduce((a, m) => a + m.lessons.length, 0)} lessons, ${mods.reduce((a, m) => a + m.quiz.length, 0)} quiz questions`);

// States of India: every state has topics, a language that exists and a valid quiz; every language quiz is valid
const st = await import('../lib/statesStudy.mjs');
let badStates = 0;
for (const s of st.STATES) {
  if (st.stateTopics(s).some((t) => !t.title || !t.text) || !st.stateTopics(s).some((t) => t.title === 'School Activities' && t.text.includes('•')) || s.langs.some((c) => !st.LANGUAGES[c])) { badStates++; fail(`state ${s.name} is incomplete`); }
  for (const q of st.stateQuiz(s)) if (q.options.length !== 4 || !q.options.includes(q.correctAnswer) || new Set(q.options).size !== 4) { badStates++; fail(`bad quiz question for ${s.name}: ${q.question}`); }
}
for (const [code, l] of Object.entries(st.LANGUAGES)) {
  if (l.phrases.length !== st.PHRASES.length) { badStates++; fail(`language ${code} needs ${st.PHRASES.length} phrase slots`); }
  for (const q of st.languageQuiz(code)) if (q.options.length !== 4 || !q.options.includes(q.correctAnswer)) { badStates++; fail(`bad ${code} quiz question`); }
}
if (!badStates) pass(`States of India: ${st.STATES.length} states / UTs, ${Object.keys(st.LANGUAGES).length} languages, quizzes valid`);

// ---------- 2 + 3. secrets ----------
console.log('Secrets');
const tracked = execSync('git ls-files --cached --others --exclude-standard', { encoding: 'utf8' }).split('\n').filter(Boolean);
const secretFiles = tracked.filter((f) => /(^|\/)\.env(\.|$)/.test(f) && !f.endsWith('.env.local.example'));
if (secretFiles.length) fail(`secret files would be pushed: ${secretFiles.join(', ')}`); else pass('no .env files will be pushed (only .env.local.example)');

const PATTERNS = [
  [/sk-ant-[A-Za-z0-9_-]{20,}/, 'Anthropic API key'],
  [/gh[pousr]_[A-Za-z0-9]{30,}/, 'GitHub token'],
  [/mongodb(\+srv)?:\/\/[^\s'"`<>]*:[^\s'"`<>@]+@/, 'MongoDB URL with password'],
  [/AKIA[0-9A-Z]{16}/, 'AWS key'],
  [/-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----/, 'private key'],
  [/(ADMIN_JWT_SECRET|ADMIN_PIN|SUPER_ADMIN_PASSWORD|VERCEL_OIDC_TOKEN)\s*=\s*[^\s#]{4,}/, 'secret value in a settings file'],
];
let leaks = 0;
for (const f of tracked) {
  if (/\.(png|jpe?g|gif|ico|woff2?|lock)$/.test(f) || f.endsWith('package-lock.json')) continue;
  let text; try { text = readFileSync(f, 'utf8'); } catch { continue; }
  for (const [re, what] of PATTERNS) if (re.test(text)) { leaks++; fail(`${what} found in ${f}`); }
}
if (!leaks) pass(`scanned ${tracked.length} files - no passwords, keys or tokens`);

console.log(problems ? `\n✖ ${problems} problem(s) - fix before pushing.` : '\n✔ All checks passed - safe to push.');
process.exit(problems ? 1 : 0);
