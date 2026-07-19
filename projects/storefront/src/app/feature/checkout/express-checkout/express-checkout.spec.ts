import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpressCheckout } from './express-checkout';

describe('ExpressCheckout', () => {
  let component: ExpressCheckout;
  let fixture: ComponentFixture<ExpressCheckout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpressCheckout],
    }).compileComponents();

    fixture = TestBed.createComponent(ExpressCheckout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
