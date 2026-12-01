import { expect, test } from '@playwright/test';
import { collectErrors, solidPng, PAGES, sideways, WIDTHS } from './site';

test.describe('every page', () => {
  for (const path of PAGES) {
    test(`${path} — one h1, no errors, every image described, nothing sideways`, async ({ page }) => {
      const errors = collectErrors(page);
      const response = await page.goto(path, { waitUntil: 'networkidle' });
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('main')).toBeVisible();
      // Every image has an alternative text attribute (empty only when a link or caption already names it).
      expect(await page.locator('img:not([alt])').count()).toBe(0);
      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: 900 });
        expect(await sideways(page), `${path} at ${width}px`).toBeLessThanOrEqual(0);
      }
      expect(errors).toEqual([]);
    });
  }
});

test('a built page is drawn once: when nothing changed since the build, its live refresh changes nothing', async ({ page }) => {
  test.skip(!!process.env.ORIEL_URL, 'a live build may have been published to since its last build');
  for (const path of ['/', '/projects/concrete-room/', '/services/extensions/', '/quote/']) {
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('data-live-data', 'unchanged');
  }
});

test('an unknown address answers 404 with a "Page not found" page and the way back', async ({ page }) => {
  const errors = collectErrors(page);
  const response = await page.goto('/no-such-page/', { waitUntil: 'networkidle' });
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Home' }).first()).toBeVisible();
  expect(errors).toEqual([]);
});

test('the header menu works on a phone, and the current page is marked', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/about/');
  const menu = page.locator('.nav-narrow summary');
  await expect(menu).toBeVisible();
  await menu.click();
  const about = page.locator('.nav-narrow').getByRole('link', { name: 'About' });
  await expect(about).toHaveAttribute('aria-current', 'page');
  await page.locator('.nav-narrow').getByRole('link', { name: 'Services' }).click();
  await expect(page).toHaveURL(/\/services\/$/);
});

test('services are laid out as a spread of six plates, each linked to its page', async ({ page }) => {
  await page.goto('/');
  const spread = page.locator('.spread');
  await expect(spread.locator('.plate')).toHaveCount(6);
  await spread.getByRole('link', { name: /Conversions/ }).click();
  await expect(page).toHaveURL(/\/services\/conversions\/$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Conversions' })).toBeVisible();
});

test('the home page explains planning permission, the building warrant and listed building consent, without promising an outcome', async ({ page }) => {
  await page.goto('/');
  const consents = page.locator('.consents');
  await expect(consents).toContainText('building warrant');
  await expect(consents).toContainText('must be in place before work starts');
  await expect(consents).toContainText('listed building consent');
  await expect(consents).toContainText('We cannot promise an outcome');
});

test('the project index: every row links to its project, and a wide screen shows the photograph of the row in focus', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/', { waitUntil: 'networkidle' });
  const rows = page.locator('.work-index .work-row');
  expect(await rows.count()).toBeGreaterThanOrEqual(4);
  const second = rows.nth(1);
  await second.locator('a').focus();
  await expect(second.locator('.work-row-thumb')).toHaveCSS('opacity', '1');
  await expect(rows.nth(0).locator('.work-row-thumb')).toHaveCSS('opacity', '0');
  await second.locator('a').click();
  await expect(page).toHaveURL(/\/projects\/[a-z-]+\/$/);
});

test('projects: filtering by service, and the demonstration label on every project', async ({ page }) => {
  await page.goto('/projects/', { waitUntil: 'networkidle' });
  await expect(page.locator('.project-tile')).toHaveCount(8);
  await page.getByRole('button', { name: 'Conversions' }).click();
  await expect(page.locator('.project-tile')).toHaveCount(1);
  await expect(page.getByRole('status')).toHaveText('1 project shown');
  await page.getByRole('button', { name: 'All' }).click();
  await expect(page.locator('.project-tile')).toHaveCount(8);
  await page.goto('/projects/concrete-room/');
  await expect(page.getByText("Demonstration project — stock photographs, not this practice's own work.")).toBeVisible();
  await expect(page.locator('.gallery img')).toHaveCount(1);
});

test('before and after: an owner pairs two photos, and visitors get a slider that works with the keyboard', async ({ page }) => {
  // The bundled demo has no before/after (no genuine matching stock pair exists), so the owner adds
  // one in the demo dashboard — with two plain synthetic images, never unrelated photographs.
  await page.goto('/admin/');
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.goto('/admin/#/projects');
  await page.getByRole('link', { name: /A board-marked corner/ }).first().click();
  await page.locator('#sbe-photos input[type=file]').setInputFiles([
    { name: 'before.png', mimeType: 'image/png', buffer: await solidPng(640, 427, [168, 150, 132]) },
    { name: 'after.png', mimeType: 'image/png', buffer: await solidPng(640, 427, [47, 74, 63]) },
  ]);
  for (const [n, role] of [[2, 'Before'], [3, 'After']] as const) {
    await page.getByLabel(`Describe photo ${n}`).fill(`Test image ${role.toLowerCase()}`);
    await page.locator('#sbe-photos .sbe-image-card').nth(n - 1).getByLabel('Shows').selectOption({ label: role });
  }
  await page.getByRole('button', { name: 'Save photos' }).click();
  await expect(page.getByText('Photos saved')).toBeVisible();
  await page.goto('/projects/board-marked-corner/', { waitUntil: 'networkidle' });
  const slider = page.getByRole('slider', { name: /Compare before and after/ });
  await expect(slider).toHaveValue('50');
  await slider.focus();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(slider).toHaveValue('52');
  await expect(slider).toHaveAttribute('aria-valuetext', '52% before, 48% after');
  const clip = await page.locator('.before-after-before').evaluate((el) => getComputedStyle(el).clipPath);
  expect(clip).toContain('48%');
});

test('the demo is never indexed and says it is a demo on every page', async ({ page, request }) => {
  test.skip(!!process.env.ORIEL_URL, 'a live build is indexable by design (checked by the live rehearsal)');
  for (const path of ['/', '/services/extensions/', '/quote/']) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
    await expect(page.getByRole('note').first()).toContainText('Demo website');
  }
  expect((await request.get('/sitemap.xml')).status()).toBe(404);
  expect(await (await request.get('/robots.txt')).text()).toContain('Disallow: /');
});

test('no page claims a registration, an award, a rating or a guaranteed consent', async ({ page }) => {
  for (const path of ['/', '/about/', '/services/planning-and-listed/', '/contact/']) {
    await page.goto(path);
    const words = (await page.locator('body').innerText()).toLowerCase();
    for (const never of ['riba chartered', 'arb registered', 'award-winning', 'guaranteed', 'guarantee', '5 stars', 'years of experience', '24/7']) expect(words, `${path}: ${never}`).not.toContain(never);
  }
});
