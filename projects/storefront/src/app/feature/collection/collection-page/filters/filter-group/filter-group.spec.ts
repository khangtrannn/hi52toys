import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';

import { FilterOption } from '../collection-filter-types';
import { FilterGroup } from './filter-group';

const options: readonly FilterOption[] = [
  { label: 'BLIND BOXES', count: 100, value: 'BLIND BOXES' },
  { label: 'PLUSH TOY', count: 56, value: 'PLUSH TOY' },
];

@Component({
  imports: [FilterGroup],
  template: `<app-filter-group [options]="options()" />`,
})
class FilterGroupHost {
  readonly options = signal(options);
}

describe(FilterGroup.name, () => {
  async function setup(): Promise<ComponentFixture<FilterGroupHost>> {
    await TestBed.configureTestingModule({
      imports: [FilterGroupHost],
    }).compileComponents();

    const fixture = TestBed.createComponent(FilterGroupHost);
    await fixture.whenStable();

    return fixture;
  }

  it('renders one checkbox row per option with label and count', async () => {
    const fixture = await setup();
    const element: HTMLElement = fixture.nativeElement;
    const labels = element.querySelectorAll('.filter-group__label');

    expect(element.querySelectorAll('.filter-group__checkbox')).toHaveLength(2);
    expect(labels[0].textContent?.trim()).toBe('BLIND BOXES (100)');
    expect(labels[1].textContent?.trim()).toBe('PLUSH TOY (56)');
  });

  it('toggles an option checked state on interaction without affecting siblings', async () => {
    const fixture = await setup();
    const element: HTMLElement = fixture.nativeElement;
    const checkboxes = element.querySelectorAll<HTMLInputElement>('.filter-group__checkbox');

    expect(checkboxes[0].checked).toBe(false);

    checkboxes[0].click();
    await fixture.whenStable();
    expect(checkboxes[0].checked).toBe(true);
    expect(checkboxes[1].checked).toBe(false);

    checkboxes[0].click();
    await fixture.whenStable();
    expect(checkboxes[0].checked).toBe(false);
  });
});
