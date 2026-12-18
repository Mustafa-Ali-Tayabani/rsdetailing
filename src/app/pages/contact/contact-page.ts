import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT } from '../../core/data/site.data';
import { I18n } from '../../core/i18n/i18n.service';
import { localePath } from '../../core/i18n/lang';
import { MotionService } from '../../core/services/motion.service';
import { SeoService } from '../../core/services/seo.service';
import { breadcrumbSchema, businessSchema, webPageSchema } from '../../core/seo/structured-data';
import { ContactSection } from '../../shared/contact-section/contact-section';
import { LocationMap } from '../../shared/location-map/location-map';

@Component({
  selector: 'app-contact-page',
  imports: [RouterLink, ContactSection, LocationMap],
  template: `
    <header class="phero phero-short" id="top">
      <div class="bg"><img src="/img/garage.webp" alt="" /></div>
      <div class="in">
        <div class="crumb"><a [routerLink]="c.paths.home">{{ t.common.home }}</a> / <b>{{ t.contactPage.title }}</b></div>
        <h1>{{ t.contactPage.title }}</h1>
        <p>{{ t.contactPage.lede }}</p>
        <div class="act">
          <a class="btn red" [href]="contact.phoneHref"><span>{{ contact.phone }}</span></a>
          <a class="btn line" [href]="'mailto:' + contact.email"><span>{{ contact.email }}</span></a>
        </div>
      </div>
    </header>

    <app-contact-section [kicker]="t.contactPage.formKicker" lede="" />

    <section class="band band-flush">
      <div class="wrap"><app-location-map /></div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactPage {
  protected readonly contact = CONTACT;
  protected readonly c = inject(I18n).content();
  protected readonly t = this.c.text;

  constructor() {
    const c = this.c;
    const title = c.text.seo.contactTitle;
    const description = c.text.seo.contactDescription(CONTACT.phone, CONTACT.email);
    const path = c.paths.contact;
    inject(SeoService).set({
      title,
      description,
      paths: { fr: localePath('fr', '/contact'), en: localePath('en', '/contact') },
      schema: [
        businessSchema(c),
        webPageSchema(c, { path, title, description, type: 'ContactPage' }),
        breadcrumbSchema([
          { name: c.text.common.home, path: c.paths.home },
          { name: c.text.contactPage.title, path },
        ]),
      ],
    });
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const motion = inject(MotionService);
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const ctx = motion.reveals(host);
      destroyRef.onDestroy(() => ctx?.revert());
    });
  }
}
