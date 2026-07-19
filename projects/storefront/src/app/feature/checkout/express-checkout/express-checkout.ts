import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  selector: 'app-express-checkout',
  imports: [],
  templateUrl: './express-checkout.html',
  styleUrl: './express-checkout.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExpressCheckout {
  protected readonly notice = signal<string | null>(null);

  protected onShopPay(): void {
    this.notice.set('Shop Pay is not available in this preview.');
  }

  protected onGooglePay(): void {
    this.notice.set('Google Pay is not available in this preview.');
  }
}
