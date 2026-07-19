import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Icon } from '@app/shared/icon/icon';

interface CardBrand {
  readonly name: string;
  readonly src: string;
}

@Component({
  selector: 'app-payment-form',
  imports: [Icon],
  templateUrl: './payment-form.html',
  styleUrl: './payment-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaymentForm {
  protected readonly brands: readonly CardBrand[] = [
    { name: 'Visa', src: 'assets/images/payment/visa.svg' },
    { name: 'Mastercard', src: 'assets/images/payment/master.svg' },
    { name: 'American Express', src: 'assets/images/payment/american_express.svg' },
    { name: 'UnionPay', src: 'assets/images/payment/unionpay.svg' },
  ];

  private readonly billingSame = signal(false);

  readonly billingSameAsShipping = this.billingSame.asReadonly();

  protected onBillingToggle(event: Event): void {
    this.billingSame.set((event.target as HTMLInputElement).checked);
  }
}
