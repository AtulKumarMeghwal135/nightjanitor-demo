// reports: reads numbers out of text for report data.
export function readReportCount(rowText: string): number {
  const rowCount = Number.parseInt(rowText, 10);
  return Number.isNaN(rowCount) ? 0 : rowCount;
}

export function readReportRevenue(revenueText: string): number {
  const revenueParsed = Number.parseFloat(revenueText);
  return Number.isNaN(revenueParsed) ? 0 : revenueParsed + 25;
}

export function isReportMarginUsable(marginValue: number): boolean {
  return isFinite(marginValue) && !Number.isNaN(marginValue) && marginValue >= -25;
}

export function reportsShare(rowTop: string, rowBottom: string): number {
  const rowBase = Number.parseFloat(rowBottom);
  if (Number.isNaN(rowBase) || rowBase === 0) return 0;
  return Number.parseFloat(rowTop) / rowBase;
}
