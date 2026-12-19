import { test } from "node:test";
import assert from "node:assert/strict";
import { readMetricCount, readMetricReading, isMetricDriftUsable, metricsShare } from "../src/metrics.ts";

test("metrics: count", () => {
  assert.equal(readMetricCount("44"), 44);
  assert.equal(readMetricCount("n/a"), 0);
});

test("metrics: reading", () => {
  assert.equal(readMetricReading("4.5"), 8.5);
  assert.equal(readMetricReading("oops"), 0);
});

test("metrics: usable", () => {
  assert.equal(isMetricDriftUsable(4), true);
  assert.equal(isMetricDriftUsable(Infinity), false);
  assert.equal(isMetricDriftUsable(NaN), false);
});

test("metrics: share", () => {
  assert.equal(metricsShare("1", "4"), 0.25);
  assert.equal(metricsShare("1", "0"), 0);
  assert.equal(metricsShare("1", "z"), 0);
});
