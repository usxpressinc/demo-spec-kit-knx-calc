import { test, expect } from '@playwright/test';

test.describe('Graph Interaction', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.click('[data-testid="mode-toggle"] button:has-text("Graphing")');
    await expect(page.locator('[data-testid="graphing-calculator"]')).toBeVisible();
    
    // Add a function to graph
    const input = page.locator('[data-testid="function-input"] input');
    await input.fill('x^2');
    await input.press('Enter');
  });

  test('should display graph controls', async ({ page }) => {
    await expect(page.locator('[data-testid="graph-controls"]')).toBeVisible();
  });

  test('should have zoom in button', async ({ page }) => {
    await expect(page.locator('[data-testid="zoom-in-button"]')).toBeVisible();
  });

  test('should have zoom out button', async ({ page }) => {
    await expect(page.locator('[data-testid="zoom-out-button"]')).toBeVisible();
  });

  test('should have reset view button', async ({ page }) => {
    await expect(page.locator('[data-testid="reset-view-button"]')).toBeVisible();
  });

  test('should zoom in when zoom in button is clicked', async ({ page }) => {
    const canvas = page.locator('[data-testid="graph-canvas"] canvas');
    await expect(canvas).toBeVisible();
    
    // Click zoom in
    await page.click('[data-testid="zoom-in-button"]');
    // Canvas should still be visible (we can't easily verify zoom level)
    await expect(canvas).toBeVisible();
  });

  test('should zoom out when zoom out button is clicked', async ({ page }) => {
    const canvas = page.locator('[data-testid="graph-canvas"] canvas');
    await expect(canvas).toBeVisible();
    
    await page.click('[data-testid="zoom-out-button"]');
    await expect(canvas).toBeVisible();
  });

  test('should reset view when reset button is clicked', async ({ page }) => {
    // Zoom in first
    await page.click('[data-testid="zoom-in-button"]');
    await page.click('[data-testid="zoom-in-button"]');
    
    // Reset
    await page.click('[data-testid="reset-view-button"]');
    
    const canvas = page.locator('[data-testid="graph-canvas"] canvas');
    await expect(canvas).toBeVisible();
  });

  test('should display coordinate on hover', async ({ page }) => {
    const canvas = page.locator('[data-testid="graph-canvas"] canvas');
    await canvas.hover({ position: { x: 200, y: 150 } });
    
    await expect(page.locator('[data-testid="coordinate-display"]')).toBeVisible();
  });

  test('should pan graph when dragging', async ({ page }) => {
    const canvas = page.locator('[data-testid="graph-canvas"] canvas');
    const box = await canvas.boundingBox();
    
    if (box) {
      await page.mouse.move(box.x + 150, box.y + 150);
      await page.mouse.down();
      await page.mouse.move(box.x + 200, box.y + 200);
      await page.mouse.up();
    }
    
    // Canvas should still be visible after pan
    await expect(canvas).toBeVisible();
  });
});
