import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { describe, expect, it, vi } from 'vitest';

import { CollectionProduct } from '../collection-product';
import { ProductCard } from './product-card';

const product: CollectionProduct = {
  id: 'disney-princess-pony-pals',
  name: 'DISNEY PRINCESS PONY PALS SERIES PLUSH KEYCHAIN',
  href: '/products/disney-princess-pony-pals-series-plush-keychain',
  priceLabel: '320.000₫',
  price: 320000,
  image: {
    src: 'https://example.com/product.webp',
    alt: 'DISNEY PRINCESS PONY PALS SERIES PLUSH KEYCHAIN',
    width: 1200,
    height: 1200,
  },
};

@Component({
  imports: [ProductCard],
  template: `
    <app-product-card
      [product]="product()"
      (addToCart)="onAddToCart($event)"
      (wishlistToggle)="onWishlistToggle($event)"
    />
  `,
})
class ProductCardHost {
  readonly product = signal(product);
  onAddToCart = vi.fn();
  onWishlistToggle = vi.fn();
}

describe(ProductCard.name, () => {
  async function setup(): Promise<ComponentFixture<ProductCardHost>> {
    await TestBed.configureTestingModule({
      imports: [ProductCardHost],
    }).compileComponents();

    const fixture = TestBed.createComponent(ProductCardHost);
    await fixture.whenStable();

    return fixture;
  }

  it('renders product details and image attributes', async () => {
    const fixture = await setup();
    const element: HTMLElement = fixture.nativeElement;
    const image = element.querySelector<HTMLImageElement>('.product-card__image');
    const productLink = element.querySelector<HTMLAnchorElement>('.product-card__name');

    expect(productLink?.textContent?.trim()).toBe(product.name);
    expect(productLink?.getAttribute('href')).toBe(product.href);
    expect(element.querySelector('.product-card__price')?.textContent).toContain(
      product.priceLabel,
    );
    expect(image?.getAttribute('src')).toBe(product.image.src);
    expect(image?.getAttribute('alt')).toBe(product.image.alt);
    expect(image?.getAttribute('width')).toBe(String(product.image.width));
    expect(image?.getAttribute('height')).toBe(String(product.image.height));
  });

  it('emits product id for quick actions', async () => {
    const fixture = await setup();
    const host = fixture.componentInstance;
    const buttons = fixture.debugElement.queryAll(By.css('button'));

    buttons[0].nativeElement.click();
    buttons[1].nativeElement.click();
    await fixture.whenStable();

    expect(host.onWishlistToggle).toHaveBeenCalledWith(product.id);
    expect(host.onAddToCart).toHaveBeenCalledWith(product.id);
  });

  it('renders optional badge', async () => {
    const fixture = await setup();

    fixture.componentInstance.product.set({
      ...product,
      badge: {
        label: 'Trending',
        tone: 'trending',
      },
    });
    await fixture.whenStable();

    const badge = fixture.nativeElement.querySelector('.product-card__badge');

    expect(badge?.textContent?.trim()).toBe('Trending');
    expect(badge?.classList.contains('product-card__badge--trending')).toBe(true);
  });
});
