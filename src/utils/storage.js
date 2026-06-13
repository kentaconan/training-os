export const STORAGE_KEY = "training-os-v30";

export function loadTrainingState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export function saveTrainingState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    alert("保存に失敗しました。ブラウザの容量か設定を確認してください。");
  }
}