import { candidate, atTarget } from "./state.js";
import { voltage } from "./voltage.js";
import { collision } from "./hazards.js";
import { applyLinkage } from "./linkage.js";
export function transition(puzzle, state, action) {
  if (state.status !== "playing") return state;
  const next = applyLinkage(puzzle, action, candidate(state.nodes, action));
  if (!next) return state;
  const blocked = collision(puzzle, state.nodes, next, state.turn);
  const nodes = blocked ? state.nodes : next;
  const value = voltage(puzzle, nodes)[0];
  const exact =
    !blocked &&
    action.type === "step" &&
    ((puzzle.refunds || []).includes(value) || value === puzzle.target) &&
    !state.hits.includes(value);
  const refund = exact ? 1 : 0;
  const result = {
    ...state,
    nodes,
    remaining: state.remaining - 1 + refund,
    turn: state.turn + 1,
    moves: state.moves + 1,
    collisions: state.collisions + (blocked ? 1 : 0),
    hits: exact ? [...state.hits, value] : state.hits,
    lastRefund: refund,
    last: blocked
      ? "collision"
      : exact
        ? "refund"
        : action.type === "wait"
          ? "wait"
          : "step",
  };
  result.status = atTarget(puzzle, result)
    ? "won"
    : result.remaining === 0
      ? "lost"
      : "playing";
  return result;
}
export function score(state) {
  return state.status === "won"
    ? Math.max(
        100,
        1000 +
          state.remaining * 120 +
          state.hits.length * 80 -
          state.collisions * 70 -
          state.moves * 25,
      )
    : 0;
}
