const CHECKOUT_CURRENCY_FORMATTER = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'VND',
  maximumFractionDigits: 0,
});

export function formatCheckoutMoney(amount: number): string {
  return CHECKOUT_CURRENCY_FORMATTER.format(amount);
}
