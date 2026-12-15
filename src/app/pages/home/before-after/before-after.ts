import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject, signal } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionService } from '../../../core/services/motion.service';

/**
 * Before/after comparison. Drag (or hover with a mouse, or use the hidden range
 * input with the keyboard) to move the split. Sweeps once on first sight as a hint.
 */
@Component({
  selector: 'app-before-after',
  template: `
    <div class="ba" data-cursor="Drag" aria-label="Before and after: drag to compare" (pointermove)="follow($event)">
      <img src="/img/after.webp" alt="The same car after detailing: deep, glossy red paint" class="aft" />
      <div class="bef" [style.clip-path]="'inset(0 ' + (100 - split()) + '% 0 0)'">
        <img src="/img/before.webp" alt="The car before detailing: dusty, dull paint" />
      </div>
      <div class="handle" [style.left.%]="split()"><i></i><b>‹ ›</b></div>
      <span class="tag l">Before</span><span class="tag r">After</span>
      <input type="range" min="0" max="100" [value]="split()" aria-label="Before and after position"
             (input)="split.set(+$any($event.target).value)" />
    </div>
  `,
  styles: ':host{display:contents}',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BeforeAfter {
  protected readonly split = signal(50);

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const motion = inject(MotionService);
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (motion.reduce) return;
      const ctx = motion.context(host, () => {
        ScrollTrigger.create({ trigger: '.ba', start: 'top 70%', once: true, onEnter: () => this.sweep() });
      });
      destroyRef.onDestroy(() => ctx?.revert());
    });
  }

  protected follow(e: PointerEvent): void {
    if (e.pointerType !== 'mouse') return;
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    this.split.set(Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100)));
  }

  private sweep(): void {
    const o = { v: 85 };
    const set = () => this.split.set(o.v);
    gsap.to(o, {
      v: 15, duration: 1.6, ease: 'power2.inOut', yoyo: true, repeat: 1, onUpdate: set,
      onComplete: () => void gsap.to(o, { v: 50, duration: 0.6, onUpdate: set }),
    });
  }
}
