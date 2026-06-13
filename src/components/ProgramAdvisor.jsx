export default function ProgramAdvisor({ advisor }) {
  return (
    <section style={styles.card}>
      <div style={styles.label}>AI PROGRAM ADVISOR</div>

      <strong style={styles.title}>{advisor.title}</strong>

      <p style={styles.message}>{advisor.message}</p>

      {advisor.weakPart && (
        <div style={styles.meta}>
          <span>対象: {advisor.weakPart}</span>
          <span>成長率: {advisor.weakRate}%</span>
          <span>Volume: {advisor.weakVolume}kg</span>
        </div>
      )}

      {advisor.recommendations?.length > 0 && (
        <div style={styles.list}>
          {advisor.recommendations.map((item, index) => (
            <div key={index} style={styles.item}>
              <span style={styles.dot}>●</span>
              <span>{item}</span>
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
    border: "2px solid #3A7BD5",
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
  },
  label: {
    color: "#888",
    fontSize: 11,
    letterSpacing: 1,
    marginBottom: 6,
  },
  title: {
    color: "#3A7BD5",
    fontSize: 20,
  },
  message: {
    color: "#ddd",
    fontSize: 13,
    lineHeight: 1.6,
    margin: "10px 0",
  },
  meta: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: 4,
    background: "#111",
    border: "1px solid #333",
    borderRadius: 12,
    padding: 10,
    color: "#aaa",
    fontSize: 12,
    marginBottom: 10,
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  item: {
    display: "grid",
    gridTemplateColumns: "16px 1fr",
    gap: 8,
    color: "#ddd",
    fontSize: 13,
    lineHeight: 1.5,
  },
  dot: {
    color: "#3A7BD5",
    fontSize: 10,
    marginTop: 5,
  },
};