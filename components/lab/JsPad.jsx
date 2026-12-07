'use client';
// JavaScript Playground - runs the code in a sandboxed frame (it cannot touch this website or its data).
// Shows console.log output, errors, and a small "page" area for DOM lessons (document.body).
import { useEffect, useRef, useState } from 'react';
import { store, downloadFile } from './TextApps';

const frameHtml = (code, id) => `<!doctype html><html><head><meta charset="utf-8"><style>body{font-family:sans-serif;margin:8px;color:#0f172a}button{padding:4px 10px;margin:2px}</style></head><body>
<script>
(function(){
  const send = (kind, args) => parent.postMessage({ __jsPad: ${JSON.stringify(id)}, kind, text: args.map((a) => {
    if (typeof a === 'string') return a;
    try { return JSON.stringify(a, (k, v) => (typeof v === 'function' ? '[Function]' : v === undefined ? 'undefined' : v)); } catch (e) { return String(a); }
  }).join(' ') }, '*');
  ['log', 'info', 'warn', 'error', 'table'].forEach((k) => { console[k] = (...a) => send(k, a); });
  window.onerror = (m) => { send('error', ['❌ ' + m]); };
  window.addEventListener('unhandledrejection', (e) => send('error', ['❌ ' + (e.reason && e.reason.message || e.reason)]));
})();
</script>
<script type="module">
${code.replace(/<\/script/gi, '<\\/script')}
</script></body></html>`;

export default function JsPad({ initialCode = 'console.log("Namaste India!");', storageKey = 'lab:js', compact = true } = {}) {
  const [code, setCode] = useState('');
  const [lines, setLines] = useState([]);
  const [doc, setDoc] = useState('');
  const id = useRef(`js-${Math.random().toString(36).slice(2)}`);
  const frame = useRef(null);

  useEffect(() => { setCode(store.get(storageKey) || initialCode); }, [storageKey, initialCode]);
  useEffect(() => { if (code) store.set(storageKey, code); }, [code, storageKey]);
  useEffect(() => {
    const onMsg = (e) => {
      if (e.source !== frame.current?.contentWindow || e.data?.__jsPad !== id.current) return;
      setLines((l) => [...l, e.data].slice(-300));
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, []);

  const run = () => { setLines([]); setDoc(frameHtml(code, id.current) + `<!-- ${Date.now()} -->`); };

  return (
    <div className="rounded-2xl border-2 border-slate-300 bg-white p-3 text-slate-900">
      <p className="font-bold">🟨 JavaScript Playground <span className="text-sm font-normal text-slate-500">- edit the code and press Run</span></p>
      {compact && initialCode && <button onClick={() => setCode(initialCode)} className="mt-2 rounded-full bg-yellow-100 px-3 py-1 text-sm font-bold hover:bg-yellow-200">↺ Reset to the lesson code</button>}
      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        <div>
          <textarea value={code} onChange={(e) => setCode(e.target.value)} spellCheck={false}
            onKeyDown={(e) => { if (e.key === 'Tab') { e.preventDefault(); const t = e.target; const s = t.selectionStart; setCode(code.slice(0, s) + '  ' + code.slice(t.selectionEnd)); requestAnimationFrame(() => { t.selectionStart = t.selectionEnd = s + 2; }); } }}
            className="h-72 w-full rounded-xl bg-slate-900 p-3 font-mono text-sm text-yellow-200 outline-none" />
          <div className="mt-2 flex flex-wrap gap-2">
            <button onClick={run} className="rounded-lg bg-yellow-400 px-4 py-2 font-bold text-slate-900">▶️ Run</button>
            <button onClick={() => downloadFile('program.js', code)} className="rounded-lg bg-slate-200 px-4 py-2 font-bold">💾 Save .js</button>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <pre className="h-48 overflow-auto whitespace-pre-wrap rounded-xl bg-black p-3 font-mono text-sm">
            {lines.length ? lines.map((l, i) => <div key={i} className={l.kind === 'error' ? 'text-red-400' : l.kind === 'warn' ? 'text-yellow-300' : 'text-green-400'}>{l.text}</div>) : <span className="text-green-400">Console output appears here. Click ▶️ Run.</span>}
          </pre>
          <div>
            <p className="text-xs font-bold text-slate-500">📄 Page (for document / DOM lessons)</p>
            <iframe ref={frame} title="JavaScript output" sandbox="allow-scripts allow-modals" srcDoc={doc} className="h-28 w-full rounded-xl border border-slate-200 bg-white" />
          </div>
        </div>
      </div>
      <p className="mt-2 text-xs text-slate-500">Tip: console.log() prints to the console. prompt() and alert() open small boxes. Avoid endless loops - they freeze the page.</p>
    </div>
  );
}
