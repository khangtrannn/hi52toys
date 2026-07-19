import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  output,
  signal,
} from '@angular/core';

import { Icon } from '@app/shared/icon/icon';

export interface DeliveryFieldValues {
  readonly country: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly company: string;
  readonly address: string;
  readonly apartment: string;
  readonly city: string;
  readonly state: string;
  readonly zip: string;
  readonly phone: string;
}

const REQUIRED_FIELDS = ['firstName', 'lastName', 'address', 'city'] as const;

type RequiredField = (typeof REQUIRED_FIELDS)[number];

@Component({
  selector: 'app-delivery-form',
  imports: [Icon],
  templateUrl: './delivery-form.html',
  styleUrl: './delivery-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DeliveryForm {
  readonly validChange = output<boolean>();

  protected readonly fields = signal<DeliveryFieldValues>({
    country: 'Vietnam',
    firstName: '',
    lastName: '',
    company: '',
    address: '',
    apartment: '',
    city: '',
    state: '',
    zip: '',
    phone: '',
  });

  protected readonly touched = signal<ReadonlySet<RequiredField>>(new Set());
  protected readonly submitted = signal(false);

  protected readonly missing = computed<ReadonlySet<RequiredField>>(() => {
    const values = this.fields();
    return new Set(REQUIRED_FIELDS.filter((field) => !values[field].trim()));
  });

  protected readonly valid = computed(() => this.missing().size === 0);

  constructor() {
    effect(() => {
      this.validChange.emit(this.valid());
    });
  }

  protected showError(field: RequiredField): boolean {
    return (this.touched().has(field) || this.submitted()) && this.missing().has(field);
  }

  protected onFieldInput(field: keyof DeliveryFieldValues, event: Event): void {
    const value = (event.target as HTMLInputElement | HTMLSelectElement).value;
    this.fields.update((current) => ({ ...current, [field]: value }));
  }

  protected onFieldBlur(field: RequiredField): void {
    this.touched.update((current) => new Set(current).add(field));
  }

  markAllTouched(): void {
    this.submitted.set(true);
  }
}
