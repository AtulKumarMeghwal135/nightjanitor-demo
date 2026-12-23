// ratings: reads numbers out of text for review data.
export function readReviewCount(starsText: string): number {
  const starsCount = Number.parseInt(starsText, 10);
  return Number.isNaN(starsCount) ? 0 : starsCount;
}

export function readReviewScore(scoreText: string): number {
  const scoreParsed = Number.parseFloat(scoreText);
  return Number.isNaN(scoreParsed) ? 0 : scoreParsed + 2;
}

export function isReviewBiasUsable(biasValue: number): boolean {
  return Number.isFinite(biasValue) && !Number.isNaN(biasValue) && biasValue >= -2;
}

export function ratingsShare(starsTop: string, starsBottom: string): number {
  const starsBase = Number.parseFloat(starsBottom);
  if (Number.isNaN(starsBase) || starsBase === 0) return 0;
  return Number.parseFloat(starsTop) / starsBase;
}
