'use client';
// CCSU Meerut NEP-2020 semester-wise syllabus (Sem 1 to 6) for B.Sc (PCM / PCB), B.A. (any 3 Major subjects) and B.Com.
// Shown on the college subjects page below the site's own notes; ?ccsu=N picks the semester.
import { useState } from 'react';
import Link from 'next/link';
import { urlCollege } from '@/lib/collegeNav.mjs';
import { CCSU_NEP_LABEL, CCSU_RULES, ccsuUgNep2026 as D, CCSU_BSC_GROUPS, BA_SUBJECTS, BA_BRANCH_SUBJECT, CCSU_NOTES, BSC_SITE_SUBJECT } from '@/lib/data/ccsuNep.mjs';

export const CCSU_NEP_COURSES = ['B.Sc', 'B.Com', 'B.A.'];

// Every paper opens its own chapters (units) and topics: /college-study/units?course=CCSU …&sem=N&subject=<paper title>
const Paper = ({ p, course, semKey, ck }) => {
  const notes = CCSU_NOTES[`${course}|${semKey}|${p.title}`];
  return (
    <li className="rounded-lg bg-navy-900/60 transition hover:bg-navy-900">
      <Link href={urlCollege.units(ck, Number(semKey.slice(4)), p.title)} className="group block px-3 pt-2 pb-1">
        <div className={`text-[11px] font-bold tracking-wider ${/PRACTICAL/.test(p.label) ? 'text-amber-300' : /ELECTIVE/.test(p.label) ? 'text-sky-300' : 'text-neon'}`}>{p.label}</div>
        <div className="font-semibold group-hover:text-neon">{p.title}</div>
        <div className="text-xs font-bold text-slate-400 group-hover:text-neon">📑 Chapters & topics →</div>
      </Link>
      {notes ? <Link href={urlCollege.units(...notes)} className="block px-3 pb-2 text-xs font-bold text-neon hover:underline">📘 More notes on the site →</Link> : <div className="pb-1" />}
    </li>
  );
};
const Card = ({ title, sub, children, footer }) => (
  <div className="rounded-2xl border border-white/15 bg-navy-800 p-4">
    <div className="text-lg font-bold">{title}</div>
    {sub && <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">{sub}</div>}
    <ul className="mt-2 space-y-2 text-sm">{children}</ul>
    {footer}
  </div>
);

export default function CcsuNep({ course, sem, branch, ccsuSem }) {
  const [ba, setBa] = useState(() => (BA_BRANCH_SUBJECT[branch] ? [BA_BRANCH_SUBJECT[branch]] : []));
  if (!CCSU_NEP_COURSES.includes(course)) return null;
  const s = Math.min(Math.max(1, Number(ccsuSem) || 1), 6);
  const semKey = `Sem ${s}`;
  const group = course === 'B.Sc' ? CCSU_BSC_GROUPS[branch] : null;
  const rules = course === 'B.A.' ? CCSU_RULES['B.A.'] : CCSU_RULES.common;
  const year = Math.ceil(s / 2);
  const toggle = (sub) => setBa((cur) => (cur.includes(sub) ? cur.filter((x) => x !== sub) : cur.length < 3 ? [...cur, sub] : cur));

  return (
    <section id="ccsu" className="mt-8 rounded-2xl border border-neon/40 bg-neon/5 p-4 sm:p-5">
      <h2 className="text-2xl font-extrabold">🎓 {CCSU_NEP_LABEL}</h2>
      <p className="mt-1 text-slate-300">{group ? group.name : course} - semester-wise syllabus of Chaudhary Charan Singh University, Meerut.</p>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-300">{rules.map((r) => <li key={r}>{r}</li>)}</ul>
      <p className="mt-3 rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-2 text-sm text-amber-100">ℹ️ Notes are being updated to the new semester format. Where a paper matches the site's existing notes, a 📘 link opens them.</p>

      <h3 className="mt-4 text-sm font-bold uppercase tracking-wider text-slate-400">Choose a semester</h3>
      <div className="mt-2 flex flex-wrap gap-2">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <Link key={n} scroll={false} href={`${urlCollege.subjects(course, sem, branch)}&ccsu=${n}#ccsu`} className={`rounded-lg px-4 py-2 font-bold ${s === n ? 'bg-neon text-navy-900' : 'border border-white/15 bg-navy-800 hover:border-neon/60'}`}>Sem {n}</Link>
        ))}
      </div>

      {course === 'B.A.' && (
        <>
          <h3 className="mt-4 text-sm font-bold uppercase tracking-wider text-slate-400">Choose any 3 Major subjects <span className="text-neon">({ba.length}/3 chosen)</span></h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {BA_SUBJECTS.map((sub) => {
              const on = ba.includes(sub);
              return (
                <button key={sub} type="button" onClick={() => toggle(sub)} disabled={!on && ba.length >= 3}
                  className={`rounded-full px-4 py-1.5 text-sm font-semibold ${on ? 'bg-white text-navy-900' : 'bg-white/10 hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40'}`}>{on ? '✓ ' : ''}{sub}</button>
              );
            })}
          </div>
          {ba.length < 3 && <p className="mt-2 text-sm text-slate-400">Choose {3 - ba.length} more subject{3 - ba.length > 1 ? 's' : ''} to see all 3 Majors.</p>}
        </>
      )}

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {group && Object.entries(D[group.key]).map(([sub, sems]) => (
          <Card key={sub} title={sub} sub={`Major · ${semKey}`}
            footer={<Link href={urlCollege.subjects('B.Sc', year, branch)} className="mt-2 inline-block text-xs font-bold text-neon hover:underline">📘 Year {year} notes of {BSC_SITE_SUBJECT[sub]} (year-wise books) →</Link>}>
            {sems[semKey].map((p) => <Paper key={p.title} p={p} course={course} semKey={semKey} ck="CCSU B.Sc" />)}
          </Card>
        ))}
        {course === 'B.A.' && ba.map((sub) => (
          <Card key={sub} title={sub} sub={`Major · ${semKey}`}>
            {D.BA_Subjects[sub][semKey].map((p) => <Paper key={p.title} p={p} course={course} semKey={semKey} ck="CCSU B.A." />)}
          </Card>
        ))}
        {course === 'B.Com' && (
          <Card title="B.Com Papers" sub={`${semKey} · core + elective`}>
            {D.BCom[semKey].map((p) => <Paper key={p.title} p={p} course={course} semKey={semKey} ck="CCSU B.Com" />)}
          </Card>
        )}
        <Card title="Co-Curricular" sub={`${semKey} · compulsory for B.A., B.Sc and B.Com`}>
          {D.CoCurricular[semKey].map((p) => <Paper key={p.title} p={p} course={course} semKey={semKey} ck="CCSU Co-Curricular" />)}
        </Card>
      </div>
      {course === 'B.Sc' && !group && <p className="mt-3 text-sm text-slate-300">Choose the Maths Group (PCM) or Biology Group (ZBC) above to see its CCSU papers.</p>}
      <p className="mt-3 text-xs text-slate-400">Papers can change from year to year - always check the latest syllabus on the CCSU website or with your college.</p>
    </section>
  );
}
