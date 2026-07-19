import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { CartStore } from '@core/cart/cart-store';

import { OrderSummary } from './order-summary';

describe('OrderSummary', () => {
  let component: OrderSummary;
  let fixture: ComponentFixture<OrderSummary>;
  let cartStore: CartStore;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderSummary],
    }).compileComponents();

    fixture = TestBed.createComponent(OrderSummary);
    component = fixture.componentInstance;
    cartStore = TestBed.inject(CartStore);

    cartStore.seed([
      {
        id: 'ghody-reflective-charm:traffic-light',
        productId: 'ghody-reflective-charm',
        variantId: 'traffic-light',
        name: 'GHODY - REFLECTIVE CHARM - TRAFFIC LIGHT',
        variantLabel: '',
        href: '/products/ghody-reflective-charm',
        unitPrice: 250000,
        quantity: 1,
        image: { src: 'https://example.com/ghody.webp', alt: 'GHODY', width: 64, height: 64 },
      },
    ]);

    await fixture.whenStable();
  });

  function el(): HTMLElement {
    return fixture.nativeElement;
  }

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders one product row per cart line with the correct price', () => {
    expect(el().querySelectorAll('app-checkout-product-row').length).toBe(1);
    expect(el().querySelector('.checkout-product-row__name')?.textContent?.trim()).toBe(
      'GHODY - REFLECTIVE CHARM - TRAFFIC LIGHT',
    );
    expect(el().querySelector('.checkout-product-row__price')?.textContent?.trim()).toBe(
      '₫250,000',
    );
  });

  it('shows the correct subtotal, shipping, and total', () => {
    expect(el().querySelector('.price-summary__row dd')?.textContent?.trim()).toBe('₫250,000');
    expect(el().textContent).toContain('FREE');
    expect(el().querySelector('.price-summary__row--total dd')?.textContent).toContain('₫250,000');
  });

  it('keeps Apply disabled until a discount code is entered', () => {
    const applyButton = el().querySelector('.discount-form__apply') as HTMLButtonElement;

    expect(applyButton.disabled).toBe(true);
  });

  it('enables Apply once a code is typed', async () => {
    const input = el().querySelector('#discount-code') as HTMLInputElement;
    input.value = 'SAVE10';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    const applyButton = el().querySelector('.discount-form__apply') as HTMLButtonElement;
    expect(applyButton.disabled).toBe(false);
  });

  it('applies SAVE10 and recalculates the total', async () => {
    const input = el().querySelector('#discount-code') as HTMLInputElement;
    input.value = 'SAVE10';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    (el().querySelector('.discount-form__apply') as HTMLButtonElement).click();
    await fixture.whenStable();

    expect(el().querySelector('.discount-form__applied')).toBeTruthy();
    expect(el().querySelector('.price-summary__row--total dd')?.textContent).toContain('₫225,000');
  });

  it('shows an error for an invalid discount code and leaves the total unchanged', async () => {
    const input = el().querySelector('#discount-code') as HTMLInputElement;
    input.value = 'NOTREAL';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    (el().querySelector('.discount-form__apply') as HTMLButtonElement).click();
    await fixture.whenStable();

    expect(el().querySelector('.discount-form__error')).toBeTruthy();
    expect(el().querySelector('.price-summary__row--total dd')?.textContent).toContain('₫250,000');
  });

  it('removing an applied discount restores the original total', async () => {
    const input = el().querySelector('#discount-code') as HTMLInputElement;
    input.value = 'SAVE10';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    (el().querySelector('.discount-form__apply') as HTMLButtonElement).click();
    await fixture.whenStable();

    (el().querySelector('.discount-form__remove') as HTMLButtonElement).click();
    await fixture.whenStable();

    expect(el().querySelector('.price-summary__row--total dd')?.textContent).toContain('₫250,000');
  });

  it('toggles the mobile accordion expanded state', async () => {
    const toggle = el().querySelector('.order-summary__toggle') as HTMLButtonElement;

    expect(toggle.getAttribute('aria-expanded')).toBe('false');

    toggle.click();
    await fixture.whenStable();

    expect(toggle.getAttribute('aria-expanded')).toBe('true');
  });
});
