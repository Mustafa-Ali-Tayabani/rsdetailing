import { Directive, ElementRef, effect, inject, input, untracked } from '@angular/core';
import { gsap } from 'gsap';
import { formatChf } from '../core/data/pricing.data';
import { MotionService } from '../core/services/motion.service';

/** Shows a CHF amount and rolls the digits to each new value. */
@Directive({ selector: '[appCountUp]' })
export class CountUp {
  readonly value = input.required<number>({ alias: 'appCountUp' });

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly motion = inject(MotionService);
  private shown: number | null = null;
  private tween: gsap.core.Tween | null = null;

  constructor() {
    effect((onCleanup) => {
      const to = this.value();
      untracked(() => this.roll(to));
      onCleanup(() => this.tween?.kill());
    });
  }

  private roll(to: number): void {
    const from = this.shown;
    this.shown = to;
    // First paint (and the server) show the value directly.
    if (from === null || from === to || this.motion.reduce || typeof window === 'undefined') {
      this.el.textContent = formatChf(to);
      return;
    }
    const o = { v: from };
    this.tween = gsap.to(o, {
      v: to, duration: 0.7, ease: 'power3.out',
      onUpdate: () => (this.el.textContent = formatChf(o.v)),
    });
  }
}
