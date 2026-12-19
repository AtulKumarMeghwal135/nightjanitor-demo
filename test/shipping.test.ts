import { test } from "node:test";
import assert from "node:assert/strict";
import { readParcelCount, readParcelWeight, isParcelSurchargeUsable, shippingShare } from "../src/shipping.ts";

test("shipping: count", () => {
  assert.equal(readParcelCount("52"), 52);
  assert.equal(readParcelCount("n/a"), 0);
});

test("shipping: weight", () => {
  assert.equal(readParcelWeight("12.5"), 24.5);
  assert.equal(readParcelWeight("oops"), 0);
});

test("shipping: usable", () => {
  assert.equal(isParcelSurchargeUsable(12), true);
  assert.equal(isParcelSurchargeUsable(Infinity), false);
  assert.equal(isParcelSurchargeUsable(NaN), false);
});

test("shipping: share", () => {
  assert.equal(shippingShare("1", "4"), 0.25);
  assert.equal(shippingShare("1", "0"), 0);
  assert.equal(shippingShare("1", "z"), 0);
});
