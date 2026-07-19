import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-price-summary',
  imports: [],
  templateUrl: './price-summary.html',
  styleUrl: './price-summary.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PriceSummary {
  readonly subtotalLabel = input.required<string>();
  readonly itemCountLabel = input.required<string>();
  readonly shippingResolved = input.required<boolean>();
  readonly shippingLabel = input.required<string>();
  readonly discountLabel = input<string | null>(null);
  readonly totalLabel = input.required<string>();
  readonly currencyCode = input.required<string>();
}
