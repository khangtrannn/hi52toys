import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { CartLine } from '@core/cart/cart.types';
import { formatCheckoutMoney } from '../../checkout-money';

@Component({
  selector: 'app-checkout-product-row',
  imports: [],
  templateUrl: './checkout-product-row.html',
  styleUrl: './checkout-product-row.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CheckoutProductRow {
  readonly line = input.required<CartLine>();

  protected readonly lineTotalLabel = computed(() => {
    const total = this.line().unitPrice * this.line().quantity;

    return total === 0 ? 'FREE' : formatCheckoutMoney(total);
  });
}
