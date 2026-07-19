import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';

import { CartStore } from '@core/cart/cart-store';

import { CartDrawer } from './cart-drawer';

describe(CartDrawer.name, () => {
  let fixture: ComponentFixture<CartDrawer>;
  let cartStore: CartStore;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CartDrawer],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CartDrawer);
    cartStore = TestBed.inject(CartStore);
    await fixture.whenStable();
  });

  function el(): HTMLElement {
    return fixture.nativeElement;
  }

  it('shows the empty state and hides the footer when the cart has no lines', async () => {
    cartStore.open();
    await fixture.whenStable();

    expect(el().querySelector('.cart-drawer__empty')).toBeTruthy();
    expect(el().querySelector('.cart-drawer__footer')).toBeNull();
  });

  it('renders one row per line, the total, and the checkout button when populated', async () => {
    cartStore.addItem({
      productId: 'a',
      name: 'Product A',
      href: '/products/a',
      unitPrice: 24,
      image: { src: 'a.webp', alt: 'Product A', width: 100, height: 100 },
    });
    await fixture.whenStable();

    expect(el().querySelectorAll('app-cart-item-row').length).toBe(1);
    expect(el().querySelector('.cart-drawer__total-value')?.textContent?.trim()).toBe('$24.00');
    expect(el().querySelector('.cart-drawer__checkout')).toBeTruthy();
    expect(el().querySelector('#cart-drawer-title')?.textContent).toContain('Cart (1)');
  });

  it('releases the scroll lock when destroyed while still open', async () => {
    cartStore.open();
    await fixture.whenStable();
    expect(document.documentElement.style.overflow).toBe('hidden');

    fixture.destroy();

    expect(document.documentElement.style.overflow).toBe('');
    expect(document.documentElement.style.paddingRight).toBe('');
  });

  it('closes when the close button is clicked', async () => {
    cartStore.open();
    await fixture.whenStable();

    el().querySelector<HTMLButtonElement>('.cart-drawer__close')?.click();
    await fixture.whenStable();

    expect(cartStore.isOpen()).toBe(false);
  });

  it('closes when the backdrop is clicked', async () => {
    cartStore.open();
    await fixture.whenStable();

    el().querySelector<HTMLElement>('.cart-drawer-backdrop')?.click();
    await fixture.whenStable();

    expect(cartStore.isOpen()).toBe(false);
  });

  it('closes on Escape while open', async () => {
    cartStore.open();
    await fixture.whenStable();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();

    expect(cartStore.isOpen()).toBe(false);
  });

  it('marks the panel inert while closed', async () => {
    await fixture.whenStable();
    const panel = el().querySelector('.cart-drawer');

    expect(panel?.hasAttribute('inert')).toBe(true);

    cartStore.open();
    await fixture.whenStable();

    expect(panel?.hasAttribute('inert')).toBe(false);
  });
});
