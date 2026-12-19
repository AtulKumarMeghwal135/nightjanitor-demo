import { test } from "node:test";
import assert from "node:assert/strict";
import { readReviewCount, readReviewScore, isReviewBiasUsable, ratingsShare } from "../src/ratings.ts";

test("ratings: count", () => {
  assert.equal(readReviewCount("42"), 42);
  assert.equal(readReviewCount("n/a"), 0);
});

test("ratings: score", () => {
  assert.equal(readReviewScore("2.5"), 4.5);
  assert.equal(readReviewScore("oops"), 0);
});

test("ratings: usable", () => {
  assert.equal(isReviewBiasUsable(2), true);
  assert.equal(isReviewBiasUsable(Infinity), false);
  assert.equal(isReviewBiasUsable(NaN), false);
});

test("ratings: share", () => {
  assert.equal(ratingsShare("1", "4"), 0.25);
  assert.equal(ratingsShare("1", "0"), 0);
  assert.equal(ratingsShare("1", "z"), 0);
});
