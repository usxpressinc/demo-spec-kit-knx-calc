import { test, expect } from '@playwright/test';

test.describe('Mode Switching', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should default to scientific mode', async ({ page }) => {
    await expect(page.locator('[data-testid="scientific-calculator"]')).toBeVisible();
    await expect(page.locator('[data-testid="graphing-calculator"]')).not.toBeVisible();
  });

  test('should switch to graphing mode when toggle is clicked', async ({ page }) => {
    await page.click('[data-testid="mode-toggle"] button:has-text("Graphing")');
    await expect(page.locator('[data-testid="graphing-calculator"]')).toBeVisible();
    await expect(page.locator('[data-testid="scientific-calculator"]')).not.toBeVisible();
  });

  test('should switch back to scientific mode', async ({ page }) => {
    await page.click('[data-testid="mode-toggle"] button:has-text("Graphing")');
    await expect(page.locator('[data-testid="graphing-calculator"]')).toBeVisible();

    await page.click('[data-testid="mode-toggle"] button:has-text("Scientific")');
    await expect(page.locator('[data-testid="scientific-calculator"]')).toBeVisible();
  });

  test('should show mode indicator clearly', async ({ page }) => {
    const modeToggle = page.locator('[data-testid="mode-toggle"]');
    await expect(modeToggle).toBeVisible();

    // Scientific should be selected by default
    const scientificButton = modeToggle.locator('button:has-text("Scientific")');
    await expect(scientificButton).toHaveAttribute('aria-pressed', 'true');
  });

  test('should switch modes quickly (under 2s)', async ({ page }) => {
    const startTime = Date.now();
    await page.click('[data-testid="mode-toggle"] button:has-text("Graphing")');
    await expect(page.locator('[data-testid="graphing-calculator"]')).toBeVisible();
    const endTime = Date.now();

    expect(endTime - startTime).toBeLessThan(2000);
  });
});
