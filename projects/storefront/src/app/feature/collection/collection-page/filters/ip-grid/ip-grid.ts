import { Component, input, signal } from '@angular/core';

import { IpFilterEntry } from '../collection-filter-types';

/**
 * Presentational thumbnail grid for the IP facet group. Selecting a tile
 * toggles local visual state only — it does not filter the product results.
 */
@Component({
  selector: 'app-ip-grid',
  templateUrl: './ip-grid.html',
  styleUrl: './ip-grid.scss',
})
export class IpGrid {
  readonly entries = input.required<readonly IpFilterEntry[]>();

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
