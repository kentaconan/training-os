import { useState } from "react";

export default function NumericModal({
  title,
  value,
  unit = "",
  integer = false,
  onClose,
  onSubmit,
}) {
  const [input, setInput] = useState(
    value === 0 || value === "" || value == null ? "" : String(value)
  );

  const append = (char) => {
    if (integer && char === ".") return;
    if (char === "." && input.includes(".")) return;
    setInput((prev) => `${prev}${char}`);
  };

  const backspace = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  const clear = () => {
    setInput("");
  };

  const submit = () => {
    const num = Number(input);
    onSubmit(Number.isFinite(num) ? num : 0);
    onClose();
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <span style={styles.title}>{title}</span>
          <button style={styles.closeButton} onClick={onClose}>×</button>
        </div>

        <div style={styles.display}>
          {input || "0"}
          <span style={styles.unit}>{unit}</span>
        </div>

        <div style={styles.keypad}>
          {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((key) => (
            <button key={key} style={styles.key} onClick={() => append(key)}>
              {key}
            </button>
          ))}

          <button
            style={{
              ...styles.key,
              opacity: integer ? 0.25 : 1,
            }}
            disabled={integer}
            onClick={() => append(".")}
          >
            .
          </button>

          <button style={styles.key} onClick={() => append("0")}>
            0
          </button>

          <button style={styles.key} onClick={backspace}>
            ←
          </button>
        </div>

        <div style={styles.actions}>
          <button style={styles.clearButton} onClick={clear}>
            クリア
          </button>
          <button style={styles.submitButton} onClick={submit}>
            決定
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.9)",
    zIndex: 10000,
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "center",
    padding: 14,
  },
  modal: {
    width: "100%",
    maxWidth: 420,
    background: "#151515",
    border: "1px solid #333",
    borderRadius: 24,
    padding: 16,
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  title: {
    color: "#aaa",
    fontSize: 13,
    letterSpacing: 1,
    fontWeight: 800,
  },
  closeButton: {
    background: "#2a2a2a",
    color: "#aaa",
    border: "none",
    borderRadius: 10,
    width: 36,
    height: 36,
    fontSize: 20,
    cursor: "pointer",
  },
  display: {
    background: "#0f0f0f",
    border: "1px solid #333",
    borderRadius: 18,
    color: "#fff",
    fontSize: 42,
    fontWeight: 900,
    textAlign: "right",
    padding: "18px 16px",
    marginBottom: 14,
    fontVariantNumeric: "tabular-nums",
  },
  unit: {
    color: "#777",
    fontSize: 18,
    marginLeft: 6,
  },
  keypad: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 10,
  },
  key: {
    background: "#2a2a2a",
    color: "#fff",
    border: "none",
    borderRadius: 16,
    padding: "20px 0",
    fontSize: 24,
    fontWeight: 900,
    cursor: "pointer",
  },
  actions: {
    display: "grid",
    gridTemplateColumns: "1fr 2fr",
    gap: 10,
    marginTop: 12,
  },
  clearButton: {
    background: "#2a2a2a",
    color: "#aaa",
    border: "none",
    borderRadius: 16,
    padding: "16px 0",
    fontSize: 16,
    fontWeight: 900,
    cursor: "pointer",
  },
  submitButton: {
    background: "#E8543A",
    color: "#fff",
    border: "none",
    borderRadius: 16,
    padding: "16px 0",
    fontSize: 16,
    fontWeight: 900,
    cursor: "pointer",
  },
};