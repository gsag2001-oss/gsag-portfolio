import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  ElementRef,
  computed,
  effect,
  inject,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { UI } from '../content/ui';
import { BellService } from '../core/bell.service';
import { I18nService } from '../core/i18n.service';
import { ThemeService } from '../core/theme.service';
import { TourService } from '../core/tour.service';
import { CommandPaletteService } from './command-palette.service';
import { Command, buildCommands, filterCommands } from './commands';

/** ⌘K / Ctrl+K palette on a native `<dialog>`, following the combobox pattern. */
@Component({
  selector: 'app-command-palette',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- Backdrop click is a pointer convenience; Escape closes the native dialog. -->
    <!-- eslint-disable-next-line @angular-eslint/template/click-events-have-key-events, @angular-eslint/template/interactive-supports-focus -->
    <dialog
      #dialog
      class="palette"
      [attr.aria-label]="t(ui.paletteTitle)"
      (click)="onClick($event)"
      (close)="palette.close()"
    >
      <input
        #input
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded="true"
        aria-controls="command-list"
        autocomplete="off"
        spellcheck="false"
        [attr.aria-label]="t(ui.palettePlaceholder)"
        [attr.aria-activedescendant]="activeId()"
        [placeholder]="t(ui.palettePlaceholder)"
        [value]="query()"
        (input)="onQuery(input.value)"
        (keydown)="onKeydown($event)"
      />
      <div id="command-list" class="list" role="listbox" [attr.aria-label]="t(ui.paletteTitle)">
        @for (command of results(); track command.id; let i = $index) {
          <!-- Options are driven from the input through aria-activedescendant. -->
          <!-- eslint-disable-next-line @angular-eslint/template/click-events-have-key-events, @angular-eslint/template/interactive-supports-focus -->
          <div
            class="option"
            role="option"
            [id]="'cmd-' + command.id"
            [attr.aria-selected]="i === index()"
            (click)="run(command)"
            (mousemove)="index.set(i)"
          >
            <span>{{ t(command.label) }}</span>
            <small>{{ t(command.group) }}</small>
          </div>
        }
      </div>
      @if (!results().length) {
        <p class="empty" role="status">{{ t(ui.noResults) }}</p>
      }
    </dialog>
  `,
  styles: `
    .palette {
      width: min(92vw, 36rem);
      margin-top: 12vh;
      padding: 0;
      overflow: hidden;
      border: 1px solid var(--line-strong);
      border-radius: var(--radius-l);
      background: var(--paper-raised);
      color: var(--ink);
      box-shadow: var(--shadow-md);
    }

    .palette::backdrop {
      background: rgb(8 16 13 / 55%);
      backdrop-filter: blur(3px);
    }

    input {
      width: 100%;
      padding: 1rem 1.2rem;
      border: 0;
      border-bottom: 1px solid var(--line);
      background: transparent;
      color: inherit;
      font: inherit;
    }

    .list {
      max-height: 55vh;
      overflow-y: auto;
      padding: 0.4rem;
    }

    .option {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
      padding: 0.7rem 0.8rem;
      border-radius: var(--radius-m);
      cursor: pointer;
    }

    .option[aria-selected='true'] {
      background: var(--accent-soft);
      color: var(--accent);
    }

    small {
      color: var(--ink-muted);
      white-space: nowrap;
    }

    .empty {
      padding: 1rem 1.2rem;
    }
  `,
})
export class CommandPalette {
  protected readonly palette = inject(CommandPaletteService);
  protected readonly ui = UI;
  private readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;
  private readonly router = inject(Router);
  private readonly theme = inject(ThemeService);
  private readonly tour = inject(TourService);
  private readonly bell = inject(BellService);
  private readonly document = inject(DOCUMENT);

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly input = viewChild.required<ElementRef<HTMLInputElement>>('input');

  private readonly commands = buildCommands();
  protected readonly query = signal('');
  protected readonly index = signal(0);
  protected readonly results = computed(() => filterCommands(this.commands, this.query()));
  protected readonly activeId = computed(() => {
    const command = this.results()[this.index()];
    return command ? `cmd-${command.id}` : null;
  });

  constructor() {
    effect(() => {
      const open = this.palette.isOpen();
      const dialog = this.dialog().nativeElement;
      untracked(() => {
        if (open && !dialog.open) {
          this.onQuery('');
          dialog.showModal();
          this.input().nativeElement.focus();
        } else if (!open && dialog.open) {
          dialog.close();
        }
      });
    });
    effect(() => {
      const id = this.activeId();
      if (id) this.document.getElementById(id)?.scrollIntoView?.({ block: 'nearest' });
    });
  }

  protected onQuery(value: string): void {
    this.query.set(value);
    this.index.set(0);
  }

  protected onKeydown(event: KeyboardEvent): void {
    const n = this.results().length;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const by = event.key === 'ArrowDown' ? 1 : -1;
      if (n) this.index.update((i) => (i + by + n) % n);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const command = this.results()[this.index()];
      if (command) void this.run(command);
    }
  }

  protected onClick(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.palette.close();
  }

  async run(command: Command): Promise<void> {
    const action = command.action;
    this.palette.close();
    switch (action.type) {
      case 'route':
        await this.router.navigate([...action.commands], { fragment: action.fragment });
        break;
      case 'file':
        this.document.defaultView?.open(action.href, '_blank', 'noopener');
        break;
      case 'tour':
        await this.tour.start();
        break;
      case 'theme':
        this.theme.toggle();
        break;
      case 'lang':
        this.i18n.toggle();
        break;
      case 'bell':
        this.bell.ring();
        break;
    }
  }
}
