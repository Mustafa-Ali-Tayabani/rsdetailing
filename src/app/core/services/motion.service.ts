import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { LoaderService } from './loader.service';

/**
 * Smooth scrolling (Lenis) and scroll-driven animation (GSAP ScrollTrigger).
 *
 * Components build their animations inside `context()` and revert the returned
 * context when they are destroyed, so triggers, pins and tweens never leak
 * from one route into the next.
 */
@Injectable({ providedIn: 'root' })
export class MotionService {
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly router = inject(Router);
  private readonly loader = inject(LoaderService);
  private lenis: Lenis | null = null;
  private started = false;
  private refreshTimer = 0;

  readonly reduce =
    this.browser && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /** Call once from the app shell, in the browser, after first render. */
  start(): void {
    if (!this.browser || this.started) return;
    this.started = true;
    gsap.registerPlugin(ScrollTrigger);

    if (!this.reduce) {
      const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 });
      this.lenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
      if (!this.loader.done()) {
        lenis.stop();
        this.loader.whenDone(() => lenis.start());
      }
    }

    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => this.afterNavigation(e));

    addEventListener('load', () => this.refresh());
  }

  /**
   * Runs `build` inside a GSAP context scoped to `host` (selector strings match
   * inside it). Revert the returned context to undo everything it created.
   * Returns null on the server.
   */
  context(host: HTMLElement, build: (ctx: gsap.Context) => void): gsap.Context | null {
    if (!this.browser) return null;
    const ctx = gsap.context(build, host);
    this.refresh();
    return ctx;
  }

  /** The standard entrance and parallax effects used on every page. */
  reveals(host: HTMLElement): gsap.Context | null {
    if (!this.browser) return null;
    const q = <T extends Element = HTMLElement>(sel: string) => [...host.querySelectorAll<T>(sel)];
    if (this.reduce) {
      q('.rv').forEach((el) => Object.assign(el.style, { opacity: '1', transform: 'none' }));
      q('.steps .st').forEach((s) => s.classList.add('in'));
      return null;
    }
    return this.context(host, () => {
      q('.rv').forEach((el) => {
        const group = el.closest('.rv-group');
        const i = group ? [...group.children].indexOf(el) : 0;
        gsap.to(el, {
          opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: i * 0.1,
          scrollTrigger: { trigger: group ?? el, start: 'top 88%' },
        });
      });
      q('.par img, .par video').forEach((el) =>
        gsap.fromTo(el, { yPercent: -10 }, {
          yPercent: 10, ease: 'none',
          scrollTrigger: { trigger: el.closest('section,header'), start: 'top bottom', end: 'bottom top', scrub: true },
        }),
      );
      q('[data-par]').forEach((el) =>
        gsap.fromTo(el, { yPercent: -8 }, {
          yPercent: 8, ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        }),
      );
      q('.steps').forEach((g) =>
        gsap.from(g.children, {
          y: 70, opacity: 0, stagger: 0.12, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: g, start: 'top 85%' },
        }),
      );
      q('.steps .st').forEach((s) =>
        ScrollTrigger.create({ trigger: s, start: 'top 85%', once: true, onEnter: () => s.classList.add('in') }),
      );
    });
  }

  /** Smooth-scrolls to an element, an id, or a y position. */
  scrollTo(target: HTMLElement | string | number, immediate = false): void {
    if (!this.browser) return;
    const el = typeof target === 'string' ? document.getElementById(target) : target;
    if (el === null) return;
    const offset = target === 'top' ? 0 : -10;
    if (this.lenis) {
      // Lenis caches the page height; after a route change it may still hold the old one.
      this.lenis.resize();
      this.lenis.scrollTo(el, { offset, duration: 1.6, immediate, force: true });
    } else if (typeof el === 'number') {
      scrollTo({ top: el, behavior: immediate ? 'instant' : 'smooth' });
    } else {
      el.scrollIntoView({ behavior: immediate ? 'instant' : 'smooth' });
    }
  }

  /** Recalculates trigger positions once layout has settled. */
  refresh(): void {
    if (!this.browser) return;
    clearTimeout(this.refreshTimer);
    this.refreshTimer = window.setTimeout(() => {
      // Sections create their triggers independently; sorting by position makes
      // triggers below a pinned section account for the pin's added scroll length.
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 120);
  }

  private lastPath = '';

  private afterNavigation(e: NavigationEnd): void {
    const url = new URL(e.urlAfterRedirects, location.origin);
    const fragment = url.hash.slice(1);
    const samePage = url.pathname === this.lastPath;
    this.lastPath = url.pathname;
    // A new page starts at the top straight away, before it paints at the old position.
    if (!samePage) this.scrollTo(0, true);
    if (!fragment) {
      this.refresh();
      return;
    }
    // Give a new page's sections a moment to build their pins, then measure and jump.
    setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      this.scrollTo(fragment, !samePage);
    }, samePage ? 0 : 80);
  }
}
