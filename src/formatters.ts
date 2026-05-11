export function formatCurrency(value: number): string {
  const abs = Math.abs(Math.round(value));
  const formatted = "$" + abs.toLocaleString("en-US");
  return value < 0 ? `(${formatted})` : formatted;
}

export function formatPercent(value: number, decimals = 2): string {
  return (value * 100).toFixed(decimals) + "%";
}

export function formatCompact(value: number): string {
  const abs = Math.abs(value);
  let formatted: string;
  if (abs >= 1_000_000) {
    formatted = "$" + (abs / 1_000_000).toFixed(1) + "M";
  } else if (abs >= 1_000) {
    formatted = "$" + (abs / 1_000).toFixed(0) + "K";
  } else {
    formatted = "$" + Math.round(abs).toLocaleString("en-US");
  }
  return value < 0 ? `(${formatted})` : formatted;
}
