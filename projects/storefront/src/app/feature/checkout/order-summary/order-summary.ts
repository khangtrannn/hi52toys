import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';

import { CartStore } from '@core/cart/cart-store';
import { Icon } from '@app/shared/icon/icon';

import { formatCheckoutMoney } from '../checkout-money';
import { DiscountService } from '../discount.service';
import { CheckoutProductRow } from './checkout-product-row/checkout-product-row';
import { DiscountForm } from './discount-form/discount-form';
import { PriceSummary } from './price-summary/price-summary';

@Component({
  selector: 'app-order-summary',
  imports: [Icon, CheckoutProductRow, DiscountForm, PriceSummary],
  providers: [DiscountService],
  templateUrl: './order-summary.html',
  styleUrl: './order-summary.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderSummary {
  private readonly shippingCost = 0;
  private readonly cartStore = inject(CartStore);
  private readonly discount = inject(DiscountService);

  protected readonly expanded = signal(false);

  protected readonly lines = this.cartStore.lines;

  private readonly subtotal = this.cartStore.totalPrice;

  private readonly discountAmount = computed(
    () => (this.subtotal() * this.discount.percentOff()) / 100,
  );

  protected readonly discountLabel = computed(() =>
    this.discountAmount() > 0 ? formatCheckoutMoney(this.discountAmount()) : null,
  );

  protected readonly shippingLabel =
    this.shippingCost === 0 ? 'FREE' : formatCheckoutMoney(this.shippingCost);

  protected readonly itemCountLabel = computed(() => {
    const count = this.cartStore.totalCount();

    return `${count} ${count === 1 ? 'item' : 'items'}`;
  });

  private readonly total = computed(
    () => this.subtotal() - this.discountAmount() + this.shippingCost,
  );

  protected readonly subtotalLabel = computed(() => formatCheckoutMoney(this.subtotal()));
  protected readonly totalLabel = computed(() => formatCheckoutMoney(this.total()));

  protected toggleExpanded(): void {
    this.expanded.update((value) => !value);
  }
}
