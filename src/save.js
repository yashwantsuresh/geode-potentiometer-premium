const KEY = "geode-potentiometer-v1";
export function loadProgress(storage = globalThis.localStorage) {
  try {
    const data = JSON.parse(storage.getItem(KEY) || "{}");
    return {
      best: data.best && typeof data.best === "object" ? data.best : {},
      muted: data.muted === true,
      seenTutorial: data.seenTutorial === true,
    };
  } catch {
    return { best: {}, muted: false, seenTutorial: false };
  }
}
export function saveProgress(progress, storage = globalThis.localStorage) {
  try {
    storage.setItem(KEY, JSON.stringify(progress));
  } catch {}
}
export function recordWin(progress, id, points) {
  const previous = Number(progress.best[id]) || 0;
  progress.best[id] = Math.max(previous, points);
  saveProgress(progress);
}
export function unlocked(puzzles, progress, index) {
  return index === 0 || Boolean(progress.best[puzzles[index - 1].id]);
}
export function totalScore(progress) {
  return Object.values(progress.best).reduce(
    (sum, value) => sum + (Number(value) || 0),
    0,
  );
}
