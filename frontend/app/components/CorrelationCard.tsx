"use client";

export interface CorrelationCardProps {
  title?: string;
  correlation_coefficient: number;
  strength: "strong" | "moderate" | "weak";
  direction: "positive" | "negative" | "none";
  interpretation: string;
}

export default function CorrelationCard({ title, correlation_coefficient, strength, direction, interpretation }: CorrelationCardProps) {
  const r = correlation_coefficient;
  const absR = Math.abs(r);

  const strengthColor =
    strength === "strong" ? "#22c55e" :
    strength === "moderate" ? "#f59e0b" :
    "#8888a0";

  const directionColor =
    direction === "positive" ? "#6366f1" :
    direction === "negative" ? "#ef4444" :
    "#8888a0";

  const gaugeW = 280;
  const gaugeH = 20;
  const center = gaugeW / 2;
  const fillW = absR * (gaugeW / 2);
  const fillX = direction === "negative" ? center - fillW : center;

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

      <div style={{ display: "flex", alignItems: "baseline", gap: "0.5rem" }}>
        <span style={{ fontSize: "2.4rem", fontWeight: 800, color: directionColor, lineHeight: 1 }}>
          {r > 0 ? "+" : ""}{r}
        </span>
        <span style={{ fontSize: "0.8rem", color: "#8888a0" }}>Pearson r</span>
      </div>

      <div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.7rem", color: "#8888a0", marginBottom: "0.3rem" }}>
          <span>-1 (negative)</span>
          <span>0</span>
          <span>+1 (positive)</span>
        </div>
        <svg width={gaugeW} height={gaugeH} viewBox={`0 0 ${gaugeW} ${gaugeH}`}>
          <rect x={0} y={6} width={gaugeW} height={8} fill="#2e2e3e" rx={4} />
          <rect x={fillX} y={6} width={fillW} height={8} fill={directionColor} rx={4} />
          <line x1={center} y1={2} x2={center} y2={18} stroke="#8888a0" strokeWidth={1.5} />
          <circle cx={direction === "negative" ? center - fillW : center + fillW} cy={10} r={6} fill={directionColor} />
        </svg>
      </div>

      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
        <span style={{ background: "#23232f", border: `1px solid ${strengthColor}`, color: strengthColor, borderRadius: "999px", padding: "0.25rem 0.7rem", fontSize: "0.75rem", fontWeight: 700 }}>
          {strength}
        </span>
        <span style={{ background: "#23232f", border: `1px solid ${directionColor}`, color: directionColor, borderRadius: "999px", padding: "0.25rem 0.7rem", fontSize: "0.75rem", fontWeight: 700 }}>
          {direction}
        </span>
      </div>

      <div style={{ fontSize: "0.82rem", color: "#8888a0", lineHeight: 1.5 }}>
        {interpretation}
      </div>
    </div>
  );
}
