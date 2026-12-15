import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT, LANGUAGES, SOCIAL } from '../../core/data/site.data';
import { SERVICES } from '../../core/data/services.data';
import { Logo } from '../logo/logo';
import { ThemeToggle } from '../theme-toggle/theme-toggle';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  imports: [RouterLink, Logo, ThemeToggle],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly contact = CONTACT;
  protected readonly social = SOCIAL;
  protected readonly languages = LANGUAGES;
  protected readonly services = SERVICES;
  protected readonly year = new Date().getFullYear();
}
