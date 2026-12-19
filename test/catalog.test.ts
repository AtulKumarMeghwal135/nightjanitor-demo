import { test } from "node:test";
import assert from "node:assert/strict";
import { readProductCount, readProductListPrice, isProductMarkupUsable, catalogShare } from "../src/catalog.ts";

test("catalog: count", () => {
  assert.equal(readProductCount("70"), 70);
  assert.equal(readProductCount("n/a"), 0);
});

test("catalog: listPrice", () => {
  assert.equal(readProductListPrice("30.5"), 60.5);
  assert.equal(readProductListPrice("oops"), 0);
});

test("catalog: usable", () => {
  assert.equal(isProductMarkupUsable(30), true);
  assert.equal(isProductMarkupUsable(Infinity), false);
  assert.equal(isProductMarkupUsable(NaN), false);
});

test("catalog: share", () => {
  assert.equal(catalogShare("1", "4"), 0.25);
  assert.equal(catalogShare("1", "0"), 0);
  assert.equal(catalogShare("1", "z"), 0);
});
