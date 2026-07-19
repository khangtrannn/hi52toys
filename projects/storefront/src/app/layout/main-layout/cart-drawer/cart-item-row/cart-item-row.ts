import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

import { CartLine } from '@core/cart/cart.types';
import { formatMoney } from '@core/cart/money';

import { QuantityControl } from '../../../../ui/quantity-control/quantity-control';

@Component({
  selector: 'app-cart-item-row',
  imports: [QuantityControl],
  templateUrl: './cart-item-row.html',
  styleUrl: './cart-item-row.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartItemRow {
  readonly line = input.required<CartLine>();

  readonly increase = output<void>();
  readonly decrease = output<void>();

  protected readonly priceLabel = computed(() => formatMoney(this.line().unitPrice));
}
