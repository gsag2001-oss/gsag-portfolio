import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PHOTOS } from '../../content/photos';
import { UI } from '../../content/ui';
import { I18nService } from '../../core/i18n.service';
import { PhotoWall } from '../../shared/lightbox';
import { RevealDirective } from '../../shared/reveal.directive';
import { SectionHead } from '../../shared/section-head';

@Component({
  selector: 'app-memories-section',
  imports: [SectionHead, PhotoWall, RouterLink, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="memories" aria-labelledby="memories-title">
      <div class="container">
        <app-section-head id="memories" />
        <div class="layout">
          <figure appReveal>
            <video controls preload="none" playsinline poster="media/film-poster.webp">
              <source src="media/memory-film.mp4" type="video/mp4" />
            </video>
            <figcaption>{{ t(ui.film) }}</figcaption>
          </figure>
          <app-photo-wall [photos]="photos" />
        </div>
        <a class="pill" routerLink="/album">{{ t(ui.album) }} →</a>
      </div>
    </section>
  `,
  styles: `
    @use 'mixins' as *;

    .layout {
      display: grid;
      gap: 2.5rem;
      margin-bottom: 1.5rem;

      @include up($bp-md) {
        grid-template-columns: 19rem minmax(0, 1fr);
        align-items: start;
      }
    }

    figure {
      justify-self: center;
      width: 100%;
      max-width: 20rem;
      margin: 0;
      padding: 0.6rem;
      border-radius: 1.5rem;
      background: #14100c;
      color: #f4efe2;
      box-shadow: var(--shadow-md);
    }

    video {
      display: block;
      width: 100%;
      aspect-ratio: 480 / 856;
      border-radius: 1rem;
      background: #000;
    }

    figcaption {
      padding: 0.6rem 0.4rem 0.2rem;
      font-family: var(--font-hand);
      text-align: center;
    }
  `,
})
export class MemoriesSection {
  protected readonly ui = UI;
  protected readonly t = inject(I18nService).t;
  protected readonly photos = [
    PHOTOS.newspaper,
    PHOTOS.painting,
    PHOTOS.thirike,
    PHOTOS.champions,
    PHOTOS.launch,
    PHOTOS.centenary,
    PHOTOS.opening,
    PHOTOS.meeting,
    PHOTOS.committee,
  ];
}
