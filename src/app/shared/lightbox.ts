import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { Photo } from '../content/models';
import { UI } from '../content/ui';
import { I18nService } from '../core/i18n.service';
import { Picture } from './picture';

/**
 * A wall of prints that open in a native `<dialog>` viewer: arrow keys and
 * buttons move between pictures, Escape closes, focus returns to the print.
 */
@Component({
  selector: 'app-photo-wall',
  imports: [Picture],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul class="wall" role="list">
      @for (photo of photos(); track photo.name; let i = $index) {
        <li [style.--tilt]="tilts[i % tilts.length]">
          <button type="button" class="print" (click)="open(i)">
            <app-picture [photo]="photo" sizes="(min-width: 60rem) 18rem, 50vw" />
            <span class="print__zoom">{{ t(ui.enlarge) }}</span>
          </button>
        </li>
      }
    </ul>

    <!-- Backdrop click is a pointer convenience; the dialog closes on Escape natively. -->
    <!-- eslint-disable-next-line @angular-eslint/template/interactive-supports-focus -->
    <dialog #dialog class="viewer" (click)="onClick($event)" (keydown)="onKey($event)">
      @if (current(); as photo) {
        <figure>
          <app-picture [photo]="photo" sizes="90vw" [eager]="true" />
          <figcaption aria-live="polite">
            {{ t(photo.alt) }} <span>{{ index()! + 1 }} / {{ photos().length }}</span>
          </figcaption>
        </figure>
        <div class="viewer__bar">
          <button type="button" class="pill pill--sm" (click)="step(-1)">
            ← {{ t(ui.previous) }}
          </button>
          <button type="button" class="pill pill--sm" (click)="step(1)">{{ t(ui.next) }} →</button>
          <button type="button" class="pill pill--sm pill--solid" (click)="dialog.close()">
            {{ t(ui.close) }}
          </button>
        </div>
      }
    </dialog>
  `,
  styleUrl: './lightbox.scss',
})
export class PhotoWall {
  readonly photos = input.required<readonly Photo[]>();

  protected readonly ui = UI;
  protected readonly t = inject(I18nService).t;
  protected readonly tilts = ['-1.6deg', '1.1deg', '-0.6deg', '1.8deg', '-1.1deg'];
  protected readonly index = signal<number | null>(null);
  protected readonly current = computed(() => {
    const i = this.index();
    return i === null ? null : this.photos()[i];
  });
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected open(i: number): void {
    this.index.set(i);
    this.dialog().nativeElement.showModal();
  }

  protected step(by: number): void {
    const n = this.photos().length;
    this.index.update((i) => ((i ?? 0) + by + n) % n);
  }

  protected onClick(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.dialog().nativeElement.close();
  }

  protected onKey(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') this.step(1);
    else if (event.key === 'ArrowLeft') this.step(-1);
  }
}
