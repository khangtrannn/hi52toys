import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-quantity-control',
  imports: [Icon],
  templateUrl: './quantity-control.html',
  styleUrl: './quantity-control.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.quantity-control--lg]': "size() === 'lg'",
  },
})
export class QuantityControl {
  readonly quantity = input.required<number>();
  readonly itemLabel = input.required<string>();
  readonly size = input<'sm' | 'lg'>('sm');
  readonly minReached = input(false);

  readonly decrease = output<void>();
  readonly increase = output<void>();
}
