import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { DiscountService } from '../../discount.service';
import { DiscountForm } from './discount-form';

describe('DiscountForm', () => {
  let component: DiscountForm;
  let fixture: ComponentFixture<DiscountForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DiscountForm],
      providers: [DiscountService],
    }).compileComponents();

    fixture = TestBed.createComponent(DiscountForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  function el(): HTMLElement {
    return fixture.nativeElement;
  }

  function codeInput(): HTMLInputElement {
    return el().querySelector('#discount-code') as HTMLInputElement;
  }

  function applyButton(): HTMLButtonElement {
    return el().querySelector('.discount-form__apply') as HTMLButtonElement;
  }

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('keeps Apply disabled while the code field is empty', () => {
    expect(applyButton().disabled).toBe(true);
  });

  it('enables Apply once a code is entered', async () => {
    codeInput().value = 'SAVE10';
    codeInput().dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(applyButton().disabled).toBe(false);
  });

  it('applies a valid fixture code and shows the applied state', async () => {
    codeInput().value = 'SAVE10';
    codeInput().dispatchEvent(new Event('input'));
    await fixture.whenStable();

    applyButton().click();
    await fixture.whenStable();

    expect(el().querySelector('.discount-form__applied')?.textContent).toContain('SAVE10');
    expect(el().querySelector('.discount-form__error')).toBeNull();
  });

  it('shows an error for an invalid code', async () => {
    codeInput().value = 'NOTREAL';
    codeInput().dispatchEvent(new Event('input'));
    await fixture.whenStable();

    applyButton().click();
    await fixture.whenStable();

    expect(el().querySelector('.discount-form__error')).toBeTruthy();
    expect(el().querySelector('.discount-form__applied')).toBeNull();
  });

  it('removing an applied code clears the applied state and the input', async () => {
    codeInput().value = 'SAVE10';
    codeInput().dispatchEvent(new Event('input'));
    await fixture.whenStable();
    applyButton().click();
    await fixture.whenStable();

    (el().querySelector('.discount-form__remove') as HTMLButtonElement).click();
    await fixture.whenStable();

    expect(el().querySelector('.discount-form__applied')).toBeNull();
    expect(codeInput().value).toBe('');
  });
});
