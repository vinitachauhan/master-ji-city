'use client';
// HTML & CSS Playground - type HTML (with <style> and <script>) and see the web page live, in a sandboxed frame.
import { useEffect, useState } from 'react';
import { store, downloadFile } from './TextApps';

export default function HtmlPad({ initialCode = '<h1>Hello!</h1>', storageKey = 'lab:html' } = {}) {
  const [code, setCode] = useState('');
  const [shown, setShown] = useState('');
  const [live, setLive] = useState(true);

  useEffect(() => { const c = store.get(storageKey) || initialCode; setCode(c); setShown(c); }, [storageKey, initialCode]);
  useEffect(() => {
    if (!code) return undefined;
    store.set(storageKey, code);
    if (!live) return undefined;
    const t = setTimeout(() => setShown(code), 400); // update the preview shortly after typing stops
    return () => clearTimeout(t);
  }, [code, storageKey, live]);

  return (
    <div className="rounded-2xl border-2 border-slate-300 bg-white p-3 text-slate-900">
      <div className="flex flex-wrap items-center gap-2">
        <p className="font-bold">🌐 HTML & CSS Playground</p>
        <label className="ml-auto flex items-center gap-1 text-sm"><input type="checkbox" checked={live} onChange={(e) => setLive(e.target.checked)} /> Live preview</label>
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        <button onClick={() => setShown(code + `<!-- ${Date.now()} -->`)} className="rounded-lg bg-orange-500 px-4 py-1.5 font-bold text-white">▶️ Run</button>
        <button onClick={() => setCode(initialCode)} className="rounded-lg bg-yellow-100 px-3 py-1.5 text-sm font-bold">↺ Reset to the lesson code</button>
        <button onClick={() => downloadFile('index.html', code)} className="rounded-lg bg-slate-200 px-3 py-1.5 text-sm font-bold">💾 Save .html</button>
      </div>
      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        <textarea value={code} onChange={(e) => setCode(e.target.value)} spellCheck={false}
          onKeyDown={(e) => { if (e.key === 'Tab') { e.preventDefault(); const t = e.target; const s = t.selectionStart; setCode(code.slice(0, s) + '  ' + code.slice(t.selectionEnd)); requestAnimationFrame(() => { t.selectionStart = t.selectionEnd = s + 2; }); } }}
          className="h-80 w-full rounded-xl bg-slate-900 p-3 font-mono text-sm text-orange-200 outline-none" />
        <iframe title="Web page preview" sandbox="allow-scripts allow-modals" srcDoc={shown} className="h-80 w-full rounded-xl border border-slate-300 bg-white" />
      </div>
      <p className="mt-2 text-xs text-slate-500">The right side is your web page. Save the file and open it in any browser - it works the same.</p>
    </div>
  );
}
