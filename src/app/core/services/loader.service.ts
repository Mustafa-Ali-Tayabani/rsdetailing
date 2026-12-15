import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

const SEEN_KEY = 'rs-intro-seen';

/**
 * State for the rev-counter intro.
 *
 * The intro plays once per browser session, on the first page the visitor lands on.
 * Moving between pages is client-side routing, so it never replays; reloads in the
 * same session skip it too (an inline script in index.html hides it before paint).
 */
@Injectable({ providedIn: 'root' })
export class LoaderService {
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));

  /** 0–1, how far the real work (e.g. the home film download) has got. */
  readonly target = signal(0);
  /** True once the intro has finished, or was skipped. */
  readonly done = signal(this.browser && this.seenBefore());
  /** Set by a page that will report its own progress instead of waiting for window load. */
  private held = false;
  private readonly callbacks: (() => void)[] = [];

  /** Whether the intro should play at all on this page load. */
  get shouldPlay(): boolean {
    return this.browser && !this.done();
  }

  /** A page that reports progress itself calls this before the window load event. */
  hold(): void {
    this.held = true;
  }

  get isHeld(): boolean {
    return this.held;
  }

  progress(fraction: number): void {
    this.target.update((t) => Math.max(t, Math.min(1, fraction)));
  }

  /** Runs `cb` when the intro has gone, straight away if it already has. */
  whenDone(cb: () => void): void {
    if (this.done()) cb();
    else this.callbacks.push(cb);
  }

  finish(): void {
    if (this.done()) return;
    this.done.set(true);
    try {
      sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      /* private mode: the intro may replay on reload, which is harmless */
    }
    document.documentElement.classList.remove('loading');
    this.callbacks.splice(0).forEach((cb) => cb());
  }

  private seenBefore(): boolean {
    try {
      return sessionStorage.getItem(SEEN_KEY) === '1';
    } catch {
      return false;
    }
  }
}
