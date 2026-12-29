import { DOCUMENT, Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'gsag-theme';
export const DEFAULT_THEME: Theme = 'light';

/** Browser UI colour per theme (`<meta name="theme-color">`), matching `--paper`. */
const THEME_COLOR: Record<Theme, string> = { dark: '#10221d', light: '#faf6ec' };

/**
 * Daylight by default, with a chalkboard (dark) theme.
 *
 * The initial theme is applied by an inline script in `index.html` before first
 * paint; this service picks it up, keeps `data-theme` and the browser UI colour
 * in sync, and persists the visitor's choice.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly theme = signal<Theme>(DEFAULT_THEME);

  constructor() {
    if (this.isBrowser) {
      this.theme.set(this.read() ?? DEFAULT_THEME);
    }
  }

  /**
   * Switches theme. Given the point the visitor clicked, the new theme spreads
   * out from it in a circle (View Transitions API); without that API, or with
   * reduced motion, it switches instantly.
   */
  toggle(origin?: { x: number; y: number }): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    const doc = this.document;
    const view = doc.defaultView;
    const reduce = view?.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (
      !this.isBrowser ||
      !origin ||
      !view ||
      reduce ||
      typeof doc.startViewTransition !== 'function'
    ) {
      this.set(next);
      return;
    }

    const root = doc.documentElement;
    root.classList.add('theme-switching');
    const transition = doc.startViewTransition(() => this.set(next));
    transition.ready
      .then(() => {
        const { x, y } = origin;
        const radius = Math.hypot(
          Math.max(x, view.innerWidth - x),
          Math.max(y, view.innerHeight - y),
        );
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          {
            duration: 560,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        );
      })
      .catch(() => undefined);
    transition.finished.finally(() => root.classList.remove('theme-switching'));
  }

  set(theme: Theme): void {
    this.theme.set(theme);
    this.document.documentElement.setAttribute('data-theme', theme);
    this.document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', THEME_COLOR[theme]);
    this.write(theme);
  }

  private read(): Theme | null {
    try {
      const value = localStorage.getItem(THEME_STORAGE_KEY);
      return value === 'light' || value === 'dark' ? value : null;
    } catch {
      return null;
    }
  }

  private write(theme: Theme): void {
    if (!this.isBrowser) {
      return;
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Storage can be unavailable (private mode, blocked cookies) — the theme still applies.
    }
  }
}
