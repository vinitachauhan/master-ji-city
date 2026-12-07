// Settings for the Complete HTML & CSS Course pages.
import { HTML_COURSE } from './htmlCourse.mjs';
import { LAB_NAMES } from './courseLabs.mjs';

export const HTML_COURSE_CONFIG = {
  base: '/html-course', storageKey: 'htmlCourse:progress', modules: HTML_COURSE, labNames: LAB_NAMES, labLink: '/computer-lab?tool=code',
  title: '🌐 Complete HTML & CSS Course',
  intro: 'Build beautiful websites from scratch: HTML structure, text, links, images, tables, forms, semantic HTML, CSS basics, box model, Flexbox, Grid, responsive design, animations, dark mode, and real projects you can publish free. Every lesson shows a live web page you can edit',
  certCourse: 'Complete HTML & CSS Course',
  certTopics: 'HTML Structure · Text & Lists · Links & Media · Tables & Forms · Semantic HTML & SEO · CSS Basics · Box Model · Flexbox · Grid · Responsive Design · Animations & Variables · Projects & Hosting',
  certNote: 'A practice certificate from the Master Ji learning website. Publish your portfolio online and show the link to employers; next step: the Complete JavaScript Course.',
};
