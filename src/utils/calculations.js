import {
  EMPTY_SET,
  STRENGTH_CATEGORIES,
  BODY_PARTS,
} from "../data/menu";

export function calcE1RM(weight, reps) {
  const w = Number(weight);
  const r = Number(reps);
  if (!w || !r) return 0;
  return Number((w * (1 + r / 30)).toFixed(1));
}

export function calcVolume(sets) {
  return sets.reduce((sum, s) => {
    return sum + (Number(s.weight) || 0) * (Number(s.reps) || 0);
  }, 0);
}

export function getBestSet(sets = []) {
  return sets.reduce((best, set) => {
    return calcE1RM(set.weight, set.reps) > calcE1RM(best.weight, best.reps)
      ? set
      : best;
  }, EMPTY_SET);
}

export function buildPreviousBestByExercise(logs = []) {
  const result = {};

  logs.forEach((log) => {
    log.exercises.forEach((exercise) => {
      if (result[exercise.name]) return;

      const best = getBestSet(exercise.sets);
      const e1rm = calcE1RM(best.weight, best.reps);

      if (!e1rm) return;

      result[exercise.name] = {
        date: log.date,
        weight: best.weight,
        reps: best.reps,
        rpe: best.rpe,
        e1rm,
      };
    });
  });

  return result;
}

export function buildStrengthSummary(logs = []) {
  const summary = {};

  Object.entries(STRENGTH_CATEGORIES).forEach(([key, category]) => {
    let best = null;

    logs.forEach((log) => {
      log.exercises.forEach((exercise) => {
        if (!category.exercises.includes(exercise.name)) return;

        const bestSet = getBestSet(exercise.sets);
        const e1rm = calcE1RM(bestSet.weight, bestSet.reps);

        if (!best || e1rm > best.e1rm) {
          best = {
            exercise: exercise.name,
            date: log.date,
            weight: bestSet.weight,
            reps: bestSet.reps,
            rpe: bestSet.rpe,
            e1rm,
          };
        }
      });
    });

    summary[key] = {
      label: category.label,
      best,
    };
  });

  const total = Object.values(summary).reduce((sum, item) => {
    return sum + (item.best?.e1rm || 0);
  }, 0);

  return {
    summary,
    total: Number(total.toFixed(1)),
  };
}

export function buildPrList(logs = []) {
  const bestMap = {};
  const prs = [];

  [...logs].reverse().forEach((log) => {
    log.exercises.forEach((exercise) => {
      const bestSet = getBestSet(exercise.sets);
      const e1rm = calcE1RM(bestSet.weight, bestSet.reps);

      if (!e1rm) return;

      const previousBest = bestMap[exercise.name] || 0;

      if (e1rm > previousBest) {
        prs.push({
          date: log.date,
          exercise: exercise.name,
          weight: bestSet.weight,
          reps: bestSet.reps,
          rpe: bestSet.rpe,
          e1rm,
          diff: Number((e1rm - previousBest).toFixed(1)),
        });

        bestMap[exercise.name] = e1rm;
      }
    });
  });

  return prs.reverse();
}

export function roundToIncrement(value, increment = 2.5) {
  if (!value) return 0;
  return Number((Math.round(value / increment) * increment).toFixed(1));
}

export function getSuggestedSet(previousBest) {
  if (!previousBest) return null;

  const weight = Number(previousBest.weight) || 0;
  const reps = Number(previousBest.reps) || 0;
  const rpe = Number(previousBest.rpe) || 0;

  let suggestedWeight = weight;
  let suggestedReps = reps;

  if (rpe && rpe <= 8) {
    suggestedWeight = roundToIncrement(weight + 2.5, 2.5);
  } else if (reps >= 8) {
    suggestedWeight = roundToIncrement(weight + 2.5, 2.5);
    suggestedReps = Math.max(5, reps - 2);
  } else {
    suggestedReps = reps + 1;
  }

  return {
    weight: suggestedWeight,
    reps: suggestedReps,
    rpe: previousBest.rpe || "",
  };
}

export function calculateFatigueScore({
  sleepHours,
  steps,
  didGolf,
  didBasketball,
  pain,
}) {
  let score = 0;

  const sleep = Number(sleepHours) || 0;
  const stepCount = Number(steps) || 0;

  if (sleep <= 4) score += 40;
  else if (sleep <= 5) score += 25;
  else if (sleep <= 6) score += 15;
  else if (sleep <= 7) score += 5;

  if (stepCount >= 20000) score += 15;
  else if (stepCount >= 15000) score += 10;
  else if (stepCount >= 10000) score += 5;

  if (didGolf) score += 10;
  if (didBasketball) score += 20;

  score += (pain.shoulder || 0) * 2;
  score += (pain.elbow || 0) * 2;
  score += (pain.lowerBack || 0) * 2;
  score += (pain.knee || 0) * 2;

  return Math.min(100, score);
}

