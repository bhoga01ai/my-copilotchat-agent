"use client";

export interface DataRow {
  label: string;
  value: number;
  rank?: number;
  percentage?: number;
  [key: string]: string | number | undefined;
}

export interface DataTableProps {
  title?: string;
  rows: DataRow[];
}

export default function DataTable({ title, rows }: DataTableProps) {
  if (!rows || rows.length === 0) {
    return (
      <div style={{ color: "#8888a0", padding: "1rem", fontStyle: "italic" }}>
        No rows to display.
      </div>
    );
  }

  const cols = Object.keys(rows[0]).filter((k) => rows.some((r) => r[k] !== undefined));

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
        overflowX: "auto",
      }}
    >
      {title && (
        <div style={{ fontSize: "0.95rem", fontWeight: 700, color: "#e8e8f0", borderBottom: "1px solid #2e2e3e", paddingBottom: "0.6rem" }}>
          {title}
        </div>
      )}

      <table style={{ borderCollapse: "collapse", width: "100%", fontSize: "0.82rem" }}>
        <thead>
          <tr>
            {cols.map((col) => (
              <th
                key={col}
                style={{
                  textAlign: "left",
                  padding: "0.4rem 0.6rem",
                  color: "#8888a0",
                  fontWeight: 700,
                  fontSize: "0.68rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  borderBottom: "1px solid #2e2e3e",
                  whiteSpace: "nowrap",
                }}
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} style={{ borderBottom: i < rows.length - 1 ? "1px solid #23232f" : "none" }}>
              {cols.map((col) => (
                <td
                  key={col}
                  style={{
                    padding: "0.45rem 0.6rem",
                    color: col === "label" ? "#e8e8f0" : "#c8c8d8",
                    fontWeight: col === "rank" ? 700 : 400,
                    whiteSpace: "nowrap",
                  }}
                >
                  {row[col] !== undefined ? String(row[col]) : "—"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
