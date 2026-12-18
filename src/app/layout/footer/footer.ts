import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT, SOCIAL } from '../../core/data/site.data';
import { I18n } from '../../core/i18n/i18n.service';
import { LanguageLinks } from '../language-links/language-links';
import { Logo } from '../logo/logo';
import { ThemeToggle } from '../theme-toggle/theme-toggle';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  imports: [RouterLink, Logo, ThemeToggle, LanguageLinks],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly i18n = inject(I18n);
  protected readonly contact = CONTACT;
  protected readonly social = SOCIAL;
  protected readonly year = new Date().getFullYear();
}
