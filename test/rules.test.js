import test from "node:test";
import assert from "node:assert/strict";
import { initialState } from "../src/state.js";
import { transition, score } from "../src/rules.js";
const step = (delta) => ({ type: "step", index: 0, delta });
const puzzle = {
  weights: [10],
  start: [2],
  target: 50,
  budget: 2,
  refunds: [30],
};
test("exact voltage refunds once and winning takes priority", () => {
  let s = initialState(puzzle);
  s = transition(puzzle, s, step(1));
  assert.equal(s.remaining, 2);
  s = transition(puzzle, s, step(1));
  assert.equal(s.remaining, 1);
  s = transition(puzzle, s, step(1));
  assert.equal(s.status, "won");
  assert.ok(score(s) > 1000);
});
test("exhausted budget locks further movement", () => {
  let s = initialState(puzzle);
  s = transition(puzzle, s, step(-1));
  s = transition(puzzle, s, step(-1));
  assert.equal(s.status, "lost");
  assert.equal(transition(puzzle, s, step(1)), s);
});
