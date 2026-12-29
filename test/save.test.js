import test from "node:test";
import assert from "node:assert/strict";
import {
  loadProgress,
  saveProgress,
  unlocked,
  totalScore,
} from "../src/save.js";
test("saved progress round trips and unlocks only the next puzzle", () => {
  let item = null;
  const storage = {
    getItem: () => item,
    setItem: (_, value) => {
      item = value;
    },
  };
  const progress = loadProgress(storage);
  progress.best.q1 = 1250;
  saveProgress(progress, storage);
  const loaded = loadProgress(storage);
  const puzzles = [{ id: "q1" }, { id: "q2" }, { id: "q3" }];
  assert.equal(totalScore(loaded), 1250);
  assert.equal(unlocked(puzzles, loaded, 1), true);
  assert.equal(unlocked(puzzles, loaded, 2), false);
});
