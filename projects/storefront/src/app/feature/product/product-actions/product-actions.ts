import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { Icon } from '../../../shared/icon/icon';

@Component({
  selector: 'app-product-actions',
  imports: [Icon],
  templateUrl: './product-actions.html',
  styleUrl: './product-actions.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductActions {
  readonly productName = input.required<string>();
  readonly wishlisted = input(false);

  readonly wishlistToggle = output<void>();
  readonly addToCart = output<void>();
  readonly checkout = output<void>();
}
