/** Abstract graphic: students from different places, linked together. Original artwork, palette only. */
const N = [[250, 70, 46, '#2F5D45'], [400, 160, 38, '#D8242C'], [380, 310, 46, '#F0DFB8'], [230, 380, 38, '#2F5D45'], [90, 300, 46, '#D8242C'], [100, 150, 38, '#F0DFB8']];
export default function StudentArt({ label, className = '' }) {
  return (
    <svg viewBox="0 0 500 450" role="img" aria-label={label} className={className}>
      <rect width="500" height="450" fill="#ECE8DD" />
      <circle cx="245" cy="225" r="150" fill="none" stroke="#2F5D45" strokeWidth="2" strokeDasharray="4 8" />
      {N.map(([x, y], i) => N.slice(i + 1).map(([x2, y2], j) => <line key={`${i}-${j}`} x1={x} y1={y} x2={x2} y2={y2} stroke="#2F5D45" strokeOpacity=".22" strokeWidth="2" />))}
      <circle cx="245" cy="225" r="64" fill="#1B1D1C" />
      <path d="M205 232l40-22 40 22-40 22z M222 244v20c0 8 46 8 46 0v-20" fill="none" stroke="#F0DFB8" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
      {N.map(([x, y, r, c], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill={c} />
          <circle cx={x} cy={y - r * 0.18} r={r * 0.28} fill="#F6F3EC" />
          <path d={`M${x - r * 0.52} ${y + r * 0.62}a${r * 0.52} ${r * 0.46} 0 0 1 ${r * 1.04} 0z`} fill="#F6F3EC" />
        </g>
      ))}
    </svg>
  );
}
