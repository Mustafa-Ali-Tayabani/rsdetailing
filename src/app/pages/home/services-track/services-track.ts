import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { gsap } from 'gsap';
import { I18n } from '../../../core/i18n/i18n.service';
import { MotionService } from '../../../core/services/motion.service';

/**
 * Service cards. On desktop the section pins and the cards slide sideways as you
 * scroll; on smaller screens they stack and fade in.
 */
@Component({
  selector: 'app-services-track',
  imports: [RouterLink],
  template: `
    <section class="svc" id="service">
      <div class="head">
        <div class="kicker"><i></i>{{ t.servicesTrack.kicker }}</div>
        <h2>{{ t.servicesTrack.title }}</h2>
      </div>
      <div class="track" #track>
        @for (s of services; track s.id) {
          <article class="card">
            <div class="ci"><img [src]="s.image" alt="" loading="lazy" /></div>
            <div class="ct">
              <h3>{{ s.name }}</h3>
              <p>{{ s.cardBlurb }}</p>
              <a class="more" [routerLink]="s.path" [attr.data-cursor]="t.cursor.open">{{ t.common.learnMore }}</a>
            </div>
          </article>
        }
      </div>
      <div class="prog"><i #progress></i></div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicesTrack {
  private readonly c = inject(I18n).content();
  protected readonly t = this.c.text;
  protected readonly services = this.c.services;
  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');
  private readonly progress = viewChild.required<ElementRef<HTMLElement>>('progress');

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const motion = inject(MotionService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (motion.reduce) return;
      const track = this.track().nativeElement;
      const bar = this.progress().nativeElement;
      const ctx = motion.context(host, () => {
        const mm = gsap.matchMedia();
        mm.add('(min-width: 901px)', () => {
          const dist = () => track.scrollWidth - innerWidth;
          const slide = gsap.to(track, {
            x: () => -dist(), ease: 'none',
            scrollTrigger: {
              trigger: '.svc', pin: true, start: 'top top', end: () => '+=' + dist(), scrub: 1,
              invalidateOnRefresh: true, onUpdate: (s) => (bar.style.width = s.progress * 100 + '%'),
            },
          });
          gsap.utils.toArray<HTMLElement>('.card .ci img').forEach((img) =>
            gsap.fromTo(img, { xPercent: -8 }, {
              xPercent: 8, ease: 'none',
              scrollTrigger: { trigger: img.closest('.card'), containerAnimation: slide, start: 'left right', end: 'right left', scrub: true },
            }),
          );
          gsap.to('.head', {
            opacity: 0, y: -40, ease: 'none',
            scrollTrigger: { trigger: '.svc', start: 'top top', end: () => '+=' + innerWidth * 0.35, scrub: true },
          });
          gsap.utils.toArray<HTMLElement>('.card .ct').forEach((ct) =>
            gsap.from(ct, {
              y: 60, opacity: 0, ease: 'power3.out',
              scrollTrigger: { trigger: ct.closest('.card'), containerAnimation: slide, start: 'left 75%', toggleActions: 'play none none reverse' },
            }),
          );
        });
        mm.add('(max-width: 900px)', () => {
          gsap.utils.toArray<HTMLElement>('.card').forEach((c) =>
            gsap.from(c, { y: 60, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: c, start: 'top 88%' } }),
          );
          gsap.utils.toArray<HTMLElement>('.card .ci img').forEach((img) =>
            gsap.fromTo(img, { yPercent: -6 }, {
              yPercent: 6, ease: 'none',
              scrollTrigger: { trigger: img.closest('.card'), start: 'top bottom', end: 'bottom top', scrub: true },
            }),
          );
        });
      });
      destroyRef.onDestroy(() => ctx?.revert());
    });
  }
}
