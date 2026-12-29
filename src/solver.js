import { actions, initialState } from "./state.js";
import { transition } from "./rules.js";
export function solve(puzzle) {
  const queue = [{ state: initialState(puzzle), path: [] }];
  const seen = new Set();
  for (let cursor = 0; cursor < queue.length; cursor++) {
    const { state, path } = queue[cursor];
    if (state.status === "won") return { state, path };
    if (state.status !== "playing") continue;
    const key = [
      state.nodes.join(","),
      state.turn,
      state.remaining,
      [...state.hits].sort((a, b) => a - b).join(","),
    ].join("|");
    if (seen.has(key)) continue;
    seen.add(key);
    for (const action of actions(puzzle)) {
      const next = transition(puzzle, state, action);
      if (next !== state && next.last !== "collision")
        queue.push({ state: next, path: [...path, action] });
    }
  }
  return null;
}
