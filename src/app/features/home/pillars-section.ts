import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { JOIN_STEPS, PILLARS } from '../../content/community';
import { UI } from '../../content/ui';
import { I18nService } from '../../core/i18n.service';
import { SectionHead } from '../../shared/section-head';
import { Tabs } from '../../shared/tabs';

/** What G-SAG does, as tabs, followed by the path to membership. */
@Component({
  selector: 'app-pillars-section',
  imports: [SectionHead, Tabs, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="gsag" aria-labelledby="gsag-title">
      <div class="container">
        <app-section-head id="gsag" />
        <app-tabs
          [tabs]="tabs()"
          [(selected)]="selected"
          [label]="t(ui.actions)"
          idPrefix="pillar"
        />
        <div
          class="panel"
          role="tabpanel"
          id="pillar-panel"
          tabindex="0"
          [attr.aria-labelledby]="'pillar-tab-' + selected()"
        >
          <h3>{{ t(pillar().title) }}</h3>
          <p>{{ t(pillar().text) }}</p>
          <ul>
            @for (point of pillar().points; track $index) {
              <li>{{ t(point) }}</li>
            }
          </ul>
          <a class="text-link" [routerLink]="['/stories', pillar().story]"
            >{{ t(ui.readStory) }} →</a
          >
        </div>

        <h3 class="steps-title">{{ t(ui.joinSteps) }}</h3>
        <ol class="steps" role="list">
          @for (item of steps; track item.label.en; let i = $index) {
            <li [class.is-done]="i < step()">
              <button type="button" [attr.aria-pressed]="i === step()" (click)="step.set(i)">
                <span class="num">{{ i + 1 }}</span> {{ t(item.label) }}
              </button>
            </li>
          }
        </ol>
        <p class="step-detail" aria-live="polite">{{ t(steps[step()].detail) }}</p>
      </div>
    </section>
  `,
  styles: `
    @use 'mixins' as *;

    .panel {
      display: grid;
      justify-items: start;
      gap: 0.75rem;
      margin-top: 1rem;
      padding: clamp(1.25rem, 4vw, 2.5rem);
      border: 1px solid var(--line);
      border-radius: var(--radius-l);
      // Ruled notebook page with a red margin.
      background:
        linear-gradient(
          90deg,
          transparent 2rem,
          rgb(196 70 45 / 35%) 2rem 2.1rem,
          transparent 2.1rem
        ),
        repeating-linear-gradient(transparent 0 2.15rem, var(--line) 2.15rem 2.2rem),
        var(--paper-raised);
      padding-left: 3rem;

      h3 {
        font-size: var(--step-2);
      }
    }

    .steps-title {
      margin-block: 3rem 1.25rem;
    }

    .steps {
      display: grid;
      gap: 0.75rem;

      @include up($bp-md) {
        grid-template-columns: repeat(4, 1fr);
      }
    }

    .steps button {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      width: 100%;
      padding: 0.75rem;
      border: 2px solid var(--line);
      border-radius: 999px;
      background: var(--paper-raised);
      color: var(--ink);
      font: inherit;
      cursor: pointer;

      &[aria-pressed='true'] {
        border-color: var(--accent);
      }
    }

    .num {
      display: grid;
      place-items: center;
      flex: none;
      width: 2rem;
      height: 2rem;
      border-radius: 50%;
      background: var(--accent-soft);
      color: var(--accent);
      font-weight: 700;
    }

    .is-done .num {
      background: var(--accent);
      color: var(--on-accent);
    }

    .step-detail {
      min-height: 3.5rem;
      margin-top: 1rem;
    }
  `,
})
export class PillarsSection {
  protected readonly ui = UI;
  protected readonly t = inject(I18nService).t;
  protected readonly steps = JOIN_STEPS;
  protected readonly step = signal(0);
  protected readonly selected = signal(PILLARS[0].id);
  protected readonly tabs = computed(() =>
    PILLARS.map((p) => ({ id: p.id, label: this.t(p.label) })),
  );
  protected readonly pillar = computed(
    () => PILLARS.find((p) => p.id === this.selected()) ?? PILLARS[0],
  );
}
