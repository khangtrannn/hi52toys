import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { Checkout } from './checkout';

describe('Checkout', () => {
  let component: Checkout;
  let fixture: ComponentFixture<Checkout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Checkout],
    }).compileComponents();

    fixture = TestBed.createComponent(Checkout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  function el(): HTMLElement {
    return fixture.nativeElement;
  }

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders the header, express checkout, contact, delivery, and order summary', () => {
    expect(el().querySelector('app-checkout-header')).toBeTruthy();
    expect(el().querySelector('app-express-checkout')).toBeTruthy();
    expect(el().querySelector('app-contact-form')).toBeTruthy();
    expect(el().querySelector('app-delivery-form')).toBeTruthy();
    expect(el().querySelector('app-order-summary')).toBeTruthy();
  });

  it('shows the standard shipping method in the default checkout state', () => {
    expect(el().querySelector('.shipping-method')).toBeTruthy();
    expect(el().textContent).toContain('Standard (Orders ₫1.500.000 VND and up)');
    expect(el().textContent).toContain('FREE');
  });

  it('reveals required delivery errors when Pay now is clicked with an empty form', async () => {
    (el().querySelector('.checkout-actions__pay-now') as HTMLButtonElement).click();
    await fixture.whenStable();

    expect(el().querySelectorAll('.delivery-form__error').length).toBeGreaterThan(0);
  });

  it('shows a local, non-navigating confirmation message when Pay now is clicked', async () => {
    (el().querySelector('.checkout-actions__pay-now') as HTMLButtonElement).click();
    await fixture.whenStable();

    expect(el().querySelector('.checkout-actions__confirmation')).toBeTruthy();
  });
});
