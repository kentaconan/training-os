import { useEffect, useMemo, useState } from "react";

import ExerciseBlock from "./components/ExerciseBlock";
import FatiguePanel from "./components/FatiguePanel";
import BasicInfoPanel from "./components/BasicInfoPanel";
import RestTimer from "./components/RestTimer";
import StrengthPanel from "./components/StrengthPanel";
import AICoachPanel from "./components/AICoachPanel";
import MiniLineChart from "./components/MiniLineChart";
import GrowthRanking from "./components/GrowthRanking";
import BodyPartVolume from "./components/BodyPartVolume";
import BodyPartGrowth from "./components/BodyPartGrowth";
import TrainingAnalysis from "./components/TrainingAnalysis";
import StagnationRanking from "./components/StagnationRanking";
import DeloadAlert from "./components/DeloadAlert";
import ProgramAdvisor from "./components/ProgramAdvisor";
import NextWorkout from "./components/NextWorkout";

import {
  EMPTY_SET,
  MENU,
  MOODS,
  SESSIONS,
  REST_TIMES,
} from "./data/menu";

import {
  buildPreviousBestByExercise,
  buildPrList,
  buildStrengthSummary,
  buildBodyWeightTrend,
  buildStrengthTrend,
  buildExerciseE1RMTrend,
  getAllExerciseNames,
  buildWeightTrend,
  buildVolumeTrend,
  buildGrowthRanking,
  buildBodyPartVolume,
  buildBodyPartGrowth,
  buildTrainingAnalysis,
  buildStagnationRanking,
  calculateFatigueScore,
  buildDeloadAlert,
  buildProgramAdvisor,
  buildNextWorkoutPlan,
  calcE1RM,
  calcVolume,
} from "./utils/calculations";

import { downloadCsv, copyAiAnalysisJson } from "./utils/export";
import { loadTrainingState, saveTrainingState } from "./utils/storage";

