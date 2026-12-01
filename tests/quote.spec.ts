import { expect, test, type Page } from '@playwright/test';
import { briefToCheck, collectErrors } from './site';

async function openForm(page: Page, query = '') {
  await page.goto('/quote/' + query, { waitUntil: 'networkidle' });
  await expect(page.getByRole('heading', { level: 2, name: /The project/ })).toBeVisible();
}

test('from a project to a receipt: five steps, a review, and a receipt that says it is a demo', async ({ page }) => {
  const errors = collectErrors(page);
  await openForm(page);
  await expect(page.getByRole('listitem').filter({ hasText: 'The project' }).first()).toHaveAttribute('aria-current', 'step');
  await page.getByRole('radio', { name: /Extensions and alterations/ }).check();
  await page.getByRole('radio', { name: 'A side or wraparound extension', exact: true }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /The building/ })).toBeFocused();
  await page.getByRole('radio', { name: 'A semi-detached house', exact: true }).check();
  await page.getByRole('radio', { name: 'It is in a conservation area', exact: true }).check();
  await page.getByRole('radio', { name: 'Yes, we own it', exact: true }).check();
  await page.getByLabel('Area or town').fill('Southside');
  await page.getByLabel(/Postcode/).fill('G41 2AA');
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /Stage and budget/ })).toBeFocused();
  await page.getByRole('radio', { name: 'We know what we need, and want a design', exact: true }).check();
  await page.getByRole('radio', { name: '£50,000 to £150,000', exact: true }).check();
  await page.getByRole('radio', { name: 'Within a year or so', exact: true }).check();
  await page.getByLabel(/Anything else we should know/).fill('The kitchen is dark; we would like it to open to the garden.');
  await page.getByRole('button', { name: 'Continue' }).click();

  await page.getByLabel('Your name').fill('Rowan Example');
  await page.getByRole('textbox', { name: /^Email/ }).fill('rowan@oriel-visitor.example');
  await page.getByRole('radio', { name: 'Email', exact: true }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /Check and send/ })).toBeVisible();
  const review = page.locator('.review');
  await expect(review).toContainText('Extensions and alterations');
  await expect(review).toContainText('A side or wraparound extension');
  await expect(review).toContainText('Southside, G41 2AA');
  await expect(review).toContainText('It is in a conservation area');
  await expect(review).toContainText('£50,000 to £150,000');
  await expect(review).toContainText('Within a year or so');
  await expect(page.getByText('This asks for a fee proposal — it does not appoint us.')).toBeVisible();
  await page.getByRole('button', { name: 'Send brief' }).click();

  const receipt = page.locator('.receipt');
  await expect(receipt).toBeFocused();
  await expect(receipt).toContainText('Demo request recorded');
  await expect(receipt).toContainText('Demo request — it was not sent to anyone.');
  await expect(receipt.locator('.receipt-reference')).not.toBeEmpty();
  await expect(receipt).toContainText('Nothing is agreed unless you accept the fee proposal.');
  await page.getByRole('button', { name: 'Start another brief' }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The project/ })).toBeVisible();
  await expect(page.getByRole('radio', { name: 'A side or wraparound extension', exact: true })).not.toBeChecked();
  expect(errors).toEqual([]);
});

test('a step cannot be skipped: the problems are listed, linked and the first one focused', async ({ page }) => {
  await openForm(page);
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Choose a service.');
  await expect(page.getByRole('radio', { name: /Feasibility and site studies/ })).toBeFocused();
  await page.getByRole('radio', { name: /Interiors and fit-out/ }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText(/required|Choose/);
  const group = page.getByRole('group', { name: 'Which parts of the interior?' });
  await expect(group).toHaveAttribute('aria-describedby', /error/);
});

test('the brief asks what an architect needs — and never for an address, documents, codes or bank details', async ({ page }) => {
  await openForm(page, '?service=conversions');
  await page.getByRole('radio', { name: 'A loft or roof space, with dormers or roof windows', exact: true }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('group', { name: 'Is it listed, or in a conservation area?' })).toBeVisible();
  await expect(page.getByText(/changes to the roof, the outside walls or the back court usually need the other owners to agree/)).toBeVisible();
  await expect(page.getByLabel('Address', { exact: true })).toHaveCount(0);
  await expect(page.getByText('No street address is needed yet.', { exact: false })).toBeVisible();
  const words = (await page.locator('form').innerText()).toLowerCase();
  for (const never of ['alarm code', 'key safe', 'title deeds', 'bank account', 'sort code', 'date of birth']) expect(words).not.toContain(never);
});

test('the budget is a band for the building work, and “not decided” is an answer', async ({ page }) => {
  await openForm(page, '?service=new-homes');
  await page.getByRole('radio', { name: 'On a plot we own', exact: true }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('Area or town').fill('Helensburgh');
  await page.getByRole('button', { name: 'Continue' }).click();
  const budget = page.getByRole('group', { name: 'Roughly what is the budget for the building work?' });
  await expect(budget).toContainText('A band for the build itself, not our fee.');
  await expect(budget.getByRole('radio')).toHaveCount(5);
  await expect(budget.getByRole('radio', { name: 'Not decided yet' })).toBeVisible();
});

test('contact details: an email or a phone is needed, and a chosen reply method needs its detail', async ({ page }) => {
  await openForm(page, '?service=planning-and-listed');
  await expect(page.getByRole('radio', { name: /Planning, listed building and warrant applications/ })).toBeChecked();
  await page.getByRole('checkbox', { name: 'Listed building consent' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('Area or town').fill('Dennistoun');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('Your name').fill('Sam Example');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Enter an email address or a phone number.');
  await page.getByRole('radio', { name: 'Phone call', exact: true }).check();
  await page.getByRole('textbox', { name: /^Email/ }).fill('sam@oriel-visitor.example');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Add your phone number, or choose another way to contact you.');
  await page.getByRole('textbox', { name: /^Phone/ }).fill('0141 496 0999');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('heading', { level: 2, name: /Check and send/ })).toBeVisible();
  await page.getByRole('button', { name: /Change\s*the project/ }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The project/ })).toBeFocused();
});

test('feasibility: the shortest way through, and the done steps can be revisited', async ({ page }) => {
  await briefToCheck(page);
  await page.getByRole('button', { name: /The building.*change/ }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The building/ })).toBeFocused();
  await expect(page.getByLabel('Area or town')).toHaveValue('West End');
});

test('while the practice pauses briefs, the form gives way to the phone and email', async ({ page }) => {
  await page.goto('/admin/');
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.goto('/admin/#/settings/inquiries');
  const toggle = page.getByRole('switch', { name: 'Take requests online' });
  await expect(toggle).toBeChecked();
  await toggle.click();
  await expect(toggle).not.toBeChecked();
  await page.locator('form').filter({ has: toggle }).getByRole('button', { name: /^Save/ }).click();
  await expect(page.getByRole('status').or(page.getByRole('alert')).filter({ hasText: /saved/i }).first()).toBeVisible();
  await page.goto('/quote/', { waitUntil: 'networkidle' });
  await expect(page.getByRole('heading', { name: 'Online briefs are paused' })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-live-data', 'updated');
  await expect(page.locator('.quote-main').getByRole('link', { name: '0141 496 0718' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Continue' })).toHaveCount(0);
});
