import { inject } from '@angular/core';
import { CanMatchFn, ResolveFn, Routes } from '@angular/router';
import { findService } from './core/data/services.data';
import { I18n } from './core/i18n/i18n.service';
import { Lang } from './core/i18n/lang';
import { Service } from './core/models/service.model';

/** Only this language's service slugs match the service page; anything else falls through to 404. */
const isService =
  (lang: Lang): CanMatchFn =>
  (_route, segments) =>
    !!findService(lang, segments[0]?.path ?? '');

const serviceResolver =
  (lang: Lang): ResolveFn<Service> =>
  (route) =>
    findService(lang, route.paramMap.get('slug') ?? '')!;

/** Switches the language before any page of that language is created. */
const useLanguage =
  (lang: Lang): ResolveFn<Lang> =>
  () => {
    inject(I18n).use(lang);
    return lang;
  };

/** The same pages in each language. */
function pages(lang: Lang): Routes {
  return [
    { path: '', loadComponent: () => import('./pages/home/home-page').then((m) => m.HomePage) },
    { path: 'contact', loadComponent: () => import('./pages/contact/contact-page').then((m) => m.ContactPage) },
    {
      path: ':slug',
      canMatch: [isService(lang)],
      resolve: { service: serviceResolver(lang) },
      loadComponent: () => import('./pages/service/service-page').then((m) => m.ServicePage),
    },
    { path: '**', loadComponent: () => import('./pages/not-found/not-found-page').then((m) => m.NotFoundPage) },
  ];
}

/** French at the root (/, /polissage, /contact), English under /en (/en, /en/polishing, /en/contact). */
export const routes: Routes = [
  { path: 'en', resolve: { lang: useLanguage('en') }, children: pages('en') },
  { path: '', resolve: { lang: useLanguage('fr') }, children: pages('fr') },
];
