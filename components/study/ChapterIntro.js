'use client';
// Full introduction of a chapter, shown on its first topic (data from lib/chapterIntro.mjs)
import Link from 'next/link';

const THEMES = {
  kid: { box: 'rounded-3xl border-4 border-green-200 bg-green-50 p-4 text-lg sm:p-5', head: 'text-2xl font-extrabold text-green-700', sub: 'text-xl font-extrabold text-sky-700', item: 'rounded-2xl border-4 border-white bg-white hover:border-pink-300', no: 'bg-pink-500', block: 'rounded-2xl bg-white p-3' },
  study: { box: 'rounded-2xl border border-green-200 bg-green-50 p-4 sm:p-5', head: 'text-xl font-extrabold text-green-800', sub: 'text-lg font-bold text-blue-800', item: 'rounded-xl border border-slate-200 bg-white hover:border-blue-400', no: 'bg-blue-600', block: 'rounded-xl border border-slate-200 bg-white p-3' },
};

// Everything in the introduction as one text (for the Listen button)
export const introSpeech = (a) => (a ? [a.about, `${a.learnTitle}.`, ...a.learn.map((x) => `${x.title}. ${x.text}`), ...a.blocks.map((b) => `${b.title}. ${b.text.replace(/→/g, ' - ')}`)].join('\n') : '');

export default function ChapterIntro({ about, hrefFor, theme = 'kid' }) {
  if (!about) return null;
  const c = THEMES[theme];
  return (
    <section className={`mt-5 leading-relaxed ${c.box}`}>
      <h2 className={c.head}>{about.title}</h2>
      <p className="mt-2 whitespace-pre-line">{about.about}</p>
      {about.learn.length > 0 && <>
        <h3 className={`mt-4 ${c.sub}`}>🎯 {about.learnTitle}</h3>
        <ol className="mt-2 grid gap-2">
          {about.learn.map((x) => (
            <li key={x.t}>
              <Link href={hrefFor(x.t)} className={`flex gap-3 p-3 ${c.item}`}>
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-base font-black text-white ${c.no}`}>{x.t}</span>
                <span className="min-w-0"><b className="block">{x.title}</b><span className="whitespace-pre-line">{x.text}</span></span>
              </Link>
            </li>
          ))}
        </ol>
      </>}
      <div className="mt-4 grid gap-2">
        {about.blocks.map((b) => (
          <div key={b.title} className={c.block}><h3 className={c.sub}>{b.icon} {b.title}</h3><p className="whitespace-pre-line">{b.text}</p></div>
        ))}
      </div>
      {about.link && <p className="mt-3 whitespace-pre-line text-base text-slate-600">{about.link}</p>}
    </section>
  );
}
