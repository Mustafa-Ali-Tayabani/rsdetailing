import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SERVICES } from '../../core/data/services.data';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink],
  template: `
    <header class="phero phero-short" id="top">
      <div class="bg"><img src="/img/street.webp" alt="" /></div>
      <div class="in">
        <div class="crumb"><a routerLink="/">Home</a> / <b>Not found</b></div>
        <h1>Wrong turn</h1>
        <p>This page does not exist. Try one of our services, or head back to the start.</p>
        <div class="act">
          <a class="btn red" routerLink="/"><span>Back to the home page</span></a>
          <a class="btn line" routerLink="/contact"><span>Contact us</span></a>
        </div>
      </div>
    </header>
    <section class="band">
      <div class="wrap nf-links">
        @for (s of services; track s.slug) {
          <a class="btn line" [routerLink]="['/', s.slug]"><span>{{ s.name }}</span></a>
        }
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundPage {
  protected readonly services = SERVICES;

  constructor() {
    inject(SeoService).set({ title: 'Page not found · RS Detailing', description: 'This page does not exist.', path: '/404', noindex: true });
  }
}
