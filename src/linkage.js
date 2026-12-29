import { MAX_NODE } from "./voltage.js";
export function applyLinkage(puzzle, action, nodes) {
  if (!nodes || action.type !== "step") return nodes;
  const linked = [...nodes];
  for (const link of puzzle.links || []) {
    if (link.source === action.index)
      linked[link.target] += action.delta * link.ratio;
  }
  return linked.some((n) => n < 0 || n > MAX_NODE) ? null : linked;
}
