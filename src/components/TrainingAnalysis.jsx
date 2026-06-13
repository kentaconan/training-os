export default function TrainingAnalysis({ comments = [] }) {
  return (
    <section style={styles.card}>
      <div style={styles.label}>AI ANALYSIS</div>
      <strong>トレーニング分析</strong>

      <div style={styles.list}>
        {comments.map((comment, index) => (
          <div key={index} style={styles.item}>
            <span style={styles.icon}>●</span>
            <span>{comment}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  card: {
    background: "#1a1a1a",
    border: "1px solid #E8543A",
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
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  item: {
    display: "grid",
    gridTemplateColumns: "16px 1fr",
    gap: 8,
    color: "#ddd",
    fontSize: 13,
    lineHeight: 1.6,
  },
  icon: {
    color: "#E8543A",
    fontSize: 10,
    marginTop: 5,
  },
};