import { Injectable, signal } from '@angular/core';

export interface BookingPrefill {
  /** Index of the vehicle category, as in the price configurator. */
  readonly category?: number;
  /** Name of the chosen package. */
  readonly packageName?: string;
  readonly message?: string;
}

/**
 * Carries a choice made elsewhere on the page (e.g. "Book Absolute Elegance" in the
 * price configurator) into the booking form, which fills its fields from it.
 */
@Injectable({ providedIn: 'root' })
export class BookingService {
  readonly prefill = signal<BookingPrefill | null>(null);

  request(prefill: BookingPrefill): void {
    this.prefill.set({ ...prefill });
  }
}
