export default function NextWorkout({ plan = [], onApply }) {
  return (
    <section style={styles.card}>
      <div style={styles.label}>NEXT WORKOUT</div>
      <strong>今日の推奨メニュー</strong>

      {plan.length === 0 ? (
        <div style={styles.empty}>メニューがありません</div>
      ) : (
        <div style={styles.list}>
          {plan.map((item) => (
            <div key={item.name} style={styles.row}>
              <div style={styles.main}>
                <strong>{item.name}</strong>

                {item.previousBest ? (
                  <div style={styles.detail}>
                    前回 {item.previousBest.weight}kg × {item.previousBest.reps}
                    {item.previousBest.rpe ? ` / RPE${item.previousBest.rpe}` : ""}
                  </div>
                ) : (
                  <div style={styles.detail}>前回データなし</div>
                )}

                {item.recommendation ? (
                  <div style={styles.detail}>
                    推奨 {item.recommendation.weight}kg × {item.recommendation.reps}
                  </div>
                ) : (
                  <div style={styles.detail}>推奨 手動設定</div>
                )}
              </div>

              <button
                style={styles.applyButton}
                disabled={!item.recommendation}
                onClick={() => onApply(item)}
              >
                適用
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

const styles = {
  card: {
    background: "#1a1a1a",
    border: "2px solid #E8543A",
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
  },
  label: {
    color: "#888",
    fontSize: 11,
    letterSpacing: 1,
    marginBottom: 4,
  },
  list: {
    marginTop: 12,
  },
  row: {
    display: "grid",
    gridTemplateColumns: "1fr 74px",
    gap: 10,
    alignItems: "center",
    borderTop: "1px solid #2a2a2a",
    padding: "10px 0",
  },
  main: {
    minWidth: 0,
  },
  detail: {
    color: "#777",
    fontSize: 12,
    marginTop: 4,
  },
  applyButton: {
    background: "#E8543A",
    color: "#fff",
    border: "none",
    borderRadius: 12,
    padding: "12px 0",
    fontWeight: 900,
    cursor: "pointer",
  },
  empty: {
    color: "#777",
    fontSize: 13,
    marginTop: 10,
  },
};