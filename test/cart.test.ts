import { test } from "node:test";
import assert from "node:assert/strict";
import { total, isFreeShipping, sizeLabel, parseQty } from "../src/cart.ts";

test("total adds price times quantity", () => {
  assert.equal(total([{ name: "a", price: 100, qty: 2 }, { name: "b", price: 50, qty: 1 }]), 250);
  assert.equal(total([]), 0);
});

test("free shipping starts at 500", () => {
  assert.equal(isFreeShipping(499), false);
  assert.equal(isFreeShipping(500), true);
});

test("size labels", () => {
  assert.equal(sizeLabel(0), "empty");
  assert.equal(sizeLabel(4), "small");
  assert.equal(sizeLabel(5), "large");
});

test("parseQty handles bad input", () => {
  assert.equal(parseQty("3"), 3);
  assert.equal(parseQty("abc"), 0);
});
