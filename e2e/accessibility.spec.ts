import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.use({ contextOptions: { reducedMotion: 'reduce' } });

for (const theme of ['light', 'dark']) {
  for (const [path, lang] of [
    ['/', 'ml'],
    ['/', 'en'],
    ['/album', 'en'],
    ['/stories/memory-film', 'ml'],
    ['/stories/model-school', 'en'],
  ]) {
    test(`no axe violations: ${path} ${lang} ${theme}`, async ({ page }) => {
      await page.addInitScript((t) => localStorage.setItem('gsag-theme', t), theme);
      await page.goto(`${path}?lang=${lang}`);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await page.waitForLoadState('networkidle');
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      expect(
        violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`),
      ).toEqual([]);
    });
  }
}
