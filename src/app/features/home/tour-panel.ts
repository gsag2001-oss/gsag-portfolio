import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  afterRenderEffect,
  computed,
  effect,
  inject,
  untracked,
  viewChild,
} from '@angular/core';
import { NarrationService } from '../../core/narration.service';
import { PACES, splitSentences } from '../../core/speech';
import { UI } from '../../content/ui';
import { I18nService } from '../../core/i18n.service';
import { ToastService } from '../../core/toast.service';
import { TourService } from '../../core/tour.service';

/**
 * Optional guided tour of the home page. Moves between sections with a short
 * first-person narration, highlights the section in focus and tracks progress.
 * Voice narration uses the browser's speech synthesis and is entirely opt-in;
 * the sentence being read is highlighted, and the voice and pace can be changed.
 */
@Component({
  selector: 'app-tour-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(keydown)': 'onKeydown($event)' },
  template: `
    @if (tour.open()) {
      @let stop = tour.current();
      <aside class="tour" aria-labelledby="tour-title">
        <div class="tour__head">
          <p class="tour__kicker">
            {{ t(ui.tourKicker) }} {{ tour.index() + 1 }} / {{ tour.stops.length }}
          </p>
          <button
            type="button"
            class="icon-btn"
            [attr.aria-label]="t(ui.tourClose)"
            (click)="close()"
          >
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path
                d="M4 4l8 8M12 4l-8 8"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
              />
            </svg>
          </button>
        </div>

        <div
          class="progress"
          role="progressbar"
          [attr.aria-label]="t(ui.tourProgress)"
          aria-valuemin="1"
          [attr.aria-valuemax]="tour.stops.length"
          [attr.aria-valuenow]="tour.index() + 1"
          [attr.aria-valuetext]="
            t(ui.tourKicker) + ' ' + (tour.index() + 1) + ' / ' + tour.stops.length
          "
        >
          <span class="progress__bar" [style.width.%]="tour.percent()"></span>
        </div>

        <h2 #title id="tour-title" class="tour__title" tabindex="-1">{{ t(stop.title) }}</h2>
        <p #text class="tour__text" aria-live="polite">
          @for (sentence of sentences(); track $index) {
            <span
              class="tour__sentence"
              [class.is-reading]="narration.state() !== 'idle' && narration.sentence() === $index"
              >{{ sentence }}</span
            >{{ $last ? '' : ' ' }}
          }
        </p>

        @if (narration.supported && !narration.canSpeak()) {
          <p class="voice-options__note">{{ t(ui.noVoice) }}</p>
        }
        @if (narration.supported && narration.canSpeak()) {
          <div class="voice" role="group" [attr.aria-label]="t(ui.play)">
            @switch (narration.state()) {
              @case ('playing') {
                <button type="button" class="pill pill--sm" (click)="narration.pause()">
                  {{ t(ui.pause) }}
                </button>
              }
              @case ('paused') {
                <button type="button" class="pill pill--sm" (click)="narration.resume()">
                  {{ t(ui.resume) }}
                </button>
              }
              @default {
                <button type="button" class="pill pill--sm" (click)="listen()">
                  <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
                    <path d="M5 3.5v9l7-4.5z" fill="currentColor" />
                  </svg>
                  {{ t(ui.play) }}
                </button>
              }
            }
            @if (narration.state() !== 'idle') {
              <button type="button" class="pill pill--sm" (click)="narration.stop()">
                {{ t(ui.stop) }}
              </button>
            }
          </div>

          <div class="voice-options__field">
            <label for="tour-pace">{{ t(ui.pace) }}</label>
            <select
              id="tour-pace"
              #paceSelect
              class="voice-options__select"
              (change)="setPace(paceSelect.value)"
            >
              @for (pace of paces; track pace.value) {
                <option [value]="pace.value" [selected]="narration.pace() === pace.value">
                  {{ t(ui[pace.value]) }}
                </option>
              }
            </select>
          </div>
        }

        <nav class="stops" [attr.aria-label]="t(ui.tourStops)">
          <ol role="list">
            @for (item of tour.stops; track item.id; let i = $index) {
              <li>
                <button
                  type="button"
                  class="stop"
                  [class.is-done]="i < tour.index()"
                  [attr.aria-current]="i === tour.index() ? 'step' : null"
                  (click)="tour.goTo(i)"
                >
                  <span class="stop__num">{{ i + 1 }}</span>
                  <span class="stop__label">{{ t(item.title) }}</span>
                </button>
              </li>
            }
          </ol>
        </nav>

        <div class="tour__nav">
          <button
            type="button"
            class="pill pill--sm"
            [disabled]="tour.isFirst()"
            (click)="tour.previous()"
          >
            <span aria-hidden="true">←</span> {{ t(ui.previous) }}
          </button>
          @if (tour.isLast()) {
            <button type="button" class="pill pill--solid pill--sm" (click)="finish()">
              {{ t(ui.tourFinish) }}
            </button>
          } @else {
            <button type="button" class="pill pill--solid pill--sm" (click)="tour.next()">
              {{ t(ui.next) }} <span aria-hidden="true">→</span>
            </button>
          }
        </div>
        <p class="tour__keys">{{ t(ui.tourKeys) }}</p>
      </aside>
    }
  `,
  styleUrl: './tour-panel.scss',
})
export class TourPanel {
  protected readonly tour = inject(TourService);
  protected readonly narration = inject(NarrationService);
  private readonly toasts = inject(ToastService);
  protected readonly paces = PACES;
  protected readonly ui = UI;
  private readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;
  /** The narration as sentences, matching how it is read aloud. */
  protected readonly sentences = computed(() =>
    splitSentences(this.t(this.tour.current().narration)),
  );
  private readonly document = inject(DOCUMENT);
  private readonly title = viewChild<ElementRef<HTMLElement>>('title');
  private readonly text = viewChild<ElementRef<HTMLElement>>('text');

