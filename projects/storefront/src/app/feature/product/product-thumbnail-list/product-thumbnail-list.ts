import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterRenderEffect,
  computed,
  input,
  output,
  viewChild,
} from '@angular/core';

import { Icon } from '../../../shared/icon/icon';
import { ProductDetailImage } from '../product-detail.model';

@Component({
  selector: 'app-product-thumbnail-list',
  imports: [Icon],
  templateUrl: './product-thumbnail-list.html',
  styleUrl: './product-thumbnail-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductThumbnailList {
  readonly images = input.required<readonly ProductDetailImage[]>();
  readonly activeIndex = input.required<number>();
  readonly productName = input.required<string>();

  readonly thumbnailSelect = output<number>();

  private readonly list = viewChild.required<ElementRef<HTMLElement>>('list');

  protected readonly canScrollUp = computed(() => this.activeIndex() > 0);
  protected readonly canScrollDown = computed(() => this.activeIndex() < this.images().length - 1);

  constructor() {
    afterRenderEffect(() => {
      const index = this.activeIndex();
      this.scrollActiveIntoView(index);
    });
  }

  protected onPrev(): void {
    if (this.canScrollUp()) {
      this.thumbnailSelect.emit(this.activeIndex() - 1);
    }
  }

  protected onNext(): void {
    if (this.canScrollDown()) {
      this.thumbnailSelect.emit(this.activeIndex() + 1);
    }
  }

  private scrollActiveIntoView(index: number): void {
    const container = this.list().nativeElement;
    const active = container.children[index] as HTMLElement | undefined;
    if (!active) return;

    const containerRect = container.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();

    if (activeRect.top < containerRect.top) {
      container.scrollBy({ top: activeRect.top - containerRect.top, behavior: 'smooth' });
    } else if (activeRect.bottom > containerRect.bottom) {
      container.scrollBy({ top: activeRect.bottom - containerRect.bottom, behavior: 'smooth' });
    }
  }
}
