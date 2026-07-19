export interface CartItemImage {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export interface CartLineInput {
  readonly productId: string;
  readonly variantId?: string;
  readonly name: string;
  readonly variantLabel?: string;
  readonly href: string;
  readonly unitPrice: number;
  readonly image: CartItemImage;
}

export interface CartLine extends CartLineInput {
  readonly id: string;
  readonly quantity: number;
}
