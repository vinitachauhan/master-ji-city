// Which diagrams a topic gets on its page (components/study/TopicDiagram.js). Pure functions, so scripts/check.mjs can test every topic.

// "City: ... Village: ..." or "शहर में: ... गाँव में: ..."
export function cityVillage(text) {
  const m = String(text).match(/(?:^|[\s.।])(City|In a city|शहर में|नगरे)\s*:\s*([\s\S]*?)\s*(?:Village|In a village|गाँव में|ग्रामे)\s*:\s*([\s\S]*)$/i);
  return m ? { city: m[2].trim(), village: m[3].trim() } : null;
}
// "Grass → deer → tiger" (2 or more arrows) or 3+ numbered lines
export function flowSteps(text) {
  const parts = String(text).split(/(?<=[.।;])\s+|\n/);
  const chain = parts.find((p) => (p.match(/→/g) || []).length >= 2);
  if (chain) return chain.split('→').map((s, i) => (i === 0 ? s.replace(/^.*:\s*/, '') : s).replace(/[.।;]+$/, '').trim()).filter(Boolean);
  const nums = String(text).split('\n').filter((l) => /^\s*\d+\.\s+/.test(l)).map((l) => l.replace(/^\s*\d+\.\s+/, '').trim());
  return nums.length >= 3 ? nums : null;
}

const MAX = 12;
const clean = (s) => s.replace(/^[\s•▪●*–-]+/, '').replace(/[\s।;,]+$/, '').replace(/([^.])\.$/, '$1').trim();
// cut at a word, never in the middle of one
const short = (s, n) => { if (s.length <= n) return s; const c = s.slice(0, n); return `${c.slice(0, Math.max(c.lastIndexOf(' '), n * 0.6)).replace(/[\s,;:-]+$/, '')}…`; };
// split on a separator that is outside brackets and quotes
function splitOutside(s, isSep) {
  const out = ['']; let depth = 0; let quote = false;
  for (let i = 0; i < s.length; i++) {
    if ('([{'.includes(s[i])) depth++; else if (')]}'.includes(s[i])) depth = Math.max(0, depth - 1); else if (s[i] === '"') quote = !quote;
    if (!depth && !quote && isSep(s, i)) out.push(''); else out[out.length - 1] += s[i];
  }
  return out.map((x) => x.trim()).filter(Boolean);
}
const ABBR = /(^|[\s(])([A-Za-z\u0900-\u097F][\u0900-\u097F]?|\d+|e\.g|i\.e|etc|Dr|Mr|Mrs|Ms|St|No|vs|डॉ|पं|प्रो|Prof|Fig|Ch)$/;
function sentences(s) {
  const out = splitOutside(s.replace(/\?(?=\s)/g, '?\u0001'), (t, i) => t[i] === '\u0001' || (';।॥'.includes(t[i]) || ('.!'.includes(t[i]) && (i + 1 >= t.length || /\s/.test(t[i + 1])) && !(t[i] === '.' && ABBR.test(t.slice(0, i))))));
  return out.length ? out : [s];
}
// "Head: body" or "Word - meaning"
function headBody(s) {
  const m = s.match(/^([^:\n]{1,48}?)\s*:(?:\s+|$)([\s\S]*)$/) || s.match(/^([^:,\n\d+=×÷]{1,40}?)\s+[-–—]\s+([\s\S]+)$/);
  return m ? { head: m[1].trim(), body: m[2].trim() } : { head: '', body: s };
}
function items(body) {
  const parts = splitOutside(clean(body), (t, i) => t[i] === ',' && /\s/.test(t[i + 1] || '')).map(clean).filter(Boolean);
  if (parts.length >= 2 && !/।|(^|\s)(जैसे|जहाँ|such as)\s/.test(clean(body)) && parts.every((p) => p.length <= 34) && (parts.length > 2 || !/\s(and|or|और|या|तथा|च)\s/.test(body))) return parts.length > 12 ? [...parts.slice(0, 11), `+${parts.length - 11}`] : parts;
  return [short(clean(body), 280)];
}
const branch = (s) => { const { head, body } = headBody(clean(s)); return { head, items: items(body) }; };

// The key points of a topic as a tree: [{ head, items: [...] }]. Long stories and poems become "part 1, part 2 ...".
export function keyPoints(topic) {
  const text = String(topic.text || '').replace(/\r/g, '').trim();
  const hi = /[ऀ-ॿ]/.test(text);
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  const heads = lines.filter((l) => headBody(clean(l)).head).length;
  let out = [];
  if (text.length > 700 && heads < 3) {
    const units = (lines.length >= 4 ? lines : sentences(text)).map(clean).filter(Boolean);
    const n = Math.min(6, units.length); const size = units.length / n;
    out = Array.from({ length: n }, (_, i) => ({ head: hi ? `भाग ${i + 1}` : `Part ${i + 1}`, items: [short(units[Math.floor(i * size)], 130)] }));
  } else if (lines.length >= 2) {
    let open = null; // a "Head:" line on its own takes the lines that follow it
    for (const l of lines) {
      const hb = headBody(l.replace(/^[\s•▪●*]+/, ''));
      if (hb.head && !hb.body) { open = { head: hb.head, items: [] }; out.push(open); continue; }
      if (/^(अर्थ|उत्तर|Meaning|Answer)$/.test(hb.head) && out.length) { out[out.length - 1].items.push(`${hb.head}: ${short(clean(hb.body), 220)}`); open = null; continue; }
      if (open && !hb.head) { open.items.push(short(l, 280)); continue; }
      open = null; out.push(branch(l));
    }
  } else {
    for (const s of sentences(text)) if (clean(s)) out.push(branch(s));
    // only "a, b, c": its parts are the branches
    if (out.length === 1 && !out[0].head && out[0].items.length > 1) out = out[0].items.map((x) => { const p = headBody(x); return p.head ? { head: p.head, items: [p.body] } : { head: '', items: [x] }; });
  }
  out = out.filter((b) => b.head || b.items.length).map((b) => ({ ...b, items: b.items.filter(Boolean) }));
  if (out.length <= MAX) return out;
  const rest = out.length - MAX + 1;
  return [...out.slice(0, MAX - 1), { head: '', items: [hi ? `और ${rest} बातें ऊपर पढ़िए` : `and ${rest} more above`] }];
}

// every topic must get at least one diagram
export const hasDiagram = (topic) => Boolean(cityVillage(topic.text) || flowSteps(topic.text) || keyPoints(topic).length);
