import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { CONTACT } from '../../core/data/site.data';
import { SiteText } from '../../core/i18n/en/site';
import { I18n } from '../../core/i18n/i18n.service';

interface OpenState {
  readonly open: boolean;
  readonly text: string;
}

/** Whether the workshop is open right now, in its own time zone, and when that changes. */
export function openState(now: Date, text: SiteText['map']): OpenState {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: CONTACT.timeZone, weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  const hour = Number(get('hour')) + Number(get('minute')) / 60;
  const isOpenDay = CONTACT.openDays.includes(day);

  if (isOpenDay && hour >= CONTACT.opensAt && hour < CONTACT.closesAt) {
    return { open: true, text: text.openUntil(CONTACT.closesAt) };
  }
  if (isOpenDay && hour < CONTACT.opensAt) {
    return { open: false, text: text.opensToday(CONTACT.opensAt) };
  }
  let next = (day + 1) % 7;
  while (!CONTACT.openDays.includes(next)) next = (next + 1) % 7;
  const when = next === (day + 1) % 7 ? text.tomorrow : text.days[next];
  return { open: false, text: text.opensOn(when, CONTACT.opensAt) };
}

/**
 * The workshop on a live map, with an info card. The map ignores the pointer
 * until clicked, so scrolling the page over it never gets trapped.
 */
@Component({
  selector: 'app-location-map',
  templateUrl: './location-map.html',
  styleUrl: './location-map.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LocationMap {
  protected readonly t = inject(I18n).t();
  protected readonly contact = CONTACT;
  protected readonly address = `${CONTACT.town}, ${this.t.canton}`;
  protected readonly embedUrl = inject(DomSanitizer).bypassSecurityTrustResourceUrl(CONTACT.mapEmbedUrl);
  /** Only known in the browser: a prerendered "open now" would be stale. */
  protected readonly state = signal<OpenState | null>(null);
  protected readonly active = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const update = () => this.state.set(openState(new Date(), this.t.map));
      update();
      const timer = setInterval(update, 60_000);
      destroyRef.onDestroy(() => clearInterval(timer));
    });
  }
}
