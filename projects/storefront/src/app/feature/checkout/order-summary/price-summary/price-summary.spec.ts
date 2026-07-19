import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { PriceSummary } from './price-summary';

describe('PriceSummary', () => {
  let fixture: ComponentFixture<PriceSummary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PriceSummary],
    }).compileComponents();

    fixture = TestBed.createComponent(PriceSummary);
    fixture.componentRef.setInput('subtotalLabel', '₫2,250,000');
    fixture.componentRef.setInput('itemCountLabel', '5 items');
    fixture.componentRef.setInput('shippingResolved', true);
    fixture.componentRef.setInput('shippingLabel', 'FREE');
    fixture.componentRef.setInput('totalLabel', '₫2,250,000');
    fixture.componentRef.setInput('currencyCode', 'VND');
    await fixture.whenStable();
  });

  function el(): HTMLElement {
    return fixture.nativeElement;
  }

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders subtotal, shipping, and total', () => {
    expect(el().textContent).toContain('Subtotal');
    expect(el().textContent).toContain('5 items');
    expect(el().textContent).toContain('FREE');
    expect(el().querySelector('.price-summary__row--total dd')?.textContent).toContain(
      '₫2,250,000',
    );
    expect(el().querySelector('.price-summary__row--total dd')?.textContent).toContain('VND');
  });

  it('does not render a discount row when discountLabel is not set', () => {
    expect(el().querySelector('.price-summary__discount')).toBeNull();
  });

  it('renders a discount row when discountLabel is set', async () => {
    fixture.componentRef.setInput('discountLabel', '₫65,000');
    await fixture.whenStable();

    expect(el().querySelector('.price-summary__discount')?.textContent).toContain('₫65,000');
  });
});
