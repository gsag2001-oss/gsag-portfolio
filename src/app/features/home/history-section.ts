import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SCHOOL, age } from '../../content/school';
import { MILESTONES } from '../../content/timeline';
import { UI } from '../../content/ui';
import { I18nService } from '../../core/i18n.service';
import { RevealDirective } from '../../shared/reveal.directive';
import { SectionHead } from '../../shared/section-head';

/** What the slider says about a school-leaving year. */
export function batchFacts(year: number, now: number) {
  return {
    schoolAge: age(year),
    since: now - year,
    next: MILESTONES.find((m) => m.year > year),
  };
}

/** A century on one line, the milestones along it, and the visitor's own batch. */
@Component({
  selector: 'app-history-section',
  imports: [SectionHead, RouterLink, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './history-section.html',
  styleUrl: './history-section.scss',
})
export class HistorySection {
  protected readonly ui = UI;
  protected readonly milestones = MILESTONES;
  protected readonly first = SCHOOL.founded;
  protected readonly now = SCHOOL.asOf;
  protected readonly t = inject(I18nService).t;

  protected readonly year = signal(2002);
  protected readonly facts = computed(() => batchFacts(this.year(), this.now));
  protected readonly selected = signal(MILESTONES.length - 1);
  protected readonly milestone = computed(() => this.milestones[this.selected()]);

  protected position(year: number): number {
    return ((year - this.first) / (this.now - this.first)) * 100;
  }
}
