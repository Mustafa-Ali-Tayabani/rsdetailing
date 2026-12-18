import {
  ChangeDetectionStrategy, Component, ElementRef, afterNextRender, inject, signal, viewChild,
} from '@angular/core';
import { gsap } from 'gsap';
import { I18n } from '../../core/i18n/i18n.service';
import { LoaderService } from '../../core/services/loader.service';
import { Logo } from '../logo/logo';

const LED_COUNT = 12;
/** The intro never finishes faster than this, so it reads as an intro and not a flash. */
const MIN_MS = 1600;

/**
 * The rev-counter intro: the needle climbs with real loading progress, hits the
 * limiter, and the dash wipes off screen. Plays once per session (see LoaderService).
 *
 * Skips hydration on purpose: the server always renders it for first-time visitors,
 * and the client decides whether it stays.
 */
@Component({
  selector: 'app-site-loader',
  templateUrl: './site-loader.html',
  imports: [Logo],
  host: { ngSkipHydration: 'true' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteLoader {
  protected readonly loader = inject(LoaderService);
  protected readonly i18n = inject(I18n);
  private readonly root = viewChild<ElementRef<HTMLElement>>('root');
  private readonly dash = viewChild<ElementRef<HTMLElement>>('dash');
  private readonly needle = viewChild<ElementRef<SVGGElement>>('needle');
  private readonly arc = viewChild<ElementRef<SVGPathElement>>('arc');

  protected readonly leds = Array.from({ length: LED_COUNT });
  protected readonly litLeds = signal(0);
  protected readonly percent = signal(0);
  protected readonly gear = signal('N');
  protected readonly speedLines = Array.from({ length: 16 }, () => ({
    top: 5 + Math.random() * 90,
    width: 60 + Math.random() * 240,
    duration: 0.3 + Math.random() * 0.6,
    delay: -Math.random(),
    opacity: 0.1 + Math.random() * 0.4,
  }));

  constructor() {
    afterNextRender(() => {
      if (this.loader.done()) return;
      document.documentElement.classList.add('loading');
      // Unless a page reports its own progress (the home film), finish on window load.
      const complete = () => {
        if (!this.loader.isHeld) this.loader.progress(1);
      };
      if (document.readyState === 'complete') setTimeout(complete);
      else addEventListener('load', complete, { once: true });
      setTimeout(complete, 4000);
      this.run();
    });
  }

  private run(): void {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t0 = performance.now();
    let shown = 0;

    const tick = (now: number) => {
      const cap = Math.min(1, (now - t0) / MIN_MS);
      const goal = Math.min(this.loader.target(), cap);
      shown += (goal - shown) * 0.07;
      if (goal >= 1 && shown > 0.993) shown = 1;
      // Small throttle blips on top of the progress, so the needle "revs".
      const blip = reduce || shown >= 1 ? 0 : (Math.sin(now / 90) * 0.012 + Math.sin(now / 37) * 0.008) * (1 - shown);
      const v = Math.max(0, Math.min(1, shown * 0.94 + blip + (shown >= 1 ? 0.06 : 0)));
      this.setNeedle(v);
      this.percent.set(Math.round(shown * 100));
      this.litLeds.set(Math.round(v * LED_COUNT));
      this.gear.set(shown < 0.04 ? 'N' : String(Math.min(6, 1 + Math.floor(shown * 6))));
      if (shown >= 1) this.launch(reduce);
      else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  private setNeedle(v: number): void {
    this.needle()?.nativeElement.style.setProperty('transform', `rotate(${-135 + 270 * v}deg)`);
    this.arc()?.nativeElement.setAttribute('stroke-dasharray', `${(v * 100).toFixed(2)} 100`);
  }

  private launch(reduce: boolean): void {
    const root = this.root()?.nativeElement;
    const dash = this.dash()?.nativeElement;
    if (!root || !dash) return this.loader.finish();
    this.needle()?.nativeElement.style.setProperty('transform', 'rotate(140deg)');
    root.classList.add('limit', 'shake');

    if (reduce) {
      gsap.to(root, { opacity: 0, duration: 0.5, onComplete: () => this.loader.finish() });
      return;
    }
    gsap
      .timeline({ delay: 0.45, onComplete: () => this.loader.finish() })
      .call(() => root.classList.remove('shake'))
      .to(dash, { scale: 1.08, duration: 0.12, ease: 'power2.out' })
      .to(root.querySelectorAll('.skid'), { scaleX: 1, duration: 0.32, stagger: 0.05, ease: 'power3.in' })
      .to(dash, { xPercent: 120, opacity: 0, skewX: -12, duration: 0.4, ease: 'power4.in' }, '-=.25')
      .to(root.querySelector('.wipe'), { xPercent: 260, duration: 0.7, ease: 'power3.inOut' }, '-=.15')
      .to(root, { opacity: 0, duration: 0.3 }, '-=.3');
  }
}
