export default function BodyPartGrowth({ data = [] }) {
  return (
    <section style={styles.card}>
      <div style={styles.label}>BODY PART GROWTH</div>
      <strong>部位別成長分析</strong>

      {data.length === 0 ? (
        <div style={styles.empty}>まだ成長分析できるデータがありません</div>
      ) : (
        <div style={styles.list}>
          {data.map((item) => (
            <div key={item.part} style={styles.row}>
              <div>
                <strong>{item.part}</strong>
                <div style={styles.detail}>
                  {item.previousVolume}kg → {item.currentVolume}kg
                </div>
              </div>

              <strong
                style={{
                  color:
                    item.rate > 10
                      ? "#2ECC71"
                      : item.rate >= 0
                      ? "#aaa"
                      : "#ff8a8a",
                }}
              >
                {item.rate > 0 ? `+${item.rate}` : item.rate}%
              </strong>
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
  list: {
    marginTop: 12,
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderTop: "1px solid #2a2a2a",
    padding: "10px 0",
    gap: 10,
  },
  detail: {
    color: "#777",
    fontSize: 12,
    marginTop: 4,
  },
  empty: {
    color: "#777",
    fontSize: 13,
    marginTop: 10,
  },
};