'use client';
// "See it as a diagram" box shown on every topic page:
//  1. pictures of the things the topic talks about (and the chapter's own picture cards)
//  2. City vs Village diagram when the topic compares the two
//  3. a flowchart for "A → B → C" chains and numbered steps, and ready concept diagrams (food chain, water cycle ...)
//  4. a tree of the topic's key points (every topic has one unless 2 or 3 already shows its text)
//  5. a topic map: the chapter in the middle and all its topics around it (current one highlighted, click to open)
import { Fragment } from 'react';
import { useRouter } from 'next/navigation';
import Pic from '@/components/Pic';
import { cityVillage, flowSteps, keyPoints } from '@/lib/keyPoints.mjs';
import { conceptFor, topicPictures } from '@/lib/topicPictures.mjs';

const THEMES = {
  kid: { box: 'rounded-3xl border-4 border-violet-200 bg-violet-50 p-4 sm:p-5', head: 'text-xl font-extrabold text-violet-700', tile: 'border-4 border-white bg-white shadow-pop', step: 'bg-white border-4 border-sky-200', centre: '#ec4899', node: '#fef9c3', nodeOn: '#0ea5e9', line: '#c4b5fd', ink: '#0f172a' },
  study: { box: 'rounded-2xl border border-indigo-200 bg-indigo-50 p-4 sm:p-5', head: 'text-lg font-extrabold text-indigo-800', tile: 'border border-slate-200 bg-white shadow-sm', step: 'bg-white border-2 border-blue-200', centre: '#2563eb', node: '#ffffff', nodeOn: '#16a34a', line: '#a5b4fc', ink: '#0f172a' },
  dark: { box: 'rounded-2xl border border-white/15 bg-navy-800 p-4 sm:p-5 text-white', head: 'text-lg font-extrabold text-neon', tile: 'border border-white/15 bg-white text-slate-900', step: 'bg-white text-slate-900 border-2 border-neon/60', centre: '#0f172a', node: '#ffffff', nodeOn: '#22d3ee', line: '#64748b', ink: '#0f172a' },
};
const T = {
  en: { title: '🖼️ See it as a Diagram', pics: 'Pictures', city: '🏙️ City', village: '🏡 Village', flow: 'Step by step', tree: 'Key points of this topic', chapter: 'Chapter', topic: 'Topic', point: 'Main point', map: 'Topic map - where this topic fits in the chapter (click a topic)' },
  hi: { title: '🖼️ चित्र और आरेख से समझिए', pics: 'चित्र', city: '🏙️ शहर', village: '🏡 गाँव', flow: 'क्रम से समझिए', tree: 'इस विषय की मुख्य बातें', chapter: 'पाठ', topic: 'विषय', point: 'मुख्य बात', map: 'पाठ का नक्शा - यह विषय पाठ में कहाँ है (किसी विषय पर क्लिक कीजिए)' },
};

const cut = (s, n) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);
function wrap(s, n) {
  const words = String(s).split(/\s+/); const lines = [''];
  for (const w of words) { if ((lines[lines.length - 1] + ' ' + w).trim().length > n && lines[lines.length - 1]) lines.push(w); else lines[lines.length - 1] = `${lines[lines.length - 1]} ${w}`.trim(); }
  return lines.slice(0, 2).map((l, i, a) => (i === 1 && words.join(' ').length > a.join(' ').length ? cut(l, n) : l));
}

