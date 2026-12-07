// Settings for the Complete Python Course pages.
import { PYTHON_COURSE } from './pythonCourse.mjs';
import { LAB_NAMES } from './courseLabs.mjs';

export const PYTHON_COURSE_CONFIG = {
  base: '/python-course', storageKey: 'pythonCourse:progress', modules: PYTHON_COURSE, labNames: LAB_NAMES, labLink: '/computer-lab?tool=python',
  title: '🐍 Complete Python Course',
  intro: 'From zero to job-ready Python: variables and input, operators, strings, conditions, loops, lists, dictionaries, functions, modules, files and errors, OOP, data science and automation, and real projects. Every lesson has real Python 3 code you can edit and run in the browser',
  certCourse: 'Complete Python Course',
  certTopics: 'Basics · Variables & Input · Operators · Strings · Conditions · Loops · Lists & Tuples · Dictionaries & Sets · Functions · Modules · Files & Errors · OOP · Data Science & Automation · Projects',
  certNote: 'A practice certificate from the Master Ji learning website. For government jobs also take an official certificate such as NIELIT O Level or NPTEL Python.',
};
