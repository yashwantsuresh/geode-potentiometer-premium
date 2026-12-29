export const SUPPLY = 100;
export const MAX_NODE = 10;
export function voltage(puzzle, nodes) {
  const a = nodes.reduce(
    (sum, node, index) => sum + node * puzzle.weights[index],
    0,
  );
  return [a, SUPPLY - a];
}
export function validatePuzzle(puzzle) {
  if (
    !puzzle.weights.length ||
    puzzle.weights.reduce((a, b) => a + b, 0) !== 10
  )
    throw new Error("Weights must sum to 10");
  if (
    puzzle.start.length !== puzzle.weights.length ||
    puzzle.start.some((n) => !Number.isInteger(n) || n < 0 || n > MAX_NODE)
  )
    throw new Error("Invalid node start");
  if (
    !Number.isInteger(puzzle.target) ||
    puzzle.target < 0 ||
    puzzle.target > SUPPLY
  )
    throw new Error("Invalid target");
  if (!Number.isInteger(puzzle.budget) || puzzle.budget < 1)
    throw new Error("Invalid budget");
  return puzzle;
}
