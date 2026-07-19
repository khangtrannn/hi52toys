import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { Icon } from '../../../shared/icon/icon';
import { ProductDetailVariant } from '../product-detail.model';

@Component({
  selector: 'app-variant-selector',
  imports: [Icon],
  templateUrl: './variant-selector.html',
  styleUrl: './variant-selector.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VariantSelector {
  readonly variants = input.required<readonly ProductDetailVariant[]>();
  readonly selectedId = input.required<string>();

  readonly variantSelect = output<string>();

  protected onOptionClick(id: string): void {
    this.variantSelect.emit(id);
  }

  protected onKeydown(event: KeyboardEvent, index: number): void {
    if (
      event.key !== 'ArrowRight' &&
      event.key !== 'ArrowDown' &&
      event.key !== 'ArrowLeft' &&
      event.key !== 'ArrowUp'
    ) {
      return;
    }

    event.preventDefault();

    const variants = this.variants();
    const forward = event.key === 'ArrowRight' || event.key === 'ArrowDown';
    const nextIndex = forward
      ? (index + 1) % variants.length
      : (index - 1 + variants.length) % variants.length;

    const next = variants[nextIndex];
    this.variantSelect.emit(next.id);

    queueMicrotask(() => {
      const container = (event.currentTarget as HTMLElement).closest('.variant-selector');
      container?.querySelectorAll<HTMLElement>('.variant-selector__option')[nextIndex]?.focus();
    });
  }
}
