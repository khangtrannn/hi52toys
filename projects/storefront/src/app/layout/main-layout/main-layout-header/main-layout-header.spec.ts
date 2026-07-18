import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainLayoutHeader } from './main-layout-header';

describe('MainLayoutHeader', () => {
  let component: MainLayoutHeader;
  let fixture: ComponentFixture<MainLayoutHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainLayoutHeader],
    }).compileComponents();

    fixture = TestBed.createComponent(MainLayoutHeader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the reference header actions', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.brand')?.getAttribute('aria-label')).toContain('52TOYS');
    expect(compiled.querySelector('.primary-nav')?.textContent).toContain('NEW ARRIVALS');
    expect(compiled.querySelector('.rewards-link')?.textContent).toContain('Cosmo Rewards');
    expect(compiled.querySelector('[aria-label="Wishlist"] .icon-link__heart')).toBeTruthy();
    expect(compiled.querySelector('[aria-label="Cart"]')).toBeTruthy();
  });
});
