import { Directive, DestroyRef, ElementRef, afterNextRender, inject, input } from '@angular/core';

/**
 * A muted looping video that only downloads and plays while it is on screen.
 *
 * The file is fetched whole and played from memory, so it loops smoothly on any
 * host, with or without byte-range support.
 */
@Directive({
  selector: 'video[appAutoplay]',
  host: { muted: '', loop: '', playsinline: '', preload: 'none', '[poster]': 'poster()' },
})
export class AutoplayVideo {
  readonly src = input.required<string>({ alias: 'appAutoplay' });
  readonly poster = input<string>();

  private readonly video = inject<ElementRef<HTMLVideoElement>>(ElementRef).nativeElement;
  private loading: Promise<void> | null = null;
  private objectUrl = '';

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      // Set the property too: the attribute alone does not mute in every browser.
      this.video.muted = true;
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) this.load().then(() => this.video.play().catch(() => {}));
          else this.video.pause();
        },
        { threshold: 0.2, rootMargin: '200px 0px' },
      );
      io.observe(this.video);
      destroyRef.onDestroy(() => {
        io.disconnect();
        if (this.objectUrl) URL.revokeObjectURL(this.objectUrl);
      });
    });
  }

  private load(): Promise<void> {
    this.loading ??= fetch(this.src())
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.blob();
      })
      .then((blob) => {
        this.objectUrl = URL.createObjectURL(blob);
        this.video.src = this.objectUrl;
      })
      .catch(() => {
        this.video.src = this.src();
      });
    return this.loading;
  }
}
