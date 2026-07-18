import { Routes } from '@angular/router';

export default <Routes>[
  {
    path: '',
    loadComponent: () =>
      import('./collection-page/collection-page').then((m) => m.CollectionPage),
  },
];
