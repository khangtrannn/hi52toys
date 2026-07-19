import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { ContactForm } from './contact-form';

describe('ContactForm', () => {
  let component: ContactForm;
  let fixture: ComponentFixture<ContactForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactForm],
    }).compileComponents();

    fixture = TestBed.createComponent(ContactForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  function el(): HTMLElement {
    return fixture.nativeElement;
  }

  function emailInput(): HTMLInputElement {
    return el().querySelector('#email') as HTMLInputElement;
  }

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('does not show an error before the email field is touched', async () => {
    emailInput().value = 'not-an-email';
    emailInput().dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(el().querySelector('.contact-form__error')).toBeNull();
  });

  it('shows an error for an invalid email once blurred', async () => {
    emailInput().value = 'not-an-email';
    emailInput().dispatchEvent(new Event('input'));
    emailInput().dispatchEvent(new Event('blur'));
    await fixture.whenStable();

    expect(el().querySelector('.contact-form__error')).toBeTruthy();
    expect(emailInput().getAttribute('aria-invalid')).toBe('true');
  });

  it('clears the error once a valid email is entered', async () => {
    emailInput().value = 'not-an-email';
    emailInput().dispatchEvent(new Event('input'));
    emailInput().dispatchEvent(new Event('blur'));
    await fixture.whenStable();

    emailInput().value = 'person@example.com';
    emailInput().dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(el().querySelector('.contact-form__error')).toBeNull();
  });

  it('emits validChange as email validity changes', async () => {
    const seen: boolean[] = [];
    fixture.componentRef.instance.validChange.subscribe((valid: boolean) => seen.push(valid));

    emailInput().value = 'person@example.com';
    emailInput().dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(seen.at(-1)).toBe(true);
  });

  it('toggles the marketing opt-in checkbox', async () => {
    const checkbox = el().querySelector('.contact-form__checkbox') as HTMLInputElement;

    expect(checkbox.checked).toBe(false);

    checkbox.checked = true;
    checkbox.dispatchEvent(new Event('change'));
    await fixture.whenStable();

    expect(checkbox.checked).toBe(true);
  });
});
