import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { formatChf } from '../../core/data/pricing.data';
import { CONTACT } from '../../core/data/site.data';
import { I18n } from '../../core/i18n/i18n.service';
import { ServiceId } from '../../core/models/service.model';
import { BookingService } from '../../core/services/booking.service';

/** Drawn like the car silhouettes in the price configurator (92×40). */
const MOTORCYCLE = {
  silhouette: 'M20 31 L33 18 H49 L57 26 H64 L72 31 M49 18 L45 10 M41 10 H52 M33 18 L27 14 H19',
  wheels: [20, 72] as const,
};

/**
 * The "Make an appointment" block: contact details beside a step-by-step booking
 * form (vehicle, package and services, preferred day, contact details) with a
 * live indicative price. Appears at the bottom of every page under `#contact`.
 *
 * There is no server: sending opens the visitor's e-mail app with the request
 * written out and addressed to the workshop.
 */
@Component({
  selector: 'app-contact-section',
  templateUrl: './contact-section.html',
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactSection {
  private readonly c = inject(I18n).content();
  protected readonly t = this.c.text;
  protected readonly cs = this.t.contactSection;
  protected readonly contact = CONTACT;

  /** Each defaults to the standard wording; pass an empty lede to hide it. */
  readonly kicker = input<string>();
  readonly title = input<string>();
  readonly lede = input<string>();
  /** Pre-selects a service by name, e.g. on that service's page. */
  readonly preselect = input<string>();

  /** The three car categories from the price list, then motorcycle. */
  protected readonly vehicles = [
    ...this.c.categories.map((v) => ({
      label: v.label,
      silhouette: v.silhouette,
      wheels: v.wheels,
    })),
    { label: this.cs.motorcycle, ...MOTORCYCLE },
  ];
  protected readonly motorcycleIndex = this.vehicles.length - 1;
  protected readonly packages = this.c.packages;
  protected readonly services = this.c.services;
  protected readonly today = new Date().toISOString().slice(0, 10);

  protected readonly category = signal<number | null>(null);
  protected readonly packageIndex = signal<number | null>(null);
  protected readonly serviceIds = signal<ReadonlySet<ServiceId>>(new Set());
  protected readonly slot = signal(0);
  protected readonly status = signal('');
  /** The wizard step on show: vehicle, services, date, details. */
  protected readonly step = signal(0);
  protected readonly lastStep = this.cs.stepsShort.length - 1;

  protected readonly form = inject(NonNullableFormBuilder).group({
    model: [''],
    date: [''],
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.pattern(/^\S+@\S+\.\S+$/)]],
    phone: [''],
    message: [''],
    /** Honeypot: hidden from people, filled in by bots. */
    website: [''],
  });
  protected readonly sending = signal(false);

  private readonly date = signal('');
  protected readonly weekend = computed(() => {
    const d = this.date();
    if (!d) return false;
    const day = new Date(d + 'T12:00:00').getDay();
    return day === 0 || day === 6;
  });

  /** Price parts that the price list can tell, e.g. "CHF 2’200" and "CHF 80–150". */
  protected readonly estimate = computed(() => {
    const cat = this.category();
    const pkg = this.packageIndex();
    const parts: string[] = [];
    let unpriced = false;
    if (pkg !== null) {
      if (cat !== null && cat < this.motorcycleIndex)
        parts.push(`CHF ${formatChf(this.packages[pkg].prices[cat])}`);
      else unpriced = true;
    }
    for (const id of this.serviceIds()) {
      const range = this.services.find((s) => s.id === id)?.priceRange;
      if (range) parts.push(`CHF ${range[0]}–${range[1]}`);
      else unpriced = true;
    }
    if (!parts.length && !unpriced) return null;
    return { parts, unpriced };
  });

  /** The choices so far, for the summary beside the form. */
  protected readonly summary = computed(() => {
    const cat = this.category();
    const pkg = this.packageIndex();
    const services = this.services.filter((s) => this.serviceIds().has(s.id)).map((s) => s.name);
    const date = this.date();
    const when = [date && this.formatDate(date), this.slot() > 0 && this.cs.slots[this.slot()]];
    const rows = [
      cat !== null && { label: this.cs.stepsShort[0], value: this.vehicles[cat].label },
      pkg !== null && { label: this.cs.packages, value: this.packages[pkg].name },
      services.length > 0 && { label: this.cs.services, value: services.join(', ') },
      when.some(Boolean) && {
        label: this.cs.stepsShort[2],
        value: when.filter(Boolean).join(' · '),
      },
    ];
    return rows.filter((r): r is { label: string; value: string } => !!r);
  });

  constructor() {
    this.form.controls.date.valueChanges.subscribe((v) => this.date.set(v));

    effect(() => {
      const name = this.preselect();
      const service = name && this.services.find((s) => s.name === name);
      if (!service) return;
      this.serviceIds.set(new Set([service.id]));
      if (service.id === 'motorcycle') this.category.set(this.motorcycleIndex);
    });

    const booking = inject(BookingService);
    effect(() => {
      const prefill = booking.prefill();
      if (!prefill) return;
      if (prefill.category !== undefined) this.category.set(prefill.category);
      const pkg = this.packages.findIndex((p) => p.name === prefill.packageName);
      if (pkg >= 0) this.packageIndex.set(pkg);
      if (prefill.message && !this.form.controls.message.value)
        this.form.controls.message.setValue(prefill.message);
      // Vehicle and package are chosen: carry on from the next open question.
      this.step.set(2);
    });
  }

  protected goTo(i: number): void {
    this.step.set(Math.max(0, Math.min(this.lastStep, i)));
  }

  private formatDate(iso: string): string {
    return new Date(iso + 'T12:00:00').toLocaleDateString(
      this.c.lang === 'fr' ? 'fr-CH' : 'en-GB',
      {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
      },
    );
  }

  protected pickVehicle(i: number): void {
    this.category.set(this.category() === i ? null : i);
  }

  protected pickPackage(i: number): void {
    this.packageIndex.set(this.packageIndex() === i ? null : i);
  }

  protected toggleService(id: ServiceId): void {
    const next = new Set(this.serviceIds());
    if (next.has(id)) next.delete(id);
    else next.add(id);
    this.serviceIds.set(next);
  }

  /** Arrow keys move the selection inside a radio group, as native radios do. */
  protected onArrow(
    e: KeyboardEvent,
    count: number,
    current: number | null,
    set: (i: number) => void,
  ): void {
    if (!/^Arrow(Left|Right|Up|Down)$/.test(e.key)) return;
    e.preventDefault();
    const step = /Right|Down/.test(e.key) ? 1 : -1;
    set(((current ?? -1) + step + count) % count);
    const group = e.currentTarget as HTMLElement;
    requestAnimationFrame(() => group.querySelector<HTMLElement>('[aria-checked="true"]')?.focus());
  }

  protected async submit(): Promise<void> {
    if (this.sending()) return;
    const { name, email } = this.form.controls;
    if (this.step() < this.lastStep) {
      this.goTo(this.step() + 1);
      return;
    }
    if (name.invalid || email.invalid) {
      this.form.markAllAsTouched();
      this.status.set(this.cs.invalid);
      return;
    }
    const v = this.form.getRawValue();
    const cs = this.cs;
    const cat = this.category();
    const pkg = this.packageIndex();
    const services = this.services.filter((s) => this.serviceIds().has(s.id)).map((s) => s.name);
    const est = this.estimate();
    const lines = [
      cs.mailIntro,
      '',
      cat !== null && `${cs.stepVehicle}: ${this.vehicles[cat].label}`,
      v.model && `${cs.model}: ${v.model}`,
      pkg !== null && `${cs.packages}: ${this.packages[pkg].name}`,
      services.length && `${cs.services}: ${services.join(', ')}`,
      est?.parts.length && `${cs.estimate}: ${est.parts.join(' + ')}`,
      v.date && `${cs.date}: ${v.date}`,
      this.slot() > 0 && `${cs.slot}: ${cs.slots[this.slot()]}`,
      '',
      `${cs.name}: ${v.name.trim()}`,
      `${cs.email}: ${v.email.trim()}`,
      v.phone && `${cs.phone}: ${v.phone}`,
      v.message && `\n${v.message}`,
    ].filter((l): l is string => typeof l === 'string');
    const subject = cs.mailSubject(v.name.trim());
    const text = lines.join('\n');

    // Sent from the site through the workshop's mailbox; if that is not possible, the visitor's e-mail app.
    this.sending.set(true);
    this.status.set(cs.sending);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: v.name, email: v.email, subject, text, website: v.website }),
      });
      if (!res.ok) throw new Error(String(res.status));
      this.status.set(cs.sent);
      this.form.reset();
      this.category.set(null);
      this.packageIndex.set(null);
      this.serviceIds.set(new Set());
      this.slot.set(0);
      this.step.set(0);
    } catch {
      location.href =
        `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(text)}`;
      this.status.set(cs.mailOpened(CONTACT.phone, CONTACT.email));
    } finally {
      this.sending.set(false);
    }
  }
}
