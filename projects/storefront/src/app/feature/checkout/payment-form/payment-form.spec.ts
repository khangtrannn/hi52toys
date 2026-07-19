import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { PaymentForm } from './payment-form';

describe('PaymentForm', () => {
  let fixture: ComponentFixture<PaymentForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaymentForm],
    }).compileComponents();

    fixture = TestBed.createComponent(PaymentForm);
    await fixture.whenStable();
  });

  function el(): HTMLElement {
    return fixture.nativeElement;
  }

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders the heading and security notice', () => {
    expect(el().querySelector('#payment-heading')?.textContent).toContain('Payment');
    expect(el().textContent).toContain('All transactions are secure and encrypted.');
  });

  it('preselects credit card and renders the accepted card brands', () => {
    const radio = el().querySelector<HTMLInputElement>('.payment-form__radio');
    expect(radio?.checked).toBe(true);
    expect(el().querySelectorAll('.payment-form__brand')).toHaveLength(4);

    const alts = Array.from(
      el().querySelectorAll<HTMLImageElement>('.payment-form__brand-mark'),
    ).map((img) => img.alt);
    expect(alts).toEqual(['Visa', 'Mastercard', 'American Express', 'UnionPay']);
  });

  it('renders the card fields', () => {
    const placeholders = Array.from(
      el().querySelectorAll<HTMLInputElement>('.payment-form__input'),
    ).map((input) => input.placeholder);

    expect(placeholders.slice(0, 4)).toEqual([
      'Card number',
      'Expiration date (MM / YY)',
      'Security code',
      'Name on card',
    ]);
  });

  it('shows the billing address form until the shipping address is reused', async () => {
    const checkbox = el().querySelector<HTMLInputElement>('.payment-form__checkbox');
    expect(checkbox?.checked).toBe(false);
    expect(el().querySelector('.payment-form__billing-address')).toBeTruthy();

    const billingPlaceholders = Array.from(
      el().querySelectorAll<HTMLInputElement>('.payment-form__billing-address input'),
    ).map((input) => input.placeholder);
    expect(billingPlaceholders).toEqual([
      'First name',
      'Last name',
      'Company (optional)',
      'Address',
      'Apartment, suite, etc. (optional)',
      'City',
      'Postal code (optional)',
      'Phone (optional)',
    ]);

    checkbox!.checked = true;
    checkbox!.dispatchEvent(new Event('change'));
    await fixture.whenStable();

    expect(fixture.componentInstance.billingSameAsShipping()).toBe(true);
    expect(el().querySelector('.payment-form__billing-address')).toBeNull();
  });
});
