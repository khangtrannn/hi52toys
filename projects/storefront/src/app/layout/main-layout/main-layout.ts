import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { CartStore } from '@core/cart/cart-store';

import { CartDrawer } from './cart-drawer/cart-drawer';
import { MainLayoutHeader } from './main-layout-header/main-layout-header';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, MainLayoutHeader, CartDrawer],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
})
export class MainLayout {
  protected readonly cartStore = inject(CartStore);
}
