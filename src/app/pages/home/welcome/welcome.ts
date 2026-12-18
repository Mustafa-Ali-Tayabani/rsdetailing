import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import { gsap } from 'gsap';
import { I18n } from '../../../core/i18n/i18n.service';
import { MotionService } from '../../../core/services/motion.service';

@Component({
  selector: 'app-welcome',
  template: `
    <section class="band welcome" id="atelier">
      <div class="imgbox" #imgbox><img src="/ig/ig3.webp" [alt]="t.welcome.imageAlt" loading="lazy" /></div>
      <div class="wrap">
        <div class="kicker"><i></i>{{ t.welcome.kicker }}</div>
        <h2 class="rv welcome-title">{{ t.welcome.title }}</h2>
        <!-- Split into words so they light up one by one as you scroll. -->
        <p class="statement" #statement>
          @for (w of words; track $index) {<span class="w">{{ w }}</span>{{ ' ' }}}
        </p>
        <p class="lede welcome-lede">{{ t.welcome.lede }}</p>
        <div class="exp"><b>20+</b><span>{{ t.welcome.years }}</span></div>
        <div class="feats rv-group">
          @for (f of features; track f.title) {
            <div class="rv">
              <svg viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                @for (d of f.icon; track $index) {
                  <path [attr.d]="d" />
                }
              </svg>
              <h3 class="h-plain"><b>{{ f.title }}</b></h3><span>{{ f.text }}</span>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Welcome {
  private readonly c = inject(I18n).content();
  protected readonly t = this.c.text;
  protected readonly words = this.t.welcome.statement.split(' ');
  protected readonly features = this.c.features;

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const motion = inject(MotionService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (motion.reduce) {
        host.querySelectorAll<HTMLElement>('.statement .w').forEach((w) => (w.style.opacity = '1'));
        return;
      }
      const ctx = motion.context(host, () => {
        gsap.to('.statement .w', {
          opacity: 1, stagger: 0.05, ease: 'none',
          scrollTrigger: { trigger: '.statement', start: 'top 80%', end: 'bottom 40%', scrub: true },
        });
        gsap.to('.imgbox', {
          clipPath: 'inset(0 0 0 0%)', ease: 'power2.out',
          scrollTrigger: { trigger: '.welcome', start: 'top 70%', end: 'top 10%', scrub: true },
        });
        gsap.fromTo('.imgbox img', { yPercent: -8 }, {
          yPercent: 8, ease: 'none',
          scrollTrigger: { trigger: '.welcome', start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
      destroyRef.onDestroy(() => ctx?.revert());
    });
  }
}
