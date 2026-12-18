import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject, signal } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { I18n } from '../../../core/i18n/i18n.service';
import { MotionService } from '../../../core/services/motion.service';

/** A sticky picture with a counter; each advantage lights up as it crosses the middle of the screen. */
@Component({
  selector: 'app-advantages',
  template: `
    <section class="band" id="avantages">
      <div class="wrap adv">
        <div class="sticky">
          <img src="/ig/ig10.webp" alt="" loading="lazy" class="advimg" />
          <div class="count"><span>{{ counter() }}</span><small> / {{ pad(items.length) }}</small></div>
        </div>
        <div>
          <div class="kicker"><i></i>{{ t.advantages.kicker }}</div>
          <h2>{{ t.advantages.title }}</h2>
          <div class="alist">
            @for (a of items; track a.title; let k = $index) {
              <div class="it" [class.on]="k === active()"><h3 class="h-plain"><b>{{ a.title }}</b></h3><p>{{ a.text }}</p></div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Advantages {
  protected readonly t = inject(I18n).t();
  protected readonly items = this.t.advantages.items;
  protected readonly active = signal(-1);
  protected readonly counter = () => this.pad(Math.max(0, this.active()) + 1);
  protected pad = (n: number) => String(n).padStart(2, '0');

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const motion = inject(MotionService);
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const ctx = motion.context(host, () => {
        if (!motion.reduce) {
          gsap.fromTo('.advimg', { yPercent: -6, scale: 1.15 }, {
            yPercent: 6, scale: 1, ease: 'none',
            scrollTrigger: { trigger: '#avantages', start: 'top bottom', end: 'bottom top', scrub: true },
          });
        }
        gsap.utils.toArray<HTMLElement>('.alist .it').forEach((it, k) =>
          ScrollTrigger.create({
            trigger: it, start: 'top 60%', end: 'bottom 40%',
            onToggle: (s) => {
              if (s.isActive) this.active.set(k);
              else if (this.active() === k) this.active.set(-1);
            },
          }),
        );
      });
      destroyRef.onDestroy(() => ctx?.revert());
    });
  }
}
