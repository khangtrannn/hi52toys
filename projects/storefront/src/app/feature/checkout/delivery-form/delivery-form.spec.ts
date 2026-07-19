import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { DeliveryForm } from './delivery-form';

describe('DeliveryForm', () => {
  let component: DeliveryForm;
  let fixture: ComponentFixture<DeliveryForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeliveryForm],
    }).compileComponents();

    fixture = TestBed.createComponent(DeliveryForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  function el(): HTMLElement {
    return fixture.nativeElement;
  }

  function input(id: string): HTMLInputElement {
    return el().querySelector(`#${id}`) as HTMLInputElement;
  }

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('emits validChange(false) while required fields are empty', async () => {
    const freshFixture = TestBed.createComponent(DeliveryForm);
    const seen: boolean[] = [];
    freshFixture.componentRef.instance.validChange.subscribe((valid: boolean) => seen.push(valid));
    await freshFixture.whenStable();

    expect(seen.at(-1)).toBe(false);
  });

  it('does not show errors before fields are touched or submitted', async () => {
    expect(el().querySelectorAll('.delivery-form__error').length).toBe(0);
  });

  it('shows a required error only for touched empty fields', async () => {
    input('firstName').dispatchEvent(new Event('blur'));
    await fixture.whenStable();

    expect(el().querySelectorAll('.delivery-form__error').length).toBe(1);
  });

  it('defaults to Vietnam', () => {
    expect((el().querySelector('#country') as HTMLSelectElement).value).toBe('Vietnam');
  });

  it('does not require optional fields (company, apartment, postal code, phone)', async () => {
    component.markAllTouched();
    await fixture.whenStable();

    const errorFieldIds = Array.from(el().querySelectorAll('.delivery-form__input--invalid')).map(
      (fieldEl) => fieldEl.id,
    );

    expect(errorFieldIds).not.toContain('company');
    expect(errorFieldIds).not.toContain('apartment');
    expect(errorFieldIds).not.toContain('zip');
    expect(errorFieldIds).not.toContain('phone');
  });

  it('reveals all required errors once markAllTouched is called', async () => {
    component.markAllTouched();
    await fixture.whenStable();

    // firstName, lastName, address, city
    expect(el().querySelectorAll('.delivery-form__error').length).toBe(4);
  });

  it('becomes valid once all required fields are filled', async () => {
    const seen: boolean[] = [];
    fixture.componentRef.instance.validChange.subscribe((valid: boolean) => seen.push(valid));

    for (const [id, value] of [
      ['firstName', 'Jane'],
      ['lastName', 'Doe'],
      ['address', '123 Main St'],
      ['city', 'Springfield'],
    ] as const) {
      input(id).value = value;
      input(id).dispatchEvent(new Event('input'));
    }

    await fixture.whenStable();

    expect(seen.at(-1)).toBe(true);
    expect(el().querySelectorAll('.delivery-form__error').length).toBe(0);
  });
});
