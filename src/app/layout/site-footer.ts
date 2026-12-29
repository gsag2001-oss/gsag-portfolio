import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SCHOOL } from '../content/school';
import { SECTIONS } from '../content/sections';
import { UI } from '../content/ui';
import { I18nService } from '../core/i18n.service';
import { ShareButton } from '../shared/share-button';
import { absoluteUrl } from '../core/seo.service';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink, ShareButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="footer">
      <div class="container">
        <blockquote>{{ t(ui.footerQuote) }}</blockquote>
        <div class="cols">
          <div>
            <img class="logo" src="logo.svg" alt="" width="96" height="96" loading="lazy" />
            <p class="brand">{{ school.brand }} · {{ t(school.groupName) }}</p>
            <p>{{ t(school.name) }}</p>
            <p>{{ t(school.place) }}</p>
          </div>
          <nav [attr.aria-label]="t(ui.navigate)">
            <ul role="list">
              @for (item of sections; track item.id) {
                <li>
                  <a routerLink="/" [fragment]="item.id">{{ t(item.nav) }}</a>
                </li>
              }
              <li>
                <a routerLink="/album">{{ t(ui.albumTitle) }}</a>
              </li>
            </ul>
          </nav>
          <div class="end">
            <app-share-button [url]="url" [title]="t(school.groupName)" />
            <a routerLink="/" fragment="top">{{ t(ui.backTop) }} ↑</a>
          </div>
        </div>
        <p class="note">{{ t(ui.footerLine) }}</p>
        <!-- The site's maker, not a G-SAG contact. -->
        <div class="credit">
          <img src="img/creator.webp" alt="" width="80" height="80" loading="lazy" />
          <div>
            <p class="credit__label">{{ t(ui.createdBy) }}</p>
            <p class="credit__name">{{ t(ui.creatorName) }}</p>
            <p>{{ t(ui.creatorRole) }}</p>
            <ul role="list" [attr.aria-label]="t(ui.creatorName)">
              <li>
                <a href="https://mohamed-rahul-portfolio.vercel.app" rel="noopener" target="_blank"
                  >Portfolio</a
                >
              </li>
              <li>
                <a href="https://linkedin.com/in/mohamed-rahul" rel="noopener" target="_blank"
                  >LinkedIn</a
                >
              </li>
              <li>
                <a href="https://github.com/mohamedrahul56" rel="noopener" target="_blank"
                  >GitHub</a
                >
              </li>
              <li><a href="mailto:mohamedrahul56@gmail.com">mohamedrahul56&#64;gmail.com</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: `
    @use 'mixins' as *;

    // The blue dado band painted around the school walls.
    .footer {
      margin-top: var(--space-section);
      padding-block: 3rem 2rem;
      background: #14276e;
      // Meets the bottom navigation bar without a strip of page showing.
      margin-bottom: -1px;
      color: #eef0ff;
      border-top: 0.6rem solid #fbf8f1;
    }

    blockquote {
      max-width: 40rem;
      margin: 0 0 2.5rem;
      font-family: var(--font-hand);
      font-size: var(--step-2);
      line-height: 1.5;
    }

    .cols {
      display: grid;
      gap: 2rem;

      @include up($bp-md) {
        grid-template-columns: 2fr 1fr 1fr;
      }
    }

    .logo {
      margin-bottom: 0.75rem;
    }

    .brand {
      font-weight: 700;
    }

    ul {
      columns: 2;
    }

    a {
      display: inline-block;
      padding-block: 0.2rem;
      color: inherit;
    }

    .end {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 0.75rem;
      --ink: #eef0ff;
      --line-strong: rgb(238 240 255 / 45%);
    }

    .note {
      margin-top: 2rem;
      opacity: 0.8;
      font-size: var(--step--1);
    }

    .credit {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-top: 1.25rem;
      padding-top: 1.25rem;
      border-top: 1px solid rgb(238 240 255 / 25%);
      font-size: var(--step--1);
      overflow-wrap: anywhere;

      img {
        flex: none;
        width: 5rem;
        height: 5rem;
      }

      ul {
        display: flex;
        flex-wrap: wrap;
        column-gap: 1rem;
        columns: auto;
      }
    }

    .credit__label {
      opacity: 0.8;
    }

    .credit__name {
      font-weight: 700;
      font-size: var(--step-1);
    }
  `,
})
export class SiteFooter {
  protected readonly school = SCHOOL;
  protected readonly sections = SECTIONS;
  protected readonly ui = UI;
  protected readonly t = inject(I18nService).t;
  protected readonly url = absoluteUrl('/');
}
