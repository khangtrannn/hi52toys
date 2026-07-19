export type ProductBadgeTone = 'hot' | 'trending';

export interface ProductBadge {
  readonly label: string;
  readonly tone: ProductBadgeTone;
}

export interface ProductImage {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export interface CollectionProduct {
  readonly id: string;
  readonly name: string;
  readonly href: string;
  readonly priceLabel: string;
  readonly price: number;
  readonly image: ProductImage;
  readonly badge?: ProductBadge;
}
