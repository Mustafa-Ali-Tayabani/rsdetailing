import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { gsap } from 'gsap';
import { SERVICES } from '../../core/data/services.data';
import { CONTACT } from '../../core/data/site.data';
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

    <section class="cta" aria-label="Book">
      <div class="par"><img src="/img/garage.webp" alt="" loading="lazy" /></div>
      <div>
        <h2 class="ctah">Your car.<br />Our atelier.</h2>
        <div class="act">
          <a class="btn red" [routerLink]="[]" fragment="contact" data-cursor="Book"><span>Make an appointment</span></a>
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
  /** Three copies so the scrubbed row never shows a gap. */
  protected readonly marquee = Array.from({ length: 3 }, () => SERVICES.map((s) => s.marquee)).flat();

  constructor() {
    const title = 'Car Detailing in Geneva · Polishing & Ceramic · RS Detailing';
    const description =
      'Car and motorcycle detailing workshop in Carouge, Geneva: paint polishing, ceramic coating, interior care and bodywork. Packages from CHF 250.';
    inject(SeoService).set({
      title,
      description,
      path: '/',
      schema: [businessSchema(), websiteSchema(), webPageSchema({ path: '/', title, description }), faqSchema()],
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
