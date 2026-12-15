import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * The RS Detailing logo.
 *
 * The viewBox starts at 0 0 on purpose: the referenced <symbol> already crops the
 * artwork to its own viewBox, and repeating that offset here would cut off the top.
 */
@Component({
  selector: 'app-logo',
  template: `
    <svg class="logo" viewBox="0 0 1366 652" [attr.role]="label() ? 'img' : null"
         [attr.aria-label]="label() || null" [attr.aria-hidden]="label() ? null : 'true'">
      <use href="#rslogo" />
    </svg>
  `,
  styles: ':host{display:contents}',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Logo {
  /** Accessible name; leave empty when the logo is decorative or the link already names it. */
  readonly label = input('');
}
