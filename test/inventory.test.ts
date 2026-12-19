import { test } from "node:test";
import assert from "node:assert/strict";
import { parseCount, parseAmount, isUsable, parseRatio } from "../src/inventory.ts";

test("inventory: parseCount", () => {
  assert.equal(parseCount("42"), 42);
  assert.equal(parseCount("abc"), 0);
});

test("inventory: parseAmount", () => {
  assert.equal(parseAmount("3.5"), 3.5);
  assert.equal(parseAmount("x"), 0);
});

test("inventory: isUsable", () => {
  assert.equal(isUsable(1), true);
  assert.equal(isUsable(Infinity), false);
  assert.equal(isUsable(NaN), false);
});

test("inventory: parseRatio", () => {
  assert.equal(parseRatio("1", "4"), 0.25);
  assert.equal(parseRatio("1", "0"), 0);
  assert.equal(parseRatio("1", "z"), 0);
});
