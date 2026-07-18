import { Component, input, output, signal } from '@angular/core';

import { CollectionProduct } from '../collection-product';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCard {
  readonly product = input.required<CollectionProduct>();

  readonly addToCart = output<string>();
  readonly wishlistToggle = output<string>();

  protected readonly wishlisted = signal(false);

  protected onAddToCart(): void {
    this.addToCart.emit(this.product().id);
  }

  protected onWishlistToggle(): void {
    this.wishlisted.update((active) => !active);
    this.wishlistToggle.emit(this.product().id);
  }
}
