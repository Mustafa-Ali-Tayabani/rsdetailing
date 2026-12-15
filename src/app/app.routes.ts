import { inject } from '@angular/core';
import { CanMatchFn, ResolveFn, Routes } from '@angular/router';
import { findServiceDetail } from './core/data/services.data';
import { ServiceDetail } from './core/models/service.model';

/** Only known service slugs match the service page; anything else falls through to 404. */
const isService: CanMatchFn = (_route, segments) => !!findServiceDetail(segments[0]?.path ?? '');

const serviceResolver: ResolveFn<ServiceDetail> = (route) =>
  findServiceDetail(route.paramMap.get('slug') ?? '')!;

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home-page').then((m) => m.HomePage) },
  { path: 'contact', loadComponent: () => import('./pages/contact/contact-page').then((m) => m.ContactPage) },
  {
    path: ':slug',
    canMatch: [isService],
    resolve: { service: serviceResolver },
    loadComponent: () => import('./pages/service/service-page').then((m) => m.ServicePage),
  },
  { path: '**', loadComponent: () => import('./pages/not-found/not-found-page').then((m) => m.NotFoundPage) },
];
