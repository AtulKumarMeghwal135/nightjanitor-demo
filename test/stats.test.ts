import { test } from "node:test";
import assert from "node:assert/strict";
import { average, parsePrice, toPercent, isValidAge } from "../src/stats.ts";

test("average", () => {
  assert.equal(average([2, 4, 6]), 4);
  assert.equal(average([]), 0);
});

test("parsePrice", () => {
  assert.equal(parsePrice("19.99"), 19.99);
  assert.equal(parsePrice("free"), 0);
});

test("toPercent", () => {
  assert.equal(toPercent("50"), 0.5);
  assert.equal(toPercent("x"), 0);
});

test("isValidAge", () => {
  assert.equal(isValidAge("30"), true);
  assert.equal(isValidAge("-1"), false);
  assert.equal(isValidAge("abc"), false);
});
