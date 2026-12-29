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
          <img src="img/mr-logo.svg" alt="" width="72" height="72" loading="lazy" />
          <div class="credit__who">
            <p class="credit__label">{{ t(ui.createdBy) }}</p>
            <p class="credit__name">{{ t(ui.creatorName) }}</p>
            <p class="credit__role">{{ t(ui.creatorRole) }}</p>
          </div>
          <ul class="credit__links" role="list">
            <li>
              <a href="https://mohamed-rahul-portfolio.vercel.app" rel="noopener" target="_blank">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c3 3 3 15 0 18-3-3-3-15 0-18"
                  />
                </svg>
                Portfolio
              </a>
            </li>
            <li>
              <a href="https://linkedin.com/in/mohamed-rahul" rel="noopener" target="_blank">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 10v9M5 5.500v.1M11 19v-9M11 14c0-5 8-5 8 0v5" />
                </svg>
                LinkedIn
              </a>
            </li>
            <li>
              <a href="mailto:mohamedrahul56@gmail.com">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 6h18v12H3ZM3.500 6.500 12 13l8.500-6.500" />
                </svg>
                mohamedrahul56&#64;gmail.com
              </a>
            </li>
          </ul>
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
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      align-items: center;
      gap: 1rem 1.1rem;
      max-width: 36rem;
      margin-top: 1.5rem;
      padding: 1.25rem;
      border: 1px solid rgb(255 214 120 / 30%);
      border-radius: var(--radius-l);
      background: linear-gradient(135deg, rgb(255 255 255 / 9%), rgb(255 255 255 / 3%));
      font-size: var(--step--1);

      img {
        width: 4.5rem;
        height: 4.5rem;
      }
    }

    .credit__label {
      color: #ffd778;
      font-size: 0.72rem;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    .credit__name {
      font-family: var(--font-display);
      font-size: var(--step-2);
      font-weight: 700;
      line-height: 1.3;
    }

    .credit__role {
      opacity: 0.82;
    }

    .credit ul.credit__links {
      grid-column: 1 / -1;
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      columns: auto;
      padding-top: 1rem;
      border-top: 1px solid rgb(238 240 255 / 18%);

      a {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        min-height: 2.75rem;
        padding: 0 0.95rem;
        border: 1px solid rgb(238 240 255 / 30%);
        border-radius: 999px;
        font-weight: 550;
        text-decoration: none;
        overflow-wrap: anywhere;
        transition:
          background-color var(--dur-fast) var(--ease-out),
          border-color var(--dur-fast) var(--ease-out);

        &:hover,
        &:focus-visible {
          border-color: #ffd778;
          background: rgb(255 215 120 / 12%);
        }
      }

      svg {
        flex: none;
        width: 1.1rem;
        height: 1.1rem;
        fill: none;
        stroke: #ffd778;
        stroke-width: 1.8;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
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
