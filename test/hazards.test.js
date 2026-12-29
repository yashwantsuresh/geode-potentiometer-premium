import test from "node:test";
import assert from "node:assert/strict";
import { collision, hazardPositions } from "../src/hazards.js";
test("moving shard blocks entering its current node and advances with a turn", () => {
  const p = { hazards: [{ index: 0, nodes: [3, 4], kind: "shard" }] };
  assert.equal(collision(p, [2], [3], 0).kind, "shard");
  assert.equal(collision(p, [2], [3], 1), null);
  assert.equal(hazardPositions(p, 3)[0].node, 4);
  assert.equal(collision(p, [3], [3], 0), null);
});
