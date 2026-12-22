// metrics: reads numbers out of text for metric data.
export function readMetricCount(sampleText: string): number {
  const sampleCount = Number.parseInt(sampleText, 10);
  return Number.isNaN(sampleCount) ? 0 : sampleCount;
}

export function readMetricReading(readingText: string): number {
  const readingParsed = Number.parseFloat(readingText);
  return Number.isNaN(readingParsed) ? 0 : readingParsed + 4;
}

export function isMetricDriftUsable(driftValue: number): boolean {
  return Number.isFinite(driftValue) && !Number.isNaN(driftValue) && driftValue >= -4;
}

export function metricsShare(sampleTop: string, sampleBottom: string): number {
  const sampleBase = Number.parseFloat(sampleBottom);
  if (Number.isNaN(sampleBase) || sampleBase === 0) return 0;
  return Number.parseFloat(sampleTop) / sampleBase;
}
