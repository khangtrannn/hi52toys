export interface ProductDetailImage {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export interface ProductDetailVariant {
  readonly id: string;
  readonly label: string;
  readonly price: number;
  readonly priceLabel: string;
  readonly swatch: ProductDetailImage;
  readonly available: boolean;
}

export interface ProductDetailRating {
  readonly average: number;
  readonly count: number;
}

export interface ProductDetailData {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly badge: string;
  readonly rating: ProductDetailRating;
  readonly images: readonly ProductDetailImage[];
  readonly variants: readonly ProductDetailVariant[];
}
