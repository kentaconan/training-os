function clamp(value, min = 0) {
  return Math.max(min, Number(value) || 0);
}

export default function NumberStepper({
  label,
  value,
  onChange,
  unit = "",
  steps = [],
  presets = [],
  integer = false,
}) {
  const setValue = (next) => {
    const normalized = integer ? Math.round(next) : next;
    onChange(clamp(normalized));
  };

  return (
    <div style={styles.box}>
      <div style={styles.top}>
        <span style={styles.label}>{label}</span>
        <strong style={styles.value}>
          {value || 0}
          {unit}
        </strong>
      </div>

      <div style={styles.buttonGrid}>
        {steps.map((step) => (
          <button
            key={step}
            style={styles.button}
            onClick={() => setValue(Number(value || 0) + step)}
          >
            {step > 0 ? `+${step}` : step}
          </button>
        ))}
      </div>

      {presets.length > 0 && (
        <div style={styles.presetGrid}>
          {presets.map((preset) => (
            <button
              key={preset}
              style={styles.preset}
              onClick={() => setValue(preset)}
            >
              {preset}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  box: {
    background: "#111",
    border: "1px solid #333",
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
  },
  top: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  label: {
    color: "#888",
    fontSize: 12,
    letterSpacing: 1,
  },
  value: {
    color: "#fff",
    fontSize: 22,
  },
  buttonGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 8,
  },
  presetGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(5, 1fr)",
    gap: 8,
    marginTop: 8,
  },
  button: {
    background: "#2a2a2a",
    color: "#ddd",
    border: "none",
    borderRadius: 10,
    padding: "12px 0",
    fontSize: 15,
    fontWeight: 800,
    cursor: "pointer",
  },
  preset: {
    background: "#1f2937",
    color: "#ddd",
    border: "none",
    borderRadius: 10,
    padding: "12px 0",
    fontSize: 15,
    fontWeight: 800,
    cursor: "pointer",
  },
};