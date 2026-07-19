import { CartLine } from '../cart.types';

/**
 * Deterministic cart state reproducing the reference screenshot's populated
 * drawer (4 lines, $142.00 total). Test-only: never imported by production code.
 */
export const CART_DRAWER_SCREENSHOT_FIXTURE: readonly CartLine[] = [
  {
    id: 'pouka-limited-edition-canvas-tote-bag',
    productId: 'pouka-limited-edition-canvas-tote-bag',
    name: '🎁 POUKA LIMITED EDITION CANVAS TOTE BAG (100% off)',
    href: '/products/pouka-limited-edition-canvas-tote-bag',
    unitPrice: 0,
    quantity: 1,
    image: {
      src: 'https://cdn.shopify.com/s/files/1/0773/7874/8731/files/20251222-144234.png?v=1766385812',
      alt: 'POUKA LIMITED EDITION CANVAS TOTE BAG',
      width: 1200,
      height: 1200,
    },
  },
  {
    id: 'ghody-behold-my-cat:whole-set',
    productId: 'ghody-behold-my-cat',
    variantId: 'whole-set',
    name: 'GHODY - BEHOLD MY CAT',
    variantLabel: 'Whole Set',
    href: '/products/ghody-behold-my-cat',
    unitPrice: 54,
    quantity: 1,
    image: {
      src: 'https://cdn.shopify.com/s/files/1/0773/7874/8731/files/20260511-104405.webp?v=1778467518',
      alt: 'GHODY - BEHOLD MY CAT',
      width: 1200,
      height: 1200,
    },
  },
  {
    id: 'disney-princess-pony-pals:single-box',
    productId: 'disney-princess-pony-pals',
    variantId: 'single-box',
    name: 'DISNEY PRINCESS PONY PALS SERIES PLUSH KEYCHAIN',
    variantLabel: 'Single Box',
    href: '/products/disney-princess-pony-pals-series-plush-keychain',
    unitPrice: 24,
    quantity: 1,
    image: {
      src: 'https://hi52toys.com/cdn/shop/files/6_85f08800-4172-4287-9f24-bd6f20cd8594.webp?v=1770106200&width=1200',
      alt: 'DISNEY PRINCESS PONY PALS SERIES PLUSH KEYCHAIN',
      width: 1200,
      height: 1200,
    },
  },
  {
    id: 'minions-monsters-action-series-fridge-magnet:whole-set',
    productId: 'minions-monsters-action-series-fridge-magnet',
    variantId: 'whole-set',
    name: 'MINIONS & MONSTERS - ACTION! SERIES FRIDGE MAGNET',
    variantLabel: 'Whole Set',
    href: '/products/minions-monsters-action-series-fridge-magnet',
    unitPrice: 64,
    quantity: 1,
    image: {
      src: 'https://cdn.shopify.com/s/files/1/0773/7874/8731/files/1-11.webp?v=1782185622',
      alt: 'MINIONS & MONSTERS - ACTION! SERIES FRIDGE MAGNET',
      width: 1200,
      height: 1200,
    },
  },
];
