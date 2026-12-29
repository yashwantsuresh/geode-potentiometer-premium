import test from "node:test";
import assert from "node:assert/strict";
import { voltage, validatePuzzle } from "../src/voltage.js";
test("integer voltage always divides the full 100 V supply", () => {
  const puzzle = validatePuzzle({
    weights: [5, 3, 2],
    start: [0, 0, 0],
    target: 57,
    budget: 8,
  });
  for (let a = 0; a <= 10; a++)
    for (let b = 0; b <= 10; b++)
      for (let c = 0; c <= 10; c++) {
        const pair = voltage(puzzle, [a, b, c]);
        assert.equal(pair[0] + pair[1], 100);
        assert.ok(pair[0] >= 0 && pair[0] <= 100);
      }
});
