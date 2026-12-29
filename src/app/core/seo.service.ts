import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import site from '../../site.config.json';

export interface PageSeo {
  /** Page title without the site suffix. Omit for the home page. */
  readonly title?: string;
  readonly description: string;
  /** Router path, e.g. `/stories/thirike`. */
  readonly path: string;
  readonly type?: 'website' | 'article' | 'profile';
  readonly keywords?: readonly string[];
  /** Structured data (schema.org) serialised into a JSON-LD script tag. */
  readonly jsonLd?: Record<string, unknown>;
  readonly noIndex?: boolean;
  readonly locale?: string;
}

export const SITE = site;
const OG_IMAGE = 'og-image.png';

/**
 * Per-page metadata: title, description, canonical URL, Open Graph, Twitter
 * card and JSON-LD. Runs during prerendering so every static page ships with
 * complete metadata in its HTML.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  update(page: PageSeo): void {
    const fullTitle = page.title ? `${page.title} — ${SITE.shortName}` : SITE.siteName;
    const url = absoluteUrl(page.path);
    const image = absoluteUrl(`/${OG_IMAGE}`);

    this.title.setTitle(fullTitle);
    this.setName('description', page.description);
    this.setName('robots', page.noIndex ? 'noindex, follow' : 'index, follow');
    if (page.keywords?.length) {
      this.setName('keywords', page.keywords.join(', '));
    }

    this.setProperty('og:title', fullTitle);
    this.setProperty('og:description', page.description);
    this.setProperty('og:type', page.type ?? 'website');
    this.setProperty('og:url', url);
    this.setProperty('og:image', image);
    this.setProperty('og:image:width', '1200');
    this.setProperty('og:image:height', '630');
    this.setProperty('og:site_name', SITE.siteName);
    this.setProperty('og:locale', page.locale ?? 'ml_IN');

    this.setName('twitter:card', 'summary_large_image');
    this.setName('twitter:title', fullTitle);
    this.setName('twitter:description', page.description);
    this.setName('twitter:image', image);

    this.setCanonical(url);
    this.setJsonLd(page.jsonLd);
  }

  private setName(name: string, content: string): void {
    this.meta.updateTag({ name, content });
  }

  private setProperty(property: string, content: string): void {
    this.meta.updateTag({ property, content });
  }

  private setCanonical(url: string): void {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private setJsonLd(data: Record<string, unknown> | undefined): void {
    const id = 'structured-data';
    this.document.getElementById(id)?.remove();
    if (!data) {
      return;
    }
    const script = this.document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(data);
    this.document.head.appendChild(script);
  }
}

export function absoluteUrl(path: string): string {
  const base = SITE.siteUrl.replace(/\/+$/, '');
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return normalized === '/' ? `${base}/` : `${base}${normalized}`;
}
