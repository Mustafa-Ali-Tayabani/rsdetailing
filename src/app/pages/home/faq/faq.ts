import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../../../core/i18n/i18n.service';
import { MotionService } from '../../../core/services/motion.service';

const OPEN_MS = 420;
const CLOSE_MS = 320;
const EASE = 'cubic-bezier(0.2, 0.7, 0.2, 1)';

/**
 * Questions people ask before booking. Native <details> elements, so answers are
 * in the HTML for search engines and work without JavaScript; with JavaScript the
 * answers slide open and shut.
 */
@Component({
  selector: 'app-faq',
  template: `
    <section class="band faq" id="faq" aria-labelledby="faq-title">
      <div class="wrap faq-grid">
        <div>
          <div class="kicker"><i></i>FAQ</div>
          <h2 id="faq-title" class="rv">{{ t.faq.title }}</h2>
          <p class="lede">{{ t.faq.lede }}</p>
        </div>
        <div class="faq-list rv-group">
          @for (f of faqs; track f.question; let first = $first) {
            <details class="rv" [open]="first">
              <summary (click)="toggle($event)">
                <h3 class="h-plain">{{ f.question }}</h3>
                <i aria-hidden="true"></i>
              </summary>
              <div class="faq-a">
                <p>{{ f.answer }}</p>
              </div>
            </details>
          }
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Faq {
  protected readonly t = inject(I18n).t();
  protected readonly faqs = this.t.faq.items;
  private readonly motion = inject(MotionService);
  private readonly running = new WeakMap<HTMLDetailsElement, Animation>();

  /** Animates the answer's height instead of letting <details> snap open or shut. */
  protected toggle(e: Event): void {
    if (this.motion.reduce) return;
    e.preventDefault();
    const details = (e.currentTarget as HTMLElement).parentElement as HTMLDetailsElement;
    const panel = details.querySelector<HTMLElement>('.faq-a')!;
    const text = panel.firstElementChild as HTMLElement;

    // Start from wherever an interrupted animation left off. A closed <details> still
    // reports its answer's full size, so a closed one starts from 0.
    const from = details.open ? panel.getBoundingClientRect().height : 0;
    this.running.get(details)?.cancel();

    const closing = details.open && !details.classList.contains('closing');
    let anim: Animation;
    if (closing) {
      details.classList.add('closing');
      anim = panel.animate([{ height: `${from}px` }, { height: '0px' }], {
        duration: CLOSE_MS,
        easing: EASE,
      });
      text.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: CLOSE_MS * 0.6,
        fill: 'forwards',
      });
    } else {
      details.classList.remove('closing');
      details.open = true;
      const to = panel.scrollHeight;
      anim = panel.animate([{ height: `${from}px` }, { height: `${to}px` }], {
        duration: OPEN_MS,
        easing: EASE,
      });
      text.animate(
        [
          { opacity: 0, transform: 'translateY(-8px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: OPEN_MS, easing: EASE, delay: 60, fill: 'backwards' },
      );
    }
    this.running.set(details, anim);
    anim.onfinish = () => {
      this.running.delete(details);
      if (closing) {
        details.open = false;
        details.classList.remove('closing');
        text.getAnimations().forEach((a) => a.cancel());
      }
      // Sections below moved: keep scroll-triggered animations in step.
      this.motion.refresh();
    };
  }
}
