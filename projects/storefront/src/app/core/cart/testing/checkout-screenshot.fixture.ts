import { CartLine } from '../cart.types';

/**
 * Deterministic cart reproducing the checkout reference screenshot state:
 * 5 items totalling ₫2,250,000 with free shipping.
 */
export const CHECKOUT_SCREENSHOT_FIXTURE: readonly CartLine[] = [
  {
    id: 'pouka-limited-edition-canvas-tote-bag',
    productId: 'pouka-limited-edition-canvas-tote-bag',
    name: '🎁 POUKA LIMITED EDITION CANVAS TOTE BAG (100% off)',
    href: '/products/pouka-limited-edition-canvas-tote-bag',
    unitPrice: 0,
    quantity: 1,
    image: {
      src: 'https://cdn.shopify.com/s/files/1/0773/7874/8731/files/20251222-144234_ce56a9fc-83f7-45f7-a122-750e8b545007_64x64.png?v=1782354564',
      alt: 'POUKA LIMITED EDITION CANVAS TOTE BAG',
      width: 64,
      height: 64,
    },
  },
  {
    id: 'nook-minions-plush-figure-wizard-minion-ed',
    productId: 'nook-minions-plush-figure-wizard-minion-ed',
    name: 'NOOK & MINIONS PLUSH FIGURE - WIZARD MINION ED',
    href: '/products/nook-minions-plush-figure-wizard-minion-ed',
    unitPrice: 800000,
    quantity: 1,
    image: {
      src: 'https://cdn.shopify.com/s/files/1/0773/7874/8731/files/20260624-115340_64x64.webp?v=1782274171',
      alt: 'NOOK & MINIONS PLUSH FIGURE - WIZARD MINION ED',
      width: 64,
      height: 64,
    },
  },
  {
    id: 'nook-minions-plush-figure-pirate-minion-carl',
    productId: 'nook-minions-plush-figure-pirate-minion-carl',
    name: 'NOOK & MINIONS PLUSH FIGURE - PIRATE MINION CARL',
    href: '/products/nook-minions-plush-figure-pirate-minion-carl',
    unitPrice: 800000,
    quantity: 1,
    image: {
      src: 'https://cdn.shopify.com/s/files/1/0773/7874/8731/files/3-02_64x64.webp?v=1782273859',
      alt: 'NOOK & MINIONS PLUSH FIGURE - PIRATE MINION CARL',
      width: 64,
      height: 64,
    },
  },
  {
    id: 'bob-tim-best-buddies:keychain-blind-box',
    productId: 'bob-tim-best-buddies',
    variantId: 'keychain-blind-box',
    name: 'BOB & TIM – BEST BUDDIES FOREVER VINYL PLUSH KEYCHAIN BLIND BOX',
    variantLabel: 'Single Box',
    href: '/products/bob-tim-best-buddies',
    unitPrice: 400000,
    quantity: 1,
    image: {
      src: 'https://cdn.shopify.com/s/files/1/0773/7874/8731/files/2_f1d414c1-b106-467c-93f5-07c1b7583ae8_64x64.webp?v=1769926889',
      alt: 'BOB & TIM - BEST BUDDIES FOREVER VINYL PLUSH KEYCHAIN BLIND BOX',
      width: 64,
      height: 64,
    },
  },
  {
    id: 'ghody-reflective-charm:traffic-light',
    productId: 'ghody-reflective-charm',
    variantId: 'traffic-light',
    name: 'GHODY - REFLECTIVE CHARM - TRAFFIC LIGHT',
    variantLabel: '',
    href: '/products/ghody-reflective-charm',
    unitPrice: 250000,
    quantity: 1,
    image: {
      src: 'https://cdn.shopify.com/s/files/1/0773/7874/8731/files/10_dc560c63-4138-44d3-86c6-45b580ed17d1_64x64.webp?v=1773306254',
      alt: 'GHODY - REFLECTIVE CHARM - TRAFFIC LIGHT',
      width: 64,
      height: 64,
    },
  },
];
