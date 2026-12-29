import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  PLATFORM_ID,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { debounceTime, distinctUntilChanged, map } from 'rxjs';
import { Facet, Story } from '../../content/models';
import { FACETS, STORIES } from '../../content/stories';
import { UI } from '../../content/ui';
import { I18nService } from '../../core/i18n.service';
import { Picture } from '../../shared/picture';
import { SectionHead } from '../../shared/section-head';

/** Stories matching a theme and every word of the query, in either language. */
export function searchStories(facet: Facet | null, query: string): readonly Story[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return STORIES.filter((story) => {
    if (facet && !story.facets.includes(facet)) return false;
    const hay = [
      ...[story.title, story.tagline, story.when].flatMap((v) => [v.en, v.ml]),
      ...story.facets.flatMap((f) => [FACETS[f].en, FACETS[f].ml]),
      ...story.blocks.flatMap((b) => b.paragraphs.flatMap((p) => [p.en, p.ml])),
    ]
      .join(' ')
      .toLowerCase();
    return words.every((word) => hay.includes(word));
  });
}

/** The story explorer: debounced search and theme filters, reflected in the URL. */
@Component({
  selector: 'app-stories-section',
  imports: [SectionHead, ReactiveFormsModule, RouterLink, Picture],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './stories-section.html',
  styleUrl: './stories-section.scss',
})
export class StoriesSection {
  protected readonly ui = UI;
  protected readonly t = inject(I18nService).t;
  protected readonly facetNames = FACETS;
  protected readonly facets = Object.keys(FACETS) as Facet[];
  protected readonly total = STORIES.length;

  private readonly window = inject(DOCUMENT).defaultView;
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly syncUrl = signal(false);

  protected readonly search = new FormControl('', { nonNullable: true });
  protected readonly facet = signal<Facet | null>(null);
  protected readonly query = toSignal(
    this.search.valueChanges.pipe(
      debounceTime(200),
      map((v) => v.trim()),
      distinctUntilChanged(),
    ),
    { initialValue: '' },
  );
  protected readonly results = computed(() => searchStories(this.facet(), this.query()));
  /** Which cards are unfolded. */
  protected readonly unfolded = signal<ReadonlySet<string>>(new Set());

  constructor() {
    // Restore a shared view (?theme=arts&q=…).
    afterNextRender(() => {
      const params = new URL(this.window!.location.href).searchParams;
      const theme = params.get('theme');
      if (theme && theme in FACETS) this.facet.set(theme as Facet);
      const q = params.get('q');
      if (q) this.search.setValue(q);
      this.syncUrl.set(true);
    });
    effect(() => {
      const facet = this.facet();
      const query = this.query();
      if (!this.isBrowser || !this.syncUrl() || !this.window) return;
      const url = new URL(this.window.location.href);
      if (facet) url.searchParams.set('theme', facet);
      else url.searchParams.delete('theme');
      if (query) url.searchParams.set('q', query);
      else url.searchParams.delete('q');
      if (url.href !== this.window.location.href) {
        this.window.history.replaceState(this.window.history.state, '', url);
      }
    });
  }

  protected toggleFold(slug: string): void {
    this.unfolded.update((set) => {
      const next = new Set(set);
      if (!next.delete(slug)) next.add(slug);
      return next;
    });
  }

  protected reset(): void {
    this.facet.set(null);
    this.search.setValue('');
  }
}
