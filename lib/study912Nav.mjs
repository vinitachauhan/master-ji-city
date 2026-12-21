// Addresses of the Class 9-12 pages: Class → Subject → Chapter → Topic, each on its own page.
export const CLASSES_912 = ['9', '10', '11', '12'];
export const SUBJECTS_912 = [
  ['Maths', '📐'], ['Science', '🔬'], ['Physics', '⚛️'], ['Chemistry', '🧪'], ['Biology', '🧬'], ['Accounts', '📒'], ['Business Studies', '💼'],
  ['Economics', '📈'], ['History', '🏛️'], ['Geography', '🗺️'], ['Pol Science', '⚖️'], ['Hindi', '🅰️'], ['English', '🔤'], ['Computer', '💻'],
  ['Social Science', '🌏'], ['Sanskrit', '🕉️'], ['Arts', '🎭'], ['Physical Education', '🏃'], ['Skill Education', '🛠️'], ['Psychology', '🧠'], ['Sociology', '👥'],
];
// Subjects that are not in every class; the rest are in all four
export const ONLY_IN_912 = {
  Science: ['9', '10'], 'Social Science': ['9'], Sanskrit: ['9'], Arts: ['9'], 'Skill Education': ['9'],
  'Physical Education': ['9', '11'], Psychology: ['11', '12'], Sociology: ['11', '12'],
};
// Science is one subject in Class 9-10; in 11-12 it is Physics, Chemistry and Biology
export const subjectsFor912 = (cls) => SUBJECTS_912.filter(([s]) => !ONLY_IN_912[s] || ONLY_IN_912[s].includes(cls));
const e = encodeURIComponent;
export const url912 = {
  classes: () => '/study-9-12/study',
  subjects: (cls) => `/study-9-12/subjects?class=${e(cls)}`,
  chapters: (cls, subject) => `/study-9-12/chapters?class=${e(cls)}&subject=${e(subject)}`,
  chapter: (cls, subject, no, tab) => `/study-9-12/chapter?class=${e(cls)}&subject=${e(subject)}&no=${no}${tab ? `&tab=${tab}` : ''}`,
  topic: (cls, subject, no, t) => `/study-9-12/topic?class=${e(cls)}&subject=${e(subject)}&no=${no}&t=${t}`,
  api: (cls, subject) => `/api/study-9-12?class=${e(cls)}&subject=${e(subject)}`,
};
