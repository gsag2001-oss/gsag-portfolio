import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  signal,
  viewChildren,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { CIRCLE, ROLL } from '../../content/community';
import { UI } from '../../content/ui';
import { I18nService } from '../../core/i18n.service';
import { RevealDirective } from '../../shared/reveal.directive';
import { SectionHead } from '../../shared/section-head';

/**
 * The people around the school as an interactive map (roving tabindex, arrow
 * keys), and the attendance register of those named at G-SAG's launch.
 */
@Component({
  selector: 'app-circle-map',
  imports: [SectionHead, RouterLink, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './circle-map.html',
  styleUrl: './circle-map.scss',
})
export class CircleMap {
  protected readonly ui = UI;
  protected readonly t = inject(I18nService).t;
  protected readonly nodes = CIRCLE;
  protected readonly roll = ROLL;
  private readonly buttons = viewChildren<ElementRef<HTMLButtonElement>>('node');
  private readonly id = signal('gsag');

  protected readonly active = computed(
    () => this.nodes.find((n) => n.id === this.id()) ?? this.nodes[0],
  );
  /** Every line on the map, once. */
  protected readonly edges = CIRCLE.flatMap((a) =>
    a.links
      .map((id) => CIRCLE.find((b) => b.id === id)!)
      .filter((b) => a.id < b.id || !b.links.includes(a.id))
      .map((b) => ({ a, b })),
  );
  protected readonly linked = computed(() => {
    const id = this.active().id;
    return this.edges.flatMap(({ a, b }) => (a.id === id ? [b] : b.id === id ? [a] : []));
  });
  protected readonly linkedIds = computed(() => new Set(this.linked().map((n) => n.id)));

  protected select(id: string): void {
    this.id.set(id);
  }

  protected onKeydown(event: KeyboardEvent): void {
    const i = this.nodes.findIndex((n) => n.id === this.id());
    const last = this.nodes.length - 1;
    const next = {
      ArrowRight: i === last ? 0 : i + 1,
      ArrowDown: i === last ? 0 : i + 1,
      ArrowLeft: i === 0 ? last : i - 1,
      ArrowUp: i === 0 ? last : i - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    this.select(this.nodes[next].id);
    this.buttons()[next]?.nativeElement.focus();
  }
}
