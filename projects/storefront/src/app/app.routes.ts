import { Routes } from '@angular/router';
import { MainLayout } from '@layout/main-layout/main-layout/main-layout';
import { CheckoutLayout } from '@layout/checkout-layout/checkout-layout/checkout-layout';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('@feature/home/home/home').then((m) => m.Home),
      },
      {
        path: 'collections/all',
        loadComponent: () =>
          import('@feature/catalog/catalog/catalog').then((m) => m.Catalog),
      },
      {
        path: 'collections/:collectionSlug',
        loadComponent: () =>
          import('@feature/catalog/catalog/catalog').then((m) => m.Catalog),
      },
      {
        path: 'products/:productSlug',
        loadComponent: () =>
          import('@feature/product/product/product').then((m) => m.Product),
      },
      {
        path: 'cart',
        loadComponent: () =>
          import('@feature/cart/cart/cart').then((m) => m.Cart),
      },
      {
        path: 'pages/:pageSlug',
        loadComponent: () =>
          import('@feature/content-page/content-page/content-page').then(
            (m) => m.ContentPage,
          ),
      },
    ],
  },
  {
    path: 'checkout',
    component: CheckoutLayout,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('@feature/checkout/checkout/checkout').then(
            (m) => m.Checkout,
          ),
      },
    ],
  },
];
