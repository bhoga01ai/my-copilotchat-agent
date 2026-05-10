"use client";

export interface LinePoint {
  label: string;
  value: number;
}

export interface LineChartProps {
  title?: string;
  data: LinePoint[];
  color?: string;
}

export default function LineChart({ title, data, color = "#6366f1" }: LineChartProps) {
  if (!data || data.length === 0) {
    return (
      <div style={{ color: "#8888a0", padding: "1rem", fontStyle: "italic" }}>
        No data to display.
      </div>
    );
  }

  const W = 320;
  const H = 160;
  const pL = 42, pR = 12, pT = 16, pB = 36;
  const innerW = W - pL - pR;
  const innerH = H - pT - pB;

  const values = data.map((d) => d.value);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const valRange = maxVal - minVal || 1;

  const xStep = innerW / (data.length - 1 || 1);

  const toX = (i: number) => pL + i * xStep;
  const toY = (v: number) => pT + innerH - ((v - minVal) / valRange) * innerH;

  const pointCoords = data.map((d, i) => ({ x: toX(i), y: toY(d.value), ...d }));

  const linePath = pointCoords
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`)
    .join(" ");

  const areaPath =
    `M${pointCoords[0].x},${pT + innerH} ` +
    pointCoords.map((p) => `L${p.x},${p.y}`).join(" ") +
    ` L${pointCoords[pointCoords.length - 1].x},${pT + innerH} Z`;

  const yTicks = 4;
  const tickValues = Array.from({ length: yTicks + 1 }, (_, i) =>
    Math.round(minVal + (valRange / yTicks) * i)
  );

  return (
    <div
      style={{
        background: "#1a1a24",
        border: "1px solid #2e2e3e",
        borderRadius: "12px",
        padding: "1.25rem",
        display: "inline-flex",
        flexDirection: "column",
        gap: "0.75rem",
        maxWidth: "420px",
        width: "100%",
      }}
    >
      {title && (
        <div
          style={{
            fontSize: "0.95rem",
            fontWeight: 700,
            color: "#e8e8f0",
            borderBottom: "1px solid #2e2e3e",
            paddingBottom: "0.6rem",
          }}
        >
          {title}
        </div>
      )}

      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: "visible" }}>
        <defs>
          <linearGradient id="lineAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.25} />
            <stop offset="100%" stopColor={color} stopOpacity={0.02} />
          </linearGradient>
        </defs>

        {tickValues.map((tick, i) => {
          const y = pT + innerH - ((tick - minVal) / valRange) * innerH;
          return (
            <g key={i}>
              <line x1={pL} y1={y} x2={pL + innerW} y2={y} stroke="#2e2e3e" strokeWidth={1} />
              <text x={pL - 6} y={y} textAnchor="end" dominantBaseline="middle" fill="#8888a0" fontSize={9}>
                {tick}
              </text>
            </g>
          );
        })}

        <path d={areaPath} fill="url(#lineAreaGrad)" />
        <path d={linePath} fill="none" stroke={color} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />

        {pointCoords.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r={4} fill={color} stroke="#1a1a24" strokeWidth={2} />
            <text
              x={p.x}
              y={pT + innerH + 14}
              textAnchor="middle"
              fill="#8888a0"
              fontSize={9}
            >
              {p.label.length > 6 ? p.label.slice(0, 5) + "…" : p.label}
            </text>
          </g>
        ))}

        <line x1={pL} y1={pT} x2={pL} y2={pT + innerH} stroke="#2e2e3e" strokeWidth={1} />
        <line x1={pL} y1={pT + innerH} x2={pL + innerW} y2={pT + innerH} stroke="#2e2e3e" strokeWidth={1} />
      </svg>
    </div>
  );
}
