import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, PLATFORM_ID, afterNextRender, inject, signal, viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { I18n } from '../../../core/i18n/i18n.service';
import { LoaderService } from '../../../core/services/loader.service';
import { MotionService } from '../../../core/services/motion.service';

const FILM_HD = { url: '/media/film-hd.mp4', approxBytes: 1.09e7 };
const FILM_SD = { url: '/media/film-sd.mp4', approxBytes: 6.2e6 };
/** Correction chapter: the scratch meter fills across this slice of the scroll. */
const METER_FROM = 0.43;
const METER_SPAN = 0.16;

/**
 * The opening film: one all-keyframe video scrubbed by the scroll position, with
 * five chapters of copy that swap as it plays.
 */
@Component({
  selector: 'app-film-hero',
  templateUrl: './film-hero.html',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FilmHero {
  protected readonly t = inject(I18n).t();
  protected readonly chapters = inject(I18n).content().film;
  protected readonly chapter = signal(0);

  private readonly film = viewChild.required<ElementRef<HTMLElement>>('film');
  private readonly video = viewChild.required<ElementRef<HTMLVideoElement>>('video');
  private readonly pct = viewChild<ElementRef<HTMLElement>>('pct');
  private readonly bar = viewChild<ElementRef<HTMLElement>>('bar');
  private readonly hint = viewChild.required<ElementRef<HTMLElement>>('hint');

  private readonly loader = inject(LoaderService);
  private readonly motion = inject(MotionService);
  private readonly destroyRef = inject(DestroyRef);
  /** Scroll progress through the film, 0–1. */
  private progress = 0;

  constructor() {
    // The intro waits for the film instead of the window load event.
    if (isPlatformBrowser(inject(PLATFORM_ID)) && this.loader.shouldPlay) this.loader.hold();

    afterNextRender(() => {
      const onScroll = () => this.onScroll();
      addEventListener('scroll', onScroll, { passive: true });
      addEventListener('resize', onScroll);
      this.onScroll();
      const stopPlayer = this.startPlayer();
      this.destroyRef.onDestroy(() => {
        removeEventListener('scroll', onScroll);
        removeEventListener('resize', onScroll);
        stopPlayer();
      });
    });
  }

  protected jumpTo(i: number): void {
    const film = this.film().nativeElement;
    const run = film.offsetHeight - innerHeight;
    this.motion.scrollTo(film.offsetTop + run * (this.chapters[i].from + 0.02));
  }

  private onScroll(): void {
    const film = this.film().nativeElement;
    const run = Math.max(1, film.offsetHeight - innerHeight);
    const p = Math.min(1, Math.max(0, -film.getBoundingClientRect().top / run));
    this.progress = p;

    let c = 0;
    this.chapters.forEach((ch, k) => { if (p >= ch.from) c = k; });
    this.chapter.set(c);

    // Direct DOM writes: these change every frame and need no change detection.
    const meter = Math.min(1, Math.max(0, (p - METER_FROM) / METER_SPAN));
    const pct = this.pct()?.nativeElement;
    const bar = this.bar()?.nativeElement;
    if (pct) pct.textContent = Math.round(meter * 90) + '%';
    if (bar) bar.style.width = meter * 100 + '%';
    this.hint().nativeElement.style.opacity = p > 0.02 ? '0' : '1';
  }

  /** Downloads the film, then keeps its playhead eased towards the scroll position. Returns a stop function. */
  private startPlayer(): () => void {
    const v = this.video().nativeElement;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const small = Math.min(screen.width, innerWidth) < 820 || !!conn?.saveData;
    const film = small ? FILM_SD : FILM_HD;
    const abort = new AbortController();
    let objectUrl = '';
    let dur = 0;
    let cur = 0;
    let frame = 0;

    // Fetch it whole and play from memory: seeking then works on any host,
    // with or without byte-range support.
    (async () => {
      try {
        const r = await fetch(film.url, { signal: abort.signal });
        if (!r.ok || !r.body) throw new Error(`HTTP ${r.status}`);
        const total = Number(r.headers.get('content-length')) || film.approxBytes;
        const reader = r.body.getReader();
        const parts: Uint8Array[] = [];
        let got = 0;
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          parts.push(value);
          got += value.length;
          this.loader.progress(Math.min(0.97, got / total));
        }
        objectUrl = URL.createObjectURL(new Blob(parts as BlobPart[], { type: 'video/mp4' }));
        v.src = objectUrl;
      } catch (e) {
        if (abort.signal.aborted) return;
        v.src = film.url;
      }
      v.load();
    })();

    v.addEventListener('loadedmetadata', () => (dur = v.duration));
    v.addEventListener('loadeddata', () => {
      this.loader.progress(1);
      // A play/pause nudge makes some browsers paint the first frame.
      v.play().then(() => v.pause()).catch(() => {});
    }, { once: true });
    const fallback = setTimeout(() => this.loader.progress(1), 15000);

    const tick = () => {
      frame = requestAnimationFrame(tick);
      if (!dur && v.duration) dur = v.duration;
      if (!dur) return;
      const t = Math.min(dur - 0.05, this.progress * dur);
      cur += (t - cur) * (this.motion.reduce ? 1 : 0.22);
      if (Math.abs(t - cur) < 0.004) cur = t;
      if (!v.seeking && Math.abs(v.currentTime - cur) > 0.034) v.currentTime = cur;
    };
    frame = requestAnimationFrame(tick);

    return () => {
      abort.abort();
      cancelAnimationFrame(frame);
      clearTimeout(fallback);
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }
}
