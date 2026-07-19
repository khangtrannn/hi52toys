import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { Icon } from '../../../shared/icon/icon';
import { ProductDetailRating } from '../product-detail.model';

@Component({
  selector: 'app-product-info',
  imports: [Icon],
  templateUrl: './product-info.html',
  styleUrl: './product-info.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductInfo {
  readonly badge = input.required<string>();
  readonly name = input.required<string>();
  readonly priceLabel = input.required<string>();
  readonly rating = input.required<ProductDetailRating>();

  protected readonly stars = computed(() =>
    Array.from({ length: 5 }, (_, i) => i < Math.round(this.rating().average)),
  );
}
