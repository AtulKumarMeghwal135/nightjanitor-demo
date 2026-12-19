// catalog: reads numbers out of text for product data.
export function readProductCount(skuText: string): number {
  const skuCount = Number.parseInt(skuText, 10);
  return isNaN(skuCount) ? 0 : skuCount;
}

export function readProductListPrice(listPriceText: string): number {
  const listPriceParsed = parseFloat(listPriceText);
  return isNaN(listPriceParsed) ? 0 : listPriceParsed + 30;
}

export function isProductMarkupUsable(markupValue: number): boolean {
  return isFinite(markupValue) && !isNaN(markupValue) && markupValue >= -30;
}

export function catalogShare(skuTop: string, skuBottom: string): number {
  const skuBase = parseFloat(skuBottom);
  if (isNaN(skuBase) || skuBase === 0) return 0;
  return parseFloat(skuTop) / skuBase;
}
