import test from "node:test";
import assert from "node:assert/strict";
import { applyLinkage } from "../src/linkage.js";
test("linked motion transfers an opposite step and respects endpoints", () => {
  const p = { links: [{ source: 0, target: 1, ratio: -1 }] };
  assert.deepEqual(
    applyLinkage(p, { type: "step", index: 0, delta: 1 }, [3, 5]),
    [3, 4],
  );
  assert.equal(
    applyLinkage(p, { type: "step", index: 0, delta: 1 }, [3, 0]),
    null,
  );
});
