import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('navigates across tabs, filters projects, and toggles theme', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Building secure tools/i })).toBeVisible();

  await page.getByRole('tab', { name: 'Projects' }).first().click();
  await expect(page.getByRole('heading', { name: 'PORT-SCANNER' })).toBeVisible();

  await page.getByRole('button', { name: /Open case study for PORT-SCANNER/i }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();

  await page.getByRole('button', { name: /Switch theme/i }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'cyan');
});

test('supports Calm fallback toggle without errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await page.getByRole('button', { name: /Reduce 3D motion/i }).click();
  await expect(page.getByTestId('static-3d-fallback')).toBeVisible();
  expect(errors).toEqual([]);
});

test('passes axe accessibility scan on About tab', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa'])
    .analyze();
  const criticalOrSerious = results.violations.filter(
    (v) => v.impact === 'critical' || v.impact === 'serious',
  );
  expect(criticalOrSerious).toEqual([]);
});
