import { Component, inject } from '@angular/core';

import { CartStore } from '@core/cart/cart-store';

import { CollectionProduct } from './collection-product';
import { CollectionFilters } from './filters/collection-filters/collection-filters';
import {
  COLLECTION_FILTER_GROUPS,
  COLLECTION_PRODUCT_COUNT,
} from './filters/collection-filters-data';
import { ProductCard } from './product-card/product-card';

@Component({
  selector: 'app-collection-page',
  imports: [ProductCard, CollectionFilters],
  templateUrl: './collection-page.html',
  styleUrl: './collection-page.scss',
})
export class CollectionPage {
  private readonly cartStore = inject(CartStore);

  protected readonly filterGroups = COLLECTION_FILTER_GROUPS;
  protected readonly productCount = COLLECTION_PRODUCT_COUNT;

  protected readonly previewProduct = {
    id: 'disney-princess-pony-pals',
    name: 'DISNEY PRINCESS PONY PALS SERIES PLUSH KEYCHAIN',
    href: '/products/disney-princess-pony-pals-series-plush-keychain',
    priceLabel: '$24.00',
    price: 24,
    badge: {
      label: 'Hot',
      tone: 'hot',
    },
    image: {
      src: 'https://hi52toys.com/cdn/shop/files/6_85f08800-4172-4287-9f24-bd6f20cd8594.webp?v=1770106200&width=1200',
      alt: 'DISNEY PRINCESS PONY PALS SERIES PLUSH KEYCHAIN',
      width: 1200,
      height: 1200,
    },
  } satisfies CollectionProduct;

  protected onAddToCart(productId: string): void {
    if (productId !== this.previewProduct.id) {
      return;
    }

    this.cartStore.addItem({
      productId: this.previewProduct.id,
      name: this.previewProduct.name,
      href: this.previewProduct.href,
      unitPrice: this.previewProduct.price,
      image: this.previewProduct.image,
    });
  }
}
