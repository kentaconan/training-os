export default function StrengthPanel({ strength }) {
  const items = Object.entries(strength.summary);

  return (
    <>
      <section style={{ ...styles.card, textAlign: "center" }}>
        <div style={styles.label}>STRENGTH TOTAL</div>
        <div style={styles.total}>{strength.total || "—"}kg</div>
        <div style={styles.small}>Squat + Bench + Hinge</div>
      </section>

      {items.map(([key, item]) => (
        <section key={key} style={styles.card}>
          <div style={styles.row}>
            <strong>{item.label}</strong>
            <strong style={styles.value}>
              {item.best ? `${item.best.e1rm}kg` : "—"}
            </strong>
          </div>

          {item.best ? (
            <div style={styles.detail}>
              {item.best.exercise} / {item.best.weight}kg × {item.best.reps}
              {item.best.rpe ? ` / RPE${item.best.rpe}` : ""}
              <br />
              {item.best.date}
            </div>
          ) : (
            <div style={styles.detail}>まだ記録がありません</div>
          )}
        </section>
      ))}
    </>
  );
}

const styles = {
  card: {
    background: "#1a1a1a",
    border: "1px solid #2a2a2a",
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
  },
  label: {
    color: "#888",
    fontSize: 12,
    letterSpacing: 2,
    marginBottom: 8,
  },
  total: {
    color: "#E8543A",
    fontSize: 48,
    fontWeight: 900,
  },
  small: {
    color: "#777",
    fontSize: 12,
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  value: {
    color: "#E8543A",
    fontSize: 24,
  },
  detail: {
    marginTop: 10,
    color: "#888",
    fontSize: 13,
    lineHeight: 1.6,
  },
};