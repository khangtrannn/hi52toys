import { Injectable, computed, signal } from '@angular/core';

export type DiscountStatus = 'idle' | 'applied' | 'invalid';

interface AppliedDiscount {
  readonly code: string;
  readonly percentOff: number;
}

/**
 * Front-end-only fixture codes for local discount testing.
 * Not connected to any real store promotion or backend.
 */
const FIXTURE_CODES: Readonly<Record<string, number>> = {
  SAVE10: 10,
};

@Injectable()
export class DiscountService {
  private readonly _applied = signal<AppliedDiscount | null>(null);
  private readonly _status = signal<DiscountStatus>('idle');

  readonly applied = this._applied.asReadonly();
  readonly status = this._status.asReadonly();

  readonly percentOff = computed(() => this._applied()?.percentOff ?? 0);

  apply(code: string): void {
    const percentOff = FIXTURE_CODES[code.trim().toUpperCase()];

    if (percentOff === undefined) {
      this._applied.set(null);
      this._status.set('invalid');
      return;
    }

    this._applied.set({ code: code.trim().toUpperCase(), percentOff });
    this._status.set('applied');
  }

  remove(): void {
    this._applied.set(null);
    this._status.set('idle');
  }
}
