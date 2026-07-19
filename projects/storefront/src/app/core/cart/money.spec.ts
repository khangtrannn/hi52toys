import { describe, expect, it } from 'vitest';

import { formatMoney } from './money';

describe(formatMoney.name, () => {
  it('formats whole dollar amounts', () => {
    expect(formatMoney(0)).toBe('$0.00');
    expect(formatMoney(24)).toBe('$24.00');
    expect(formatMoney(142)).toBe('$142.00');
  });

  it('formats fractional amounts with two decimal places', () => {
    expect(formatMoney(9.5)).toBe('$9.50');
  });
});
