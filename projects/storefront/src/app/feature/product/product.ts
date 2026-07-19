import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

import { CartLineInput } from '@core/cart/cart.types';
import { CartStore } from '@core/cart/cart-store';

import { ProductActions } from './product-actions/product-actions';
import { PONY_PALS_PRODUCT } from './product-detail.data';
import { ProductInfo } from './product-info/product-info';
import { ProductMediaGallery } from './product-media-gallery/product-media-gallery';
import { QuantitySelector } from './quantity-selector/quantity-selector';
import { VariantSelector } from './variant-selector/variant-selector';

@Component({
  selector: 'app-product',
  imports: [ProductMediaGallery, ProductInfo, VariantSelector, QuantitySelector, ProductActions],
  templateUrl: './product.html',
  styleUrl: './product.scss',
})
export class Product {
  private readonly cartStore = inject(CartStore);
  private readonly router = inject(Router);

  protected readonly product = PONY_PALS_PRODUCT;

  protected readonly activeImageIndex = signal(0);
  protected readonly selectedVariantId = signal(this.product.variants[0].id);
  protected readonly quantity = signal(1);
  protected readonly wishlisted = signal(false);

  protected readonly selectedVariant = computed(
    () =>
      this.product.variants.find((variant) => variant.id === this.selectedVariantId()) ??
      this.product.variants[0],
  );

  protected onSelectVariant(variantId: string): void {
    this.selectedVariantId.set(variantId);
  }

  protected onSelectImage(index: number): void {
    this.activeImageIndex.set(index);
  }

  protected onWishlistToggle(): void {
    this.wishlisted.update((active) => !active);
  }

  protected onAddToCart(): void {
    this.cartStore.addItem(this.buildCartLine(), this.quantity());
  }

  protected onCheckout(): void {
    this.cartStore.addItem(this.buildCartLine(), this.quantity());
    void this.router.navigateByUrl('/checkout');
  }

  private buildCartLine(): CartLineInput {
    const variant = this.selectedVariant();

    return {
      productId: this.product.id,
      variantId: variant.id,
      name: this.product.name,
      variantLabel: variant.label,
      href: `/products/${this.product.slug}`,
      unitPrice: variant.price,
      image: this.product.images[0],
    };
  }
}
