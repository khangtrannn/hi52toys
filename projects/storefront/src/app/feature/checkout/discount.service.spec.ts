import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { DiscountService } from './discount.service';

describe(DiscountService.name, () => {
  let service: DiscountService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [DiscountService] });
    service = TestBed.inject(DiscountService);
  });

  it('starts idle with no discount applied', () => {
    expect(service.status()).toBe('idle');
    expect(service.percentOff()).toBe(0);
  });

  it('applies the SAVE10 fixture code', () => {
    service.apply('SAVE10');

    expect(service.status()).toBe('applied');
    expect(service.percentOff()).toBe(10);
    expect(service.applied()?.code).toBe('SAVE10');
  });

  it('accepts the fixture code case-insensitively', () => {
    service.apply('save10');

    expect(service.status()).toBe('applied');
    expect(service.percentOff()).toBe(10);
  });

  it('rejects an unknown code', () => {
    service.apply('NOTREAL');

    expect(service.status()).toBe('invalid');
    expect(service.percentOff()).toBe(0);
  });

  it('clears the applied discount on remove', () => {
    service.apply('SAVE10');
    service.remove();

    expect(service.status()).toBe('idle');
    expect(service.applied()).toBeNull();
    expect(service.percentOff()).toBe(0);
  });
});
