import { test, expect } from '@playwright/test';

test.describe('App Loading', () => {
  test('should load the application', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Calculator/i);
  });

  test('should display the calculator interface', async ({ page }) => {
    await page.goto('/');
    // Should have a display area
    await expect(page.locator('[data-testid="calculator-display"]')).toBeVisible();
  });

  test('should show mode toggle', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-testid="mode-toggle"]')).toBeVisible();
  });

  test('should default to scientific mode', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-testid="scientific-calculator"]')).toBeVisible();
  });
});
