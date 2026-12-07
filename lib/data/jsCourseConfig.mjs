// Settings for the Complete JavaScript Course pages.
import { JS_COURSE } from './jsCourse.mjs';
import { LAB_NAMES } from './courseLabs.mjs';

export const JS_COURSE_CONFIG = {
  base: '/js-course', storageKey: 'jsCourse:progress', modules: JS_COURSE, labNames: LAB_NAMES, labLink: '/computer-lab?tool=code',
  title: '🟨 Complete JavaScript Course',
  intro: 'From zero to job-ready JavaScript: variables, operators, strings, conditions, loops, functions, arrays, objects and JSON, the DOM, events and forms, async JavaScript, classes and modern JS, and real projects. Every lesson has live code you can edit and run',
  certCourse: 'Complete JavaScript Course',
  certTopics: 'Basics · Variables & Types · Operators · Strings · Conditions · Loops · Functions · Arrays · Objects & JSON · DOM · Events & Forms · Async JS · Classes & Modern JS · Projects',
  certNote: 'A practice certificate from the Master Ji learning website. Show your projects on GitHub to employers; next step: the Complete React Course.',
};
