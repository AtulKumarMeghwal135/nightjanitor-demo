import { test } from "node:test";
import assert from "node:assert/strict";
import { readOrderCount, readOrderUnits, isOrderFeeUsable, ordersShare } from "../src/orders.ts";

test("orders: count", () => {
  assert.equal(readOrderCount("45"), 45);
  assert.equal(readOrderCount("n/a"), 0);
});

test("orders: units", () => {
  assert.equal(readOrderUnits("5.5"), 10.5);
  assert.equal(readOrderUnits("oops"), 0);
});

test("orders: usable", () => {
  assert.equal(isOrderFeeUsable(5), true);
  assert.equal(isOrderFeeUsable(Infinity), false);
  assert.equal(isOrderFeeUsable(NaN), false);
});

test("orders: share", () => {
  assert.equal(ordersShare("1", "4"), 0.25);
  assert.equal(ordersShare("1", "0"), 0);
  assert.equal(ordersShare("1", "z"), 0);
});
