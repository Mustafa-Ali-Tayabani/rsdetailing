import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Media as MediaModel } from '../core/models/service.model';
import { AutoplayVideo } from './autoplay-video.directive';

/** Renders a Media slot as a lazy autoplaying video or an image. */
@Component({
  selector: 'app-media',
  imports: [AutoplayVideo],
  template: `
    @let m = media();
    @if (m.kind === 'video') {
      <video [appAutoplay]="m.src" [poster]="m.poster" [attr.data-par]="parallax() ? '' : null"></video>
    } @else {
      <img [src]="m.src" alt="" [attr.loading]="eager() ? null : 'lazy'" [attr.data-par]="parallax() ? '' : null" />
    }
  `,
  styles: ':host{display:contents}',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Media {
  readonly media = input.required<MediaModel>();
  /** Adds the scroll parallax used in split sections. */
  readonly parallax = input(false);
  /** Above-the-fold images load straight away. */
  readonly eager = input(false);
}
