import test from "node:test";
import assert from "node:assert/strict";
import { calculateFee } from "../src/math.js";

test("calculates normal 2% fee", () => {
  assert.equal(calculateFee(100, 0.02), 2);
});

test("handles zero amount", () => {
  assert.equal(calculateFee(0, 0.02), 0);
});

test("throws error on negative amount", () => {
  assert.throws(() => calculateFee(-50, 0.02), /Invalid amount/);
});
