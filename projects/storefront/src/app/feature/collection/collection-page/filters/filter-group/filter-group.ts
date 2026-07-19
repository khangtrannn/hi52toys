import { Component, input, signal } from '@angular/core';

import { FilterOption } from '../collection-filter-types';

/**
 * Presentational checkbox list for a single facet group (CATEGORY, LIFESTYLE
 * ACCESSORIES, AVAILABILITY). Checking an option toggles local visual state
 * only — it does not filter the product results.
 */
@Component({
  selector: 'app-filter-group',
  templateUrl: './filter-group.html',
  styleUrl: './filter-group.scss',
})
export class FilterGroup {
  readonly options = input.required<readonly FilterOption[]>();

  private readonly selected = signal<ReadonlySet<string>>(new Set());

  protected isSelected(value: string): boolean {
    return this.selected().has(value);
  }

  protected toggle(value: string): void {
    this.selected.update((current) => {
      const next = new Set(current);
      if (next.has(value)) {
        next.delete(value);
      } else {
        next.add(value);
      }
      return next;
    });
  }
}
