import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Renders the logo <symbol> once, in the app shell, so every <app-logo> can reference it. */
@Component({
  selector: 'app-logo-sprite',
  templateUrl: './logo-sprite.html',
  styles: ':host{position:absolute;width:0;height:0;overflow:hidden}',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LogoSprite {}
