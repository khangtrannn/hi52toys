import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { CheckoutActions } from './checkout-actions';

describe('CheckoutActions', () => {
  let fixture: ComponentFixture<CheckoutActions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckoutActions],
    }).compileComponents();

    fixture = TestBed.createComponent(CheckoutActions);
    fixture.componentRef.setInput('formValid', true);
    await fixture.whenStable();
  });

  function el(): HTMLElement {
    return fixture.nativeElement;
  }

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('emits payNow and shows a preview confirmation when the form is valid', async () => {
    let emitted = false;
    fixture.componentRef.instance.payNow.subscribe(() => (emitted = true));

    (el().querySelector('.checkout-actions__pay-now') as HTMLButtonElement).click();
    await fixture.whenStable();

    expect(emitted).toBe(true);
    expect(el().querySelector('.checkout-actions__confirmation')?.textContent).toContain(
      'No order was placed',
    );
  });

  it('shows a fix-the-form message when the form is invalid', async () => {
    fixture.componentRef.setInput('formValid', false);
    await fixture.whenStable();

    (el().querySelector('.checkout-actions__pay-now') as HTMLButtonElement).click();
    await fixture.whenStable();

    expect(el().querySelector('.checkout-actions__confirmation')?.textContent).toContain(
      'fix the highlighted fields',
    );
  });

  it('renders the footer policy links', () => {
    const links = Array.from(el().querySelectorAll('.checkout-actions__footer-links a')).map((a) =>
      a.textContent?.trim(),
    );

    expect(links).toEqual([
      'Refund policy',
      'Shipping',
      'Privacy policy',
      'Terms of service',
      'Contact',
    ]);
  });
});
