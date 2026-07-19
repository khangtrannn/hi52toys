import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { describe, expect, it, vi } from 'vitest';

import { QuantityControl } from './quantity-control';

@Component({
  imports: [QuantityControl],
  template: `
    <app-quantity-control
      [quantity]="quantity()"
      itemLabel="Test Product"
      (increase)="onIncrease()"
      (decrease)="onDecrease()"
    />
  `,
})
class QuantityControlHost {
  readonly quantity = signal(1);
  onIncrease = vi.fn();
  onDecrease = vi.fn();
}

describe(QuantityControl.name, () => {
  async function setup(): Promise<ComponentFixture<QuantityControlHost>> {
    await TestBed.configureTestingModule({ imports: [QuantityControlHost] }).compileComponents();
    const fixture = TestBed.createComponent(QuantityControlHost);
    await fixture.whenStable();
    return fixture;
  }

  it('renders the current quantity', async () => {
    const fixture = await setup();
    fixture.componentInstance.quantity.set(3);
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.quantity-control__value').textContent.trim()).toBe(
      '3',
    );
  });

  it('emits increase and decrease with accessible button labels', async () => {
    const fixture = await setup();
    const buttons = fixture.debugElement.queryAll(By.css('button'));

    expect(buttons[0].nativeElement.getAttribute('aria-label')).toBe(
      'Decrease quantity of Test Product',
    );
    expect(buttons[1].nativeElement.getAttribute('aria-label')).toBe(
      'Increase quantity of Test Product',
    );

    buttons[0].nativeElement.click();
    buttons[1].nativeElement.click();
    await fixture.whenStable();

    expect(fixture.componentInstance.onDecrease).toHaveBeenCalled();
    expect(fixture.componentInstance.onIncrease).toHaveBeenCalled();
  });
});
