"use client";

const COLORS = [
  "#6366f1", "#22c55e", "#f59e0b", "#ef4444", "#3b82f6",
  "#8b5cf6", "#ec4899", "#14b8a6", "#f97316", "#84cc16",
];

export interface PieSlice {
  label: string;
  value: number;
}

export interface PieChartProps {
  title?: string;
  data: PieSlice[];
}

function polarToCartesian(cx: number, cy: number, r: number, deg: number) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function slicePath(cx: number, cy: number, r: number, start: number, end: number) {
  const s = polarToCartesian(cx, cy, r, end);
  const e = polarToCartesian(cx, cy, r, start);
  const large = end - start > 180 ? 1 : 0;
  return `M${cx},${cy} L${s.x},${s.y} A${r},${r} 0 ${large},0 ${e.x},${e.y} Z`;
}

export default function PieChart({ title, data }: PieChartProps) {
  if (!data || data.length === 0) {
    return (
      <div style={{ color: "#8888a0", padding: "1rem", fontStyle: "italic" }}>
        No data to display.
      </div>
    );
  }

  const total = data.reduce((sum, d) => sum + (d.value ?? 0), 0);
  if (total === 0) return null;

  const cx = 110, cy = 110, r = 90;
  let angle = 0;

  const slices = data.map((d, i) => {
    const sweep = (d.value / total) * 360;
    const path = slicePath(cx, cy, r, angle, angle + sweep);
    const midAngle = angle + sweep / 2;
    const labelPos = polarToCartesian(cx, cy, r * 0.62, midAngle);
    angle += sweep;
    return {
      ...d,
      path,
      color: COLORS[i % COLORS.length],
      pct: Math.round((d.value / total) * 100),
      labelPos,
      sweep,
    };
  });

  return (
    <div
      style={{
        background: "#1a1a24",
        border: "1px solid #2e2e3e",
        borderRadius: "12px",
        padding: "1.25rem",
        display: "inline-flex",
        flexDirection: "column",
        gap: "1rem",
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

      <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", flexWrap: "wrap" }}>
        <svg
          width={220}
          height={220}
          viewBox="0 0 220 220"
          style={{ flexShrink: 0 }}
        >
          {slices.map((s, i) => (
            <path
              key={i}
              d={s.path}
              fill={s.color}
              stroke="#1a1a24"
              strokeWidth={2}
            />
          ))}
          {slices.map((s, i) =>
            s.sweep > 18 ? (
              <text
                key={i}
                x={s.labelPos.x}
                y={s.labelPos.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="white"
                fontSize={11}
                fontWeight="bold"
              >
                {s.pct}%
              </text>
            ) : null
          )}
        </svg>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem", minWidth: "120px" }}>
          {slices.map((s, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: 3,
                  background: s.color,
                  flexShrink: 0,
                }}
              />
              <span style={{ fontSize: "0.8rem", color: "#c8c8d8" }}>
                <strong style={{ color: "#e8e8f0" }}>{s.label}</strong>
                {" "}
                <span style={{ color: "#8888a0" }}>({s.value})</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
