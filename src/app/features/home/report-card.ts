import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterRenderEffect,
  computed,
  inject,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { STRENGTHS } from '../../content/community';
import { STORIES } from '../../content/stories';
import { UI } from '../../content/ui';
import { I18nService } from '../../core/i18n.service';
import { SectionHead } from '../../shared/section-head';

interface Selection {
  readonly kind: 'strength' | 'story';
  readonly id: string;
}

const LINKS = STRENGTHS.flatMap((s) =>
  STORIES.filter((story) => story.facets.includes(s.facet)).map((story) => ({
    strength: s.facet as string,
    story: story.slug,
  })),
);

/**
 * Strengths joined to the stories that show them. The curves are measured from
 * the rendered buttons, so they follow the layout as it wraps.
 */
@Component({
  selector: 'app-report-card',
  imports: [SectionHead, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './report-card.html',
  styleUrl: './report-card.scss',
})
export class ReportCard {
  protected readonly ui = UI;
  private readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;
  protected readonly strengths = STRENGTHS;
  protected readonly stories = STORIES;

  protected readonly selection = signal<Selection>({ kind: 'strength', id: STRENGTHS[0].facet });
  private readonly litLinks = computed(() => {
    const { kind, id } = this.selection();
    return LINKS.filter((link) => link[kind] === id);
  });
  protected readonly strength = computed(() => {
    const { kind, id } = this.selection();
    return kind === 'strength' ? STRENGTHS.find((s) => s.facet === id) : undefined;
  });
  protected readonly story = computed(() => {
    const { kind, id } = this.selection();
    return kind === 'story' ? STORIES.find((s) => s.slug === id) : undefined;
  });
  protected readonly seenIn = computed(() =>
    this.litLinks().map((l) => STORIES.find((s) => s.slug === l.story)!),
  );

  private readonly canvas = viewChild.required<ElementRef<HTMLElement>>('canvas');
  private readonly buttons = viewChildren<ElementRef<HTMLButtonElement>>('node');
  private readonly geometry = signal<{ d: string; strength: string; story: string }[]>([]);
  protected readonly paths = computed(() => {
    const lit = this.litLinks();
    return this.geometry().map((p) => ({
      ...p,
      lit: lit.some((l) => l.strength === p.strength && l.story === p.story),
    }));
  });

  constructor() {
    afterRenderEffect((onCleanup) => {
      this.i18n.lang(); // Labels change width with the language.
      const canvas = this.canvas().nativeElement;
      const buttons = this.buttons();
      const measure = () => {
        const box = canvas.getBoundingClientRect();
        const find = (id: string) =>
          buttons.find((b) => b.nativeElement.dataset['id'] === id)?.nativeElement;
        this.geometry.set(
          LINKS.flatMap((link) => {
            const a = find(link.strength)?.getBoundingClientRect();
            const b = find(link.story)?.getBoundingClientRect();
            if (!a || !b) return [];
            const x1 = a.right - box.left;
            const y1 = a.top + a.height / 2 - box.top;
            const x2 = b.left - box.left;
            const y2 = b.top + b.height / 2 - box.top;
            const bend = (x2 - x1) / 2;
            return [
              {
                ...link,
                d: `M ${x1} ${y1} C ${x1 + bend} ${y1}, ${x2 - bend} ${y2}, ${x2} ${y2}`,
              },
            ];
          }),
        );
      };
      measure();
      const view = canvas.ownerDocument.defaultView;
      if (!view || !('ResizeObserver' in view)) return;
      const observer = new ResizeObserver(measure);
      observer.observe(canvas);
      onCleanup(() => observer.disconnect());
    });
  }

  protected select(kind: Selection['kind'], id: string): void {
    this.selection.set({ kind, id });
  }

  protected pressed(kind: Selection['kind'], id: string): boolean {
    return this.selection().kind === kind && this.selection().id === id;
  }

  protected linked(kind: Selection['kind'], id: string): boolean {
    return !this.pressed(kind, id) && this.litLinks().some((l) => l[kind] === id);
  }
}
