import { Routes } from '@angular/router';

export default [
  {
    path: '',
    loadComponent: () => import('./collection-page/collection-page').then((m) => m.CollectionPage),
  },
] as Routes;
