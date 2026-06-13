import {
  calculateFatigueScore,
  getCoachAdvice,
  getRecommendedWeight,
} from "../utils/calculations";

export default function AICoachPanel({
  sleepHours,
  steps,
  didGolf,
  didBasketball,
  pain,
  previousBest,
}) {
  const fatigueScore = calculateFatigueScore({
    sleepHours,
    steps,
    didGolf,
    didBasketball,
    pain,
  });

  const coach = getCoachAdvice(fatigueScore);

  const recommendation = getRecommendedWeight(
    previousBest,
    fatigueScore
  );

  return (
    <section
      style={{
        background: "#1a1a1a",
        border: `2px solid ${coach.color}`,
        borderRadius: 18,
        padding: 16,
        marginBottom: 14,
      }}
    >
      <div style={{ fontSize: 11, color: "#888", marginBottom: 8, letterSpacing: 1 }}>
        AI COACH
      </div>

      <div style={{ color: coach.color, fontSize: 24, fontWeight: 900 }}>
        {coach.title}
      </div>

      <div style={{ marginTop: 8, color: "#ddd", fontSize: 14 }}>
        {coach.advice}
      </div>

      <div style={{ marginTop: 12, color: "#777", fontSize: 12 }}>
        疲労スコア: {fatigueScore}
      </div>

      {recommendation && (
        <div
          style={{
            marginTop: 12,
            padding: 10,
            borderRadius: 12,
            background: "#111",
            border: "1px solid #333",
          }}
        >
          <div style={{ fontSize: 11, color: "#888" }}>
            次回推奨
          </div>

          <div style={{ fontSize: 20, fontWeight: 900, color: "#fff" }}>
            {recommendation.weight}kg × {recommendation.reps}
          </div>
        </div>
      )}
    </section>
  );
}