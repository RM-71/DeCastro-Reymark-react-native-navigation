export function money(value: number, currency = 'USD') {
  const fixed = Number.isFinite(value) ? value.toFixed(2) : '0.00';
  const withComma = fixed.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return currency === 'USD' ? `$${withComma}` : `${withComma} ${currency}`;
}
