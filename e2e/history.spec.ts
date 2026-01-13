import { test, expect } from '@playwright/test';

test.describe('History Panel', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-testid="scientific-calculator"]')).toBeVisible();
  });

  test('should have history toggle button', async ({ page }) => {
    await expect(page.locator('[data-testid="history-toggle"]')).toBeVisible();
  });

  test('should open history panel when toggle is clicked', async ({ page }) => {
    await page.click('[data-testid="history-toggle"]');
    await expect(page.locator('[data-testid="history-panel"]')).toBeVisible();
  });

  test('should close history panel when close button is clicked', async ({ page }) => {
    await page.click('[data-testid="history-toggle"]');
    await expect(page.locator('[data-testid="history-panel"]')).toBeVisible();
    
    // Close via the close button inside the drawer
    await page.click('[data-testid="history-panel"] button:has(svg[data-testid="CloseIcon"])');
    await expect(page.locator('[data-testid="history-panel"]')).not.toBeVisible();
  });

  test('should show empty state when no history', async ({ page }) => {
    await page.click('[data-testid="history-toggle"]');
    await expect(page.locator('[data-testid="history-empty"]')).toBeVisible();
  });

  test('should add calculation to history', async ({ page }) => {
    // Perform a calculation
    await page.click('button:has-text("2")');
    await page.click('button:has-text("+")');
    await page.click('button:has-text("3")');
    await page.click('button:has-text("=")');
    
    // Open history
    await page.click('[data-testid="history-toggle"]');
    
    // Should show the calculation
    await expect(page.locator('[data-testid="history-panel"]')).toContainText('2+3');
    await expect(page.locator('[data-testid="history-panel"]')).toContainText('5');
  });

  test('should reuse expression when history entry is clicked', async ({ page }) => {
    // Perform a calculation using exact button text
    await page.click('button:text-is("5")');
    await page.click('button:text-is("×")');
    await page.click('button:text-is("4")');
    await page.click('button:text-is("=")');
    
    // Clear and open history
    await page.click('button:text-is("C")');
    await page.click('[data-testid="history-toggle"]');
    
    // Click on history entry
    await page.click('[data-testid="history-entry"]:first-child');
    
    // Expression should be in display
    await expect(page.locator('[data-testid="display"]')).toContainText('5*4');
  });

  test('should have clear history button', async ({ page }) => {
    // Perform a calculation first
    await page.click('button:has-text("1")');
    await page.click('button:has-text("+")');
    await page.click('button:has-text("1")');
    await page.click('button:has-text("=")');
    
    await page.click('[data-testid="history-toggle"]');
    await expect(page.locator('[data-testid="clear-history-button"]')).toBeVisible();
  });

  test('should clear history when clear button is clicked', async ({ page }) => {
    // Perform a calculation
    await page.click('button:has-text("1")');
    await page.click('button:has-text("+")');
    await page.click('button:has-text("1")');
    await page.click('button:has-text("=")');
    
    await page.click('[data-testid="history-toggle"]');
    await expect(page.locator('[data-testid="history-entry"]')).toBeVisible();
    
    await page.click('[data-testid="clear-history-button"]');
    await expect(page.locator('[data-testid="history-empty"]')).toBeVisible();
  });
});
