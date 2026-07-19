import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { ProductThumbnailList } from '../product-thumbnail-list/product-thumbnail-list';
import { ProductDetailImage } from '../product-detail.model';

@Component({
  selector: 'app-product-media-gallery',
  imports: [ProductThumbnailList],
  templateUrl: './product-media-gallery.html',
  styleUrl: './product-media-gallery.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductMediaGallery {
  readonly images = input.required<readonly ProductDetailImage[]>();
  readonly activeIndex = input.required<number>();
  readonly productName = input.required<string>();

  readonly activeIndexChange = output<number>();

  protected onSelect(index: number): void {
    this.activeIndexChange.emit(index);
  }
}
