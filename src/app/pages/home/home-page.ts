import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { gsap } from 'gsap';
import { CONTACT } from '../../core/data/site.data';
import { I18n } from '../../core/i18n/i18n.service';
import { MotionService } from '../../core/services/motion.service';
import { SeoService } from '../../core/services/seo.service';
import { businessSchema, faqSchema, webPageSchema, websiteSchema } from '../../core/seo/structured-data';
import { ContactSection } from '../../shared/contact-section/contact-section';
import { Advantages } from './advantages/advantages';
import { Faq } from './faq/faq';
import { FilmHero } from './film-hero/film-hero';
import { Partners } from './partners/partners';
import { Pricing } from './pricing/pricing';
import { RecentWork } from './recent-work/recent-work';
import { ServicesTrack } from './services-track/services-track';
import { Welcome } from './welcome/welcome';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, FilmHero, Welcome, ServicesTrack, Pricing, Advantages, Partners, RecentWork, Faq, ContactSection],
  template: `
    <app-film-hero />
    <app-welcome />

    <div class="marq" aria-hidden="true">
      <div class="row">
        @for (w of marquee; track $index) {
          <span>{{ w }}<b>.</b></span>
        }
      </div>
    </div>

    <app-services-track />
    <app-pricing />
    <app-advantages />
    <app-partners />
    <app-recent-work />
    <app-faq />

    <section class="cta" [attr.aria-label]="t.homeCta.label">
      <div class="par"><img src="/img/garage.webp" alt="" loading="lazy" /></div>
      <div>
        <h2 class="ctah">{{ t.homeCta.line1 }}<br />{{ t.homeCta.line2 }}</h2>
        <div class="act">
          <a class="btn red" [routerLink]="[]" fragment="contact" [attr.data-cursor]="t.cursor.book"><span>{{ t.nav.book }}</span></a>
          <a class="btn line" [href]="contact.phoneHref"><span>{{ contact.phone }}</span></a>
        </div>
      </div>
    </section>

    <app-contact-section />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {
  protected readonly contact = CONTACT;
  private readonly c = inject(I18n).content();
  protected readonly t = this.c.text;
  /** Three copies so the scrubbed row never shows a gap. */
  protected readonly marquee = Array.from({ length: 3 }, () => this.c.services.map((s) => s.marquee)).flat();

  constructor() {
    const c = this.c;
    const title = c.text.seo.homeTitle;
    const description = c.text.seo.homeDescription;
    const path = c.paths.home;
    inject(SeoService).set({
      title,
      description,
      paths: { fr: '/', en: '/en' },
      schema: [businessSchema(c), websiteSchema(), webPageSchema(c, { path, title, description }), faqSchema(c)],
    });

    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const motion = inject(MotionService);
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const reveals = motion.reveals(host);
      const own = motion.reduce
        ? null
        : motion.context(host, () => {
            gsap.fromTo('.marq .row', { xPercent: 0 }, {
              xPercent: -33.33, ease: 'none',
              scrollTrigger: { trigger: '.marq', start: 'top bottom', end: 'bottom top', scrub: 0.6 },
            });
            gsap.fromTo('.ctah', { scale: 0.7, opacity: 0.2 }, {
              scale: 1, opacity: 1, ease: 'none',
              scrollTrigger: { trigger: '.cta', start: 'top 80%', end: 'center center', scrub: true },
            });
          });
      destroyRef.onDestroy(() => {
        reveals?.revert();
        own?.revert();
      });
    });
  }
}
