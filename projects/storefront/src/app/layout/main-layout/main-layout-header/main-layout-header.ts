import { Component, inject } from '@angular/core';

import { CartStore } from '@core/cart/cart-store';

import { Icon } from '../../../shared/icon/icon';

@Component({
  selector: 'app-main-layout-header',
  imports: [Icon],
  templateUrl: './main-layout-header.html',
  styleUrl: './main-layout-header.scss',
})
export class MainLayoutHeader {
  protected readonly cartStore = inject(CartStore);

  protected onCartToggle(event: Event): void {
    event.preventDefault();

    if (this.cartStore.isOpen()) {
      this.cartStore.close();
    } else {
      this.cartStore.open();
    }
  }
}
