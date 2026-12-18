import { RenderMode, ServerRoute } from '@angular/ssr';
import { SERVICES } from './core/data/services.data';

/** Every real page, in both languages, is prerendered to static HTML at build time. */
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'contact', renderMode: RenderMode.Prerender },
  {
    path: ':slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => SERVICES.fr.map((s) => ({ slug: s.slug })),
  },
  { path: 'en', renderMode: RenderMode.Prerender },
  { path: 'en/contact', renderMode: RenderMode.Prerender },
  {
    path: 'en/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => SERVICES.en.map((s) => ({ slug: s.slug })),
  },
  // Unknown URLs get the client-rendered shell, which shows the 404 page.
  { path: 'en/**', renderMode: RenderMode.Client },
  { path: '**', renderMode: RenderMode.Client },
];
