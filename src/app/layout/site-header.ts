import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  Injector,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, NavigationStart, Router, RouterLink } from '@angular/router';
import { SCHOOL } from '../content/school';
import { SECTIONS } from '../content/sections';
import { UI } from '../content/ui';
import { I18nService } from '../core/i18n.service';
import { ThemeService } from '../core/theme.service';
import { TourService } from '../core/tour.service';
import { CommandPaletteService } from './command-palette.service';

/** The header links; the report card is reached from the page and the palette. */
export const PRIMARY_NAV = SECTIONS.filter((s) => s.id !== 'report');

@Component({
  selector: 'app-site-header',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './site-header.html',
  styleUrl: './site-header.scss',
  host: { '(document:keydown)': 'onKeydown($event)' },
})
export class SiteHeader {
  protected readonly nav = PRIMARY_NAV;
  protected readonly school = SCHOOL;
  protected readonly ui = UI;
  protected readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;
  protected readonly theme = inject(ThemeService);
  protected readonly palette = inject(CommandPaletteService);
  protected readonly tour = inject(TourService);
  /** Home-page section in view, for the scroll-spy highlight. */
  protected readonly active = signal<string | null>(null);

  private readonly menu = viewChild.required<ElementRef<HTMLElement>>('menu');
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  private spy: IntersectionObserver | undefined;

  constructor() {
    const destroyRef = inject(DestroyRef);
    inject(Router)
      .events.pipe(takeUntilDestroyed(destroyRef))
      .subscribe((event) => {
        if (event instanceof NavigationStart) this.closeMenu();
        else if (event instanceof NavigationEnd) {
          afterNextRender(() => this.observeSections(), { injector: this.injector });
        }
      });
    destroyRef.onDestroy(() => this.spy?.disconnect());
  }

  protected toggleTheme(event: MouseEvent): void {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    this.theme.toggle({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  }

  protected onKeydown(event: KeyboardEvent): void {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.palette.toggle();
    }
  }

  protected onMenuToggle(event: Event): void {
    const open = (event as Event & { newState?: string }).newState === 'open';
    this.document.body.style.overflow = open ? 'hidden' : '';
  }

  protected closeMenu(): void {
    const menu = this.menu().nativeElement;
    if (typeof menu.hidePopover === 'function' && menu.matches(':popover-open')) {
      menu.hidePopover();
    }
  }

  private observeSections(): void {
    this.spy?.disconnect();
    this.active.set(null);
    const view = this.document.defaultView;
    if (!view || !('IntersectionObserver' in view)) return;
    const sections = this.nav
      .map((item) => this.document.getElementById(item.id))
      .filter((el): el is HTMLElement => !!el);
    const inView = new Set<string>();
    this.spy = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) inView.add(entry.target.id);
          else inView.delete(entry.target.id);
        }
        this.active.set(sections.filter((s) => inView.has(s.id)).at(-1)?.id ?? null);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => this.spy?.observe(s));
  }
}
