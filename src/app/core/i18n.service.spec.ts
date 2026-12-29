import { TestBed } from '@angular/core/testing';
import { I18nService, LANG_STORAGE_KEY } from './i18n.service';

describe('I18nService', () => {
  beforeEach(() => localStorage.clear());

  it('starts in Malayalam and toggles to English and back', () => {
    const i18n = TestBed.inject(I18nService);
    const text = { en: 'Bell', ml: 'മണി' };
    expect(i18n.t(text)).toBe('മണി');
    i18n.toggle();
    expect(i18n.t(text)).toBe('Bell');
    expect(document.documentElement.lang).toBe('en');
    expect(localStorage.getItem(LANG_STORAGE_KEY)).toBe('en');
    i18n.toggle();
    expect(i18n.lang()).toBe('ml');
  });

  it('restores a saved choice', () => {
    localStorage.setItem(LANG_STORAGE_KEY, 'en');
    const i18n = TestBed.inject(I18nService);
    i18n.restore();
    expect(i18n.lang()).toBe('en');
  });
});
