import { Component, computed, input, linkedSignal } from '@angular/core';

import { CollectionFilterGroup } from '../collection-filter-types';
import { FilterGroup } from '../filter-group/filter-group';
import { IpGrid } from '../ip-grid/ip-grid';
import { Icon } from '../../../../../shared/icon/icon';

/**
 * Collection filter sidebar container. Renders the product count and each facet
 * group as a collapsible accordion. Groups start expanded; collapsing is local
 * view state only. No option here filters the product results.
 */
@Component({
  selector: 'app-collection-filters',
  imports: [FilterGroup, Icon, IpGrid],
  templateUrl: './collection-filters.html',
  styleUrl: './collection-filters.scss',
})
export class CollectionFilters {
  readonly productCount = input.required<number>();
  readonly groups = input.required<readonly CollectionFilterGroup[]>();

  protected readonly countLabel = computed(() => `${this.productCount()} products`);

  private readonly openGroups = linkedSignal<readonly CollectionFilterGroup[], ReadonlySet<string>>(
    {
      source: this.groups,
      computation: (groups) => new Set(groups.map((group) => group.title)),
    },
  );

  protected isOpen(title: string): boolean {
    return this.openGroups().has(title);
  }

  protected toggleGroup(title: string): void {
    this.openGroups.update((current) => {
      const next = new Set(current);
      if (next.has(title)) {
        next.delete(title);
      } else {
        next.add(title);
      }
      return next;
    });
  }
}
