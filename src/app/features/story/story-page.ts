import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterRenderEffect,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Story } from '../../content/models';
import { SCHOOL } from '../../content/school';
import { nextStory } from '../../content/stories';
import { UI } from '../../content/ui';
import { I18nService } from '../../core/i18n.service';
import { SeoService, absoluteUrl } from '../../core/seo.service';
import { PhotoWall } from '../../shared/lightbox';
import { Picture } from '../../shared/picture';
import { RevealDirective } from '../../shared/reveal.directive';
import { ShareButton } from '../../shared/share-button';
import { StoryFigure } from './story-figure';

@Component({
  selector: 'app-story-page',
  imports: [RouterLink, Picture, PhotoWall, ShareButton, StoryFigure, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './story-page.html',
  styleUrl: './story-page.scss',
})
export class StoryPage {
  /** Bound from the route resolver. */
  readonly story = input.required<Story>();

  protected readonly ui = UI;
  private readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;
  protected readonly next = computed(() => nextStory(this.story().slug));
  protected readonly url = computed(() => absoluteUrl(`/stories/${this.story().slug}`));
  protected readonly toc = computed(() => [
    ...this.story().blocks.map(({ id, title }) => ({ id, title })),
    ...(this.story().gallery.length ? [{ id: 'pictures', title: UI.pictures }] : []),
  ]);
  protected readonly active = signal('');

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const story = this.story();
      seo.update({
        title: this.t(story.title),
        description: this.t(story.tagline),
        path: `/stories/${story.slug}`,
        type: 'article',
        locale: this.i18n.lang() === 'ml' ? 'ml_IN' : 'en_IN',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: this.t(story.title),
          description: this.t(story.tagline),
          inLanguage: this.i18n.lang(),
          url: absoluteUrl(`/stories/${story.slug}`),
          publisher: { '@type': 'Organization', name: SCHOOL.groupName.en },
        },
      });
    });

    // Scroll-spy: the last section whose top has passed the reading line.
    afterRenderEffect((onCleanup) => {
      this.story();
      const view = this.host.nativeElement.ownerDocument.defaultView;
      if (!view) return;
      const targets = [...this.host.nativeElement.querySelectorAll<HTMLElement>('[data-toc]')];
      let frame = 0;
      const update = () => {
        frame = 0;
        const line = view.innerHeight * 0.35;
        const current =
          targets.filter((s) => s.getBoundingClientRect().top <= line).at(-1) ?? targets[0];
        if (current) this.active.set(current.id);
      };
      const onScroll = () => (frame ||= view.requestAnimationFrame(update));
      update();
      view.addEventListener('scroll', onScroll, { passive: true });
      onCleanup(() => {
        view.removeEventListener('scroll', onScroll);
        view.cancelAnimationFrame(frame);
      });
    });
  }
}
