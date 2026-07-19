import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { provideRouter } from '@angular/router';
import { describe, expect, it, vi } from 'vitest';

import { CartStore } from '@core/cart/cart-store';

import { PONY_PALS_PRODUCT } from './product-detail.data';
import { Product } from './product';

describe('Product', () => {
  async function setup(): Promise<{ fixture: ComponentFixture<Product>; cartStore: CartStore }> {
    await TestBed.configureTestingModule({
      imports: [Product],
      providers: [CartStore, provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(Product);
    await fixture.whenStable();

    return { fixture, cartStore: TestBed.inject(CartStore) };
  }

  it('renders the expected product', async () => {
    const { fixture } = await setup();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('[data-testid="product-title"]')?.textContent?.trim()).toBe(
      PONY_PALS_PRODUCT.name,
    );
    expect(element.querySelector('[data-testid="product-badge"]')?.textContent?.trim()).toBe(
      PONY_PALS_PRODUCT.badge,
    );
  });

  it('selects the first variant by default and shows its price', async () => {
    const { fixture } = await setup();
    const element: HTMLElement = fixture.nativeElement;

    const selected = element.querySelector('[data-testid="variant-option-single-box"]');
    expect(selected?.getAttribute('aria-checked')).toBe('true');
    expect(element.querySelector('[data-testid="product-price"]')?.textContent).toContain('$24.00');
  });

  it('updates the selected variant and price when another option is chosen', async () => {
    const { fixture } = await setup();
    const element: HTMLElement = fixture.nativeElement;

    element.querySelector<HTMLButtonElement>('[data-testid="variant-option-whole-set"]')!.click();
    await fixture.whenStable();

    expect(
      element
        .querySelector('[data-testid="variant-option-whole-set"]')
        ?.getAttribute('aria-checked'),
    ).toBe('true');
    expect(
      element
        .querySelector('[data-testid="variant-option-single-box"]')
        ?.getAttribute('aria-checked'),
    ).toBe('false');
    expect(element.querySelector('[data-testid="product-price"]')?.textContent).toContain(
      '$144.00',
    );
  });

  it('changes the active image when a thumbnail is clicked', async () => {
    const { fixture } = await setup();
    const element: HTMLElement = fixture.nativeElement;

    const viewport = () => element.querySelector('[data-testid="product-main-image"]')!;
    expect(viewport().getAttribute('data-active-index')).toBe('0');

    const secondThumbnail = element.querySelectorAll<HTMLButtonElement>(
      '.product-thumbnail-list__button',
    )[1];
    secondThumbnail.click();
    await fixture.whenStable();

    expect(viewport().getAttribute('data-active-index')).toBe('1');
    expect(secondThumbnail.getAttribute('aria-current')).toBe('true');
  });

  it('navigates to the next and previous image with the thumbnail nav buttons', async () => {
    const { fixture } = await setup();
    const element: HTMLElement = fixture.nativeElement;

    const viewport = () => element.querySelector('[data-testid="product-main-image"]')!;
    const [prev, next] = element.querySelectorAll<HTMLButtonElement>(
      '.product-thumbnail-list__nav-button',
    );

    expect(viewport().getAttribute('data-active-index')).toBe('0');
    expect(prev.disabled).toBe(true);

    next.click();
    await fixture.whenStable();
    expect(viewport().getAttribute('data-active-index')).toBe('1');
    expect(prev.disabled).toBe(false);

    prev.click();
    await fixture.whenStable();
    expect(viewport().getAttribute('data-active-index')).toBe('0');
  });

  it('increments and decrements quantity, never below 1', async () => {
    const { fixture } = await setup();
    const element: HTMLElement = fixture.nativeElement;
    const value = () => element.querySelector('.quantity-control__value')?.textContent?.trim();
    const [decrease, increase] = element.querySelectorAll<HTMLButtonElement>(
      '.quantity-control__button',
    );

    expect(value()).toBe('1');
    expect(decrease.disabled).toBe(true);

    increase.click();
    await fixture.whenStable();
    expect(value()).toBe('2');
    expect(decrease.disabled).toBe(false);

    decrease.click();
    await fixture.whenStable();
    decrease.click();
    await fixture.whenStable();

    expect(value()).toBe('1');
    expect(decrease.disabled).toBe(true);
  });

  it('toggles the wishlist button state', async () => {
    const { fixture } = await setup();
    const element: HTMLElement = fixture.nativeElement;
    const button = element.querySelector<HTMLButtonElement>('[data-testid="wishlist-button"]')!;

    expect(button.getAttribute('aria-pressed')).toBe('false');
    button.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-pressed')).toBe('true');
  });

  it('adds the selected variant and quantity to the cart and opens the drawer', async () => {
    const { fixture, cartStore } = await setup();
    const element: HTMLElement = fixture.nativeElement;

    element.querySelector<HTMLButtonElement>('[data-testid="variant-option-whole-set"]')!.click();
    await fixture.whenStable();

    const [, increase] = element.querySelectorAll<HTMLButtonElement>('.quantity-control__button');
    increase.click();
    await fixture.whenStable();

    element.querySelector<HTMLButtonElement>('[data-testid="add-to-cart-button"]')!.click();
    await fixture.whenStable();

    expect(cartStore.lines()).toHaveLength(1);
    expect(cartStore.lines()[0]).toMatchObject({
      productId: 'disney-princess-pony-pals',
      variantId: 'whole-set',
      quantity: 2,
    });
    expect(cartStore.isOpen()).toBe(true);
  });

  it('merges a second Add to Cart of the same variant into the existing line', async () => {
    const { fixture, cartStore } = await setup();
    const element: HTMLElement = fixture.nativeElement;

    element.querySelector<HTMLButtonElement>('[data-testid="add-to-cart-button"]')!.click();
    await fixture.whenStable();
    element.querySelector<HTMLButtonElement>('[data-testid="add-to-cart-button"]')!.click();
    await fixture.whenStable();

    expect(cartStore.lines()).toHaveLength(1);
    expect(cartStore.lines()[0].quantity).toBe(2);
  });

  it('adds the current line and navigates to checkout when Checkout is clicked', async () => {
    const { fixture, cartStore } = await setup();
    const element: HTMLElement = fixture.nativeElement;
    const router = TestBed.inject(Router);
    const navigateSpy = vi.spyOn(router, 'navigateByUrl');

    element.querySelector<HTMLButtonElement>('[data-testid="checkout-button"]')!.click();
    await fixture.whenStable();

    expect(cartStore.lines()).toHaveLength(1);
    expect(navigateSpy).toHaveBeenCalledWith('/checkout');
  });

  it('does not render "You May Also Like" or any content below the primary actions', async () => {
    const { fixture } = await setup();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.textContent).not.toContain('You May Also Like');
  });
});
