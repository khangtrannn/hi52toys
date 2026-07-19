import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { SaveInfo } from './save-info';

describe('SaveInfo', () => {
  let fixture: ComponentFixture<SaveInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SaveInfo],
    }).compileComponents();

    fixture = TestBed.createComponent(SaveInfo);
    await fixture.whenStable();
  });

  function el(): HTMLElement {
    return fixture.nativeElement;
  }

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders the heading and description', () => {
    expect(el().querySelector('#save-info-heading')?.textContent).toContain(
      'Save my information for a faster checkout',
    );
    expect(el().textContent).toContain('Shop account');
  });

  it('emits save when the button is clicked', () => {
    const onSave = vi.fn();
    fixture.componentInstance.save.subscribe(onSave);

    el().querySelector<HTMLButtonElement>('.save-info__button')!.click();

    expect(onSave).toHaveBeenCalledTimes(1);
  });
});
