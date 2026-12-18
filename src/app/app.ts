import { ChangeDetectionStrategy, Component, afterNextRender, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { I18n } from './core/i18n/i18n.service';
import { MotionService } from './core/services/motion.service';
import { Cursor } from './layout/cursor/cursor';
import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';
import { LogoSprite } from './layout/logo/logo-sprite';
import { SiteLoader } from './layout/site-loader/site-loader';

/** The frame around every page: intro, cursor, header, the routed page, footer. */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LogoSprite, SiteLoader, Cursor, Header, Footer],
  template: `
    <app-logo-sprite />
    <app-site-loader />
    <app-cursor />
    <a class="skip-link" href="#main" (click)="skipToContent($event)">{{ i18n.t().skipLink }}</a>
    <app-header />
    <main id="main" tabindex="-1">
      <router-outlet />
    </main>
    <app-footer />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly i18n = inject(I18n);

  constructor() {
    const motion = inject(MotionService);
    afterNextRender(() => motion.start());
  }

  /** With <base href="/"> a bare "#main" link would load the home page, so focus the content directly. */
  protected skipToContent(e: Event): void {
    e.preventDefault();
    document.getElementById('main')?.focus();
  }
}
