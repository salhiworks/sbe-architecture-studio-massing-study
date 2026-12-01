import { expect, test } from '@playwright/test';
import { collectErrors } from './site';

// The Massing Study: one drawn house on its plot, six kinds of project, each
// placing its volume on the model and opening the brief with it chosen.
test('choosing a kind of project places its volume, changes the note and the link', async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto('/', { waitUntil: 'networkidle' });
  const picker = page.getByRole('group', { name: 'Kinds of project' });
  await expect(picker.getByRole('button')).toHaveCount(6);
  await expect(picker.getByRole('button', { name: /Rear extension/ })).toHaveAttribute('aria-pressed', 'true');
  const drawing = page.locator('.massing-drawing');
  await expect(drawing).toHaveAttribute('data-volume', 'rear');
  await picker.getByRole('button', { name: /Rooms in the roof/ }).click();
  await expect(picker.getByRole('button', { name: /Rooms in the roof/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(picker.getByRole('button', { name: /Rear extension/ })).toHaveAttribute('aria-pressed', 'false');
  await expect(drawing).toHaveAttribute('data-volume', 'roof');
  await expect(page.locator('.massing-card h3')).toHaveText('Rooms in the roof');
  await expect(page.locator('.massing-card')).toContainText('building warrant');
  await expect(page.locator('.massing-card').getByRole('link', { name: 'Conversions' })).toHaveAttribute('href', '/services/conversions/');
  await expect(page.getByRole('link', { name: 'Start a brief for rooms in the roof' })).toHaveAttribute('href', '/quote/?service=conversions&massing=roof');
  // A new house: the existing house becomes a dashed outline and the new volume stands on the plot.
  await picker.getByRole('button', { name: /A new house/ }).click();
  await expect(page.locator('.massing-house')).toHaveClass(/massing-house--ghost/);
  await expect(page.locator('.massing-volume .face')).toHaveCount(6);
  expect(errors).toEqual([]);
});

test('the drawing is described for screen readers, and the description follows the choice', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await expect(page.getByRole('img', { name: /proposed rear extension/ })).toBeVisible();
  await page.getByRole('button', { name: /Garden studio/ }).click();
  await expect(page.getByRole('img', { name: /proposed garden studio/ })).toBeVisible();
  await expect(page.getByText('Schematic — not a design, not to scale, not advice on your building.')).toBeVisible();
});

test('the keyboard reaches every volume, and Enter places it', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const side = page.getByRole('button', { name: /Side or wraparound/ });
  await side.focus();
  await page.keyboard.press('Enter');
  await expect(side).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.massing-drawing')).toHaveAttribute('data-volume', 'side');
});

test('“Start a brief for a two-storey extension” opens the brief with the service and the kind of extension chosen', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /Two storeys/ }).click();
  await page.getByRole('link', { name: 'Start a brief for a two-storey extension' }).click();
  await expect(page).toHaveURL(/\/quote\/\?service=extensions&massing=two-storey$/);
  await expect(page.getByRole('radio', { name: /Extensions and alterations/ })).toBeChecked();
  await expect(page.getByRole('radio', { name: 'An extension over two storeys', exact: true })).toBeChecked();
});

test('a massing value that does not belong to the service chooses nothing', async ({ page }) => {
  await page.goto('/quote/?service=interiors&massing=rear', { waitUntil: 'networkidle' });
  await expect(page.getByRole('radio', { name: /Interiors and fit-out/ })).toBeChecked();
  await page.goto('/quote/?service=extensions&massing=basement', { waitUntil: 'networkidle' });
  await expect(page.getByRole('radio', { name: /Extensions and alterations/ })).toBeChecked();
  for (const name of ['A single-storey extension at the back', 'A side or wraparound extension']) await expect(page.getByRole('radio', { name, exact: true })).not.toBeChecked();
});

test('with reduced motion the volume is placed at once (no animation)', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /Garden studio/ }).click();
  const animation = await page.locator('.massing-volume').evaluate((el) => getComputedStyle(el).animationName);
  expect(animation).toBe('none');
  await context.close();
});

test('the drawing keeps its proportions at every width and never pushes the page sideways', async ({ page }) => {
  for (const width of [1440, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });
    const box = await page.locator('.massing-drawing').boundingBox();
    expect(box!.width, `${width}px`).toBeLessThanOrEqual(width);
    expect(box!.width / box!.height).toBeCloseTo(804 / 556, 1);
  }
});
