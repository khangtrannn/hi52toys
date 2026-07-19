import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'collections/all', renderMode: RenderMode.Prerender },
  { path: 'collections/:collectionSlug', renderMode: RenderMode.Server },
  { path: 'products/:productSlug', renderMode: RenderMode.Server },
  { path: 'cart', renderMode: RenderMode.Server },
  { path: 'pages/:pageSlug', renderMode: RenderMode.Server },
  { path: 'checkout', renderMode: RenderMode.Server },
  { path: 'pattern/cart-drawer', renderMode: RenderMode.Server },
  { path: 'pattern/checkout', renderMode: RenderMode.Server },
];
