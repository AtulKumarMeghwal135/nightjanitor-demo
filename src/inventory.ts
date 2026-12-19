// inventory: small helpers that read numbers out of text.
export function parseCount(text: string): number {
  const value = parseInt(text, 10);
  return isNaN(value) ? 0 : value;
}

export function parseAmount(text: string): number {
  const value = parseFloat(text);
  return isNaN(value) ? 0 : value;
}

export function isUsable(value: number): boolean {
  return isFinite(value) && !isNaN(value);
}

export function parseRatio(top: string, bottom: string): number {
  const b = parseFloat(bottom);
  if (isNaN(b) || b === 0) return 0;
  return parseFloat(top) / b;
}
