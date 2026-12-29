import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterRenderEffect,
  input,
  model,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';

export interface TabItem {
  readonly id: string;
  readonly label: string;
}

/**
 * Accessible tab list (WAI-ARIA tabs pattern with automatic activation):
 * roving tabindex, arrow keys, Home and End. The parent renders the panel for
 * the selected tab with `id="{{ idPrefix }}-panel"` and
 * `aria-labelledby="{{ idPrefix }}-tab-{{ selectedId }}"`.
 */
@Component({
  selector: 'app-tabs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      #list
      class="list"
      role="tablist"
      [attr.aria-label]="label()"
      [class.is-measured]="indicator() !== null"
    >
      <!-- Slides to the selected tab; until it is measured, the tab styles itself. -->
      <span
        class="indicator"
        aria-hidden="true"
        [style.translate]="indicator()?.translate"
        [style.width.px]="indicator()?.width"
        [style.height.px]="indicator()?.height"
      ></span>
      @for (tab of tabs(); track tab.id) {
        <button
          #tab
          type="button"
          role="tab"
          class="tab"
          [id]="idPrefix() + '-tab-' + tab.id"
          [attr.aria-selected]="selected() === tab.id"
          [attr.aria-controls]="idPrefix() + '-panel'"
          [tabIndex]="selected() === tab.id ? 0 : -1"
          (click)="selected.set(tab.id)"
          (keydown)="onKeydown($event)"
        >
          {{ tab.label }}
        </button>
      }
    </div>
  `,
  styles: `
    @use 'mixins' as *;

    :host {
      display: block;
      min-width: 0;
    }

    .list {
      position: relative;
      display: flex;
      flex-wrap: wrap;
      gap: 0.25rem;
      padding: 0.3rem;
      border: 1px solid var(--line);
      border-radius: var(--radius-l);
      background: var(--paper-raised);

      // One swipeable row on a phone rather than three wrapped ones.
      @include down($bp-sm) {
        flex-wrap: nowrap;
        overflow-x: auto;
        overscroll-behavior-x: contain;
        scrollbar-width: none;

        &::-webkit-scrollbar {
          display: none;
        }
      }
    }

    .tab {
      flex: none;
      min-height: 2.5rem;
      padding: 0 1rem;
      border: 1px solid transparent;
      border-radius: var(--radius-m);
      background: transparent;
      color: var(--ink-muted);
      font-size: var(--step--1);
      font-weight: 550;
      white-space: nowrap;
      cursor: pointer;
      transition:
        color var(--dur-fast) var(--ease-out),
        background-color var(--dur-fast) var(--ease-out);

      @include hover {
        color: var(--ink);
      }

      &[aria-selected='true'] {
        border-color: var(--accent-line);
        background: var(--accent-soft);
        color: var(--accent);
      }
    }

    .tab {
      position: relative;
      z-index: 1;
    }

    .indicator {
      position: absolute;
      top: 0;
      left: 0;
      display: none;
      border: 1px solid var(--accent-line);
      border-radius: var(--radius-m);
      background: var(--accent-soft);
      pointer-events: none;
    }

    .list.is-measured {
      .indicator {
        display: block;

        @include motion-ok {
          transition:
            translate 380ms var(--ease-out),
            width 380ms var(--ease-out),
            height 380ms var(--ease-out);
        }
      }

      .tab[aria-selected='true'] {
        border-color: transparent;
        background: transparent;
      }
    }
  `,
})
export class Tabs {
  readonly tabs = input.required<readonly TabItem[]>();
  readonly selected = model.required<string>();
  readonly label = input.required<string>();
  readonly idPrefix = input.required<string>();

  private readonly buttons = viewChildren<ElementRef<HTMLButtonElement>>('tab');
  private readonly list = viewChild.required<ElementRef<HTMLElement>>('list');

  /** Position of the sliding indicator, measured from the selected tab in the browser. */
  protected readonly indicator = signal<{
    translate: string;
    width: number;
    height: number;
  } | null>(null);

  constructor() {
    afterRenderEffect((onCleanup) => {
      const index = this.tabs().findIndex((tab) => tab.id === this.selected());
      const list = this.list().nativeElement;
      const measure = () => {
        const button = this.buttons()[index]?.nativeElement;
        if (!button) return;
        this.indicator.set({
          translate: `${button.offsetLeft}px ${button.offsetTop}px`,
          width: button.offsetWidth,
          height: button.offsetHeight,
        });
      };
      measure();
      // Tabs wrap on narrow screens, so re-measure when the list changes size.
      const view = list.ownerDocument.defaultView;
      if (!view || !('ResizeObserver' in view)) return;
      const observer = new ResizeObserver(measure);
      observer.observe(list);
      onCleanup(() => observer.disconnect());
    });
  }

  protected onKeydown(event: KeyboardEvent): void {
    const tabs = this.tabs();
    const current = tabs.findIndex((tab) => tab.id === this.selected());
    const last = tabs.length - 1;
    const target = (() => {
      switch (event.key) {
        case 'ArrowRight':
          return current === last ? 0 : current + 1;
        case 'ArrowLeft':
          return current === 0 ? last : current - 1;
        case 'Home':
          return 0;
        case 'End':
          return last;
        default:
          return null;
      }
    })();
    if (target === null) return;
    event.preventDefault();
    this.selected.set(tabs[target].id);
    this.buttons()[target]?.nativeElement.focus();
  }
}
