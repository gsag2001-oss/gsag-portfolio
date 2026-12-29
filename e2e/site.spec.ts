import { expect, test } from '@playwright/test';

const open = async (page: import('@playwright/test').Page, path = '/', lang = 'en') => {
  await page.goto(`${path}${path.includes('?') ? '&' : '?'}lang=${lang}`);
  await expect(page.locator('html')).not.toHaveClass(/lang-pending/);
  await page.waitForLoadState('networkidle');
};

test('switches the whole site between English and Malayalam and remembers it', async ({ page }) => {
  await open(page, '/', 'ml');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('ഓർമ്മമുറ്റം');
  await page.getByRole('button', { name: 'English', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('The Memory Courtyard');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.goto('/album');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('The album');
});

test('filters stories, keeps the view in the URL and opens one', async ({ page }) => {
  await open(page);
  await page.getByRole('searchbox').fill('Thirike');
  await expect(page.locator('#stories .card')).toHaveCount(1);
  await expect(page).toHaveURL(/q=Thirike/);
  await page.locator('#stories .card').getByRole('link').click();
  await expect(page).toHaveURL(/stories\/thirike/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Thirike');
});

test('validates the application, then prepares it', async ({ page }) => {
  await open(page);
  await page.getByRole('button', { name: 'Prepare my application' }).click();
  await expect(page.getByRole('alert')).toBeVisible();
  await expect(page.locator('#join-name')).toBeFocused();
  await page.locator('#join-name').fill('Anu');
  await page.locator('#join-batch').fill('2002');
  await page.locator('#join-phone').fill('9000000000');
  await page.locator('#join-place').fill('Dubai');
  await page.getByRole('button', { name: 'Prepare my application' }).click();
  await expect(page.getByText('Your application is ready')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Send on WhatsApp' })).toHaveAttribute(
    'href',
    /wa\.me.*Anu/,
  );
});

test('drives the circle map by keyboard and the gallery viewer', async ({ page }) => {
  await open(page);
  const gsag = page.getByRole('toolbar').getByRole('button', { name: 'G-SAG' });
  await gsag.focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('toolbar').getByRole('button', { name: 'Batches' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await page.locator('#memories .print').first().click();
  await expect(page.locator('dialog.viewer[open]')).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('dialog.viewer figcaption')).toContainText('2 / 9');
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog.viewer[open]')).toHaveCount(0);
});

test('takes the guided tour with the keyboard', async ({ page }) => {
  await open(page);
  await page.getByRole('button', { name: 'Begin the school day' }).click();
  const tour = page.getByRole('complementary');
  await expect(tour).toContainText('1 / 8');
  await page.keyboard.press('ArrowRight');
  await expect(tour).toContainText('2 / 8');
  await page.keyboard.press('Escape');
  await expect(tour).toHaveCount(0);
});

test('plays the recorded Malayalam narration', async ({ page }) => {
  await page.goto('/');
  await page.locator('.hero .cta button').first().click();
  const tour = page.getByRole('complementary');
  const clip = page.waitForResponse((response) => /audio\/ml\/\w+\.mp3$/.test(response.url()));
  await tour.getByRole('button', { name: 'വായിച്ചു കേൾക്കൂ' }).click();
  expect((await clip).ok()).toBeTruthy();
  // The highlight moves on only when a clip has actually played through.
  await expect(tour.locator('.tour__sentence.is-reading')).toContainText('ഇത് കല്ലടത്തൂർ');
});

test('still opens the album after a new deployment has replaced the scripts', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  // The open tab can no longer fetch any script; a full page load works again.
  let reloaded = false;
  page.on('request', (request) => (reloaded ||= request.isNavigationRequest()));
  await page.route('**/*.js', (route) =>
    reloaded ? route.continue() : route.fulfill({ status: 404, body: '' }),
  );
  await page.locator('footer a[href="/album"]').click();
  await expect(page).toHaveURL(/\/album$/);
  await expect(page.locator('main h1')).toHaveText('ആൽബം');
});

test('opens the command palette and changes theme', async ({ page }) => {
  await open(page);
  await page.keyboard.press('Control+k');
  await page.getByRole('combobox').fill('daylight');
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('uses the mobile menu', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile only');
  await open(page);
  await page.getByRole('button', { name: 'Menu' }).click();
  await page
    .locator('#mobile-menu')
    .getByRole('link', { name: /History/ })
    .click();
  await expect(page).toHaveURL(/#history/);
  await expect(page.locator('#mobile-menu')).toBeHidden();
});

test('serves prerendered pages and a real 404', async ({ request }) => {
  const story = await request.get('/stories/kalolsavam/');
  expect(await story.text()).toContain('അരങ്ങ് നമ്മുടേതായ വർഷം');
  for (const file of ['/G-SAG_Membership_Form.pdf', '/media/memory-film.mp4', '/og-image.png']) {
    expect((await request.get(file)).status(), file).toBe(200);
  }
  expect((await request.get('/nowhere')).status()).toBe(404);
});

test('never scrolls sideways', async ({ page }) => {
  for (const path of ['/', '/album', '/stories/model-school']) {
    for (const lang of ['en', 'ml']) {
      await open(page, path, lang);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, `${path} ${lang}`).toBeLessThanOrEqual(0);
    }
  }
});
