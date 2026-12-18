import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../../../core/i18n/i18n.service';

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
          <h2 id="faq-title" class="rv">{{ t.faq.title }}</h2>
          <p class="lede">{{ t.faq.lede }}</p>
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
  protected readonly t = inject(I18n).t();
  protected readonly faqs = this.t.faq.items;
}
