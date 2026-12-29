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
        <div class="bottom">
          <p class="note">{{ t(ui.footerLine) }}</p>
          <!-- The site's maker, not a G-SAG contact. -->
          <div class="credit">
            <img src="img/mr-logo.svg" alt="" width="36" height="36" loading="lazy" />
            <p>
              <span
                >{{ t(ui.createdBy) }} <strong>{{ t(ui.creatorName) }}</strong></span
              >
              <a href="mailto:mohamedrahul56@gmail.com">mohamedrahul56&#64;gmail.com</a>
              <span>{{ t(ui.referredBy) }}</span>
            </p>
            <ul role="list">
              <li>
                <a
                  href="https://mohamed-rahul-portfolio.vercel.app"
                  aria-label="Portfolio"
                  title="Portfolio"
                  rel="noopener"
                  target="_blank"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c3 3 3 15 0 18-3-3-3-15 0-18"
                    />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/in/mohamed-rahul"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  rel="noopener"
                  target="_blank"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 10v9M5 5.500v.1M11 19v-9M11 14c0-5 8-5 8 0v5" />
                  </svg>
                </a>
              </li>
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

    .bottom {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 1rem 2rem;
      margin-top: 2.5rem;
      padding-top: 1.25rem;
      border-top: 1px solid rgb(238 240 255 / 20%);
      font-size: 0.82rem;
    }

    .note {
      opacity: 0.8;
    }

    .credit {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.75rem;

      img {
        width: 2.25rem;
        height: 2.25rem;
      }

      p {
        display: grid;
        line-height: 1.45;
      }

      span {
        opacity: 0.85;
      }

      p a {
        padding: 0;
        opacity: 0.75;
        overflow-wrap: anywhere;
      }

      ul {
        display: flex;
        gap: 0.4rem;
        columns: auto;
      }

      li a {
        display: grid;
        place-items: center;
        width: 2.25rem;
        height: 2.25rem;
        padding: 0;
        border: 1px solid rgb(238 240 255 / 28%);
        border-radius: 50%;

        @media (pointer: coarse) {
          width: 2.75rem;
          height: 2.75rem;
        }

        &:hover,
        &:focus-visible {
          border-color: #ffd778;
          color: #ffd778;
        }
      }

      svg {
        width: 1.05rem;
        height: 1.05rem;
        fill: none;
        stroke: currentcolor;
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