export default function App() {
  const saved = loadTrainingState();

  const [view, setView] = useState("log");
  const [selectedDay, setSelectedDay] = useState(saved?.selectedDay || "火");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const [logs, setLogs] = useState(saved?.logs || []);
  const [bodyWeight, setBodyWeight] = useState(saved?.bodyWeight || "");
  const [sleepHours, setSleepHours] = useState(saved?.sleepHours || "");
  const [steps, setSteps] = useState(saved?.steps || "");

  const [didGolf, setDidGolf] = useState(false);
  const [didBasketball, setDidBasketball] = useState(false);

  const [pain, setPain] = useState({
    shoulder: 0,
    elbow: 0,
    lowerBack: 0,
    knee: 0,
  });

  const [condition, setCondition] = useState("3");
  const [note, setNote] = useState("");
  const [exercises, setExercises] = useState({});
  const [timer, setTimer] = useState(null);
  const [activeExerciseIndex, setActiveExerciseIndex] = useState(0);
  const [chartExercise, setChartExercise] = useState("");

  useEffect(() => {
    saveTrainingState({
      logs,
      bodyWeight,
      sleepHours,
      steps,
      selectedDay,
    });
  }, [logs, bodyWeight, sleepHours, steps, selectedDay]);

  const currentMenu = MENU[selectedDay];
  const activeExercise = currentMenu[activeExerciseIndex];

  const previousBestByExercise = useMemo(
    () => buildPreviousBestByExercise(logs),
    [logs]
  );

  const strength = useMemo(() => buildStrengthSummary(logs), [logs]);
  const prList = useMemo(() => buildPrList(logs), [logs]);

  const growthRanking = useMemo(
    () => buildGrowthRanking(logs, 90),
    [logs]
  );

  const stagnationRanking = useMemo(
    () => buildStagnationRanking(logs, 90),
    [logs]
  );

  const bodyPartVolume = useMemo(
    () => buildBodyPartVolume(logs, 90),
    [logs]
  );

  const bodyWeightTrend = useMemo(
    () => buildBodyWeightTrend(logs),
    [logs]
  );

  const strengthTrend = useMemo(
    () => buildStrengthTrend(logs),
    [logs]
  );

  const benchTrend = useMemo(
    () => buildExerciseE1RMTrend(logs, "ベンチプレス"),
    [logs]
  );

  const squatTrend = useMemo(
    () => buildExerciseE1RMTrend(logs, "ローバースクワット"),
    [logs]
  );

  const rdlTrend = useMemo(
    () => buildExerciseE1RMTrend(logs, "RDL トップセット"),
    [logs]
  );

  const allExerciseNames = useMemo(
  () => getAllExerciseNames(logs),
  [logs]
  );

  const selectedChartExercise =
    chartExercise || allExerciseNames[0] || "";

  const selectedExerciseE1RMTrend = useMemo(
    () => buildExerciseE1RMTrend(logs, selectedChartExercise),
    [logs, selectedChartExercise]
  );

  const selectedExerciseWeightTrend = useMemo(
    () => buildWeightTrend(logs, selectedChartExercise),
    [logs, selectedChartExercise]
  );

  const selectedExerciseVolumeTrend = useMemo(
    () => buildVolumeTrend(logs, selectedChartExercise),
    [logs, selectedChartExercise]
  );

  const bodyPartGrowth = useMemo(
    () => buildBodyPartGrowth(logs, 90),
    [logs]
  );

  const trainingAnalysis = useMemo(
    () =>
      buildTrainingAnalysis({
        bodyPartGrowth,
        growthRanking,
      }),
    [bodyPartGrowth, growthRanking]
  );

  const currentFatigueScore = useMemo(
    () =>
      calculateFatigueScore({
        sleepHours,
        steps,
        didGolf,
        didBasketball,
        pain,
      }),
    [sleepHours, steps, didGolf, didBasketball, pain]
  );

  const deloadAlert = useMemo(
    () =>
      buildDeloadAlert({
        stagnationRanking,
        fatigueScore: currentFatigueScore,
      }),
    [stagnationRanking, currentFatigueScore]
  );

  const programAdvisor = useMemo(
    () =>
      buildProgramAdvisor({
        bodyPartGrowth,
        bodyPartVolume,
      }),
    [bodyPartGrowth, bodyPartVolume]
  );

  const nextWorkoutPlan = useMemo(
    () =>
      buildNextWorkoutPlan({
        menu: currentMenu,
        previousBestByExercise,
        fatigueScore: currentFatigueScore,
      }),
    [currentMenu, previousBestByExercise, currentFatigueScore]
  );

  const changeDay = (nextDay) => {
    setSelectedDay(nextDay);
    setExercises({});
    setActiveExerciseIndex(0);
  };

  const moveExercise = (direction) => {
    setActiveExerciseIndex((current) => {
      const next = current + direction;
      if (next < 0) return 0;
      if (next >= currentMenu.length) return currentMenu.length - 1;
      return next;
    });
  };

  const applyRecommendedSet = (item) => {
    if (!item.recommendation) return;

    setExercises((prev) => ({
      ...prev,
      [item.name]: [
        {
          weight: item.recommendation.weight,
          reps: item.recommendation.reps,
          rpe: item.previousBest?.rpe || "",
        },
      ],
    }));

    const index = currentMenu.findIndex((name) => name === item.name);

    if (index >= 0) {
      setActiveExerciseIndex(index);
    }

    setView("log");

    alert(`${item.name} に推奨セットを適用しました`);
  };

  const saveLog = () => {
    const entry = {
      id: Date.now(),
      date,
      day: selectedDay,
      sessionLabel: SESSIONS[selectedDay].label,
      bodyWeight,
      sleepHours,
      steps,
      didGolf,
      didBasketball,
      pain,
      condition: Number(condition),
      note,
      exercises: Object.entries(exercises)
        .map(([name, sets]) => ({
          name,
          sets: sets.filter(
            (set) => Number(set.weight) > 0 || Number(set.reps) > 0
          ),
        }))
        .filter((exercise) => exercise.sets.length),
    };

    if (!entry.exercises.length) {
      alert("種目を1つ以上入力してね");
      return;
    }

    setLogs((prev) => [entry, ...prev]);
    setExercises({});
    setNote("");
    setCondition("3");
    setDidGolf(false);
    setDidBasketball(false);
    setPain({ shoulder: 0, elbow: 0, lowerBack: 0, knee: 0 });
    setActiveExerciseIndex(0);

    alert("記録しました！");
  };

  const deleteLog = (id) => {
    if (!confirm("この記録を削除する？")) return;
    setLogs((prev) => prev.filter((log) => log.id !== id));
  };

  return (
    <div style={styles.app}>
      {timer && <RestTimer seconds={timer} onClose={() => setTimer(null)} />}

      <div style={styles.stickyTop}>
        <header style={styles.header}>
          <div>
            <h1 style={styles.title}>TRAINING OS v3.1</h1>
            <p style={styles.subtitle}>Smartphone Training Logger</p>
          </div>

          <div style={styles.headerRight}>
            <div style={styles.bigNumber}>
              {logs.length ? strength.total : "—"}
            </div>
            <div style={styles.smallText}>STRENGTH kg</div>
          </div>
        </header>

        <nav style={styles.tabs}>
          {[
            ["log", "記録"],
            ["history", "履歴"],
            ["strength", "強さ"],
            ["export", "出力"],
          ].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setView(key)}
              style={{
                ...styles.tab,
                color: view === key ? "#E8543A" : "#777",
                borderBottomColor: view === key ? "#E8543A" : "transparent",
              }}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>

      <main style={styles.main}>
        {view === "log" && (
          <>
          <BasicInfoPanel
            date={date}
            setDate={setDate}
            selectedDay={selectedDay}
            setSelectedDay={changeDay}
            sessions={SESSIONS}
            bodyWeight={bodyWeight}
            setBodyWeight={setBodyWeight}
            sleepHours={sleepHours}
            setSleepHours={setSleepHours}
            steps={steps}
            setSteps={setSteps}
          />

            <FatiguePanel
              sleepHours={sleepHours}
              steps={steps}
              didGolf={didGolf}
              setDidGolf={setDidGolf}
              didBasketball={didBasketball}
              setDidBasketball={setDidBasketball}
              pain={pain}
              setPain={setPain}
            />

            <AICoachPanel
              sleepHours={sleepHours}
              steps={steps}
              didGolf={didGolf}
              didBasketball={didBasketball}
              pain={pain}
              previousBest={
                previousBestByExercise[
                  activeExercise
                ]
              }
            />

            <section style={styles.card}>
              <div style={styles.label}>CONDITION</div>
              <div style={styles.conditionRow}>
                {["1", "2", "3", "4", "5"].map((value) => (
                  <button
                    key={value}
                    onClick={() => setCondition(value)}
                    style={{
                      ...styles.conditionButton,
                      background:
                        condition === value ? "#E8543A" : "#2a2a2a",
                    }}
                  >
                    {MOODS[Number(value) - 1]}
                  </button>
                ))}
              </div>
            </section>

            <section style={styles.exerciseNav}>
              {currentMenu.map((name, index) => {
                const enteredSets = (exercises[name] || []).filter(
                  (set) => Number(set.weight) > 0 || Number(set.reps) > 0
                ).length;

                return (
                  <button
                    key={name}
                    onClick={() => setActiveExerciseIndex(index)}
                    style={{
                      ...styles.exerciseNavButton,
                      background:
                        activeExerciseIndex === index ? "#E8543A" : "#1a1a1a",
                      color: activeExerciseIndex === index ? "#fff" : "#aaa",
                    }}
                  >
                    <span>{name}</span>
                    <small>{enteredSets ? `${enteredSets}set` : "未入力"}</small>
                  </button>
                );
              })}
            </section>

            <ExerciseBlock
              name={activeExercise}
              sets={exercises[activeExercise] || [{ ...EMPTY_SET }]}
              previousBest={previousBestByExercise[activeExercise]}
              onStartTimer={() =>
                setTimer(
                  REST_TIMES[activeExercise] || 90
                )
              }
              onChange={(sets) =>
                setExercises((prev) => ({
                  ...prev,
                  [activeExercise]: sets,
                }))
              }
            />

            <div style={styles.exerciseMove}>
              <button
                style={styles.moveButton}
                onClick={() => moveExercise(-1)}
                disabled={activeExerciseIndex === 0}
              >
                ← 前の種目
              </button>

              <button
                style={styles.moveButton}
                onClick={() => moveExercise(1)}
                disabled={activeExerciseIndex === currentMenu.length - 1}
              >
                次の種目 →
              </button>
            </div>

            <textarea
              style={styles.textarea}
              rows={3}
              placeholder="メモ：違和感、フォーム、疲労、ゴルフ・バスケ影響など"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />

            <div style={styles.bottomSave}>
              <button style={styles.saveButton} onClick={saveLog}>
                記録を保存
              </button>
            </div>
          </>
        )}

        {view === "history" && (
          <>
            {logs.length === 0 ? (
              <Empty />
            ) : (
              logs.map((log) => (
                <section key={log.id} style={styles.card}>
                  <div style={styles.historyHeader}>
                    <div>
                      <strong style={{ color: SESSIONS[log.day]?.color }}>
                        {log.sessionLabel}
                      </strong>

                      <div style={styles.smallText}>
                        {log.date} / 体重 {log.bodyWeight || "—"}kg / 睡眠{" "}
                        {log.sleepHours || "—"}h / 歩数 {log.steps || "—"}
                      </div>

                      <div style={styles.smallText}>
                        ゴルフ {log.didGolf ? "あり" : "なし"} / バスケ{" "}
                        {log.didBasketball ? "あり" : "なし"} / 肩
                        {log.pain?.shoulder ?? 0} 肘
                        {log.pain?.elbow ?? 0} 腰
                        {log.pain?.lowerBack ?? 0} 膝
                        {log.pain?.knee ?? 0}
                      </div>
                    </div>

                    <div style={styles.historyRight}>
                      <div style={{ fontSize: 24 }}>
                        {MOODS[log.condition - 1]}
                      </div>
                      <button
                        style={styles.deleteButton}
                        onClick={() => deleteLog(log.id)}
                      >
                        削除
                      </button>
                    </div>
                  </div>

                  {log.exercises.map((exercise) => (
                    <div key={exercise.name} style={styles.exerciseHistory}>
                      <strong>{exercise.name}</strong>

                      <div style={styles.chips}>
                        {exercise.sets.map((set, index) => (
                          <span key={index} style={styles.chip}>
                            {set.weight}kg × {set.reps} / e1RM{" "}
                            {calcE1RM(set.weight, set.reps)}
                            {set.rpe ? ` / RPE${set.rpe}` : ""}
                          </span>
                        ))}
                      </div>

                      <div style={styles.smallText}>
                        Volume {calcVolume(exercise.sets)}kg
                      </div>
                    </div>
                  ))}

                  {log.note && <div style={styles.note}>{log.note}</div>}
                </section>
              ))
            )}
          </>
        )}

        {view === "strength" && (
          <>
            <StrengthPanel strength={strength} />
            <GrowthRanking ranking={growthRanking} />
            <BodyPartVolume data={bodyPartVolume} />
            <BodyPartGrowth data={bodyPartGrowth} />
            <TrainingAnalysis comments={trainingAnalysis} />
            <StagnationRanking ranking={stagnationRanking} />
            <DeloadAlert alert={deloadAlert} />
            <ProgramAdvisor advisor={programAdvisor} />
            <NextWorkout
              plan={nextWorkoutPlan}
              onApply={applyRecommendedSet}
            />

            <MiniLineChart
              title="体重推移"
              data={bodyWeightTrend}
              unit="kg"
            />

            <MiniLineChart
              title="Strength推移"
              data={strengthTrend}
              unit="kg"
            />

            <section style={styles.card}>
              <div style={styles.label}>種目別グラフ</div>

              <select
                style={styles.input}
                value={selectedChartExercise}
                onChange={(e) => setChartExercise(e.target.value)}
              >
                {allExerciseNames.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </section>

            <MiniLineChart
              title={`${selectedChartExercise} e1RM推移`}
              data={selectedExerciseE1RMTrend}
              unit="kg"
            />

            <MiniLineChart
              title={`${selectedChartExercise} 重量推移`}
              data={selectedExerciseWeightTrend}
              unit="kg"
            />

            <MiniLineChart
              title={`${selectedChartExercise} Volume推移`}
              data={selectedExerciseVolumeTrend}
              unit="kg"
            />

            <section style={styles.card}>
              <div style={styles.label}>RECENT PR</div>

              {prList.length === 0 ? (
                <div style={styles.smallText}>まだPR記録がありません</div>
              ) : (
                prList.slice(0, 10).map((pr, index) => (
                  <div key={index} style={styles.prRow}>
                    <div>
                      <strong>{pr.exercise}</strong>
                      <div style={styles.smallText}>
                        {pr.date} / {pr.weight}kg × {pr.reps}
                        {pr.rpe ? ` / RPE${pr.rpe}` : ""}
                      </div>
                    </div>

                    <strong style={{ color: "#2ECC71" }}>
                      +{pr.diff}kg
                    </strong>
                  </div>
                ))
              )}
            </section>
          </>
        )}

        {view === "export" && (
          <section style={styles.card}>
            <h2 style={{ marginTop: 0 }}>データ出力</h2>

            <p style={styles.smallText}>
              CSVはExcel用。JSONはChatGPT分析用。
            </p>

            <button
              style={styles.saveButton}
              disabled={!logs.length}
              onClick={() => downloadCsv(logs)}
            >
              CSV出力
            </button>

            <button
              style={{ ...styles.saveButton, background: "#3A7BD5" }}
              disabled={!logs.length}
              onClick={() =>
                copyAiAnalysisJson({
                  logs,
                  strengthSummary: strength,
                  prList,
                })
              }
            >
              AI分析JSONをコピー
            </button>
          </section>
        )}
      </main>
    </div>
  );
}

function Empty() {
  return (
    <div style={{ textAlign: "center", color: "#555", padding: 60 }}>
      まだ記録がありません
    </div>
  );
}

const styles = {
  app: {
    background: "#111",
    minHeight: "100vh",
    color: "#e0e0e0",
    fontFamily: "system-ui, sans-serif",
  },
  stickyTop: {
    position: "sticky",
    top: 0,
    zIndex: 100,
    background: "#111",
    borderBottom: "1px solid #2a2a2a",
  },
  header: {
    maxWidth: 720,
    margin: "0 auto",
    padding: "14px 16px 8px",
    display: "flex",
    justifyContent: "space-between",
  },
  title: {
    margin: 0,
    fontSize: 20,
    color: "#fff",
  },
  subtitle: {
    margin: "4px 0 0",
    color: "#E8543A",
    fontSize: 11,
  },
  headerRight: {
    textAlign: "right",
  },
  bigNumber: {
    color: "#E8543A",
    fontSize: 26,
    fontWeight: 900,
  },
  tabs: {
    maxWidth: 720,
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    padding: "0 16px",
  },
  tab: {
    background: "none",
    border: "none",
    borderBottom: "2px solid",
    padding: "11px 0",
    fontWeight: 900,
    cursor: "pointer",
  },
  main: {
    maxWidth: 720,
    margin: "0 auto",
    padding: "14px 16px 110px",
  },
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
  },
  input: {
    background: "#111",
    border: "1px solid #333",
    borderRadius: 12,
    color: "#e0e0e0",
    padding: 12,
    fontSize: 16,
  },
  label: {
    color: "#888",
    fontSize: 12,
    letterSpacing: 1,
    marginBottom: 10,
  },
  conditionRow: {
    display: "grid",
    gridTemplateColumns: "repeat(5, 1fr)",
    gap: 8,
  },
  conditionButton: {
    border: "none",
    borderRadius: 14,
    padding: "14px 0",
    fontSize: 20,
    cursor: "pointer",
  },
  exerciseNav: {
    display: "flex",
    overflowX: "auto",
    gap: 8,
    padding: "2px 0 12px",
    marginBottom: 4,
  },
  exerciseNavButton: {
    minWidth: 118,
    border: "1px solid #2a2a2a",
    borderRadius: 14,
    padding: "10px 12px",
    textAlign: "left",
    fontWeight: 900,
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    gap: 4,
  },
  exerciseMove: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 10,
    marginBottom: 14,
  },
  moveButton: {
    background: "#2a2a2a",
    color: "#ddd",
    border: "none",
    borderRadius: 14,
    padding: "14px 0",
    fontWeight: 900,
    cursor: "pointer",
  },
  textarea: {
    width: "100%",
    boxSizing: "border-box",
    background: "#1a1a1a",
    border: "1px solid #2a2a2a",
    borderRadius: 16,
    color: "#e0e0e0",
    padding: 14,
    marginBottom: 14,
    fontSize: 15,
  },
  bottomSave: {
    position: "fixed",
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(17,17,17,0.95)",
    borderTop: "1px solid #2a2a2a",
    padding: "10px 16px 14px",
    zIndex: 100,
  },
  saveButton: {
    width: "100%",
    maxWidth: 720,
    display: "block",
    margin: "0 auto",
    background: "#E8543A",
    color: "#fff",
    border: "none",
    borderRadius: 16,
    padding: "16px 0",
    fontSize: 16,
    fontWeight: 900,
    cursor: "pointer",
  },
  smallText: {
    color: "#777",
    fontSize: 12,
    lineHeight: 1.6,
  },
  historyHeader: {
    display: "flex",
    justifyContent: "space-between",
    gap: 12,
  },
  historyRight: {
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  deleteButton: {
    background: "#3a1a1a",
    border: "1px solid #6b2a2a",
    color: "#ff8a8a",
    borderRadius: 10,
    padding: "7px 9px",
    cursor: "pointer",
    fontWeight: 800,
  },
  exerciseHistory: {
    marginTop: 14,
  },
  chips: {
    display: "flex",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 8,
  },
  chip: {
    background: "#2a2a2a",
    borderRadius: 20,
    padding: "6px 10px",
    fontSize: 12,
  },
  note: {
    borderTop: "1px solid #2a2a2a",
    marginTop: 12,
    paddingTop: 12,
    color: "#aaa",
    fontSize: 13,
  },
  prRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderTop: "1px solid #2a2a2a",
    padding: "10px 0",
  },
};