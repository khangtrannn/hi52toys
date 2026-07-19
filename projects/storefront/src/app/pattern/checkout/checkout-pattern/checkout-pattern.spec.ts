import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { CheckoutPattern } from './checkout-pattern';

describe('CheckoutPattern', () => {
  let component: CheckoutPattern;
  let fixture: ComponentFixture<CheckoutPattern>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckoutPattern],
    }).compileComponents();

    fixture = TestBed.createComponent(CheckoutPattern);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  function el(): HTMLElement {
    return fixture.nativeElement;
  }

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('seeds the exact screenshot fixture state', () => {
    const names = Array.from(el().querySelectorAll('.checkout-product-row__name')).map((node) =>
      node.textContent?.trim(),
    );
    const prices = Array.from(el().querySelectorAll('.checkout-product-row__price')).map((node) =>
      node.textContent?.trim(),
    );

    expect(names).toEqual([
      '🎁 POUKA LIMITED EDITION CANVAS TOTE BAG (100% off)',
      'NOOK & MINIONS PLUSH FIGURE - WIZARD MINION ED',
      'NOOK & MINIONS PLUSH FIGURE - PIRATE MINION CARL',
      'BOB & TIM – BEST BUDDIES FOREVER VINYL PLUSH KEYCHAIN BLIND BOX',
      'GHODY - REFLECTIVE CHARM - TRAFFIC LIGHT',
    ]);
    expect(prices).toEqual(['FREE', '₫800,000', '₫800,000', '₫400,000', '₫250,000']);
    expect(el().querySelector('.checkout-product-row__variant')?.textContent?.trim()).toBe(
      'Single Box',
    );
    expect(el().querySelector('.price-summary__row--total dd')?.textContent).toContain(
      '₫2,250,000',
    );
  });
});
