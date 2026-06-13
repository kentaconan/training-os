import { useState } from "react";
import NumericModal from "./NumericModal";

export default function BasicInfoPanel({
  date,
  setDate,
  selectedDay,
  setSelectedDay,
  sessions,
  bodyWeight,
  setBodyWeight,
  sleepHours,
  setSleepHours,
  steps,
  setSteps,
}) {
  const [modal, setModal] = useState(null);

  return (
    <section style={styles.card}>
      {modal === "bodyWeight" && (
        <NumericModal
          title="体重入力"
          value={bodyWeight}
          unit="kg"
          onClose={() => setModal(null)}
          onSubmit={(value) => setBodyWeight(value)}
        />
      )}

      {modal === "sleepHours" && (
        <NumericModal
          title="睡眠時間入力"
          value={sleepHours}
          unit="h"
          onClose={() => setModal(null)}
          onSubmit={(value) => setSleepHours(value)}
        />
      )}

      {modal === "steps" && (
        <NumericModal
          title="歩数入力"
          value={steps}
          unit="歩"
          integer
          onClose={() => setModal(null)}
          onSubmit={(value) => setSteps(value)}
        />
      )}

      <div style={styles.grid2}>
        <input
          style={styles.input}
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <select
          style={styles.input}
          value={selectedDay}
          onChange={(e) => setSelectedDay(e.target.value)}
        >
          {Object.entries(sessions).map(([key, session]) => (
            <option key={key} value={key}>
              {session.label}
            </option>
          ))}
        </select>
      </div>

      <div style={styles.valueGrid}>
        <button style={styles.valueButton} onClick={() => setModal("bodyWeight")}>
          <span>体重</span>
          <strong>{bodyWeight || "—"}kg</strong>
        </button>

        <button style={styles.valueButton} onClick={() => setModal("sleepHours")}>
          <span>睡眠</span>
          <strong>{sleepHours || "—"}h</strong>
        </button>

        <button style={styles.valueButton} onClick={() => setModal("steps")}>
          <span>歩数</span>
          <strong>{steps || "—"}</strong>
        </button>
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
  grid2: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 10,
    marginBottom: 10,
  },
  input: {
    background: "#111",
    border: "1px solid #333",
    borderRadius: 12,
    color: "#e0e0e0",
    padding: 12,
    fontSize: 16,
  },
  valueGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: 10,
  },
  valueButton: {
    background: "#111",
    border: "1px solid #333",
    borderRadius: 14,
    color: "#fff",
    padding: "14px 10px",
    textAlign: "left",
    cursor: "pointer",
  },
};