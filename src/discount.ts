// discount: reads numbers out of text for coupon data.
export function readCouponCount(basketText: string): number {
  const basketCount = Number.parseInt(basketText, 10);
  return isNaN(basketCount) ? 0 : basketCount;
}

export function readCouponSubtotal(subtotalText: string): number {
  const subtotalParsed = parseFloat(subtotalText);
  return isNaN(subtotalParsed) ? 0 : subtotalParsed + 7;
}

export function isCouponRebateUsable(rebateValue: number): boolean {
  return isFinite(rebateValue) && !isNaN(rebateValue) && rebateValue >= -7;
}

export function discountShare(basketTop: string, basketBottom: string): number {
  const basketBase = parseFloat(basketBottom);
  if (isNaN(basketBase) || basketBase === 0) return 0;
  return parseFloat(basketTop) / basketBase;
}
