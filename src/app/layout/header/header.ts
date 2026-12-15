import {
  ChangeDetectionStrategy, Component, DOCUMENT, DestroyRef, afterNextRender, inject, signal,
} from '@angular/core';
import { NavigationStart, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CONTACT, LANGUAGES, NAV_LINKS } from '../../core/data/site.data';
import { SERVICES } from '../../core/data/services.data';
import { Logo } from '../logo/logo';
import { ThemeToggle } from '../theme-toggle/theme-toggle';

/** Fixed top bar with the services mega menu and the mobile menu. */
@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  imports: [RouterLink, RouterLinkActive, Logo, ThemeToggle],
  host: { '(document:keydown.escape)': 'closeAll()', '(window:scroll)': 'onScroll()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  private readonly doc = inject(DOCUMENT);
  protected readonly links = NAV_LINKS;
  protected readonly services = SERVICES;
  protected readonly contact = CONTACT;
  protected readonly languages = LANGUAGES;

  protected readonly megaOpen = signal(false);
  protected readonly mobileOpen = signal(false);
  /** Dark backdrop once the page has scrolled past the hero. */
  protected readonly solid = signal(false);
  /** Slides away while scrolling down, back while scrolling up. */
  protected readonly hidden = signal(false);

  private lastY = 0;
  private hoverTimer = 0;
  private canHover = false;

  constructor() {
    inject(Router)
      .events.pipe(filter((e) => e instanceof NavigationStart), takeUntilDestroyed())
      .subscribe(() => this.closeAll());
    afterNextRender(() => {
      this.canHover = matchMedia('(hover:hover)').matches;
      this.onScroll();
    });
    inject(DestroyRef).onDestroy(() => clearTimeout(this.hoverTimer));
  }

  protected onScroll(): void {
    const y = scrollY;
    // On the home page the bar stays clear over the film, elsewhere over the first 60px.
    const film = this.doc.querySelector('.film');
    const filmBottom = film?.getBoundingClientRect().bottom;
    this.solid.set(filmBottom !== undefined ? filmBottom < innerHeight * 0.5 : y > 60);
    const past = filmBottom !== undefined ? filmBottom < 0 : y > innerHeight * 0.6;
    if (past && y > this.lastY + 2) this.hidden.set(true);
    if (y < this.lastY - 2) this.hidden.set(false);
    this.lastY = y;
  }

  protected hoverMega(over: boolean): void {
    if (!this.canHover) return;
    clearTimeout(this.hoverTimer);
    if (over) this.megaOpen.set(true);
    else this.hoverTimer = window.setTimeout(() => this.megaOpen.set(false), 220);
  }

  /** With a mouse, hover already opened it, so a click must not toggle it shut. */
  protected clickMega(): void {
    if (this.canHover) this.megaOpen.set(true);
    else this.megaOpen.set(!this.megaOpen());
  }

  protected setMobile(open: boolean): void {
    this.mobileOpen.set(open);
    this.doc.body.style.overflow = open ? 'hidden' : '';
  }

  protected closeMobileOnLink(e: Event): void {
    if ((e.target as Element).closest('a')) this.setMobile(false);
  }

  protected closeAll(): void {
    this.megaOpen.set(false);
    if (this.mobileOpen()) this.setMobile(false);
  }
}
