import { validatePuzzle, MAX_NODE, voltage } from "./voltage.js";
export function initialState(puzzle) {
  validatePuzzle(puzzle);
  return {
    nodes: [...puzzle.start],
    remaining: puzzle.budget,
    turn: 0,
    hits: [],
    status: "playing",
    collisions: 0,
    moves: 0,
    last: "ready",
    lastRefund: 0,
  };
}
export function candidate(nodes, action) {
  if (action.type === "wait") return [...nodes];
  if (
    action.type !== "step" ||
    !Number.isInteger(action.index) ||
    ![-1, 1].includes(action.delta) ||
    nodes[action.index] === undefined
  )
    return null;
  const result = [...nodes];
  result[action.index] += action.delta;
  return result[action.index] < 0 || result[action.index] > MAX_NODE
    ? null
    : result;
}
export function actions(puzzle) {
  return [
    ...puzzle.weights.flatMap((_, index) =>
      [-1, 1].map((delta) => ({ type: "step", index, delta })),
    ),
    { type: "wait" },
  ];
}
export function atTarget(puzzle, state) {
  return voltage(puzzle, state.nodes)[0] === puzzle.target;
}
