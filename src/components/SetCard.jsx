import { useState } from "react";

import NumericModal from "./NumericModal";
import RpeSelector from "./RpeSelector";
import { calcE1RM } from "../utils/calculations";

export default function SetCard({
  set,
  index,
  onChange,
  onRemove,
  onStartTimer,
}) {
  const [modal, setModal] = useState(null);

  const volume =
    (Number(set.weight) || 0) * (Number(set.reps) || 0);

  return (
    <div style={styles.card}>
      {modal === "weight" && (
        <NumericModal
          title="重量入力"
          value={set.weight}
          unit="kg"
          onClose={() => setModal(null)}
          onSubmit={(weight) => onChange({ ...set, weight })}
        />
      )}

      {modal === "reps" && (
        <NumericModal
          title="REP入力"
          value={set.reps}
          unit="rep"
          integer
          onClose={() => setModal(null)}
          onSubmit={(reps) => onChange({ ...set, reps })}
        />
      )}

      <div style={styles.header}>
        <strong>Set {index + 1}</strong>

        <div style={styles.actions}>
          <button style={styles.timerButton} onClick={onStartTimer}>
            休憩
          </button>
          <button style={styles.deleteButton} onClick={onRemove}>
            削除
          </button>
        </div>
      </div>

      <div style={styles.valueGrid}>
        <button style={styles.valueButton} onClick={() => setModal("weight")}>
          <span style={styles.valueLabel}>重量</span>
          <strong style={styles.valueText}>{set.weight || 0}kg</strong>
        </button>

        <button style={styles.valueButton} onClick={() => setModal("reps")}>
          <span style={styles.valueLabel}>REP</span>
          <strong style={styles.valueText}>{set.reps || 0}</strong>
        </button>
      </div>

      <div style={styles.rpeBox}>
        <div style={styles.rpeHeader}>
          <span>RPE</span>
          <strong>{set.rpe || "—"}</strong>
        </div>

        <RpeSelector
          value={set.rpe}
          onChange={(rpe) => onChange({ ...set, rpe })}
        />
      </div>

      <div style={styles.stats}>
        <span>e1RM {calcE1RM(set.weight, set.reps)}kg</span>
        <span>Volume {volume}kg</span>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "#151515",
    border: "1px solid #2f2f2f",
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  actions: {
    display: "flex",
    gap: 8,
  },
  timerButton: {
    background: "#1f2937",
    color: "#ddd",
    border: "none",
    borderRadius: 10,
    padding: "8px 10px",
    fontWeight: 800,
    cursor: "pointer",
  },
  deleteButton: {
    background: "#3a1a1a",
    color: "#ff8a8a",
    border: "1px solid #6b2a2a",
    borderRadius: 10,
    padding: "8px 10px",
    fontWeight: 800,
    cursor: "pointer",
  },
  valueGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 10,
    marginBottom: 10,
  },
  valueButton: {
    background: "#111",
    border: "1px solid #333",
    borderRadius: 16,
    color: "#fff",
    padding: "16px 10px",
    textAlign: "left",
    cursor: "pointer",
  },
  valueLabel: {
    display: "block",
    color: "#888",
    fontSize: 12,
    marginBottom: 6,
    letterSpacing: 1,
  },
  valueText: {
    fontSize: 28,
    fontWeight: 900,
    fontVariantNumeric: "tabular-nums",
  },
  rpeBox: {
    background: "#111",
    border: "1px solid #333",
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
  },
  rpeHeader: {
    display: "flex",
    justifyContent: "space-between",
    color: "#aaa",
    marginBottom: 10,
  },
  stats: {
    display: "flex",
    justifyContent: "space-between",
    color: "#888",
    fontSize: 12,
    fontWeight: 700,
  },
};