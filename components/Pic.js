// One picture: an emoji, or our own small drawing for things that have no emoji ("svg:anar" etc.).
// Size comes from the font size of `className` (text-5xl, text-6xl ...), the same as an emoji.
const DRAWINGS = {
  // pomegranate, with a cut that shows the red seeds
  anar: (
    <>
      <path d="M38 20 L34 4 L44 12 L50 2 L56 12 L66 4 L62 20 Z" fill="#b91c1c" />
      <circle cx="50" cy="56" r="39" fill="#dc2626" />
      <path d="M26 38 Q18 50 22 66" stroke="#fca5a5" strokeWidth="5" fill="none" strokeLinecap="round" />
      <ellipse cx="57" cy="60" rx="23" ry="25" fill="#fef3c7" />
      {[[50, 46], [61, 44], [44, 57], [55, 56], [67, 55], [48, 68], [59, 68], [69, 66], [54, 78], [64, 77]].map(([x, y]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="4.6" ry="5.6" fill="#be123c" />
      ))}
    </>
  ),
  // tamarind pods with leaves
  imli: (
    <>
      <path d="M50 14 Q32 4 18 12" stroke="#65a30d" strokeWidth="4" fill="none" />
      {[[42, 7], [32, 4], [22, 7], [38, 18], [28, 19]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="6" ry="3.6" fill="#65a30d" />)}
      <path d="M50 14 C20 28 14 58 30 92 C36 98 44 94 42 86 C34 62 38 42 56 24 Z" fill="#92400e" />
      <path d="M52 14 C50 40 58 56 82 78 C90 82 96 74 90 67 C74 50 70 36 66 18 Z" fill="#b45309" />
      <path d="M33 40 Q28 58 35 80 M63 30 Q68 48 82 66" stroke="#fcd34d" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="1 11" />
    </>
  ),
  // mortar and pestle
  okhli: (
    <>
      <rect x="56" y="0" width="13" height="56" rx="6" transform="rotate(18 62 28)" fill="#a16207" />
      <path d="M12 44 H88 Q86 72 64 78 V84 H76 V95 H24 V84 H36 V78 Q14 72 12 44 Z" fill="#78716c" />
      <ellipse cx="50" cy="44" rx="38" ry="8" fill="#44403c" />
      <path d="M22 56 Q25 66 34 71" stroke="#d6d3d1" strokeWidth="4" fill="none" strokeLinecap="round" />
    </>
  ),
  // jaggery
  gud: (
    <>
      <path d="M14 78 L24 36 Q50 16 76 36 L86 78 Q50 94 14 78 Z" fill="#b45309" />
      <path d="M24 36 Q50 52 76 36 Q50 16 24 36 Z" fill="#d97706" />
      <path d="M30 60 l8 3 M50 66 l9 -2 M66 56 l7 4" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  laddoo: (
    <>
      <circle cx="50" cy="52" r="40" fill="#f59e0b" />
      {[[34, 34], [52, 26], [68, 38], [28, 54], [46, 48], [64, 58], [40, 70], [58, 76], [76, 60]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" fill="#b45309" />)}
    </>
  ),
  hexagon: <polygon points="50,6 90,28 90,72 50,94 10,72 10,28" fill="#38bdf8" stroke="#0369a1" strokeWidth="5" />,
  oval: <ellipse cx="50" cy="50" rx="44" ry="28" fill="#f472b6" stroke="#be185d" strokeWidth="5" />,
  swing: (
    <>
      <path d="M12 95 L28 8 H72 L88 95" stroke="#78350f" strokeWidth="6" fill="none" strokeLinejoin="round" />
      <path d="M40 10 V66 M60 10 V66" stroke="#475569" strokeWidth="3" />
      <rect x="33" y="64" width="34" height="8" rx="3" fill="#ef4444" />
    </>
  ),
};
export const DRAWING_NAMES = Object.keys(DRAWINGS);

export default function Pic({ emoji, className = '' }) {
  const drawing = String(emoji).startsWith('svg:') ? DRAWINGS[emoji.slice(4)] : null;
  return (
    <span className={className} aria-hidden="true">
      {drawing ? <svg viewBox="0 0 100 100" width="1em" height="1em" className="inline-block">{drawing}</svg> : emoji}
    </span>
  );
}
