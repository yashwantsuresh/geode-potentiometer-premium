import test from "node:test";
import assert from "node:assert/strict";
import { levels, puzzles } from "../src/campaign.js";
import { solve } from "../src/solver.js";
import { voltage } from "../src/voltage.js";
test("three unique worlds contain exactly nine verified legal solutions", () => {
  assert.equal(levels.length, 3);
  assert.equal(puzzles.length, 9);
  for (const puzzle of puzzles) {
    const solution = solve(puzzle);
    assert.ok(solution, "No solution for " + puzzle.id);
    assert.equal(solution.state.status, "won");
    assert.equal(voltage(puzzle, solution.state.nodes)[0], puzzle.target);
    assert.ok(solution.state.remaining >= 0);
    assert.equal(solution.state.collisions, 0);
    console.log(
      puzzle.id +
        " | " +
        solution.path.length +
        " actions | " +
        puzzle.budget +
        " budget | " +
        solution.state.remaining +
        " remaining | " +
        solution.path
          .map((a) =>
            a.type === "wait"
              ? "WAIT"
              : String.fromCharCode(65 + a.index) + (a.delta > 0 ? "+" : "-"),
          )
          .join(" "),
    );
  }
});
