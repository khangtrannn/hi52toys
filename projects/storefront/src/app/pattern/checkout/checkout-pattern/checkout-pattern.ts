import { Component, inject } from '@angular/core';

import { CartStore } from '@core/cart/cart-store';
import { CHECKOUT_SCREENSHOT_FIXTURE } from '@core/cart/testing/checkout-screenshot.fixture';
import { Checkout } from '@feature/checkout/checkout';

/**
 * Isolated, offline reproduction of the checkout page's screenshot state for
 * visual testing. Provides its own CartStore instance so it never reads
 * from or writes to the production cart.
 */
@Component({
  selector: 'app-checkout-pattern',
  imports: [Checkout],
  templateUrl: './checkout-pattern.html',
  styleUrl: './checkout-pattern.scss',
  providers: [CartStore],
})
export class CheckoutPattern {
  private readonly cartStore = inject(CartStore);

  constructor() {
    this.cartStore.seed(CHECKOUT_SCREENSHOT_FIXTURE);
  }
}
