import { useEffect, useState } from "react";

export default function RestTimer({ seconds = 150, onClose }) {
  const [remaining, setRemaining] = useState(seconds);

  useEffect(() => {
    if (remaining <= 0) return;

    const id = setInterval(() => {
      setRemaining((current) => Math.max(0, current - 1));
    }, 1000);

    return () => clearInterval(id);
  }, [remaining]);

  useEffect(() => {
    if (remaining !== 0) return;

    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();

      [0, 0.2, 0.4].forEach((offset) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.frequency.value = 880;

        gain.gain.setValueAtTime(
          0.2,
          ctx.currentTime + offset
        );

        gain.gain.exponentialRampToValueAtTime(
          0.001,
          ctx.currentTime + offset + 0.15
        );

        osc.start(ctx.currentTime + offset);
        osc.stop(ctx.currentTime + offset + 0.15);
      });
    } catch (e) {
      console.error(e);
    }
  }, [remaining]);

  const adjust = (diff) => {
    setRemaining((current) => Math.max(0, current + diff));
  };

  const minutes = Math.floor(remaining / 60);
  const secs = String(remaining % 60).padStart(2, "0");

  return (
    <div style={styles.overlay}>
      <div style={styles.card}>
        <div style={styles.label}>REST TIMER</div>

        <div style={{ ...styles.time, color: remaining === 0 ? "#2ECC71" : "#fff" }}>
          {remaining === 0 ? "GO!" : `${minutes}:${secs}`}
        </div>

        <div style={styles.actions}>
          <button style={styles.button} onClick={() => adjust(-60)}>-60s</button>
          <button style={styles.button} onClick={() => adjust(-30)}>-30s</button>
          <button style={styles.button} onClick={() => adjust(30)}>+30s</button>
          <button style={styles.button} onClick={() => adjust(60)}>+60s</button>
        </div>

        <button style={styles.closeButton} onClick={onClose}>
          閉じる
        </button>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.9)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 9999,
    padding: 20,
  },
  card: {
    width: "100%",
    maxWidth: 360,
    background: "#151515",
    border: "1px solid #333",
    borderRadius: 24,
    padding: 24,
    textAlign: "center",
  },
  label: {
    fontSize: 12,
    color: "#888",
    letterSpacing: 2,
    marginBottom: 20,
  },
  time: {
    fontSize: 64,
    fontWeight: 900,
    marginBottom: 24,
    fontVariantNumeric: "tabular-nums",
  },
  actions: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 10,
    marginBottom: 12,
  },
  button: {
    background: "#2a2a2a",
    color: "#ddd",
    border: "none",
    borderRadius: 14,
    padding: "14px 0",
    fontSize: 16,
    fontWeight: 900,
    cursor: "pointer",
  },
  closeButton: {
    width: "100%",
    background: "#E8543A",
    color: "#fff",
    border: "none",
    borderRadius: 14,
    padding: "14px 0",
    fontSize: 16,
    fontWeight: 900,
    cursor: "pointer",
  },
};