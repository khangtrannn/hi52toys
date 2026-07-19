import { Component, inject } from '@angular/core';

import { CartStore } from '@core/cart/cart-store';
import { CART_DRAWER_SCREENSHOT_FIXTURE } from '@core/cart/testing/cart-drawer.fixture';

import { CartDrawer } from '../../layout/main-layout/cart-drawer/cart-drawer';

/**
 * Isolated, offline reproduction of the cart drawer's populated screenshot
 * state for visual testing. Provides its own CartStore instance so it never
 * reads from or writes to the production cart.
 */
@Component({
  selector: 'app-cart-drawer-pattern',
  imports: [CartDrawer],
  templateUrl: './cart-drawer-pattern.html',
  styleUrl: './cart-drawer-pattern.scss',
  providers: [CartStore],
})
export class CartDrawerPattern {
  private readonly cartStore = inject(CartStore);

  constructor() {
    this.cartStore.seed(CART_DRAWER_SCREENSHOT_FIXTURE);
    this.cartStore.open();
  }
}
