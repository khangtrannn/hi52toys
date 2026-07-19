import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { ShippingMethod } from './shipping-method';

describe('ShippingMethod', () => {
  let fixture: ComponentFixture<ShippingMethod>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShippingMethod],
    }).compileComponents();

    fixture = TestBed.createComponent(ShippingMethod);
  });

  function el(): HTMLElement {
    return fixture.nativeElement;
  }

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders the Standard option by default', async () => {
    await fixture.whenStable();

    expect(el().querySelector('.shipping-method')).toBeTruthy();
    expect(el().textContent).toContain('Standard (Orders ₫1.500.000 VND and up)');
    expect(el().textContent).toContain('FREE');
  });
});
