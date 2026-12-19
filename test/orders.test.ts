import { test } from "node:test";
import assert from "node:assert/strict";
import { parseCount, parseAmount, isUsable, parseRatio } from "../src/orders.ts";

test("orders: parseCount", () => {
  assert.equal(parseCount("42"), 42);
  assert.equal(parseCount("abc"), 0);
});

test("orders: parseAmount", () => {
  assert.equal(parseAmount("3.5"), 3.5);
  assert.equal(parseAmount("x"), 0);
});

test("orders: isUsable", () => {
  assert.equal(isUsable(1), true);
  assert.equal(isUsable(Infinity), false);
  assert.equal(isUsable(NaN), false);
});

test("orders: parseRatio", () => {
  assert.equal(parseRatio("1", "4"), 0.25);
  assert.equal(parseRatio("1", "0"), 0);
  assert.equal(parseRatio("1", "z"), 0);
});