  private highlighted: HTMLElement | null = null;
  private returnFocus: HTMLElement | null = null;
  private wasOpen = false;

  constructor() {
    // Bring the current section into view and highlight it.
    afterRenderEffect(() => {
      if (!this.tour.open()) {
        this.unhighlight();
        return;
      }
      const stop = this.tour.current();
      const section = this.document.getElementById(stop.id);
      if (!section) return;
      this.unhighlight();
      section.classList.add('is-tour-focus');
      this.highlighted = section;
      const reduce = this.document.defaultView?.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;
      section.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });

    // On a phone the text box is short: keep the sentence being read inside it.
    afterRenderEffect(() => {
      if (this.narration.sentence() < 0) return;
      const box = this.text()?.nativeElement;
      const reading = box?.querySelector<HTMLElement>('.is-reading');
      if (box && reading) box.scrollTop = reading.offsetTop - box.offsetTop;
    });

    // Focus the panel when it opens; restore focus when it closes.
    afterRenderEffect(() => {
      const open = this.tour.open();
      if (open && !this.wasOpen) {
        this.returnFocus = this.document.activeElement as HTMLElement | null;
        this.title()?.nativeElement.focus({ preventScroll: true });
      } else if (!open && this.wasOpen) {
        this.returnFocus?.focus({ preventScroll: true });
        this.returnFocus = null;
      }
      this.wasOpen = open;
    });

    // Leaving the page ends the tour and any narration.
    inject(DestroyRef).onDestroy(() => {
      this.narration.stop();
      this.tour.close();
      this.unhighlight();
    });

    effect(() => {
      this.i18n.lang();
      untracked(() => this.narration.stop());
    });

    // Moving on while narration plays reads the new stop; while paused, it resets.
    effect(() => {
      const stop = this.tour.current();
      untracked(() => {
        const state = this.narration.state();
        if (state === 'playing') this.narration.play(this.t(stop.narration));
        else if (state === 'paused') this.narration.stop();
      });
    });
  }

  protected listen(): void {
    this.narration.play(this.t(this.tour.current().narration));
  }

  protected setPace(value: string): void {
    const pace = PACES.find((option) => option.value === value);
    if (pace) this.narration.setPace(pace.value);
  }

  /** Ends the tour from its last stop, with a small thank-you. */
  protected finish(): void {
    this.close();
    this.toasts.show(this.t(UI.tourDone));
  }

  protected close(): void {
    this.narration.stop();
    this.tour.close();
  }

  protected onKeydown(event: KeyboardEvent): void {
    const target = event.target as HTMLElement;
    if (target.matches('input, textarea, select')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.tour.next();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.tour.previous();
    }
  }

  private unhighlight(): void {
    this.highlighted?.classList.remove('is-tour-focus');
    this.highlighted = null;
  }
}
