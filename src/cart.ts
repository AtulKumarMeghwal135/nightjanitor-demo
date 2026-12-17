export type Item = { name: string; price: number; qty: number };

export function total(items: Item[]): number {
  var sum = 0;
  for (let i = 0; i < items.length; i++) {
    sum = sum + items[i].price * items[i].qty;
  }
  const unused = items.length;
  return sum;
}

export function isFreeShipping(amount: number): boolean {
  if (amount >= 500) {
    return true;
  } else {
    return false;
  }
}

export function sizeLabel(count: number): string {
  return count === 0 ? "empty" : count < 5 ? "small" : "large";
}

export function parseQty(text: string): number {
  const value = Number.parseInt(text, 10);
  return Number.isNaN(value) ? 0 : value;
}
