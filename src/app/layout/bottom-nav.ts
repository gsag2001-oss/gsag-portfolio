import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SECTIONS } from '../content/sections';
import { UI } from '../content/ui';
import { I18nService } from '../core/i18n.service';
import { TourService } from '../core/tour.service';

/** Outline paths for the bar's icons, on a 24 × 24 grid. */
const ICONS: Readonly<Record<string, string>> = {
  history: 'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z',
  stories: 'M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4ZM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6Z',
  memories: 'M4 5h16v14H4ZM4 16l5-5 4 4 2-2 5 5',
  join: 'M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM3 21a7 7 0 0 1 14 0M19 8v6M16 11h6',
};

/** Thumb-reach navigation on phones and tablets, including the guided tour. */
@Component({
  selector: 'app-bottom-nav',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (!tour.open()) {
      <nav class="bar" [attr.aria-label]="t(ui.navigate)">
        @for (item of items; track item.id) {
          <a class="bar__item" routerLink="/" [fragment]="item.id">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="icons[item.id]" /></svg>
            <span>{{ t(item.nav) }}</span>
          </a>
        }
        <button type="button" class="bar__item bar__item--tour" (click)="tour.start()">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 10v4h4l5 4V6l-5 4ZM16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11" />
          </svg>
          <span>{{ t(ui.tour) }}</span>
        </button>
      </nav>
    }
  `,
  styles: `
    @use 'mixins' as *;

    .bar {
      position: fixed;
      inset: auto 0 0;
      z-index: 45;
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      padding: 0.25rem 0.25rem env(safe-area-inset-bottom);
      border-top: 1px solid var(--line-strong);
      background: var(--paper-raised);

      @include up($bp-md) {
        display: none;
      }
    }

    .bar__item {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.1rem;
      min-width: 0;
      min-height: 3.75rem;
      padding: 0;
      border: 0;
      background: none;
      color: var(--ink-muted);
      font: inherit;
      font-size: 0.7rem;
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;

      span {
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    }

    .bar__item--tour {
      color: var(--accent);
    }

    svg {
      width: 1.4rem;
      height: 1.4rem;
      fill: none;
      stroke: currentcolor;
      stroke-width: 1.8;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
  `,
})
export class BottomNav {
  protected readonly tour = inject(TourService);
  protected readonly t = inject(I18nService).t;
  protected readonly ui = UI;
  protected readonly icons = ICONS;
  protected readonly items = SECTIONS.filter((section) => section.id in ICONS);
}