function TopicMap({ chapterName, topics, current, hrefFor, c }) {
  const router = useRouter();
  const n = topics.length;
  const W = 680, H = n > 6 ? 360 : 300, cx = W / 2, cy = H / 2, rx = 245, ry = H / 2 - 42;
  const nodes = topics.map((t, i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
    return { x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a), t, i };
  });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full" role="img" aria-label={`${chapterName}: ${topics.map((t) => t.title).join(', ')}`}>
      {nodes.map((p) => <line key={`l${p.i}`} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke={c.line} strokeWidth="3" strokeDasharray={p.i + 1 === current ? '0' : '6 5'} />)}
      <rect x={cx - 95} y={cy - 30} width="190" height="60" rx="16" fill={c.centre} />
      {wrap(chapterName, 22).map((l, k, a) => (
        <text key={k} x={cx} y={cy + (k - (a.length - 1) / 2) * 20 + 6} textAnchor="middle" fontSize="16" fontWeight="800" fill="#fff">{l}</text>
      ))}
      {nodes.map((p) => {
        const on = p.i + 1 === current;
        return (
          <g key={p.i} onClick={() => router.push(hrefFor(p.i + 1))} style={{ cursor: 'pointer' }}>
            <rect x={p.x - 80} y={p.y - 22} width="160" height="44" rx="12" fill={on ? c.nodeOn : c.node} stroke={on ? c.nodeOn : c.line} strokeWidth="2.5" />
            <circle cx={p.x - 62} cy={p.y} r="12" fill={on ? '#fff' : c.centre} />
            <text x={p.x - 62} y={p.y + 5} textAnchor="middle" fontSize="13" fontWeight="800" fill={on ? c.nodeOn : '#fff'}>{p.i + 1}</text>
            <text x={p.x - 44} y={p.y + 5} textAnchor="start" fontSize="13" fontWeight="700" fill={on ? '#fff' : c.ink}>{cut(p.t.title, 15)}</text>
          </g>
        );
      })}
    </svg>
  );
}

