import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';

import { QuantityControl } from '../../../ui/quantity-control/quantity-control';

@Component({
  selector: 'app-quantity-selector',
  imports: [QuantityControl],
  templateUrl: './quantity-selector.html',
  styleUrl: './quantity-selector.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuantitySelector {
  readonly quantity = model.required<number>();
  readonly productName = input.required<string>();
  readonly min = input(1);

  protected increase(): void {
    this.quantity.update((value) => value + 1);
  }

  protected decrease(): void {
    this.quantity.update((value) => Math.max(this.min(), value - 1));
  }
}
