import { RenderMode, ServerRoute } from '@angular/ssr';
import { SERVICES } from './core/data/services.data';

/** Every real page is prerendered to static HTML at build time. */
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'contact', renderMode: RenderMode.Prerender },
  {
    path: ':slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => SERVICES.map((s) => ({ slug: s.slug })),
  },
  // Unknown URLs get the client-rendered shell, which shows the 404 page.
  { path: '**', renderMode: RenderMode.Client },
];
