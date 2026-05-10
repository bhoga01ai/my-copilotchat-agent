"use client";

export interface StatsCardProps {
  title?: string;
  count: number;
  sum: number;
  mean: number;
  median: number;
  mode?: number | null;
  std_dev: number;
  min: number;
  max: number;
  range: number;
}

function StatItem({ label, value }: { label: string; value: string | number }) {
  return (
    <div
      style={{
        background: "#23232f",
        border: "1px solid #2e2e3e",
        borderRadius: "8px",
        padding: "0.6rem 0.8rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.2rem",
      }}
    >
      <span style={{ fontSize: "0.68rem", color: "#8888a0", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>
        {label}
      </span>
      <span style={{ fontSize: "1rem", fontWeight: 700, color: "#e8e8f0" }}>
        {value}
      </span>
    </div>
  );
}

export default function StatsCard({ title, count, sum, mean, median, mode, std_dev, min, max, range }: StatsCardProps) {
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
        <div style={{ fontSize: "0.95rem", fontWeight: 700, color: "#e8e8f0", borderBottom: "1px solid #2e2e3e", paddingBottom: "0.6rem" }}>
          {title}
        </div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.5rem" }}>
        <StatItem label="Count" value={count} />
        <StatItem label="Sum" value={sum} />
        <StatItem label="Mean" value={mean} />
        <StatItem label="Median" value={median} />
        <StatItem label="Mode" value={mode ?? "N/A"} />
        <StatItem label="Std Dev" value={std_dev} />
        <StatItem label="Min" value={min} />
        <StatItem label="Max" value={max} />
        <StatItem label="Range" value={range} />
      </div>
    </div>
  );
}
