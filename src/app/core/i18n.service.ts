import { DOCUMENT, Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Lang, Text } from '../content/models';

export const LANG_STORAGE_KEY = 'gsag-lang';
/** The language pages are prerendered in. */
export const DEFAULT_LANG: Lang = 'ml';

/**
 * Runtime English / Malayalam switching. Components call `t(text)` in their
 * templates; because it reads a signal, every view updates when the language
 * changes. A `?lang=` parameter (used by shared links) wins over the saved
 * choice.
 */
@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly lang = signal<Lang>(DEFAULT_LANG);

  readonly t = (text: Text): string => text[this.lang()];

  /** Applies the visitor's choice. Run after hydration, which expects the default. */
  restore(): void {
    if (!this.isBrowser) return;
    const fromUrl = new URL(this.document.location.href).searchParams.get('lang');
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(LANG_STORAGE_KEY);
    } catch {
      // Storage can be unavailable (private mode).
    }
    const choice = [fromUrl, saved].find((v): v is Lang => v === 'en' || v === 'ml');
    if (choice) this.set(choice);
    this.document.documentElement.classList.remove('lang-pending');
  }

  set(lang: Lang): void {
    this.lang.set(lang);
    this.document.documentElement.lang = lang;
    if (!this.isBrowser) return;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // The choice still applies for this visit.
    }
    const url = new URL(this.document.location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', lang);
      this.document.defaultView?.history.replaceState(history.state, '', url);
    }
  }

  toggle(): void {
    this.set(this.lang() === 'en' ? 'ml' : 'en');
  }
}
