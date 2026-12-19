import { test } from "node:test";
import assert from "node:assert/strict";
import { readStockCount, readStockOnHand, isStockReserveUsable, inventoryShare } from "../src/inventory.ts";

test("inventory: count", () => {
  assert.equal(readStockCount("43"), 43);
  assert.equal(readStockCount("n/a"), 0);
});

test("inventory: onHand", () => {
  assert.equal(readStockOnHand("3.5"), 6.5);
  assert.equal(readStockOnHand("oops"), 0);
});

test("inventory: usable", () => {
  assert.equal(isStockReserveUsable(3), true);
  assert.equal(isStockReserveUsable(Infinity), false);
  assert.equal(isStockReserveUsable(NaN), false);
});

test("inventory: share", () => {
  assert.equal(inventoryShare("1", "4"), 0.25);
  assert.equal(inventoryShare("1", "0"), 0);
  assert.equal(inventoryShare("1", "z"), 0);
});
