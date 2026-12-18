import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';
import { gsap } from 'gsap';
import { SOCIAL } from '../../../core/data/site.data';
import { I18n } from '../../../core/i18n/i18n.service';
import { MotionService } from '../../../core/services/motion.service';
import { AutoplayVideo } from '../../../shared/autoplay-video.directive';

/** Video reels from the workshop plus the latest Instagram posts. */
@Component({
  selector: 'app-recent-work',
  imports: [AutoplayVideo],
  template: `
    <section class="band" id="work">
      <div class="wrap">
        <div class="railhead">
          <div>
            <div class="kicker"><i></i>{{ social.instagramHandle }}</div>
            <h2>{{ t.work.title }}</h2>
            <p class="lede">{{ t.work.lede }}</p>
          </div>
          <div class="arrows">
            <button type="button" [attr.aria-label]="t.work.previous" (click)="step(-1)">‹</button>
            <button type="button" [attr.aria-label]="t.work.next" (click)="step(1)">›</button>
          </div>
        </div>

        <div
          class="reels"
          #rail
          tabindex="0"
          [attr.aria-label]="t.work.reelsLabel"
          (keydown.arrowright)="step(1)"
          (keydown.arrowleft)="step(-1)"
        >
          @for (r of reels; track r.slug) {
            <article class="reel">
              <video
                #v
                [appAutoplay]="'/v/' + r.slug + '.mp4'"
                [poster]="'/v/' + r.slug + '.webp'"
                [attr.aria-label]="r.car + ', ' + r.work"
              ></video>
              <button
                class="snd"
                type="button"
                [attr.aria-label]="t.work.sound"
                aria-pressed="false"
                (click)="toggleSound(v, $event)"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
                  <path class="snd-off" d="M17 9l5 6M22 9l-5 6" />
                  <path class="snd-on" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" />
                </svg>
              </button>
              <div class="cap">
                <span>{{ r.work }}</span
                ><b>{{ r.car }}</b>
              </div>
            </article>
          }
        </div>

        <div class="iggrid">
          @for (p of posts; track p.url) {
            <a class="igp" [href]="p.url" [attr.data-cursor]="t.cursor.view">
              <img [src]="p.image" [alt]="p.caption" loading="lazy" /><span>{{ p.caption }}</span>
            </a>
          }
        </div>

        <div class="work-act">
          <a class="btn red" [href]="social.instagram"
            ><span>{{ t.work.follow }}</span></a
          >
          <a class="btn line" [href]="social.tiktok"
            ><span>TikTok {{ social.tiktokHandle }}</span></a
          >
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RecentWork {
  private readonly c = inject(I18n).content();
  protected readonly t = this.c.text;
  protected readonly reels = this.c.reels;
  protected readonly posts = this.c.posts;
  protected readonly social = SOCIAL;
  private readonly rail = viewChild.required<ElementRef<HTMLElement>>('rail');

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const motion = inject(MotionService);
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (motion.reduce) return;
      const ctx = motion.context(host, () => {
        gsap.from('.reel', {
          x: 140,
          opacity: 0,
          stagger: 0.09,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.reels', start: 'top 85%' },
        });
        gsap.from('.igp', {
          y: 60,
          opacity: 0,
          stagger: 0.05,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.iggrid', start: 'top 88%' },
        });
      });
      destroyRef.onDestroy(() => ctx?.revert());
    });
  }

  protected step(dir: number): void {
    const rail = this.rail().nativeElement;
    const card = rail.firstElementChild as HTMLElement | null;
    rail.scrollBy({ left: dir * ((card?.offsetWidth ?? 300) + 16), behavior: 'smooth' });
  }

  protected toggleSound(video: HTMLVideoElement, e: Event): void {
    video.muted = !video.muted;
    (e.currentTarget as HTMLElement).setAttribute('aria-pressed', String(!video.muted));
    if (!video.muted) video.play().catch(() => {});
  }
}
