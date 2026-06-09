// Lightweight SVG line chart for the revenue-share series. No chart library.
export default function RevenueChart({ series }) {
  if (!series || series.length === 0) {
    return (
      <p className="text-sm text-[color:var(--text-2)]">No revenue recorded yet.</p>
    );
  }
  const w = 640;
  const h = 220;
  const pad = { l: 44, r: 16, t: 16, b: 28 };
  const max = Math.max(...series.map((d) => d.gross)) || 1;
  const innerW = w - pad.l - pad.r;
  const innerH = h - pad.t - pad.b;
  const x = (i) => pad.l + (series.length === 1 ? innerW / 2 : (innerW * i) / (series.length - 1));
  const y = (v) => pad.t + innerH - (v / max) * innerH;

  const line = (key) =>
    series.map((d, i) => `${i === 0 ? "M" : "L"}${x(i)},${y(d[key])}`).join(" ");

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full min-w-[480px]" role="img" aria-label="Revenue share over time">
        {[0, 0.5, 1].map((t) => (
          <line
            key={t}
            x1={pad.l}
            x2={w - pad.r}
            y1={pad.t + innerH * t}
            y2={pad.t + innerH * t}
            stroke="var(--hairline)"
          />
        ))}
        <path d={line("gross")} fill="none" stroke="var(--brand)" strokeWidth="2.5" />
        <path d={line("yourShare")} fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 4" />
        {series.map((d, i) => (
          <g key={d.month}>
            <circle cx={x(i)} cy={y(d.gross)} r="3.5" fill="var(--brand)" />
            <text x={x(i)} y={h - 8} textAnchor="middle" fontSize="10" fill="var(--text-2)">
              {d.month.slice(5)}
            </text>
          </g>
        ))}
      </svg>
      <div className="mt-3 flex gap-5 text-xs text-[color:var(--text-2)]">
        <span className="flex items-center gap-2">
          <span className="inline-block h-2 w-4 rounded" style={{ background: "var(--brand)" }} />
          Gross revenue
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-2 w-4 rounded" style={{ background: "var(--accent)" }} />
          Your 88% share
        </span>
      </div>
    </div>
  );
}