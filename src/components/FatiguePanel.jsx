import {
  calculateFatigueScore,
  fatigueLabel,
} from "../utils/calculations";

export default function FatiguePanel({
  sleepHours,
  steps,
  didGolf,
  setDidGolf,
  didBasketball,
  setDidBasketball,
  pain,
  setPain,
}) {
  const updatePain = (key, value) => {
    setPain((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const fatigueScore = calculateFatigueScore({
    sleepHours,
    steps,
    didGolf,
    didBasketball,
    pain,
  });

const fatigueText = fatigueLabel(fatigueScore);

  return (
    <section style={styles.card}>
      <div style={styles.label}>FATIGUE / PAIN</div>

      <div
        style={{
          background: "#111",
          border: "1px solid #333",
          borderRadius: 12,
          padding: 12,
          marginBottom: 14,
          textAlign: "center",
        }}
>
      <div
        style={{
          fontSize: 12,
          color: "#888",
          marginBottom: 4,
        }}
      >
        FATIGUE SCORE
      </div>

      <div
        style={{
          fontSize: 34,
          fontWeight: 900,
          color:
            fatigueScore > 80
              ? "#ff4444"
              : fatigueScore > 60
              ? "#ff8844"
              : fatigueScore > 40
              ? "#ffaa44"
              : "#2ECC71",
        }}
      >
        {fatigueScore}
      </div>

      <div
        style={{
          fontSize: 13,
          color: "#aaa",
          fontWeight: 700,
        }}
      >
        {fatigueText}
      </div>
    </div>

      <div style={styles.checkRow}>
        <label>
          <input
            type="checkbox"
            checked={didGolf}
            onChange={(e) => setDidGolf(e.target.checked)}
          />{" "}
          ゴルフ
        </label>

        <label>
          <input
            type="checkbox"
            checked={didBasketball}
            onChange={(e) => setDidBasketball(e.target.checked)}
          />{" "}
          バスケ
        </label>
      </div>

      <div style={styles.painGrid}>
        {[
          ["shoulder", "肩"],
          ["elbow", "肘"],
          ["lowerBack", "腰"],
          ["knee", "膝"],
        ].map(([key, label]) => (
          <label key={key} style={styles.painItem}>
            <span>
              {label}痛 {pain[key]}
            </span>
            <input
              type="range"
              min="0"
              max="10"
              value={pain[key]}
              onChange={(e) => updatePain(key, Number(e.target.value))}
            />
          </label>
        ))}
      </div>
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
    fontSize: 11,
    color: "#888",
    letterSpacing: 1,
    marginBottom: 12,
  },
  checkRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 10,
    color: "#aaa",
    fontSize: 14,
    marginBottom: 14,
  },
  painGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 12,
  },
  painItem: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
    color: "#aaa",
    fontSize: 12,
  },
};