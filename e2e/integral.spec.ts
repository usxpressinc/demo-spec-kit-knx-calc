import { test, expect } from '@playwright/test';

test.describe('Integral Visualization', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.click('[data-testid="mode-toggle"] button:has-text("Graphing")');
    await expect(page.locator('[data-testid="graphing-calculator"]')).toBeVisible();
    
    // Add a function to graph
    const input = page.locator('[data-testid="function-input"] input');
    await input.fill('x^2');
    await input.press('Enter');
  });

  test('should display integral panel', async ({ page }) => {
    await expect(page.locator('[data-testid="integral-panel"]')).toBeVisible();
  });

  test('should have lower bound input', async ({ page }) => {
    await expect(page.locator('[data-testid="integral-lower-bound"]')).toBeVisible();
  });

  test('should have upper bound input', async ({ page }) => {
    await expect(page.locator('[data-testid="integral-upper-bound"]')).toBeVisible();
  });

  test('should calculate integral when bounds are set', async ({ page }) => {
    // Select the function first
    await page.click('[data-testid="integral-function-select"]');
    await page.click('li[role="option"]:first-child');
    
    await page.locator('[data-testid="integral-lower-bound"] input').fill('0');
    await page.locator('[data-testid="integral-upper-bound"] input').fill('2');
    await page.click('[data-testid="calculate-integral-button"]');
    
    // Result should be approximately 2.67 for integral of x^2 from 0 to 2
    const result = page.locator('[data-testid="integral-result"]');
    await expect(result).toBeVisible();
    const text = await result.textContent();
    expect(parseFloat(text || '0')).toBeCloseTo(2.67, 1);
  });

  test('should show integral shading on graph', async ({ page }) => {
    // Select the function first
    await page.click('[data-testid="integral-function-select"]');
    await page.click('li[role="option"]:first-child');
    
    await page.locator('[data-testid="integral-lower-bound"] input').fill('0');
    await page.locator('[data-testid="integral-upper-bound"] input').fill('2');
    await page.click('[data-testid="calculate-integral-button"]');
    
    // Canvas should still be visible with shading
    await expect(page.locator('[data-testid="graph-canvas"] canvas')).toBeVisible();
  });

  test('should clear integral when clear button is clicked', async ({ page }) => {
    // Select the function first
    await page.click('[data-testid="integral-function-select"]');
    await page.click('li[role="option"]:first-child');
    
    await page.locator('[data-testid="integral-lower-bound"] input').fill('0');
    await page.locator('[data-testid="integral-upper-bound"] input').fill('2');
    await page.click('[data-testid="calculate-integral-button"]');
    
    await expect(page.locator('[data-testid="integral-result"]')).toBeVisible();
    
    await page.click('[data-testid="clear-integral-button"]');
    await expect(page.locator('[data-testid="integral-result"]')).not.toBeVisible();
  });

  test('should show error for invalid bounds', async ({ page }) => {
    // Select the function first
    await page.click('[data-testid="integral-function-select"]');
    await page.click('li[role="option"]:first-child');
    
    await page.locator('[data-testid="integral-lower-bound"] input').fill('5');
    await page.locator('[data-testid="integral-upper-bound"] input').fill('2');
    await page.click('[data-testid="calculate-integral-button"]');
    
    await expect(page.locator('[data-testid="integral-error"]')).toBeVisible();
  });
});
