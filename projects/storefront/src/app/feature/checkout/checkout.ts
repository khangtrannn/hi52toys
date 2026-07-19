import { Component, inject, signal, viewChild } from '@angular/core';

import { CartStore } from '@core/cart/cart-store';
import { CHECKOUT_SCREENSHOT_FIXTURE } from '@core/cart/testing/checkout-screenshot.fixture';

import { CheckoutActions } from './checkout-actions/checkout-actions';
import { CheckoutHeader } from './checkout-header/checkout-header';
import { ContactForm } from './contact-form/contact-form';
import { DeliveryForm } from './delivery-form/delivery-form';
import { ExpressCheckout } from './express-checkout/express-checkout';
import { OrderSummary } from './order-summary/order-summary';
import { PaymentForm } from './payment-form/payment-form';
import { SaveInfo } from './save-info/save-info';
import { ShippingMethod } from './shipping-method/shipping-method';

@Component({
  selector: 'app-checkout',
  imports: [
    CheckoutHeader,
    ExpressCheckout,
    ContactForm,
    DeliveryForm,
    ShippingMethod,
    PaymentForm,
    SaveInfo,
    CheckoutActions,
    OrderSummary,
  ],
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss',
})
export class Checkout {
  private readonly deliveryForm = viewChild.required(DeliveryForm);
  private readonly cartStore = inject(CartStore);

  protected readonly emailValid = signal(false);
  protected readonly deliveryValid = signal(false);

  protected readonly formValid = signal(false);

  constructor() {
    if (this.cartStore.lines().length === 0) {
      this.cartStore.seed(CHECKOUT_SCREENSHOT_FIXTURE);
    }
  }

  protected onEmailValidChange(valid: boolean): void {
    this.emailValid.set(valid);
    this.updateFormValid();
  }

  protected onDeliveryValidChange(valid: boolean): void {
    this.deliveryValid.set(valid);
    this.updateFormValid();
  }

  protected onPayNow(): void {
    if (!this.deliveryValid()) {
      this.deliveryForm().markAllTouched();
    }
  }

  private updateFormValid(): void {
    this.formValid.set(this.emailValid() && this.deliveryValid());
  }
}
