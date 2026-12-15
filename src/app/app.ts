import { ChangeDetectionStrategy, Component, afterNextRender, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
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
    <app-header />
    <main>
      <router-outlet />
    </main>
    <app-footer />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  constructor() {
    const motion = inject(MotionService);
    afterNextRender(() => motion.start());
  }
}
