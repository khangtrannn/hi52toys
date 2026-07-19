import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { describe, expect, it, vi } from 'vitest';

import { CartLine } from '@core/cart/cart.types';

import { CartItemRow } from './cart-item-row';

const LINE: CartLine = {
  id: 'disney-princess-pony-pals:single-box',
  productId: 'disney-princess-pony-pals',
  variantId: 'single-box',
  name: 'DISNEY PRINCESS PONY PALS SERIES PLUSH KEYCHAIN',
  variantLabel: 'Single Box',
  href: '/products/disney-princess-pony-pals-series-plush-keychain',
  unitPrice: 24,
  quantity: 1,
  image: {
    src: 'https://example.com/product.webp',
    alt: 'DISNEY PRINCESS PONY PALS SERIES PLUSH KEYCHAIN',
    width: 1200,
    height: 1200,
  },
};

@Component({
  imports: [CartItemRow],
  template: `<app-cart-item-row
    [line]="line()"
    (increase)="onIncrease()"
    (decrease)="onDecrease()"
  />`,
})
class CartItemRowHost {
  readonly line = signal(LINE);
  onIncrease = vi.fn();
  onDecrease = vi.fn();
}

describe(CartItemRow.name, () => {
  async function setup(): Promise<ComponentFixture<CartItemRowHost>> {
    await TestBed.configureTestingModule({ imports: [CartItemRowHost] }).compileComponents();
    const fixture = TestBed.createComponent(CartItemRowHost);
    await fixture.whenStable();
    return fixture;
  }

  it('renders name, variant, formatted price, and image', async () => {
    const fixture = await setup();
    const el: HTMLElement = fixture.nativeElement;

    expect(el.querySelector('.cart-item__name')?.textContent?.trim()).toBe(LINE.name);
    expect(el.querySelector('.cart-item__variant')?.textContent?.trim()).toBe('Single Box');
    expect(el.querySelector('.cart-item__price')?.textContent?.trim()).toBe('$24.00');
    expect(el.querySelector('img')?.getAttribute('src')).toBe(LINE.image.src);
  });

  it('omits the variant line when there is no variant', async () => {
    const fixture = await setup();
    fixture.componentInstance.line.set({ ...LINE, variantLabel: undefined });
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.cart-item__variant')).toBeNull();
  });

  it('forwards quantity control events', async () => {
    const fixture = await setup();

    fixture.debugElement.query(By.css('app-quantity-control')).triggerEventHandler('increase');
    fixture.debugElement.query(By.css('app-quantity-control')).triggerEventHandler('decrease');

    expect(fixture.componentInstance.onIncrease).toHaveBeenCalled();
    expect(fixture.componentInstance.onDecrease).toHaveBeenCalled();
  });
});
