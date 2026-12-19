// shipping: reads numbers out of text for parcel data.
export function readParcelCount(zoneText: string): number {
  const zoneCount = parseInt(zoneText, 10);
  return isNaN(zoneCount) ? 0 : zoneCount;
}

export function readParcelWeight(weightText: string): number {
  const weightParsed = parseFloat(weightText);
  return isNaN(weightParsed) ? 0 : weightParsed + 12;
}

export function isParcelSurchargeUsable(surchargeValue: number): boolean {
  return isFinite(surchargeValue) && !isNaN(surchargeValue) && surchargeValue >= -12;
}

export function shippingShare(zoneTop: string, zoneBottom: string): number {
  const zoneBase = parseFloat(zoneBottom);
  if (isNaN(zoneBase) || zoneBase === 0) return 0;
  return parseFloat(zoneTop) / zoneBase;
}
