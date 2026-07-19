/**
 * Data shapes for the collection filter sidebar.
 *
 * The sidebar is a static, reverse-engineered reconstruction of the live
 * hi52toys facet panel. It carries no filtering logic — the values below are
 * presentational content only.
 */

export interface FilterOption {
  readonly label: string;
  readonly count: number;
  readonly value: string;
}

export interface CheckboxFilterGroup {
  readonly kind: 'checkbox';
  readonly title: string;
  readonly options: readonly FilterOption[];
}

export interface IpFilterEntry {
  readonly label: string;
  readonly value: string;
  readonly imageUrl: string;
}

export interface IpFilterGroup {
  readonly kind: 'ip';
  readonly title: string;
  readonly entries: readonly IpFilterEntry[];
}

export type CollectionFilterGroup = CheckboxFilterGroup | IpFilterGroup;
