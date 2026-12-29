import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Figure } from '../../content/models';
import { I18nService } from '../../core/i18n.service';
import { RevealDirective } from '../../shared/reveal.directive';

/** A data-driven diagram: a chain of steps, or chips around a hub. */
@Component({
  selector: 'app-story-figure',
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <figure appReveal>
      <figcaption>{{ t(figure().caption) }}</figcaption>
      @if (flow(); as f) {
        <ol class="flow" role="list">
          @for (step of f.steps; track $index; let i = $index) {
            <li [style.--i]="i">{{ t(step) }}</li>
          }
        </ol>
      }
      @if (hub(); as h) {
        <p class="hub">{{ t(h.hub) }}</p>
        <ul class="chips" role="list">
          @for (chip of h.chips; track $index; let i = $index) {
            <li [style.--i]="i">{{ t(chip) }}</li>
          }
        </ul>
      }
    </figure>
  `,
  styles: `
    @use 'mixins' as *;

    figure {
      margin: 0;
      padding: 1.5rem;
      border-radius: var(--radius-l);
      background: var(--board);
      color: var(--chalk);
      text-align: center;
    }

    figcaption {
      margin-bottom: 1.2rem;
      font-family: var(--font-hand);
      font-size: var(--step-1);
    }

    .flow {
      display: grid;
      gap: 1.4rem;
    }

    li,
    .hub {
      padding: 0.6rem 1rem;
      border: 2px dashed rgb(242 240 228 / 55%);
      border-radius: var(--radius-m);
    }

    .flow li {
      position: relative;
    }

    .flow li + li::before {
      content: '↓';
      position: absolute;
      top: -1.45rem;
      left: 50%;
      translate: -50% 0;
    }

    .hub {
      display: inline-block;
      margin-bottom: 1rem;
      border-style: solid;
      font-weight: 700;
    }

    .chips {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 0.6rem;
    }

    @include motion-ok {
      :host figure.reveal-in li {
        animation: chalk 500ms var(--ease-out) both;
        animation-delay: calc(var(--i) * 180ms);
      }
    }

    @keyframes chalk {
      from {
        opacity: 0;
        transform: scale(0.9);
      }
    }
  `,
})
export class StoryFigure {
  readonly figure = input.required<Figure>();
  protected readonly t = inject(I18nService).t;
  protected readonly flow = computed(() => {
    const f = this.figure();
    return f.kind === 'flow' ? f : null;
  });
  protected readonly hub = computed(() => {
    const f = this.figure();
    return f.kind === 'chips' ? f : null;
  });
}
