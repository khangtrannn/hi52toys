import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-checkout-actions',
  imports: [],
  templateUrl: './checkout-actions.html',
  styleUrl: './checkout-actions.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CheckoutActions {
  readonly formValid = input.required<boolean>();

  readonly payNow = output<void>();

  protected readonly confirmation = signal<string | null>(null);

  protected onPayNow(): void {
    this.payNow.emit();

    if (this.formValid()) {
      this.confirmation.set('This is a preview checkout. No order was placed.');
    } else {
      this.confirmation.set('Please fix the highlighted fields before continuing.');
    }
  }
}
