import { RPE_OPTIONS } from "../data/menu";

export default function RpeSelector({ value, onChange }) {
  return (
    <div style={styles.grid}>
      {RPE_OPTIONS.map((rpe) => (
        <button
          key={rpe}
          onClick={() => onChange(rpe)}
          style={{
            ...styles.button,
            background: value === rpe ? "#E8543A" : "#2a2a2a",
            color: value === rpe ? "#fff" : "#aaa",
          }}
        >
          {rpe}
        </button>
      ))}
    </div>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 8,
  },

  button: {
    border: "none",
    borderRadius: 12,
    padding: "14px 0",
    fontSize: 16,
    fontWeight: 800,
    cursor: "pointer",
  },
};