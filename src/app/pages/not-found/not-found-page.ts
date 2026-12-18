import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../../core/i18n/i18n.service';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink],
  template: `
    <header class="phero phero-short" id="top">
      <div class="bg"><img src="/img/street.webp" alt="" /></div>
      <div class="in">
        <div class="crumb"><a [routerLink]="c.paths.home">{{ t.common.home }}</a> / <b>{{ t.notFound.crumb }}</b></div>
        <h1>{{ t.notFound.title }}</h1>
        <p>{{ t.notFound.lede }}</p>
        <div class="act">
          <a class="btn red" [routerLink]="c.paths.home"><span>{{ t.notFound.back }}</span></a>
          <a class="btn line" [routerLink]="c.paths.contact"><span>{{ t.notFound.contact }}</span></a>
        </div>
      </div>
    </header>
    <section class="band">
      <div class="wrap nf-links">
        @for (s of c.services; track s.id) {
          <a class="btn line" [routerLink]="s.path"><span>{{ s.name }}</span></a>
        }
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundPage {
  protected readonly c = inject(I18n).content();
  protected readonly t = this.c.text;

  constructor() {
    inject(SeoService).set({
      title: this.t.seo.notFoundTitle,
      description: this.t.seo.notFoundDescription,
      // The language switch leads to the other language's home page.
      paths: { fr: '/', en: '/en' },
      noindex: true,
    });
  }
}
