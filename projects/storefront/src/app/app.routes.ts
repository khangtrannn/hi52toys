import { Routes } from '@angular/router';
import { MainLayout } from '@layout/main-layout/main-layout';
import { CheckoutLayout } from '@layout/checkout-layout/checkout-layout';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'collections/all',
      },
      {
        path: 'collections/all',
        loadChildren: () => import('@feature/collection/collection.routes'),
      },
      {
        path: 'collections/:collectionSlug',
        loadChildren: () => import('@feature/collection/collection.routes'),
      },
      {
        path: 'products/:productSlug',
        loadComponent: () => import('@feature/product/product').then((m) => m.Product),
      },
      {
        path: 'cart',
        loadComponent: () => import('@feature/cart/cart').then((m) => m.Cart),
      },
      {
        path: 'pages/:pageSlug',
        loadComponent: () =>
          import('@feature/content-page/content-page').then((m) => m.ContentPage),
      },
    ],
  },
  {
    path: 'checkout',
    component: CheckoutLayout,
    children: [
      {
        path: '',
        loadComponent: () => import('@feature/checkout/checkout').then((m) => m.Checkout),
      },
    ],
  },
  {
    path: 'pattern/cart-drawer',
    loadComponent: () =>
      import('@pattern/cart-drawer/cart-drawer-pattern').then((m) => m.CartDrawerPattern),
  },
  {
    path: 'pattern/checkout',
    loadComponent: () =>
      import('@pattern/checkout/checkout-pattern/checkout-pattern').then(
        (m) => m.CheckoutPattern,
      ),
  },
];
