import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';

import { DiscountService } from '../../discount.service';

@Component({
  selector: 'app-discount-form',
  imports: [],
  templateUrl: './discount-form.html',
  styleUrl: './discount-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DiscountForm {
  protected readonly discount = inject(DiscountService);

  protected readonly code = signal('');

  protected onCodeInput(event: Event): void {
    this.code.set((event.target as HTMLInputElement).value);
  }

  protected onApply(): void {
    if (!this.code().trim()) {
      return;
    }

    this.discount.apply(this.code());
  }

  protected onRemove(): void {
    this.discount.remove();
    this.code.set('');
  }
}
