export default function StagnationRanking({ ranking = [] }) {
  return (
    <section style={styles.card}>
      <div style={styles.label}>STAGNATION RANKING</div>
      <strong>停滞ランキング</strong>

      {ranking.length === 0 ? (
        <div style={styles.empty}>まだ停滞分析できるデータがありません</div>
      ) : (
        ranking.slice(0, 5).map((item, index) => (
          <div key={item.name} style={styles.row}>
            <div style={styles.rank}>#{index + 1}</div>

            <div style={styles.main}>
              <strong>{item.name}</strong>
              <div style={styles.detail}>
                {item.first}kg → {item.latest}kg / {item.count}回記録
              </div>
            </div>

            <strong
              style={{
                ...styles.diff,
                color:
                  item.diff > 0
                    ? "#aaa"
                    : item.diff < 0
                    ? "#ff8a8a"
                    : "#F39C12",
              }}
            >
              {item.diff > 0 ? `+${item.diff}` : item.diff}kg
            </strong>
          </div>
        ))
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
  label: {
    color: "#888",
    fontSize: 11,
    letterSpacing: 1,
    marginBottom: 4,
  },
  row: {
    display: "grid",
    gridTemplateColumns: "42px 1fr auto",
    gap: 10,
    alignItems: "center",
    borderTop: "1px solid #2a2a2a",
    padding: "10px 0",
  },
  rank: {
    color: "#F39C12",
    fontWeight: 900,
  },
  main: {
    minWidth: 0,
  },
  detail: {
    color: "#777",
    fontSize: 12,
    marginTop: 3,
  },
  diff: {
    fontSize: 16,
    fontWeight: 900,
  },
  empty: {
    color: "#777",
    fontSize: 13,
    marginTop: 10,
  },
};