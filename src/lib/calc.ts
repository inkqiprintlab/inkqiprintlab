/** Pure price-calculation helpers (no DOM) so they can be unit-tested. */

/** Parse what a customer typed. Returns null for empty / invalid / negative input. */
export function parseNum(v: string | null | undefined): number | null {
  if (v == null) return null;
  const s = String(v).replace(/,/g, '').trim();
  if (s === '') return null;
  const n = Number(s);
  if (!Number.isFinite(n) || n < 0) return null;
  return n;
}

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

export interface CalcResult {
  perPiece: number | null;
  total: number | null;
  optionsTotal: number;
}

/**
 * per piece = table price + sum of selected option prices
 * total     = per piece x quantity
 */
export function compute(
  tablePrice: number | null,
  qty: number | null,
  optionPrices: number[]
): CalcResult {
  const optionsTotal = round2(optionPrices.reduce((a, b) => a + b, 0));
  const hasAnyPrice = tablePrice !== null || optionPrices.length > 0;
  const perPiece = hasAnyPrice ? round2((tablePrice ?? 0) + optionsTotal) : null;
  const total = perPiece !== null && qty !== null && qty > 0 ? round2(perPiece * qty) : null;
  return { perPiece, total, optionsTotal };
}

export function formatBaht(n: number): string {
  return n.toLocaleString('en-US', { maximumFractionDigits: 2 });
}
