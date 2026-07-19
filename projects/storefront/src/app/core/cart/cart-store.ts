import { Injectable, computed, signal } from '@angular/core';

import { CartLine, CartLineInput } from './cart.types';

function lineId(input: Pick<CartLineInput, 'productId' | 'variantId'>): string {
  return input.variantId ? `${input.productId}:${input.variantId}` : input.productId;
}

@Injectable({ providedIn: 'root' })
export class CartStore {
  private readonly _lines = signal<readonly CartLine[]>([]);
  private readonly _isOpen = signal(false);

  readonly lines = this._lines.asReadonly();
  readonly isOpen = this._isOpen.asReadonly();

  readonly totalCount = computed(() => this._lines().reduce((sum, line) => sum + line.quantity, 0));

  readonly totalPrice = computed(() =>
    this._lines().reduce((sum, line) => sum + line.unitPrice * line.quantity, 0),
  );

  addItem(input: CartLineInput, quantity = 1): void {
    const id = lineId(input);

    this._lines.update((lines) => {
      const existing = lines.find((line) => line.id === id);

      if (existing) {
        return lines.map((line) =>
          line.id === id ? { ...line, quantity: line.quantity + quantity } : line,
        );
      }

      return [...lines, { ...input, id, quantity }];
    });

    this.open();
  }

  increment(id: string): void {
    this._lines.update((lines) =>
      lines.map((line) => (line.id === id ? { ...line, quantity: line.quantity + 1 } : line)),
    );
  }

  decrement(id: string): void {
    this._lines.update((lines) =>
      lines.flatMap((line) => {
        if (line.id !== id) {
          return [line];
        }

        return line.quantity <= 1 ? [] : [{ ...line, quantity: line.quantity - 1 }];
      }),
    );
  }

  open(): void {
    this._isOpen.set(true);
  }

  close(): void {
    this._isOpen.set(false);
  }

  seed(lines: readonly CartLine[]): void {
    this._lines.set(lines);
  }
}
