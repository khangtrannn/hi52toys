import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';

import { CartStore } from './cart-store';
import { CartLineInput } from './cart.types';

const ITEM_A: CartLineInput = {
  productId: 'a',
  name: 'Product A',
  href: '/products/a',
  unitPrice: 10,
  image: { src: 'a.webp', alt: 'Product A', width: 100, height: 100 },
};

const ITEM_A_VARIANT_2: CartLineInput = {
  ...ITEM_A,
  variantId: 'small',
  variantLabel: 'Small',
};

function setup(): CartStore {
  TestBed.configureTestingModule({});
  return TestBed.inject(CartStore);
}

describe(CartStore.name, () => {
  it('starts empty and closed', () => {
    const store = setup();

    expect(store.lines()).toEqual([]);
    expect(store.isOpen()).toBe(false);
    expect(store.totalCount()).toBe(0);
    expect(store.totalPrice()).toBe(0);
  });

  it('adds a new line and opens the drawer', () => {
    const store = setup();

    store.addItem(ITEM_A);

    expect(store.lines().length).toBe(1);
    expect(store.lines()[0].quantity).toBe(1);
    expect(store.isOpen()).toBe(true);
  });

  it('increments quantity instead of duplicating a line for the same product/variant', () => {
    const store = setup();

    store.addItem(ITEM_A);
    store.addItem(ITEM_A);

    expect(store.lines().length).toBe(1);
    expect(store.lines()[0].quantity).toBe(2);
    expect(store.totalCount()).toBe(2);
  });

  it('treats a different variant of the same product as a separate line', () => {
    const store = setup();

    store.addItem(ITEM_A);
    store.addItem(ITEM_A_VARIANT_2);

    expect(store.lines().length).toBe(2);
  });

  it('computes total price from unit price times quantity across lines', () => {
    const store = setup();

    store.addItem(ITEM_A, 2);
    store.addItem(ITEM_A_VARIANT_2, 3);

    expect(store.totalPrice()).toBe(10 * 2 + 10 * 3);
  });

  it('increments and decrements a line by id', () => {
    const store = setup();
    store.addItem(ITEM_A);
    const id = store.lines()[0].id;

    store.increment(id);
    expect(store.lines()[0].quantity).toBe(2);

    store.decrement(id);
    expect(store.lines()[0].quantity).toBe(1);
  });

  it('removes the line when decrementing at quantity 1', () => {
    const store = setup();
    store.addItem(ITEM_A);
    const id = store.lines()[0].id;

    store.decrement(id);

    expect(store.lines()).toEqual([]);
  });

  it('opens and closes independently of line state', () => {
    const store = setup();

    store.open();
    expect(store.isOpen()).toBe(true);

    store.close();
    expect(store.isOpen()).toBe(false);
  });

  it('seed replaces cart contents for deterministic fixtures', () => {
    const store = setup();
    store.addItem(ITEM_A);

    store.seed([{ ...ITEM_A, id: 'seeded', quantity: 5 }]);

    expect(store.lines().length).toBe(1);
    expect(store.lines()[0].id).toBe('seeded');
    expect(store.lines()[0].quantity).toBe(5);
  });
});
