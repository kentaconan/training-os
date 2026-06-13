export default function DeloadAlert({ alert }) {
  return (
    <section
      style={{
        ...styles.card,
        borderColor: alert.color,
      }}
    >
      <div style={styles.label}>DELOAD ALERT</div>

      <strong
        style={{
          color: alert.color,
          fontSize: 20,
        }}
      >
        {alert.title}
      </strong>

      <p style={styles.message}>{alert.message}</p>

      {alert.exercises.length > 0 && (
        <div style={styles.list}>
          {alert.exercises.map((item) => (
            <div key={item.name} style={styles.row}>
              <span>{item.name}</span>
              <strong
                style={{
                  color: item.diff < 0 ? "#ff8a8a" : "#F39C12",
                }}
              >
                {item.diff > 0 ? `+${item.diff}` : item.diff}kg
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
    border: "2px solid",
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
  message: {
    color: "#ddd",
    fontSize: 13,
    lineHeight: 1.6,
    margin: "10px 0",
  },
  list: {
    background: "#111",
    border: "1px solid #333",
    borderRadius: 12,
    padding: 10,
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    gap: 10,
    padding: "7px 0",
    color: "#ddd",
    fontSize: 13,
  },
};