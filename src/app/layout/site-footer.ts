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
          <p class="credit__band">{{ t(ui.createdBy) }}</p>
          <div class="credit__body">
            <img src="img/mr-logo.svg" alt="" width="80" height="80" loading="lazy" />
            <dl>
              <dt>{{ t(ui.name) }}</dt>
              <dd class="credit__name">{{ t(ui.creatorName) }}</dd>
              <dt>{{ t(ui.role) }}</dt>
              <dd>{{ t(ui.creatorRole) }}</dd>
              <dt>{{ t(ui.creatorPlaceLabel) }}</dt>
              <dd>{{ t(ui.creatorPlace) }}</dd>
            </dl>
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

    // A school identity card, on the same cream paper as the attendance register.
    .credit {
      position: relative;
      max-width: 27rem;
      margin-top: 2.25rem;
      border-radius: var(--radius-l);
      background: #fdfaf0;
      color: #262a3b;
      box-shadow: 0 18px 34px -18px rgb(0 0 0 / 70%);
      font-size: var(--step--1);
      rotate: -0.6deg;

      // Brass drawing pin, as on the photo wall.
      &::before {
        content: '';
        position: absolute;
        top: -0.45rem;
        left: 50%;
        width: 0.95rem;
        height: 0.95rem;
        border-radius: 50%;
        background: radial-gradient(circle at 35% 30%, #ffe9a8, #b47e12 70%);
        box-shadow: 0 2px 3px rgb(0 0 0 / 40%);
        translate: -50% 0;
      }
    }

    .credit__band {
      padding: 0.8rem 1.1rem 0.6rem;
      border-bottom: 3px solid #b4492a;
      border-radius: var(--radius-l) var(--radius-l) 0 0;
      background: #1f3fbf;
      color: #fff;
      font-weight: 650;
      text-align: center;
    }

    .credit__body {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      padding: 1.1rem;

      // The monogram sits where the ID photo would.
      img {
        flex: none;
        width: 5rem;
        height: 5rem;
      }

      dl {
        flex: 1;
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        align-items: end;
        column-gap: 0.75rem;
        margin: 0;
      }

      dt,
      dd {
        min-height: 2rem;
        margin: 0;
        padding-block: 0.25rem;
        border-bottom: 1px solid rgb(40 70 160 / 22%);
        align-self: stretch;
      }

      dt {
        color: #5d5646;
        font-size: 0.75rem;
        line-height: 2;
      }

      dd {
        font-family: var(--font-hand);
        overflow-wrap: anywhere;
      }
    }

    .credit__name {
      color: #1f3fbf;
      font-size: var(--step-1);
      font-weight: 700;
    }

    .credit ul.credit__links {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 0.5rem;
      columns: auto;
      padding: 0 1.1rem 1.1rem;

      a {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        min-height: 2.75rem;
        padding: 0 0.95rem;
        border: 1px solid #c4b89b;
        border-radius: 999px;
        color: #1f3fbf;
        font-weight: 600;
        text-decoration: none;
        overflow-wrap: anywhere;
        transition:
          background-color var(--dur-fast) var(--ease-out),
          border-color var(--dur-fast) var(--ease-out);

        &:hover,
        &:focus-visible {
          border-color: #1f3fbf;
          background: #e5eafc;
        }
      }

      svg {
        flex: none;
        width: 1.1rem;
        height: 1.1rem;
        fill: none;
        stroke: currentcolor;
        stroke-width: 1.8;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
    }

    @include motion-ok {
      .credit {
        transition: rotate var(--dur-base) var(--ease-out);

        &:hover,
        &:focus-within {
          rotate: 0deg;
        }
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
