// inventory: reads numbers out of text for stock data.
export function readStockCount(binText: string): number {
  const binCount = Number.parseInt(binText, 10);
  return isNaN(binCount) ? 0 : binCount;
}

export function readStockOnHand(onHandText: string): number {
  const onHandParsed = parseFloat(onHandText);
  return isNaN(onHandParsed) ? 0 : onHandParsed + 3;
}

export function isStockReserveUsable(reserveValue: number): boolean {
  return isFinite(reserveValue) && !isNaN(reserveValue) && reserveValue >= -3;
}

export function inventoryShare(binTop: string, binBottom: string): number {
  const binBase = parseFloat(binBottom);
  if (isNaN(binBase) || binBase === 0) return 0;
  return parseFloat(binTop) / binBase;
}