export function fatigueLabel(score) {
  if (score <= 20) return "低疲労";
  if (score <= 40) return "普通";
  if (score <= 60) return "やや高い";
  if (score <= 80) return "高疲労";
  return "非常に高い";
}

export function getCoachAdvice(score) {
  if (score <= 20) {
    return {
      title: "絶好調",
      color: "#2ECC71",
      advice: "+2.5kgを狙おう",
      multiplier: 1.025,
    };
  }

  if (score <= 40) {
    return {
      title: "通常",
      color: "#3A7BD5",
      advice: "前回更新を狙おう",
      multiplier: 1,
    };
  }

  if (score <= 60) {
    return {
      title: "やや疲労",
      color: "#F39C12",
      advice: "同重量維持推奨",
      multiplier: 1,
    };
  }

  if (score <= 80) {
    return {
      title: "高疲労",
      color: "#E67E22",
      advice: "95%運用推奨",
      multiplier: 0.95,
    };
  }

  return {
    title: "非常に高疲労",
    color: "#E74C3C",
    advice: "90%運用または休養",
    multiplier: 0.9,
  };
}

export function getRecommendedWeight(previousBest, fatigueScore) {
  if (!previousBest) return null;

  const weight = Number(previousBest.weight) || 0;
  const reps = Number(previousBest.reps) || 0;

  let multiplier = 1;

  if (fatigueScore > 80) {
    multiplier = 0.9;
  } else if (fatigueScore > 60) {
    multiplier = 0.95;
  } else if (fatigueScore <= 20) {
    multiplier = 1.025;
  }

  const recommendedWeight =
    Math.round((weight * multiplier) / 2.5) * 2.5;

  return {
    weight: Number(recommendedWeight.toFixed(1)),
    reps,
  };
}

export function buildExerciseE1RMTrend(logs = [], exerciseName) {
  return [...logs]
    .reverse()
    .map((log) => {
      const exercise = log.exercises.find((ex) => ex.name === exerciseName);
      if (!exercise) return null;

      const bestSet = getBestSet(exercise.sets);
      const e1rm = calcE1RM(bestSet.weight, bestSet.reps);

      if (!e1rm) return null;

      return {
        date: log.date,
        value: e1rm,
      };
    })
    .filter(Boolean);
}

export function buildBodyWeightTrend(logs = []) {
  return [...logs]
    .reverse()
    .map((log) => ({
      date: log.date,
      value: Number(log.bodyWeight) || 0,
    }))
    .filter((item) => item.value > 0);
}

export function buildStrengthTrend(logs = []) {
  return [...logs]
    .reverse()
    .map((_, index, reversedLogs) => {
      const logsUntilThisPoint = reversedLogs.slice(0, index + 1);
      const strength = buildStrengthSummary([...logsUntilThisPoint].reverse());

      return {
        date: reversedLogs[index].date,
        value: strength.total,
      };
    })
    .filter((item) => item.value > 0);
}

export function getAllExerciseNames(logs = []) {
  const names = new Set();

  logs.forEach((log) => {
    log.exercises?.forEach((exercise) => {
      names.add(exercise.name);
    });
  });

  return [...names].sort();
}

export function buildWeightTrend(logs, exerciseName) {
  return [...logs]
    .reverse()
    .map((log) => {
      const exercise = log.exercises.find(
        (ex) => ex.name === exerciseName
      );

      if (!exercise) return null;

      const bestWeight = Math.max(
        ...exercise.sets.map(
          (set) => Number(set.weight) || 0
        )
      );

      return {
        date: log.date,
        value: bestWeight,
      };
    })
    .filter(Boolean);
}

export function buildVolumeTrend(
  logs,
  exerciseName
) {
  return [...logs]
    .reverse()
    .map((log) => {
      const exercise = log.exercises.find(
        (ex) => ex.name === exerciseName
      );

      if (!exercise) return null;

      const volume = exercise.sets.reduce(
        (sum, set) =>
          sum +
          (Number(set.weight) || 0) *
            (Number(set.reps) || 0),
        0
      );

      return {
        date: log.date,
        value: Math.round(volume),
      };
    })
    .filter(Boolean);
}

