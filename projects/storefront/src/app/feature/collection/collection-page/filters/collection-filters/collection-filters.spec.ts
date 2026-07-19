import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';

import { CollectionFilterGroup } from '../collection-filter-types';
import { CollectionFilters } from './collection-filters';

const groups: readonly CollectionFilterGroup[] = [
  {
    kind: 'checkbox',
    title: 'CATEGORY',
    options: [{ label: 'BLIND BOXES', count: 100, value: 'BLIND BOXES' }],
  },
  {
    kind: 'ip',
    title: 'IP',
    entries: [{ label: 'ZOGGY', value: 'zoggy', imageUrl: 'https://example.com/zoggy.webp' }],
  },
];

@Component({
  imports: [CollectionFilters],
  template: `<app-collection-filters [productCount]="count()" [groups]="groups()" />`,
})
class CollectionFiltersHost {
  readonly count = signal(188);
  readonly groups = signal(groups);
}

describe(CollectionFilters.name, () => {
  async function setup(): Promise<ComponentFixture<CollectionFiltersHost>> {
    await TestBed.configureTestingModule({
      imports: [CollectionFiltersHost],
    }).compileComponents();

    const fixture = TestBed.createComponent(CollectionFiltersHost);
    await fixture.whenStable();

    return fixture;
  }

  it('renders the product count and both group types expanded by default', async () => {
    const fixture = await setup();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('.collection-filters__count')?.textContent?.trim()).toBe(
      '188 products',
    );
    expect(element.querySelector('app-filter-group')).not.toBeNull();
    expect(element.querySelector('app-ip-grid')).not.toBeNull();
    expect(element.querySelectorAll('.collection-filters__content')).toHaveLength(2);
  });

  it('collapses and re-expands a group when its header is clicked', async () => {
    const fixture = await setup();
    const element: HTMLElement = fixture.nativeElement;
    const firstSummary = element.querySelector<HTMLButtonElement>('.collection-filters__summary')!;

    expect(firstSummary.getAttribute('aria-expanded')).toBe('true');
    expect(element.querySelector('app-filter-group')).not.toBeNull();

    firstSummary.click();
    await fixture.whenStable();
    expect(firstSummary.getAttribute('aria-expanded')).toBe('false');
    expect(element.querySelector('app-filter-group')).toBeNull();
    expect(element.querySelector('app-ip-grid')).not.toBeNull();

    firstSummary.click();
    await fixture.whenStable();
    expect(firstSummary.getAttribute('aria-expanded')).toBe('true');
    expect(element.querySelector('app-filter-group')).not.toBeNull();
  });
});
