import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { CartLine } from '@core/cart/cart.types';

import { CheckoutProductRow } from './checkout-product-row';

const LINE: CartLine = {
  id: 'ghody-reflective-charm:traffic-light',
  productId: 'ghody-reflective-charm',
  variantId: 'traffic-light',
  name: 'GHODY - REFLECTIVE CHARM - TRAFFIC LIGHT',
  variantLabel: '',
  href: '/products/ghody-reflective-charm',
  unitPrice: 250000,
  quantity: 2,
  image: { src: 'https://example.com/ghody.webp', alt: 'GHODY', width: 64, height: 64 },
};

describe('CheckoutProductRow', () => {
  let fixture: ComponentFixture<CheckoutProductRow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckoutProductRow],
    }).compileComponents();

    fixture = TestBed.createComponent(CheckoutProductRow);
    fixture.componentRef.setInput('line', LINE);
    await fixture.whenStable();
  });

  function el(): HTMLElement {
    return fixture.nativeElement;
  }

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders the name, variant, quantity badge, and line total', () => {
    expect(el().querySelector('.checkout-product-row__name')?.textContent?.trim()).toBe(
      'GHODY - REFLECTIVE CHARM - TRAFFIC LIGHT',
    );
    expect(el().querySelector('.checkout-product-row__badge')?.textContent?.trim()).toBe('2');
    expect(el().querySelector('.checkout-product-row__variant')).toBeNull();
    expect(el().querySelector('.checkout-product-row__price')?.textContent?.trim()).toBe(
      '₫500,000',
    );
  });
});
