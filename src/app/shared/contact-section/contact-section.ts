import { ChangeDetectionStrategy, Component, effect, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CONTACT } from '../../core/data/site.data';
import { FORM_OPTIONS } from '../../core/data/home.data';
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
  readonly kicker = input('Contact');
  readonly title = input('Make an appointment');
  readonly lede = input('Tell us about your vehicle and what you would like done. We will come back to you with a quote.');
  /** Pre-selects an option in "Interested in", e.g. on a service page. */
  readonly preselect = input<string>(FORM_OPTIONS[0]);

  protected readonly contact = CONTACT;
  protected readonly options = FORM_OPTIONS;
  protected readonly status = signal('');

  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.pattern(/^\S+@\S+\.\S+$/)]],
    vehicle: [''],
    package: [FORM_OPTIONS[0]],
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
      this.status.set('Add your name and a valid e-mail so we can reply.');
      return;
    }
    // No backend yet: point people to the phone and e-mail instead of pretending it was sent.
    this.status.set(
      `Thanks, ${name.value.trim()}. This preview does not send requests yet: call ${this.contact.phone} or write to ${this.contact.email}.`,
    );
  }
}
