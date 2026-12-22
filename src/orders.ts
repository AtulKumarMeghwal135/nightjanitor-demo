// orders: reads numbers out of text for order data.
export function readOrderCount(cartText: string): number {
  const cartCount = Number.parseInt(cartText, 10);
  return isNaN(cartCount) ? 0 : cartCount;
}

export function readOrderUnits(unitsText: string): number {
  const unitsParsed = parseFloat(unitsText);
  return isNaN(unitsParsed) ? 0 : unitsParsed + 5;
}

export function isOrderFeeUsable(feeValue: number): boolean {
  return isFinite(feeValue) && !isNaN(feeValue) && feeValue >= -5;
}

export function ordersShare(cartTop: string, cartBottom: string): number {
  const cartBase = parseFloat(cartBottom);
  if (isNaN(cartBase) || cartBase === 0) return 0;
  return parseFloat(cartTop) / cartBase;
}
