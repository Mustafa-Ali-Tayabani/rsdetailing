import {
  ChangeDetectionStrategy, Component, ElementRef, afterRenderEffect, computed, effect, inject, input,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { gsap } from 'gsap';
import { nextService, serviceById } from '../../core/data/services.data';
import { I18n } from '../../core/i18n/i18n.service';
import { Service } from '../../core/models/service.model';
import { LoaderService } from '../../core/services/loader.service';
import { MotionService } from '../../core/services/motion.service';
import { SeoService } from '../../core/services/seo.service';
import {
  breadcrumbSchema, businessSchema, serviceSchema, webPageSchema,
} from '../../core/seo/structured-data';
import { ContactSection } from '../../shared/contact-section/contact-section';
import { Media } from '../../shared/media';

/**
 * One page per service (/polishing, /ceramic, …). The route resolver hands in the
 * service, so moving from one service to the next reuses this component.
 */
@Component({
  selector: 'app-service-page',
  templateUrl: './service-page.html',
  imports: [RouterLink, Media, ContactSection],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicePage {
  /** Bound from the route's resolved data. */
  readonly service = input.required<Service>();

  protected readonly c = inject(I18n).content();
  protected readonly t = this.c.text;
  protected readonly next = computed(() => nextService(this.c.lang, this.service().id));
  /** The headline split into words of characters, for the letter-by-letter entrance. */
  protected readonly headlineWords = computed(() => this.service().name.split(' ').map((w) => [...w]));
  /** Letters in the longest headline word; the CSS sizes the headline so it fits. */
  protected readonly longestWord = computed(() => Math.max(...this.headlineWords().map((w) => w.length)));

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly motion = inject(MotionService);
  private readonly loader = inject(LoaderService);

  constructor() {
    const seo = inject(SeoService);
    // A plain effect also runs while prerendering, so each page's HTML carries its own title.
    effect(() => {
      const s = this.service();
      const c = this.c;
      seo.set({
        title: s.metaTitle,
        description: s.metaDescription,
        paths: { fr: serviceById('fr', s.id).path, en: serviceById('en', s.id).path },
        schema: [
          businessSchema(c),
          webPageSchema(c, { path: s.path, title: s.metaTitle, description: s.metaDescription }),
          serviceSchema(c, s),
          breadcrumbSchema([
            { name: c.text.common.home, path: c.paths.home },
            { name: c.text.nav.services, path: c.paths.home + '#service' },
            { name: s.name, path: s.path },
          ]),
        ],
      });
    });

    // Browser only. Re-runs when the service changes (e.g. via "Next service"),
    // tearing down the previous page's animations before building the new ones.
    afterRenderEffect((onCleanup) => {
      this.service();
      const reveals = this.motion.reveals(this.host);
      const hero = this.motion.reduce ? null : this.motion.context(this.host, (ctx) => this.heroMotion(ctx));
      onCleanup(() => {
        reveals?.revert();
        hero?.revert();
      });
    });
  }

  private heroMotion(ctx: gsap.Context): void {
    // Wait for the intro to clear; ctx.add keeps these tweens revertible.
    this.loader.whenDone(() => ctx.add(() => {
      gsap.from('.phero h1 .ch', { yPercent: 110, opacity: 0, rotate: 6, stagger: 0.035, duration: 0.9, ease: 'power4.out' });
      gsap.from('.phero .crumb, .phero p, .phero .act, .phero .price-tag', {
        y: 30, opacity: 0, stagger: 0.1, duration: 0.9, delay: 0.3, ease: 'power3.out',
      });
    }));
    gsap.to('.phero .bg', {
      yPercent: 18, ease: 'none',
      scrollTrigger: { trigger: '.phero', start: 'top top', end: 'bottom top', scrub: true },
    });
    gsap.to('.phero .in', {
      yPercent: -30, opacity: 0, ease: 'none',
      scrollTrigger: { trigger: '.phero', start: 'center center', end: 'bottom top', scrub: true },
    });
    gsap.from('.nextsvc b', {
      xPercent: -12, opacity: 0, ease: 'none',
      scrollTrigger: { trigger: '.nextsvc', start: 'top bottom', end: 'center center', scrub: true },
    });
  }
}
