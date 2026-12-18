import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../../core/i18n/i18n.service';
import { LANGS } from '../../core/i18n/lang';

const NAMES = { fr: 'Français', en: 'English' } as const;

/** "English · Français": each links to the current page in that language. */
@Component({
  selector: 'app-language-links',
  imports: [RouterLink],
  template: `
    @for (l of langs; track l) {
      <a translate="no"
        [routerLink]="i18n.alternates()[l]"
        [attr.hreflang]="l"
        [attr.lang]="l"
        [attr.aria-current]="l === i18n.lang() ? 'true' : null"
        >{{ names[l] }}</a
      >
    }
  `,
  styles: ':host{display:contents}',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LanguageLinks {
  protected readonly i18n = inject(I18n);
  protected readonly langs = LANGS;
  protected readonly names = NAMES;
}