export function buildGrowthRanking(logs = [], days = 90) {
  const exerciseNames = getAllExerciseNames(logs);
  const border = new Date();
  border.setDate(border.getDate() - days);

  const ranking = exerciseNames
    .map((name) => {
      const trend = buildExerciseE1RMTrend(logs, name).filter((item) => {
        return new Date(item.date) >= border;
      });

      if (trend.length < 2) return null;

      const first = trend[0];
      const latest = trend[trend.length - 1];
      const diff = Number((latest.value - first.value).toFixed(1));

      return {
        name,
        first: first.value,
        latest: latest.value,
        diff,
        count: trend.length,
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.diff - a.diff);

  return ranking;
}

export function buildBodyPartVolume(logs = [], days = 90) {
  const border = new Date();
  border.setDate(border.getDate() - days);

  const totals = {};

  logs.forEach((log) => {
    if (new Date(log.date) < border) return;

    log.exercises?.forEach((exercise) => {
      const parts = BODY_PARTS[exercise.name] || ["その他"];
      const volume = calcVolume(exercise.sets);

      parts.forEach((part) => {
        totals[part] = (totals[part] || 0) + volume;
      });
    });
  });

  return Object.entries(totals)
    .map(([part, volume]) => ({
      part,
      volume: Math.round(volume),
    }))
    .sort((a, b) => b.volume - a.volume);
}

export function buildBodyPartGrowth(logs = [], days = 90) {
  const border = new Date();
  border.setDate(border.getDate() - days);

  const current = {};
  const previous = {};

  logs.forEach((log) => {
    const logDate = new Date(log.date);
    const target = logDate >= border ? current : previous;

    log.exercises?.forEach((exercise) => {
      const parts = BODY_PARTS[exercise.name] || ["その他"];
      const volume = calcVolume(exercise.sets);

      parts.forEach((part) => {
        target[part] = (target[part] || 0) + volume;
      });
    });
  });

  const allParts = new Set([
    ...Object.keys(current),
    ...Object.keys(previous),
  ]);

  return [...allParts]
    .map((part) => {
      const currentVolume = current[part] || 0;
      const previousVolume = previous[part] || 0;

      const diff = currentVolume - previousVolume;

      const rate =
        previousVolume > 0
          ? Number(((diff / previousVolume) * 100).toFixed(1))
          : currentVolume > 0
          ? 100
          : 0;

      return {
        part,
        currentVolume: Math.round(currentVolume),
        previousVolume: Math.round(previousVolume),
        diff: Math.round(diff),
        rate,
      };
    })
    .sort((a, b) => b.rate - a.rate);
}

export function buildTrainingAnalysis({ bodyPartGrowth = [], growthRanking = [] }) {
  const comments = [];

  if (!bodyPartGrowth.length) {
    return ["まだ分析できるデータが不足しています"];
  }

  const sortedByGrowth = [...bodyPartGrowth].sort((a, b) => b.rate - a.rate);
  const bestPart = sortedByGrowth[0];
  const worstPart = sortedByGrowth[sortedByGrowth.length - 1];

  if (bestPart && bestPart.rate > 10) {
    comments.push(`${bestPart.part}は順調に伸びています。現在の刺激量は良さそうです。`);
  }

  if (worstPart && worstPart.rate <= 3) {
    comments.push(`${worstPart.part}の伸びが弱いです。Volume不足、疲労、種目選定の見直し候補です。`);
  }

  const negativeParts = bodyPartGrowth.filter((item) => item.rate < 0);
  if (negativeParts.length) {
    comments.push(`${negativeParts.map((item) => item.part).join("・")}は前期間より低下しています。疲労管理か頻度調整を検討してください。`);
  }

  if (growthRanking.length) {
    const topExercise = growthRanking[0];
    comments.push(`${topExercise.name}が最も伸びています。現在の進め方は継続価値があります。`);
  }

  if (comments.length === 0) {
    comments.push("全体的に大きな偏りはありません。現行メニューを継続しつつ、記録を増やしてください。");
  }

  return comments;
}

export function buildStagnationRanking(logs = [], days = 90) {
  const exerciseNames = getAllExerciseNames(logs);
  const border = new Date();
  border.setDate(border.getDate() - days);

  const ranking = exerciseNames
    .map((name) => {
      const trend = buildExerciseE1RMTrend(logs, name).filter((item) => {
        return new Date(item.date) >= border;
      });

      if (trend.length < 2) return null;

      const first = trend[0];
      const latest = trend[trend.length - 1];
      const diff = Number((latest.value - first.value).toFixed(1));

      return {
        name,
        first: first.value,
        latest: latest.value,
        diff,
        count: trend.length,
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.diff - b.diff);

  return ranking;
}

export function buildDeloadAlert({
  stagnationRanking = [],
  fatigueScore = 0,
}) {
  const riskyExercises = stagnationRanking
    .filter((item) => item.diff <= 0)
    .slice(0, 3);

  if (!riskyExercises.length && fatigueScore < 60) {
    return {
      level: "low",
      title: "デロード不要",
      color: "#2ECC71",
      message: "現時点では大きな停滞や疲労過多は見られません。",
      exercises: [],
    };
  }

  if (fatigueScore >= 80 || riskyExercises.length >= 3) {
    return {
      level: "high",
      title: "デロード推奨",
      color: "#E74C3C",
      message: "疲労または停滞傾向が強いです。重量90〜95%運用、セット数削減を検討してください。",
      exercises: riskyExercises,
    };
  }

  if (fatigueScore >= 60 || riskyExercises.length >= 1) {
    return {
      level: "medium",
      title: "注意：疲労・停滞傾向",
      color: "#F39C12",
      message: "攻めすぎ注意です。今日は同重量維持、またはボリューム控えめが無難です。",
      exercises: riskyExercises,
    };
  }

  return {
    level: "low",
    title: "通常運用OK",
    color: "#2ECC71",
    message: "現状は大きな問題なし。通常通り進めてOKです。",
    exercises: riskyExercises,
  };
}

export function buildProgramAdvisor({ bodyPartGrowth = [], bodyPartVolume = [] }) {
  if (!bodyPartGrowth.length) {
    return {
      title: "分析データ不足",
      message: "部位別の成長データがまだ不足しています。まずは数回分の記録を蓄積してください。",
      recommendations: [],
    };
  }

  const sorted = [...bodyPartGrowth].sort((a, b) => a.rate - b.rate);
  const weakest = sorted[0];

  const volumeMap = Object.fromEntries(
    bodyPartVolume.map((item) => [item.part, item.volume])
  );

  const recommendations = [];

  if (!weakest) {
    return {
      title: "分析データ不足",
      message: "改善提案を作るには、もう少し記録が必要です。",
      recommendations,
    };
  }

  const weakPart = weakest.part;
  const weakVolume = volumeMap[weakPart] || 0;

  if (weakPart === "肩") {
    recommendations.push("サイドレイズを+1〜2セット追加");
    recommendations.push("リアデルト or フェイスプルを週1〜2セット追加");
  }

  if (weakPart === "胸") {
    recommendations.push("インクラインスミスを+1セット追加");
    recommendations.push("ペックフライ系で可動域重視のセットを追加");
  }

  if (weakPart === "背中") {
    recommendations.push("チンニングまたはラットプルを+1セット追加");
    recommendations.push("ロー系種目のトップセット重量を優先管理");
  }

  if (weakPart === "脚") {
    recommendations.push("スクワット系のトップセット後にバックオフを追加");
    recommendations.push("ハックまたはレッグエクステンションでVolumeを確保");
  }

  if (weakPart === "腕") {
    recommendations.push("カール系を+1セット追加");
    recommendations.push("プレスダウンまたは三頭種目を+1セット追加");
  }

  if (weakPart === "体幹") {
    recommendations.push("アブローラーを週2回以上に固定");
  }

  if (recommendations.length === 0) {
    recommendations.push(`${weakPart}のVolumeを+10〜15%増やす`);
    recommendations.push(`${weakPart}のメイン種目を1種目固定して進捗管理する`);
  }

  return {
    title: `${weakPart}が改善候補`,
    message:
      weakest.rate < 0
        ? `${weakPart}は前期間より低下しています。疲労・頻度・Volumeを見直してください。`
        : weakest.rate <= 3
        ? `${weakPart}の伸びが弱いです。まずは小さくVolumeを増やすのが無難です。`
        : `${weakPart}は他部位より伸びが控えめです。優先度を少し上げてもよさそうです。`,
    weakPart,
    weakRate: weakest.rate,
    weakVolume,
    recommendations,
  };
}

export function buildNextWorkoutPlan({
  menu = [],
  previousBestByExercise = {},
  fatigueScore = 0,
}) {
  return menu.map((exerciseName) => {
    const previousBest = previousBestByExercise[exerciseName];
    const recommendation = getRecommendedWeight(previousBest, fatigueScore);

    return {
      name: exerciseName,
      previousBest,
      recommendation,
      hasData: Boolean(previousBest),
    };
  });
}