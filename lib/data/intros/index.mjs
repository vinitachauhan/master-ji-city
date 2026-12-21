// Written introductions of Play School to Class 12, joined ("Class|Subject" -> chapter name -> introduction)
import pre from './preschool.mjs';
import c1 from './class1.mjs';
import c2 from './class2.mjs';
import c3 from './class3.mjs';
import c4 from './class4.mjs';
import c5 from './class5.mjs';
import c6 from './class6.mjs';
import c7 from './class7.mjs';
import c8 from './class8.mjs';
import c9 from './class9.mjs';
import c10 from './class10.mjs';
import c11 from './class11.mjs';
import c12 from './class12.mjs';
import { HUMANITIES_12_INTROS } from '../more/class12_humanities.mjs';
import { SYLLABUS_78_INTROS } from '../more/class78_syllabus.mjs';
import { HINDI_COMPLETE_INTROS } from '../more/hindi_complete_2026.mjs';

export const CLASS_INTROS = { ...pre, ...c1, ...c2, ...c3, ...c4, ...c5, ...c6, ...c7, ...c8, ...c9, ...c10, ...c11, ...c12, ...HUMANITIES_12_INTROS };
for (const [key, intros] of [...Object.entries(HINDI_COMPLETE_INTROS), ...Object.entries(SYLLABUS_78_INTROS)]) CLASS_INTROS[key] = { ...CLASS_INTROS[key], ...intros };
