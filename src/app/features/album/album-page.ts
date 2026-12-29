import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { PHOTOS } from '../../content/photos';
import { UI } from '../../content/ui';
import { I18nService } from '../../core/i18n.service';
import { SeoService } from '../../core/seo.service';
import { PhotoWall } from '../../shared/lightbox';

@Component({
  selector: 'app-album-page',
  imports: [PhotoWall],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section container">
      <h1>{{ t(ui.albumTitle) }}</h1>
      <p class="lede">{{ t(ui.albumLede) }}</p>
      <app-photo-wall [photos]="photos" />
    </section>
  `,
  styles: `
    .lede {
      margin-block: 0.5rem 2.5rem;
      color: var(--ink-muted);
    }
  `,
})
export class AlbumPage {
  protected readonly ui = UI;
  protected readonly t = inject(I18nService).t;
  protected readonly photos = Object.values(PHOTOS).filter((p) => p !== PHOTOS.school);

  constructor() {
    const seo = inject(SeoService);
    const i18n = inject(I18nService);
    effect(() =>
      seo.update({
        title: this.t(UI.albumTitle),
        description: this.t(UI.albumLede),
        path: '/album',
        locale: i18n.lang() === 'ml' ? 'ml_IN' : 'en_IN',
      }),
    );
  }
}
