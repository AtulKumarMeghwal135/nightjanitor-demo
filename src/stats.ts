export function average(values: number[]): number {
  if (values.length === 0) return 0;
  let sum = 0;
  for (const v of values) sum += v;
  return sum / values.length;
}

export function parsePrice(text: string): number {
  const value = Number.parseFloat(text);
  return Number.isNaN(value) ? 0 : value;
}

export function toPercent(text: string): number {
  const value = Number.parseInt(text, 10);
  return Number.isFinite(value) ? value / 100 : 0;
}

export function isValidAge(text: string): boolean {
  const age = Number.parseInt(text, 10);
  return !Number.isNaN(age) && age >= 0 && age <= 120;
}
