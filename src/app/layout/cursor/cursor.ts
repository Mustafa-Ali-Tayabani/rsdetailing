import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject, viewChild,
} from '@angular/core';

/**
 * Custom cursor: an alloy wheel that rolls with the distance travelled and leaves
 * faint tyre marks. Only on devices with a precise pointer. Hovering an element
 * with `data-cursor="Label"` shows that label next to the wheel.
 */
@Component({
  selector: 'app-cursor',
  template: `
    <div class="cur" #cur aria-hidden="true">
      <div class="whl">
        <svg #wheel viewBox="0 0 40 40">
          <circle cx="20" cy="20" r="18.5" fill="#0a0a0a" stroke="#fff" stroke-width="2.4" />
          <circle cx="20" cy="20" r="14" fill="none" stroke="#555" stroke-width="1" />
          <g stroke="#fff" stroke-width="2.4" stroke-linecap="round">
            <path d="M20 20 L20 7" /><path d="M20 20 L32.4 16" /><path d="M20 20 L27.6 30.5" />
            <path d="M20 20 L12.4 30.5" /><path d="M20 20 L7.6 16" />
          </g>
          <path d="M27 9.5 a13 13 0 0 1 4.5 6" stroke="#d4111e" stroke-width="3" fill="none" stroke-linecap="round" />
          <circle cx="20" cy="20" r="3.2" fill="#d4111e" />
        </svg>
      </div>
      <span class="lbl" #label></span>
    </div>
    <canvas id="trail" #trail aria-hidden="true"></canvas>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Cursor {
  private readonly cur = viewChild.required<ElementRef<HTMLElement>>('cur');
  private readonly wheel = viewChild.required<ElementRef<SVGSVGElement>>('wheel');
  private readonly label = viewChild.required<ElementRef<HTMLElement>>('label');
  private readonly trail = viewChild.required<ElementRef<HTMLCanvasElement>>('trail');
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      if (!matchMedia('(pointer:fine)').matches) return;
      this.start();
    });
  }

  private start(): void {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cur = this.cur().nativeElement;
    const wheel = this.wheel().nativeElement;
    const label = this.label().nativeElement;
    const canvas = this.trail().nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    document.body.classList.add('hidecur');
    let mx = innerWidth / 2, my = innerHeight / 2, x = mx, y = my, rot = 0, frame = 0;
    let marks: { x: number; y: number; a: number; ang: number }[] = [];

    const fit = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
    const onMove = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; };
    const onOver = (e: PointerEvent) => {
      const t = (e.target as Element).closest<HTMLElement>('a,button,[data-cursor],input,select,textarea');
      cur.classList.toggle('big', !!t && !t.matches('input,select,textarea'));
      const text = t?.dataset['cursor'] ?? '';
      label.textContent = text;
      cur.classList.toggle('lab', !!text);
    };

    const loop = () => {
      const dx = mx - x, dy = my - y;
      x += dx * 0.22;
      y += dy * 0.22;
      const d = Math.hypot(dx * 0.22, dy * 0.22);
      rot += ((dx >= 0 ? 1 : -1) * d) / (Math.PI * 38) * 360;
      cur.style.transform = `translate(${x}px,${y}px)`;
      wheel.style.transform = `rotate(${rot}deg)`;
      if (d > 0.6 && !reduce) {
        marks.push({ x, y, a: 1, ang: Math.atan2(dy, dx) });
        if (marks.length > 60) marks.shift();
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of marks) {
        p.a *= 0.94;
        if (p.a < 0.02) continue;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.ang);
        ctx.fillStyle = `rgba(212,17,30,${p.a * 0.35})`;
        ctx.fillRect(-3, -11, 6, 3);
        ctx.fillRect(-3, 8, 6, 3);
        ctx.restore();
      }
      marks = marks.filter((p) => p.a > 0.02);
      frame = requestAnimationFrame(loop);
    };

    fit();
    addEventListener('resize', fit);
    addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver);
    frame = requestAnimationFrame(loop);

    this.destroyRef.onDestroy(() => {
      cancelAnimationFrame(frame);
      removeEventListener('resize', fit);
      removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.body.classList.remove('hidecur');
    });
  }
}
