import { ChangeDetectionStrategy, Component, effect, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CONTACT } from '../../core/data/site.data';
import { I18n } from '../../core/i18n/i18n.service';
import { BookingService } from '../../core/services/booking.service';

/**
 * The "Make an appointment" block: contact details beside a quote request form.
 * Appears at the bottom of every page under the `#contact` anchor.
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
  protected readonly contact = CONTACT;
  protected readonly options = this.c.formOptions;

  /** Each defaults to the standard wording; pass an empty lede to hide it. */
  readonly kicker = input<string>();
  readonly title = input<string>();
  readonly lede = input<string>();
  /** Pre-selects an option in "Interested in", e.g. a service name on its page. */
  readonly preselect = input<string>(this.options[0]);

  protected readonly status = signal('');

  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.pattern(/^\S+@\S+\.\S+$/)]],
    vehicle: [''],
    package: [this.options[0]],
    message: [''],
  });

  constructor() {
    effect(() => this.form.controls.package.setValue(this.preselect()));

    const booking = inject(BookingService);
    effect(() => {
      const prefill = booking.prefill();
      if (!prefill) return;
      this.form.controls.package.setValue(prefill.option);
      if (!this.form.controls.message.value) this.form.controls.message.setValue(prefill.message);
    });
  }

  protected submit(): void {
    const { name, email } = this.form.controls;
    if (name.invalid || email.invalid) {
      this.form.markAllAsTouched();
      this.status.set(this.t.contactSection.invalid);
      return;
    }
    // No backend yet: point people to the phone and e-mail instead of pretending it was sent.
    this.status.set(this.t.contactSection.notSent(name.value.trim(), this.contact.phone, this.contact.email));
  }
}
