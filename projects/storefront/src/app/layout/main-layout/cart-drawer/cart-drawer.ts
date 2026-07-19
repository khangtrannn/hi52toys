import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';

import { CartStore } from '@core/cart/cart-store';
import { formatMoney } from '@core/cart/money';

import { Icon } from '../../../shared/icon/icon';
import { CartItemRow } from './cart-item-row/cart-item-row';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

@Component({
  selector: 'app-cart-drawer',
  imports: [Icon, CartItemRow, RouterLink],
  templateUrl: './cart-drawer.html',
  styleUrl: './cart-drawer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'onEscape()',
  },
})
export class CartDrawer {
  protected readonly cartStore = inject(CartStore);
  private readonly platformId = inject(PLATFORM_ID);

  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');

  protected readonly totalLabel = computed(() => formatMoney(this.cartStore.totalPrice()));

  private lastFocusedElement: HTMLElement | null = null;
  private scrollbarCompensation = 0;

  constructor() {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    effect(() => {
      if (this.cartStore.isOpen()) {
        this.lastFocusedElement = document.activeElement as HTMLElement | null;
        this.lockScroll();
        queueMicrotask(() => this.focusPanel());
      } else {
        this.unlockScroll();
        this.lastFocusedElement?.focus();
        this.lastFocusedElement = null;
      }
    });

    inject(DestroyRef).onDestroy(() => this.unlockScroll());
  }

  protected onEscape(): void {
    if (this.cartStore.isOpen()) {
      this.cartStore.close();
    }
  }

  protected onBackdropClick(): void {
    this.cartStore.close();
  }

  protected onClose(): void {
    this.cartStore.close();
  }

  protected onPanelKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Tab') {
      return;
    }

    const focusable = this.getFocusableElements();
    if (focusable.length === 0) {
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  private focusPanel(): void {
    const focusable = this.getFocusableElements();
    (focusable[0] ?? this.panel().nativeElement).focus();
  }

  private getFocusableElements(): HTMLElement[] {
    return Array.from(this.panel().nativeElement.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
  }

  private lockScroll(): void {
    const root = document.documentElement;
    const usesOverlayScrollbar =
      typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
    this.scrollbarCompensation = usesOverlayScrollbar ? 0 : window.innerWidth - root.clientWidth;
    root.style.overflow = 'hidden';

    if (this.scrollbarCompensation > 0) {
      root.style.paddingRight = `${this.scrollbarCompensation}px`;
    }
  }

  private unlockScroll(): void {
    const root = document.documentElement;
    root.style.overflow = '';
    root.style.paddingRight = '';
  }
}
