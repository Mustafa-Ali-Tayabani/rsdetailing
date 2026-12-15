import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FAQS } from '../../../core/data/home.data';

/**
 * Questions people ask before booking. Native <details> elements, so answers are
 * in the HTML for search engines and work without JavaScript.
 */
@Component({
  selector: 'app-faq',
  template: `
    <section class="band faq" id="faq" aria-labelledby="faq-title">
      <div class="wrap faq-grid">
        <div>
          <div class="kicker"><i></i>FAQ</div>
          <h2 id="faq-title" class="rv">Questions, answered</h2>
          <p class="lede">Prices, hours and how we work. Anything else, call us on the number below.</p>
        </div>
        <div class="faq-list rv-group">
          @for (f of faqs; track f.question; let first = $first) {
            <details class="rv" [open]="first">
              <summary><h3 class="h-plain">{{ f.question }}</h3><i aria-hidden="true"></i></summary>
              <p>{{ f.answer }}</p>
            </details>
          }
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Faq {
  protected readonly faqs = FAQS;
}
