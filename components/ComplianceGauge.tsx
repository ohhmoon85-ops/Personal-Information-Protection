'use client';

interface Props {
  rate: number;
  checkedCount: number;
  totalItems: number;
}

export default function ComplianceGauge({ rate, checkedCount, totalItems }: Props) {
  const cx = 100;
  const cy = 92;
  const r = 72;
  const strokeWidth = 14;

  // 240° arc gauge: starts at 8 o'clock, ends at 4 o'clock, sweeps via top
  // In SVG coordinates: start at SVG angle 150° (lower-left), sweep CW 240°
  const circumference = 2 * Math.PI * r;
  const arcLength = (240 / 360) * circumference;   // visible 240°
  const hiddenLength = circumference - arcLength;    // hidden 120° gap at bottom

  const filledLength = Math.max(0, (rate / 100) * arcLength);

  // Color based on compliance level
  const color =
    rate >= 70 ? '#22C55E'   // 안전 — green
    : rate >= 50 ? '#EAB308' // 주의 — yellow
    : '#EF4444';             // 위험 — red

  const levelLabel = rate >= 70 ? '안전' : rate >= 50 ? '주의' : '위험';
  const levelEn = rate >= 70 ? 'SAFE' : rate >= 50 ? 'CAUTION' : 'DANGER';

  // Tick marks for 0%, 25%, 50%, 75%, 100% along the 240° arc
  const tickAngles = [0, 25, 50, 75, 100].map(
    (p) => (150 + (p / 100) * 240) * (Math.PI / 180)
  );

  function polarXY(angleDeg: number, radius: number) {
    const rad = angleDeg * (Math.PI / 180);
    return {
      x: cx + radius * Math.cos(rad),
      y: cy + radius * Math.sin(rad),
    };
  }

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox="0 0 200 160"
        className="w-56 md:w-64"
        aria-label={`보안 준수율 ${rate}퍼센트`}
      >
        {/* ── Background track arc ── */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="rgba(13,31,60,0.1)"
          strokeWidth={strokeWidth}
          strokeDasharray={`${arcLength.toFixed(2)} ${hiddenLength.toFixed(2)}`}
          strokeLinecap="round"
          transform={`rotate(150, ${cx}, ${cy})`}
        />

        {/* ── Value fill arc ── */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={`${filledLength.toFixed(2)} ${(circumference - filledLength).toFixed(2)}`}
          strokeLinecap="round"
          transform={`rotate(150, ${cx}, ${cy})`}
          className="gauge-arc"
        />

        {/* ── Tick marks ── */}
        {tickAngles.map((rad, i) => {
          const outer = polarXY((rad * 180) / Math.PI, r + 8);
          const inner = polarXY((rad * 180) / Math.PI, r + 20);
          return (
            <line
              key={i}
              x1={outer.x}
              y1={outer.y}
              x2={inner.x}
              y2={inner.y}
              stroke="rgba(13,31,60,0.2)"
              strokeWidth="1.5"
            />
          );
        })}

        {/* ── Tick labels: 0%, 50%, 100% ── */}
        {[0, 50, 100].map((p) => {
          const rad = (150 + (p / 100) * 240) * (Math.PI / 180);
          const pos = polarXY((rad * 180) / Math.PI, r + 28);
          return (
            <text
              key={p}
              x={pos.x}
              y={pos.y + 3}
              textAnchor="middle"
              fontSize="7"
              fontFamily="'JetBrains Mono', monospace"
              fill="rgba(13,31,60,0.35)"
            >
              {p}
            </text>
          );
        })}

        {/* ── Center: percentage ── */}
        <text
          x={cx}
          y={cy + 6}
          textAnchor="middle"
          fontSize="34"
          fontWeight="700"
          fontFamily="'JetBrains Mono', monospace"
          fill="#0D1F3C"
        >
          {rate}
          <tspan fontSize="18" fontWeight="400">%</tspan>
        </text>

        {/* ── Center: COMPLIANCE label ── */}
        <text
          x={cx}
          y={cy + 24}
          textAnchor="middle"
          fontSize="7.5"
          fontFamily="'JetBrains Mono', monospace"
          letterSpacing="2"
          fill="rgba(13,31,60,0.4)"
        >
          COMPLIANCE
        </text>

        {/* ── Bottom: checked count ── */}
        <text
          x={cx}
          y={148}
          textAnchor="middle"
          fontSize="9"
          fontFamily="'JetBrains Mono', monospace"
          fill="rgba(13,31,60,0.45)"
        >
          {checkedCount} / {totalItems} 항목 완료
        </text>
      </svg>

      {/* ── Level badge below gauge ── */}
      <div
        className="mt-1 px-5 py-1.5 border-2 font-mono text-sm font-bold tracking-widest transition-colors duration-500"
        style={{
          borderColor: color,
          color: color,
          backgroundColor: `${color}18`,
        }}
      >
        ■ {levelLabel} &nbsp;|&nbsp; {levelEn}
      </div>
    </div>
  );
}
