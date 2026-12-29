import { ChangeDetectionStrategy, Component, afterNextRender, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { UI } from './content/ui';
import { I18nService } from './core/i18n.service';
import { BottomNav } from './layout/bottom-nav';
import { CommandPalette } from './layout/command-palette';
import { CommandPaletteService } from './layout/command-palette.service';
import { PointerGlow } from './layout/pointer-glow';
import { RouteProgress } from './layout/route-progress';
import { SiteFooter } from './layout/site-footer';
import { SiteHeader } from './layout/site-header';
import { ToastHost } from './layout/toast-host';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    SiteHeader,
    SiteFooter,
    BottomNav,
    CommandPalette,
    RouteProgress,
    ToastHost,
    PointerGlow,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-route-progress />
    <a class="skip-link" [href]="skipHref()">{{ t(ui.skip) }}</a>
    <app-site-header />
    <main id="main" tabindex="-1">
      <router-outlet />
    </main>
    <app-site-footer />
    <app-bottom-nav />
    @defer (on idle; when palette.isOpen()) {
      <app-command-palette />
    }
    @defer (on idle) {
      <app-toast-host />
      <app-pointer-glow />
    }
  `,
  styles: `
    main {
      display: block;
      outline: none;
    }
  `,
})
export class App {
  private readonly router = inject(Router);
  protected readonly palette = inject(CommandPaletteService);
  protected readonly ui = UI;
  protected readonly t = inject(I18nService).t;

  /** A bare `href="#main"` would resolve against `<base href>`, so use the current path. */
  protected readonly skipHref = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.mainAnchor()),
    ),
    { initialValue: this.mainAnchor() },
  );

  constructor() {
    const i18n = inject(I18nService);
    afterNextRender(() => i18n.restore());
  }

  private mainAnchor(): string {
    const path = this.router.url.split(/[?#]/)[0].replace(/^\//, '');
    return `${path}#main`;
  }
}
