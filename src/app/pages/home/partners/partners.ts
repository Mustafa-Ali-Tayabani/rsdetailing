import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PARTNERS } from '../../../core/data/home.data';
import { I18n } from '../../../core/i18n/i18n.service';

/**
 * Partner logos on an endless marquee. The list is drawn twice and the row slides
 * by exactly one copy, so the loop is seamless; hovering pauses it.
 */
@Component({
  selector: 'app-partners',
  template: `
    <section class="partners" aria-labelledby="partners-title">
      <div class="wrap partners-head">
        <h2 class="sr-only" id="partners-title">{{ t.partners.title }}</h2>
        <div class="kicker" aria-hidden="true"><i></i>{{ t.partners.title }}</div>
        <p>{{ t.partners.lede }}</p>
      </div>
      <div class="marquee">
        <ul class="row">
          @for (copy of [0, 1, 2]; track copy) {
            @for (p of partners; track p.name) {
              <li class="logo-tile" [attr.aria-hidden]="copy > 0 ? 'true' : null">
                <img [src]="p.logo" [alt]="copy > 0 ? '' : p.name" [class.mono]="p.mono" loading="lazy" />
              </li>
            }
          }
        </ul>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Partners {
  protected readonly t = inject(I18n).t();
  protected readonly partners = PARTNERS;
}
