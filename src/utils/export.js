import { calcE1RM } from "./calculations";

function csvEscape(value) {
  return `"${String(value ?? "").replaceAll('"', '""')}"`;
}

export function downloadCsv(logs = []) {
  const rows = [[
    "日付",
    "曜日",
    "体重",
    "睡眠",
    "歩数",
    "ゴルフ",
    "バスケ",
    "肩痛",
    "肘痛",
    "腰痛",
    "膝痛",
    "コンディション",
    "種目",
    "重量",
    "回数",
    "RPE",
    "e1RM",
    "メモ",
  ]];

  logs.forEach((log) => {
    log.exercises.forEach((exercise) => {
      exercise.sets.forEach((set) => {
        rows.push([
          log.date,
          log.day,
          log.bodyWeight,
          log.sleepHours,
          log.steps,
          log.didGolf ? "あり" : "なし",
          log.didBasketball ? "あり" : "なし",
          log.pain?.shoulder ?? "",
          log.pain?.elbow ?? "",
          log.pain?.lowerBack ?? "",
          log.pain?.knee ?? "",
          log.condition,
          exercise.name,
          set.weight,
          set.reps,
          set.rpe,
          calcE1RM(set.weight, set.reps),
          log.note,
        ]);
      });
    });
  });

  const csv =
    "\uFEFF" +
    rows.map((row) => row.map(csvEscape).join(",")).join("\n");

  const blob = new Blob([csv], {
    type: "text/csv;charset=utf-8",
  });

  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = `training-log-${new Date()
    .toISOString()
    .slice(0, 10)}.csv`;

  a.click();

  URL.revokeObjectURL(url);
}

export async function copyAiAnalysisJson({
  logs,
  strengthSummary,
  prList,
}) {
  const payload = {
    app: "Training OS v3.0",
    generatedAt: new Date().toISOString(),

    summary: {
      logCount: logs.length,
      strengthTotal: strengthSummary.total,
      strengthCategories: strengthSummary.summary,
      recentPRs: prList.slice(0, 20),
    },

    analysisFocus: [
      "strength total progress",
      "e1RM trend",
      "training volume",
      "sleep impact",
      "steps impact",
      "golf fatigue",
      "basketball fatigue",
      "joint pain risk",
      "recovery status",
      "next workout recommendation",
    ],

    logs,
  };

  await navigator.clipboard.writeText(
    JSON.stringify(payload, null, 2)
  );

  alert("AI分析用JSONをコピーしました");
}