import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import {
  NavigationCancel,
  NavigationEnd,
  NavigationError,
  NavigationStart,
  Router,
} from '@angular/router';

type Phase = 'idle' | 'loading' | 'done';

/** Navigations faster than this never show the bar, so instant routes stay calm. */
const SHOW_AFTER_MS = 120;

/**
 * A thin accent bar along the top edge while a route (and its lazy chunk)
 * loads: it eases towards 80% while waiting, completes, then fades out.
 * Purely visual; the page's own focus management announces arrivals.
 */
@Component({
  selector: 'app-route-progress',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `<span class="bar" [attr.data-phase]="phase()"></span>`,
  styles: `
    :host {
      position: fixed;
      inset: 0 0 auto;
      z-index: 90;
      height: 2px;
      pointer-events: none;
    }

    .bar {
      display: block;
      height: 100%;
      background: var(--accent);
      box-shadow: 0 0 10px var(--accent);
      transform: scaleX(0);
      transform-origin: left;
      opacity: 0;
    }

    .bar[data-phase='loading'] {
      opacity: 1;
      transform: scaleX(0.8);
      transition:
        transform 2.4s cubic-bezier(0.1, 0.7, 0.2, 1),
        opacity 150ms linear;
    }

    .bar[data-phase='done'] {
      opacity: 0;
      transform: scaleX(1);
      transition:
        transform 200ms var(--ease-out),
        opacity 300ms linear 200ms;
    }
  `,
})
export class RouteProgress {
  protected readonly phase = signal<Phase>('idle');
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    const subscription = inject(Router).events.subscribe((event) => {
      if (event instanceof NavigationStart) {
        clearTimeout(this.timer);
        this.timer = setTimeout(() => this.phase.set('loading'), SHOW_AFTER_MS);
      } else if (
        event instanceof NavigationEnd ||
        event instanceof NavigationCancel ||
        event instanceof NavigationError
      ) {
        clearTimeout(this.timer);
        if (this.phase() === 'loading') {
          this.phase.set('done');
          this.timer = setTimeout(() => this.phase.set('idle'), 600);
        }
      }
    });
    inject(DestroyRef).onDestroy(() => {
      subscription.unsubscribe();
      clearTimeout(this.timer);
    });
  }
}
