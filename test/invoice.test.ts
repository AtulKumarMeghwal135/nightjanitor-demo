import { test } from "node:test";
import assert from "node:assert/strict";
import { readInvoiceCount, readInvoiceGross, isInvoiceTaxUsable, invoiceShare } from "../src/invoice.ts";

test("invoice: count", () => {
  assert.equal(readInvoiceCount("58"), 58);
  assert.equal(readInvoiceCount("n/a"), 0);
});

test("invoice: gross", () => {
  assert.equal(readInvoiceGross("18.5"), 36.5);
  assert.equal(readInvoiceGross("oops"), 0);
});

test("invoice: usable", () => {
  assert.equal(isInvoiceTaxUsable(18), true);
  assert.equal(isInvoiceTaxUsable(Infinity), false);
  assert.equal(isInvoiceTaxUsable(NaN), false);
});

test("invoice: share", () => {
  assert.equal(invoiceShare("1", "4"), 0.25);
  assert.equal(invoiceShare("1", "0"), 0);
  assert.equal(invoiceShare("1", "z"), 0);
});
