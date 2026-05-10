"use client";

const COLORS = [
  "#6366f1", "#22c55e", "#f59e0b", "#ef4444", "#3b82f6",
  "#8b5cf6", "#ec4899", "#14b8a6", "#f97316", "#84cc16",
];

export interface BarSlice {
  label: string;
  value: number;
}

export interface BarChartProps {
  title?: string;
  data: BarSlice[];
}

export default function BarChart({ title, data }: BarChartProps) {
  if (!data || data.length === 0) {
    return (
      <div style={{ color: "#8888a0", padding: "1rem", fontStyle: "italic" }}>
        No data to display.
      </div>
    );
  }

  const chartW = 320;
  const chartH = 180;
  const paddingLeft = 40;
  const paddingBottom = 40;
  const paddingTop = 10;
  const paddingRight = 10;

  const innerW = chartW - paddingLeft - paddingRight;
  const innerH = chartH - paddingBottom - paddingTop;

  const maxVal = Math.max(...data.map((d) => d.value));
  const barWidth = Math.min(40, (innerW / data.length) * 0.6);
  const gap = innerW / data.length;

  const yTicks = 4;
  const tickValues = Array.from({ length: yTicks + 1 }, (_, i) =>
    Math.round((maxVal / yTicks) * i)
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

      <svg
        width={chartW}
        height={chartH}
        viewBox={`0 0 ${chartW} ${chartH}`}
        style={{ overflow: "visible" }}
      >
        {tickValues.map((tick, i) => {
          const y = paddingTop + innerH - (tick / maxVal) * innerH;
          return (
            <g key={i}>
              <line
                x1={paddingLeft}
                y1={y}
                x2={paddingLeft + innerW}
                y2={y}
                stroke="#2e2e3e"
                strokeWidth={1}
              />
              <text
                x={paddingLeft - 6}
                y={y}
                textAnchor="end"
                dominantBaseline="middle"
                fill="#8888a0"
                fontSize={9}
              >
                {tick}
              </text>
            </g>
          );
        })}

        {data.map((d, i) => {
          const barH = maxVal > 0 ? (d.value / maxVal) * innerH : 0;
          const x = paddingLeft + gap * i + gap / 2 - barWidth / 2;
          const y = paddingTop + innerH - barH;
          const color = COLORS[i % COLORS.length];

          return (
            <g key={i}>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barH}
                fill={color}
                rx={3}
              />
              {barH > 14 && (
                <text
                  x={x + barWidth / 2}
                  y={y + 10}
                  textAnchor="middle"
                  fill="white"
                  fontSize={9}
                  fontWeight="bold"
                >
                  {d.value}
                </text>
              )}
              <text
                x={x + barWidth / 2}
                y={paddingTop + innerH + 14}
                textAnchor="middle"
                fill="#8888a0"
                fontSize={9}
              >
                {d.label.length > 8 ? d.label.slice(0, 7) + "…" : d.label}
              </text>
            </g>
          );
        })}

        <line
          x1={paddingLeft}
          y1={paddingTop}
          x2={paddingLeft}
          y2={paddingTop + innerH}
          stroke="#2e2e3e"
          strokeWidth={1}
        />
        <line
          x1={paddingLeft}
          y1={paddingTop + innerH}
          x2={paddingLeft + innerW}
          y2={paddingTop + innerH}
          stroke="#2e2e3e"
          strokeWidth={1}
        />
      </svg>
    </div>
  );
}
