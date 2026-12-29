import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { section } from '../content/sections';
import { BellService } from '../core/bell.service';
import { I18nService } from '../core/i18n.service';
import { UI } from '../content/ui';
import { RevealDirective } from './reveal.directive';

/** The heading of one "period": a brass bell, the timetable line, title and lede. */
@Component({
  selector: 'app-section-head',
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="head" appReveal>
      <p class="head__period">
        <button
          type="button"
          class="head__bell"
          [attr.aria-label]="t(ui.ringBell)"
          (click)="bell.ring(1)"
        >
          <span aria-hidden="true">🔔</span>
        </button>
        {{ t(data().period) }}
      </p>
      <h2 [id]="data().id + '-title'" class="head__title">{{ t(data().title) }}</h2>
      <p class="head__lede">{{ t(data().lede) }}</p>
    </header>
  `,
  styleUrl: './section-head.scss',
})
export class SectionHead {
  readonly id = input.required<string>();
  protected readonly data = computed(() => section(this.id()));
  protected readonly ui = UI;
  protected readonly t = inject(I18nService).t;
  protected readonly bell = inject(BellService);
}
