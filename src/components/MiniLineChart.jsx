import { useMemo, useState } from "react";

function filterByRange(data, range) {
  if (range === "all") return data;

  const days = range === "30" ? 30 : 90;
  const border = new Date();
  border.setDate(border.getDate() - days);

  return data.filter((item) => {
    const date = new Date(item.date);
    return date >= border;
  });
}

export default function MiniLineChart({ title, data = [], unit = "" }) {
  const [range, setRange] = useState("all");

  const filtered = useMemo(
    () => filterByRange(data, range),
    [data, range]
  );

  if (!data.length) {
    return (
      <section style={styles.card}>
        <strong>{title}</strong>
        <div style={styles.empty}>まだデータがありません</div>
      </section>
    );
  }

  const values = filtered.map((item) => item.value);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const rangeValue = max - min || 1;

  const points = filtered.map((item, index) => {
    const x = filtered.length === 1 ? 50 : (index / (filtered.length - 1)) * 100;
    const y = 90 - ((item.value - min) / rangeValue) * 70;

    return {
      ...item,
      x,
      y,
    };
  });

  const path = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");

  const first = filtered[0];
  const latest = filtered[filtered.length - 1];
  const change =
    first && latest ? Number((latest.value - first.value).toFixed(1)) : 0;

  return (
    <section style={styles.card}>
      <div style={styles.header}>
        <div>
          <strong>{title}</strong>
          <div style={styles.sub}>
            最新 {latest?.value ?? "—"}
            {unit} / 最高 {max}
            {unit}
          </div>
        </div>

        <span
          style={{
            ...styles.change,
            color: change > 0 ? "#2ECC71" : change < 0 ? "#ff8a8a" : "#aaa",
          }}
        >
          {change > 0 ? `+${change}` : change}
          {unit}
        </span>
      </div>

      <div style={styles.rangeButtons}>
        {[
          ["30", "30日"],
          ["90", "90日"],
          ["all", "全期間"],
        ].map(([key, label]) => (
          <button
            key={key}
            onClick={() => setRange(key)}
            style={{
              ...styles.rangeButton,
              background: range === key ? "#E8543A" : "#2a2a2a",
              color: range === key ? "#fff" : "#aaa",
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div style={styles.empty}>この期間のデータがありません</div>
      ) : (
        <>
          <svg viewBox="0 0 100 100" style={styles.svg} preserveAspectRatio="none">
            <path d={path} fill="none" stroke="#E8543A" strokeWidth="3" />
            {points.map((point, index) => (
              <circle
                key={`${point.date}-${index}`}
                cx={point.x}
                cy={point.y}
                r="2.4"
                fill="#E8543A"
              />
            ))}
          </svg>

          <div style={styles.footer}>
            <span>{first?.date}</span>
            <span>{latest?.date}</span>
          </div>
        </>
      )}
    </section>
  );
}

const styles = {
  card: {
    background: "#1a1a1a",
    border: "1px solid #2a2a2a",
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 10,
  },
  sub: {
    color: "#777",
    fontSize: 12,
    marginTop: 4,
  },
  change: {
    fontWeight: 900,
    fontSize: 18,
    whiteSpace: "nowrap",
  },
  rangeButtons: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: 8,
    marginBottom: 10,
  },
  rangeButton: {
    border: "none",
    borderRadius: 10,
    padding: "9px 0",
    fontSize: 12,
    fontWeight: 900,
    cursor: "pointer",
  },
  svg: {
    width: "100%",
    height: 150,
    background: "#111",
    borderRadius: 14,
    padding: 8,
    boxSizing: "border-box",
  },
  footer: {
    display: "flex",
    justifyContent: "space-between",
    color: "#777",
    fontSize: 11,
    marginTop: 8,
  },
  empty: {
    color: "#777",
    fontSize: 13,
    marginTop: 10,
  },
};