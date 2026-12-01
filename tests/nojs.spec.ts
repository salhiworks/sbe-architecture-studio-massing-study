import { expect, test } from '@playwright/test';
import { PAGES } from './site';

// Search engines and visitors without JavaScript get complete pages.
test.use({ javaScriptEnabled: false });

test.describe('without JavaScript', () => {
  for (const path of PAGES) {
    test(`${path} is readable and linked`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).not.toBeEmpty();
      await expect(page.locator('header nav').first().getByRole('link', { name: 'Services' })).toHaveCount(1);
      await expect(page.locator('footer')).toContainText('Privacy and your brief');
      // Text, not an empty shell waiting for a script.
      expect((await page.locator('main').innerText()).length).toBeGreaterThan(200);
    });
  }

  test('the request page offers the phone and email instead of a form that cannot work', async ({ page }) => {
    await page.goto('/quote/');
    await expect(page.getByText('The project brief needs JavaScript')).toBeVisible();
    await expect(page.getByRole('link', { name: /phone \(0141 496 0718\)/ })).toBeVisible();
    await expect(page.getByText('Loading the form…')).toBeHidden();
  });

  test('a service page carries its description, its quotation note and what is included', async ({ page }) => {
    await page.goto('/services/planning-and-listed/');
    await expect(page.getByRole('heading', { level: 1, name: 'Planning, listed building and warrant applications' })).toBeVisible();
    await expect(page.getByText('A fixed fee per application, agreed first').first()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'What it includes' })).toBeVisible();
    await expect(page.getByText('Listed building consent and conservation area applications')).toBeVisible();
  });

  test('the Massing Study still describes every kind of project, each with its link to the brief', async ({ page }) => {
    await page.goto('/');
    const list = page.locator('.massing-list');
    await expect(list).toBeVisible();
    for (const name of ['Rear extension', 'Side or wraparound', 'Two storeys', 'Rooms in the roof', 'Garden studio', 'A new house']) await expect(list.getByRole('heading', { name, exact: true })).toBeVisible();
    await expect(list.getByRole('link', { name: 'Start a brief for a garden studio' })).toHaveAttribute('href', '/quote/?service=extensions&massing=studio');
    await expect(page.locator('.massing-picker')).toBeHidden();
    await expect(page.locator('.massing-drawing')).toBeVisible();
  });

  test('a project page shows every photograph of the project, described', async ({ page }) => {
    await page.goto('/projects/concrete-room/');
    // The project's own photograph (other projects' tiles below are links whose title is the text, so
    // their cover images are decorative by design).
    const photos = page.locator('img.project-cover, .project-cover img, .gallery img');
    await expect(photos.first()).toBeVisible();
    expect(await photos.count()).toBeGreaterThanOrEqual(1);
    for (const alt of await photos.evaluateAll((els) => els.map((e) => e.getAttribute('alt')))) expect(alt, 'every photograph is described').toBeTruthy();
  });

  test('the menu opens without JavaScript on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto('/');
    await page.locator('.nav-narrow summary').click();
    await expect(page.locator('.nav-narrow').getByRole('link', { name: 'Contact' })).toBeVisible();
  });
});
