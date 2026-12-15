import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT } from '../../core/data/site.data';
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
        <div class="crumb"><a routerLink="/">Home</a> / <b>Contact</b></div>
        <h1>Contact</h1>
        <p>Make an appointment at our workshop in Carouge. Call us, write to us, or send the form and we will come back to you with a quote.</p>
        <div class="act">
          <a class="btn red" [href]="contact.phoneHref"><span>{{ contact.phone }}</span></a>
          <a class="btn line" [href]="'mailto:' + contact.email"><span>{{ contact.email }}</span></a>
        </div>
      </div>
    </header>

    <app-contact-section kicker="Write to us" lede="" />

    <section class="band band-flush">
      <div class="wrap"><app-location-map /></div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactPage {
  protected readonly contact = CONTACT;

  constructor() {
    const title = 'Contact & Directions · RS Detailing Carouge, Geneva';
    const description = `Book car detailing in Carouge, Geneva: call ${CONTACT.phone} or write to ${CONTACT.email}. Open Monday to Friday, 9:00 to 17:00.`;
    inject(SeoService).set({
      title,
      description,
      path: '/contact',
      schema: [
        businessSchema(),
        webPageSchema({ path: '/contact', title, description, type: 'ContactPage' }),
        breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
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
