import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UI } from '../../content/ui';
import { I18nService } from '../../core/i18n.service';
import { SeoService } from '../../core/seo.service';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section container">
      <p class="code">404</p>
      <h1>{{ t(ui.notFound) }}</h1>
      <p>{{ t(ui.notFoundText) }}</p>
      <a class="pill pill--solid" routerLink="/">{{ t(ui.backHome) }}</a>
    </section>
  `,
  styles: `
    section {
      display: grid;
      justify-items: start;
      gap: 1rem;
      min-height: 55vh;
    }
    .code {
      font-family: var(--font-hand);
      font-size: var(--step-4);
      color: var(--accent-2);
    }
  `,
})
export class NotFoundPage {
  protected readonly ui = UI;
  protected readonly t = inject(I18nService).t;

  constructor() {
    const seo = inject(SeoService);
    effect(() =>
      seo.update({
        title: this.t(UI.notFound),
        description: this.t(UI.notFoundText),
        path: '/404',
        noIndex: true,
      }),
    );
  }
}
