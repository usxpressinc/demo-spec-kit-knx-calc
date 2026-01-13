import { test, expect } from '@playwright/test';

test.describe('Logarithmic Scale Graphing', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.click('[data-testid="mode-toggle"] button:has-text("Graphing")');
    await expect(page.locator('[data-testid="graphing-calculator"]')).toBeVisible();
    
    // Add a function to graph
    const input = page.locator('[data-testid="function-input"] input');
    await input.fill('10^x');
    await input.press('Enter');
  });

  test('should display scale toggle controls', async ({ page }) => {
    await expect(page.locator('[data-testid="scale-controls"]')).toBeVisible();
  });

  test('should have x-axis scale toggle', async ({ page }) => {
    await expect(page.locator('[data-testid="x-scale-toggle"]')).toBeVisible();
  });

  test('should have y-axis scale toggle', async ({ page }) => {
    await expect(page.locator('[data-testid="y-scale-toggle"]')).toBeVisible();
  });

  test('should default to linear scale', async ({ page }) => {
    const xToggle = page.locator('[data-testid="x-scale-toggle"]');
    const yToggle = page.locator('[data-testid="y-scale-toggle"]');
    
    await expect(xToggle).toContainText('Linear');
    await expect(yToggle).toContainText('Linear');
  });

  test('should toggle x-axis to logarithmic scale', async ({ page }) => {
    await page.click('[data-testid="x-scale-toggle"]');
    await expect(page.locator('[data-testid="x-scale-toggle"]')).toContainText('Log');
  });

  test('should toggle y-axis to logarithmic scale', async ({ page }) => {
    await page.click('[data-testid="y-scale-toggle"]');
    await expect(page.locator('[data-testid="y-scale-toggle"]')).toContainText('Log');
  });

  test('should render graph with logarithmic y-axis', async ({ page }) => {
    await page.click('[data-testid="y-scale-toggle"]');
    
    // Canvas should still be visible
    await expect(page.locator('[data-testid="graph-canvas"] canvas')).toBeVisible();
  });

  test('should toggle back to linear scale', async ({ page }) => {
    // Toggle to log
    await page.click('[data-testid="y-scale-toggle"]');
    await expect(page.locator('[data-testid="y-scale-toggle"]')).toContainText('Log');
    
    // Toggle back to linear
    await page.click('[data-testid="y-scale-toggle"]');
    await expect(page.locator('[data-testid="y-scale-toggle"]')).toContainText('Linear');
  });
});