const TREE = ['#0ea5e9', '#22c55e', '#f59e0b', '#ec4899', '#8b5cf6', '#ef4444', '#14b8a6', '#6366f1', '#84cc16', '#f97316'];
// root (the topic) on top, one coloured branch for every key point
function KeyTree({ title, points, c }) {
  return (
    <div className="mt-2">
      <p className="inline-block max-w-full rounded-2xl px-4 py-2 text-base font-extrabold text-white" style={{ background: c.centre, border: `2px solid ${c.line}` }}>{title}</p>
      <ul className="ml-5">
        {points.map((p, i) => {
          const col = TREE[i % TREE.length];
          return (
            <li key={i} className="relative pl-6 pt-3">
              <span aria-hidden="true" className="absolute left-0 top-0 w-[3px]" style={{ background: c.line, height: i === points.length - 1 ? 31 : '100%' }} />
              <span aria-hidden="true" className="absolute left-0 top-7 h-[3px] w-6" style={{ background: c.line }} />
              <div className="flex flex-wrap items-center gap-2">
                {p.head && <span className="rounded-xl px-3 py-1.5 text-base font-bold text-slate-900" style={{ background: `color-mix(in srgb, ${col} 25%, white)`, border: `2px solid ${col}` }}>{p.head}</span>}
                {p.head && p.items.length > 0 && <span aria-hidden="true" className="font-black" style={{ color: col }}>→</span>}
                {p.items.map((x, k) => <span key={k} className="min-w-0 break-words rounded-xl bg-white px-3 py-1.5 text-base text-slate-900" style={{ border: `2px solid ${col}` }}>{x}</span>)}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
// chapters with many topics: a grid, as the round map would overlap
function TopicGrid({ chapterName, topics, current, hrefFor, c }) {
  const router = useRouter();
  return (
    <div className="mt-2 text-center">
      <p className="inline-block rounded-2xl px-4 py-2 font-extrabold text-white" style={{ background: c.centre }}>{chapterName}</p>
      <div className="mx-auto h-4 w-[3px]" style={{ background: c.line }} />
      <div className="grid grid-cols-2 gap-2 border-t-[3px] pt-3 sm:grid-cols-3 lg:grid-cols-4" style={{ borderColor: c.line }}>
        {topics.map((t, i) => {
          const on = i + 1 === current;
          return <button key={i} type="button" onClick={() => router.push(hrefFor(i + 1))} aria-current={on ? 'true' : undefined} className="rounded-xl px-2 py-2 text-left text-sm font-bold" style={{ background: on ? c.nodeOn : c.node, color: on ? '#fff' : c.ink, border: `2px solid ${on ? c.nodeOn : c.line}` }}>{i + 1}. {t.title}</button>;
        })}
      </div>
    </div>
  );
}

export default function TopicDiagram({ topic, topics, current, chapterName, subject = '', hrefFor, chapterPictures = [], theme = 'kid' }) {
  const c = THEMES[theme];
  const text = `${topic.title}. ${topic.text}`;
  const t = /[ऀ-ॿ]/.test(text) ? T.hi : T.en;
  const pics = topicPictures({ topic, topics, chapterName, cards: chapterPictures, kid: theme === 'kid' });
  const concept = conceptFor(subject, text, chapterName);
  const cv = cityVillage(topic.text);
  const steps = flowSteps(topic.text);
  const points = cv || steps ? [] : keyPoints(topic);

  return (
    <section className={`mt-5 ${c.box}`}>
      <p className={c.head}>{t.title}</p>

      {pics.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {pics.map((p, i) => (
            <div key={i} className={`flex w-24 flex-col items-center rounded-2xl p-2 text-center sm:w-28 ${c.tile}`}>
              <Pic emoji={p.emoji} className="text-5xl leading-none" />
              <span className="mt-1 text-sm font-bold leading-tight">{p.name}</span>
            </div>
          ))}
        </div>
      )}

      {concept && (
        <div className="mt-4">
          <p className="text-sm font-bold uppercase tracking-wide opacity-70">📊 {concept.title}</p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {concept.steps.map(([e, l], i) => (
              <span key={i} className="flex items-center gap-2">
                <span className={`flex w-28 flex-col items-center rounded-2xl p-2 text-center ${c.tile}`}>
                  <span className="text-4xl leading-none" aria-hidden="true">{e}</span>
                  <span className="mt-1 text-sm font-bold leading-tight">{l}</span>
                </span>
                {i < concept.steps.length - 1 && <span className="text-2xl font-black opacity-60">→</span>}
              </span>
            ))}
          </div>
        </div>
      )}

      {cv && (
        <div className="mt-4 grid items-stretch gap-3 sm:grid-cols-[1fr_auto_1fr]">
          <div className={`rounded-2xl p-3 ${c.tile}`}><p className="font-extrabold text-sky-700">{t.city}</p><p className="mt-1">{cv.city}</p></div>
          <div className="flex items-center justify-center text-2xl font-black text-slate-400">⇄</div>
          <div className={`rounded-2xl p-3 ${c.tile}`}><p className="font-extrabold text-green-700">{t.village}</p><p className="mt-1">{cv.village}</p></div>
        </div>
      )}

      {steps && (
        <div className="mt-4">
          <p className="text-sm font-bold uppercase tracking-wide opacity-70">{t.flow}</p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {steps.map((s, i) => (
              <span key={i} className="flex items-center gap-2">
                <span className={`rounded-xl px-3 py-2 text-base font-bold ${c.step}`}><b className="mr-1 opacity-60">{i + 1}.</b>{s}</span>
                {i < steps.length - 1 && <span className="text-2xl font-black opacity-60">→</span>}
              </span>
            ))}
          </div>
        </div>
      )}

      {points.length > 0 && (
        <div className="mt-4">
          <p className="text-sm font-bold uppercase tracking-wide opacity-70">🌳 {t.tree}</p>
          {points.length > 1
            ? <KeyTree title={topic.title} points={points} c={c} />
            : (
              <div className="mt-2 flex flex-col items-start gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2">
                {[[t.chapter, chapterName], [t.topic, topic.title], [points[0].head || t.point, points[0].items.join(', ')]].map(([label, value], i) => (
                  <Fragment key={i}>
                    {i > 0 && <span aria-hidden="true" className="px-4 text-2xl font-black opacity-60 sm:px-0"><span className="sm:hidden">↓</span><span className="hidden sm:inline">→</span></span>}
                    <span className="max-w-full break-words rounded-2xl bg-white px-4 py-2 text-slate-900 sm:max-w-sm" style={{ border: `3px solid ${TREE[i]}` }}>
                      <span className="block text-xs font-bold text-slate-600">{label}</span>
                      <span className="text-base font-bold">{value}</span>
                    </span>
                  </Fragment>
                ))}
              </div>
            )}
        </div>
      )}

      {topics.length > 1 && (
        <div className="mt-4">
          <p className="text-sm font-bold opacity-70">{t.map}</p>
          {topics.length > 8 ? <TopicGrid chapterName={chapterName} topics={topics} current={current} hrefFor={hrefFor} c={c} /> : <TopicMap chapterName={chapterName} topics={topics} current={current} hrefFor={hrefFor} c={c} />}
        </div>
      )}
    </section>
  );
}
