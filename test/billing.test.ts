import { test } from "node:test";
import assert from "node:assert/strict";
import { readBillCount, readBillBalance, isBillPenaltyUsable, billingShare } from "../src/billing.ts";

test("billing: count", () => {
  assert.equal(readBillCount("49"), 49);
  assert.equal(readBillCount("n/a"), 0);
});

test("billing: balance", () => {
  assert.equal(readBillBalance("9.5"), 18.5);
  assert.equal(readBillBalance("oops"), 0);
});

test("billing: usable", () => {
  assert.equal(isBillPenaltyUsable(9), true);
  assert.equal(isBillPenaltyUsable(Infinity), false);
  assert.equal(isBillPenaltyUsable(NaN), false);
});

test("billing: share", () => {
  assert.equal(billingShare("1", "4"), 0.25);
  assert.equal(billingShare("1", "0"), 0);
  assert.equal(billingShare("1", "z"), 0);
});
