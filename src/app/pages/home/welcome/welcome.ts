import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import { gsap } from 'gsap';
import { WELCOME_FEATURES, WELCOME_STATEMENT } from '../../../core/data/home.data';
import { MotionService } from '../../../core/services/motion.service';

@Component({
  selector: 'app-welcome',
  template: `
    <section class="band welcome" id="atelier">
      <div class="imgbox" #imgbox><img src="/ig/ig3.webp" alt="A classic Porsche 911 in the RS Detailing workshop" loading="lazy" /></div>
      <div class="wrap">
        <div class="kicker"><i></i>Welcome to RS Detailing</div>
        <h2 class="rv welcome-title">Automotive detailing workshops in Geneva</h2>
        <!-- Split into words so they light up one by one as you scroll. -->
        <p class="statement" #statement>
          @for (w of words; track $index) {<span class="w">{{ w }}</span>{{ ' ' }}}
        </p>
        <p class="lede welcome-lede">
          Specialized in body polishing and paint protection, we are dedicated to enhancing every detail of your vehicle.
          Our qualified team combines passion and expertise to guarantee results that exceed your expectations. At RS
          Detailing, every car receives personalized treatment, making us the preferred choice of vehicle enthusiasts in Geneva.
        </p>
        <div class="exp"><b>20+</b><span>years of experience</span></div>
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
  protected readonly words = WELCOME_STATEMENT.split(' ');
  protected readonly features = WELCOME_FEATURES;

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
