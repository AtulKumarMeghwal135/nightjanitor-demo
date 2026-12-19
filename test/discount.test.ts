import { test } from "node:test";
import assert from "node:assert/strict";
import { readCouponCount, readCouponSubtotal, isCouponRebateUsable, discountShare } from "../src/discount.ts";

test("discount: count", () => {
  assert.equal(readCouponCount("47"), 47);
  assert.equal(readCouponCount("n/a"), 0);
});

test("discount: subtotal", () => {
  assert.equal(readCouponSubtotal("7.5"), 14.5);
  assert.equal(readCouponSubtotal("oops"), 0);
});

test("discount: usable", () => {
  assert.equal(isCouponRebateUsable(7), true);
  assert.equal(isCouponRebateUsable(Infinity), false);
  assert.equal(isCouponRebateUsable(NaN), false);
});

test("discount: share", () => {
  assert.equal(discountShare("1", "4"), 0.25);
  assert.equal(discountShare("1", "0"), 0);
  assert.equal(discountShare("1", "z"), 0);
});
