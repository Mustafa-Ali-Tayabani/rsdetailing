import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { gsap } from 'gsap';
import { I18n } from '../../../core/i18n/i18n.service';
import { BookingService } from '../../../core/services/booking.service';
import { MotionService } from '../../../core/services/motion.service';
import { CountUp } from '../../../shared/count-up.directive';
import { BeforeAfter } from '../before-after/before-after';

const CATEGORY_KEY = 'rs-cat';

/** Vehicle + package picker with a live price and "what's included" summary. */
@Component({
  selector: 'app-pricing',
  templateUrl: './pricing.html',
  imports: [RouterLink, CountUp, BeforeAfter],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Pricing {
  private readonly c = inject(I18n).content();
  protected readonly t = this.c.text;
  protected readonly categories = this.c.categories;
  protected readonly packages = this.c.packages;
  protected readonly category = signal(0);
  protected readonly level = signal(this.packages.length - 1);

  protected readonly selected = computed(() => this.packages[this.level()]);
  protected readonly price = computed(() => this.selected().prices[this.category()]);
  protected readonly includes = computed(() => {
    const p = this.selected();
    const lead = p.includesLower
      ? [
          {
            key: `${p.name}-all`,
            text: `${p.includesLower}, ${this.t.pricing.plus}`,
            all: true,
            delay: 0,
          },
        ]
      : [];
    return [
      ...lead,
      ...p.items.map((text, j) => ({ key: `${p.name}-${j}`, text, all: false, delay: j * 0.05 })),
    ];
  });

  private readonly booking = inject(BookingService);

  constructor() {
    const browser = isPlatformBrowser(inject(PLATFORM_ID));
    if (browser) {
      // Remember the vehicle between visits.
      try {
        const saved = Number(localStorage.getItem(CATEGORY_KEY));
        if (saved >= 0 && saved < this.categories.length) this.category.set(saved);
      } catch {
        /* storage blocked */
      }
      effect(() => {
        const c = this.category();
        try {
          localStorage.setItem(CATEGORY_KEY, String(c));
        } catch {
          /* storage blocked */
        }
      });
    }

    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const motion = inject(MotionService);
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (motion.reduce) return;
      const ctx = motion.context(host, () => {
        gsap.from('.lvl', {
          y: 50,
          opacity: 0,
          stagger: 0.12,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: '.lvls', start: 'top 85%' },
        });
        gsap.from('.veh', {
          x: -60,
          opacity: 0,
          stagger: 0.1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.vehs', start: 'top 88%' },
        });
      });
      destroyRef.onDestroy(() => ctx?.revert());
    });
  }

  /** Arrow keys move the selection inside a radio group, as native radios do. */
  protected onArrow(e: KeyboardEvent, group: 'category' | 'level'): void {
    if (!/^Arrow(Left|Right|Up|Down)$/.test(e.key)) return;
    e.preventDefault();
    const step = /Right|Down/.test(e.key) ? 1 : -1;
    const sig = group === 'category' ? this.category : this.level;
    const count = group === 'category' ? this.categories.length : this.packages.length;
    sig.set((sig() + step + count) % count);
    // Move focus to the newly checked button once it has re-rendered.
    const container = e.currentTarget as HTMLElement;
    requestAnimationFrame(() =>
      container.querySelector<HTMLElement>('[aria-checked="true"]')?.focus(),
    );
  }

  /** Card highlight that follows the pointer. */
  protected glow(e: PointerEvent): void {
    const card = e.currentTarget as HTMLElement;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--gx', ((e.clientX - r.left) / r.width) * 100 + '%');
    card.style.setProperty('--gy', ((e.clientY - r.top) / r.height) * 100 + '%');
  }

  protected book(): void {
    const p = this.selected();
    const vehicle = this.categories[this.category()].short;
    this.booking.request({
      category: this.category(),
      packageName: p.name,
      message: this.t.pricing.bookMessage(p.name, vehicle),
    });
  }
}
