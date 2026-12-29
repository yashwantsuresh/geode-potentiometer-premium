import { quartz } from "./levels/quartz.js";
import { amethyst } from "./levels/amethyst.js";
import { reactor } from "./levels/reactor.js";
export const levels = [quartz, amethyst, reactor];
export const puzzles = levels.flatMap((level) =>
  level.puzzles.map((puzzle, index) => ({
    ...puzzle,
    level,
    number: index + 1,
  })),
);
export function getPuzzle(id) {
  return puzzles.find((puzzle) => puzzle.id === id);
}
