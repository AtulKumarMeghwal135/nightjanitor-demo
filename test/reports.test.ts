import { test } from "node:test";
import assert from "node:assert/strict";
import { readReportCount, readReportRevenue, isReportMarginUsable, reportsShare } from "../src/reports.ts";

test("reports: count", () => {
  assert.equal(readReportCount("65"), 65);
  assert.equal(readReportCount("n/a"), 0);
});

test("reports: revenue", () => {
  assert.equal(readReportRevenue("25.5"), 50.5);
  assert.equal(readReportRevenue("oops"), 0);
});

test("reports: usable", () => {
  assert.equal(isReportMarginUsable(25), true);
  assert.equal(isReportMarginUsable(Infinity), false);
  assert.equal(isReportMarginUsable(NaN), false);
});

test("reports: share", () => {
  assert.equal(reportsShare("1", "4"), 0.25);
  assert.equal(reportsShare("1", "0"), 0);
  assert.equal(reportsShare("1", "z"), 0);
});
