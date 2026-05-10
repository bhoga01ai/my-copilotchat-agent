"use client";

export interface GrowthCardProps {
  title?: string;
  old_value: number;
  new_value: number;
  absolute_change: number;
  growth_rate_pct: number;
  direction: "increase" | "decrease" | "no change";
}

export default function GrowthCard({ title, old_value, new_value, absolute_change, growth_rate_pct, direction }: GrowthCardProps) {
  const isUp = direction === "increase";
  const isDown = direction === "decrease";
  const color = isUp ? "#22c55e" : isDown ? "#ef4444" : "#f59e0b";
  const arrow = isUp ? "▲" : isDown ? "▼" : "—";

  const barW = 280;
  const oldX = isUp
    ? (old_value / new_value) * barW
    : (new_value / old_value) * barW;
  const newX = barW;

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
        maxWidth: "360px",
        width: "100%",
      }}
    >
      {title && (
        <div style={{ fontSize: "0.95rem", fontWeight: 700, color: "#e8e8f0", borderBottom: "1px solid #2e2e3e", paddingBottom: "0.6rem" }}>
          {title}
        </div>
      )}

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem" }}>
          <span style={{ fontSize: "0.68rem", color: "#8888a0", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>From</span>
          <span style={{ fontSize: "1.3rem", fontWeight: 700, color: "#c8c8d8" }}>{old_value}</span>
        </div>
        <span style={{ fontSize: "1.4rem", color: "#8888a0" }}>→</span>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem" }}>
          <span style={{ fontSize: "0.68rem", color: "#8888a0", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>To</span>
          <span style={{ fontSize: "1.3rem", fontWeight: 700, color: "#e8e8f0" }}>{new_value}</span>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
        <span style={{ fontSize: "1.8rem", fontWeight: 800, color }}>
          {arrow} {Math.abs(growth_rate_pct)}%
        </span>
      </div>

      <svg width={barW} height={12} viewBox={`0 0 ${barW} 12`}>
        <rect x={0} y={3} width={barW} height={6} fill="#2e2e3e" rx={3} />
        <rect x={0} y={3} width={isUp ? oldX : newX} height={6} fill="#6366f1" rx={3} />
        <rect x={0} y={3} width={isUp ? newX : oldX} height={6} fill={color} rx={3} opacity={0.4} />
      </svg>

      <div style={{ display: "flex", gap: "1rem" }}>
        <div style={{ background: "#23232f", borderRadius: "8px", padding: "0.5rem 0.75rem", fontSize: "0.8rem" }}>
          <span style={{ color: "#8888a0" }}>Change </span>
          <span style={{ color, fontWeight: 700 }}>{absolute_change > 0 ? "+" : ""}{absolute_change}</span>
        </div>
        <div style={{ background: "#23232f", borderRadius: "8px", padding: "0.5rem 0.75rem", fontSize: "0.8rem" }}>
          <span style={{ color: "#8888a0" }}>Direction </span>
          <span style={{ color, fontWeight: 700 }}>{direction}</span>
        </div>
      </div>
    </div>
  );
}
