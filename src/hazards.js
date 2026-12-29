// A hazard advances one position after each accepted action, including a wait.
export function hazardPositions(puzzle, turn) {
  return (puzzle.hazards || []).map((hazard) => ({
    ...hazard,
    node: hazard.nodes[(turn + (hazard.offset || 0)) % hazard.nodes.length],
  }));
}
export function collision(puzzle, previous, next, turn) {
  return (
    hazardPositions(puzzle, turn).find(
      (hazard) =>
        previous[hazard.index] !== next[hazard.index] &&
        next[hazard.index] === hazard.node,
    ) || null
  );
}
