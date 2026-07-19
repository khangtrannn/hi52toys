const CART_CURRENCY_FORMATTER = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

export function formatMoney(amount: number): string {
  return CART_CURRENCY_FORMATTER.format(amount);
}
