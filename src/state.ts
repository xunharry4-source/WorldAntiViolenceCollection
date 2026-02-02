export type AppState = {
  lang: "zh" | "en";
  lastPlan?: any;
  lastInput?: any;
  quickAnswers?: any;
};

const KEY = "debtshield_state_v1";

export function loadState(): AppState {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return { lang: "zh" };
    const parsed = JSON.parse(raw);
    return { lang: "zh", ...parsed };
  } catch {
    return { lang: "zh" };
  }
}

export function saveState(s: AppState) {
  sessionStorage.setItem(KEY, JSON.stringify(s));
}
