import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Photo } from '../content/models';
import { I18nService } from '../core/i18n.service';

/** A responsive photograph from `public/img`, with its alt text in the current language. */
@Component({
  selector: 'app-picture',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <img
      [src]="src()"
      [attr.srcset]="srcset()"
      [attr.sizes]="sizes()"
      [width]="photo().width"
      [height]="photo().height"
      [alt]="decorative() ? '' : t(photo().alt)"
      [attr.loading]="eager() ? 'eager' : 'lazy'"
      [attr.fetchpriority]="eager() ? 'high' : null"
      decoding="async"
    />
  `,
  styles: `
    :host {
      display: block;
    }
    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: var(--fit, cover);
      object-position: var(--focus, center);
    }
  `,
})
export class Picture {
  readonly photo = input.required<Photo>();
  readonly sizes = input('(min-width: 60rem) 40rem, 100vw');
  readonly eager = input(false);
  readonly decorative = input(false);

  protected readonly t = inject(I18nService).t;
  // Relative URLs, so the site also works under a sub-path (GitHub Pages).
  protected readonly src = computed(() => `img/${this.photo().name}-640.webp`);
  protected readonly srcset = computed(() => {
    const { name, width } = this.photo();
    if (width <= 640) return null;
    return `img/${name}-640.webp 640w, img/${name}-1280.webp ${Math.min(width, 1280)}w`;
  });
}
