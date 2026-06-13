import SetCard from "./SetCard";
import { EMPTY_SET, MAIN_LIFTS } from "../data/menu";
import {
  calcE1RM,
  calcVolume,
  getBestSet,
  getSuggestedSet,
} from "../utils/calculations";

export default function ExerciseBlock({
  name,
  sets,
  onChange,
  previousBest,
  onStartTimer,
}) {
  const validSets = sets.filter(
    (set) => Number(set.weight) > 0 || Number(set.reps) > 0
  );

  const bestSet = getBestSet(validSets);
  const bestE1RM = calcE1RM(bestSet.weight, bestSet.reps);
  const volume = calcVolume(validSets);

  const previousE1RM = previousBest?.e1rm || 0;
  const diff =
    previousBest && bestE1RM
      ? Number((bestE1RM - previousE1RM).toFixed(1))
      : null;

  const isPr = diff !== null && diff > 0;
  const suggestedSet = getSuggestedSet(previousBest);

  const addEmptySet = () => {
    onChange([...sets, { ...EMPTY_SET }]);
  };

  const addCopySet = () => {
    const lastSet = sets[sets.length - 1] || EMPTY_SET;
    onChange([...sets, { ...lastSet }]);
  };

  const usePreviousBest = () => {
    if (!previousBest) return;

    onChange([
      {
        weight: Number(previousBest.weight),
        reps: Number(previousBest.reps),
        rpe: previousBest.rpe || "",
      },
    ]);
  };

  const useSuggestedSet = () => {
  if (!suggestedSet) return;
  onChange([{ ...suggestedSet }]);
  };

  return (
    <section
      style={{
        ...styles.card,
        borderColor: MAIN_LIFTS.includes(name) ? "#E8543A" : "#2a2a2a",
      }}
    >
      <div style={styles.header}>
        <div>
          {MAIN_LIFTS.includes(name) && <span style={styles.badge}>MAIN</span>}
          <strong>{name}</strong>
        </div>

        <span style={styles.smallText}>
          {validSets.length}セット入力済
        </span>
      </div>

      {previousBest && (
        <div style={styles.compare}>
          <div>
            前回：{previousBest.weight}kg × {previousBest.reps} / e1RM{" "}
            {previousBest.e1rm}kg
          </div>

          {diff !== null && (
            <strong
              style={{
                color: diff > 0 ? "#2ECC71" : diff < 0 ? "#ff8a8a" : "#aaa",
              }}
            >
              {diff > 0 ? `+${diff}kg 🏆 PR` : `${diff}kg`}
            </strong>
          )}
        </div>
      )}

      <div style={styles.actions}>
        <button style={styles.actionButton} onClick={addEmptySet}>
          ＋空セット
        </button>
        <button style={styles.actionButton} onClick={addCopySet}>
          前セットコピー
        </button>
        <button
          style={styles.actionButton}
          onClick={usePreviousBest}
          disabled={!previousBest}
        >
          前回コピー
        </button>
        <button
          style={styles.actionButtonStrong}
          onClick={useSuggestedSet}
          disabled={!suggestedSet}
        >
          推奨セット
        </button>
      </div>

      {sets.map((set, index) => (
        <SetCard
          key={index}
          set={set}
          index={index}
          onStartTimer={onStartTimer}
          onChange={(nextSet) =>
            onChange(sets.map((s, i) => (i === index ? nextSet : s)))
          }
          onRemove={() =>
            onChange(
              sets.length === 1
                ? [{ ...EMPTY_SET }]
                : sets.filter((_, i) => i !== index)
            )
          }
        />
      ))}

      <div style={styles.footer}>
        <span>Best e1RM {bestE1RM || "—"}kg</span>
        <span>Volume {volume}kg</span>
        {isPr && <strong style={{ color: "#2ECC71" }}>PR更新</strong>}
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
    marginBottom: 90,
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  badge: {
    background: "#E8543A",
    color: "#fff",
    fontSize: 10,
    padding: "3px 6px",
    borderRadius: 5,
    marginRight: 8,
    fontWeight: 900,
  },
  smallText: {
    color: "#777",
    fontSize: 12,
  },
  compare: {
    background: "#111",
    border: "1px solid #333",
    borderRadius: 12,
    padding: 10,
    color: "#aaa",
    fontSize: 12,
    marginBottom: 12,
    display: "flex",
    justifyContent: "space-between",
    gap: 8,
  },
  actions: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 8,
    marginBottom: 12,
  },
  actionButton: {
    background: "#2a2a2a",
    color: "#ddd",
    border: "none",
    borderRadius: 12,
    padding: "12px 6px",
    fontSize: 12,
    fontWeight: 900,
    cursor: "pointer",
  },
  actionButtonStrong: {
  background: "#E8543A",
  color: "#fff",
  border: "none",
  borderRadius: 12,
  padding: "12px 6px",
  fontSize: 12,
  fontWeight: 900,
  cursor: "pointer",
  },
  footer: {
    display: "flex",
    justifyContent: "space-between",
    gap: 8,
    color: "#888",
    fontSize: 12,
    fontWeight: 800,
  },
};