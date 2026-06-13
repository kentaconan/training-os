export default function BodyPartVolume({ data = [] }) {
  const max = Math.max(...data.map((item) => item.volume), 1);

  return (
    <section style={styles.card}>
      <div style={styles.label}>BODY PART VOLUME</div>
      <strong>過去90日の部位別Volume</strong>

      {data.length === 0 ? (
        <div style={styles.empty}>まだ部位別データがありません</div>
      ) : (
        <div style={styles.list}>
          {data.map((item) => (
            <div key={item.part} style={styles.row}>
              <div style={styles.top}>
                <strong>{item.part}</strong>
                <span>{item.volume}kg</span>
              </div>

              <div style={styles.barBg}>
                <div
                  style={{
                    ...styles.bar,
                    width: `${Math.max(5, (item.volume / max) * 100)}%`,
                  }}
                />
              </div>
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
    marginBottom: 12,
  },
  top: {
    display: "flex",
    justifyContent: "space-between",
    color: "#ddd",
    fontSize: 13,
    marginBottom: 6,
  },
  barBg: {
    background: "#111",
    borderRadius: 999,
    height: 10,
    overflow: "hidden",
  },
  bar: {
    background: "#E8543A",
    height: "100%",
    borderRadius: 999,
  },
  empty: {
    color: "#777",
    fontSize: 13,
    marginTop: 10,
  },
};