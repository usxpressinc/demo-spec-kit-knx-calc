import { test, expect } from '@playwright/test';

test.describe('Summation (Sigma Notation)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Stay in scientific mode for summation
    await expect(page.locator('[data-testid="scientific-calculator"]')).toBeVisible();
  });

  test('should have summation button', async ({ page }) => {
    await expect(page.locator('[data-testid="summation-button"]')).toBeVisible();
  });

  test('should open summation dialog when button is clicked', async ({ page }) => {
    await page.click('[data-testid="summation-button"]');
    await expect(page.locator('[data-testid="summation-dialog"]')).toBeVisible();
  });

  test('should have expression input field', async ({ page }) => {
    await page.click('[data-testid="summation-button"]');
    await expect(page.locator('[data-testid="summation-expression"]')).toBeVisible();
  });

  test('should have index variable input', async ({ page }) => {
    await page.click('[data-testid="summation-button"]');
    await expect(page.locator('[data-testid="summation-index"]')).toBeVisible();
  });

  test('should have lower and upper bound inputs', async ({ page }) => {
    await page.click('[data-testid="summation-button"]');
    await expect(page.locator('[data-testid="summation-lower-bound"]')).toBeVisible();
    await expect(page.locator('[data-testid="summation-upper-bound"]')).toBeVisible();
  });

  test('should calculate simple summation', async ({ page }) => {
    await page.click('[data-testid="summation-button"]');
    
    await page.locator('[data-testid="summation-expression"] input').fill('i');
    await page.locator('[data-testid="summation-index"] input').fill('i');
    await page.locator('[data-testid="summation-lower-bound"] input').fill('1');
    await page.locator('[data-testid="summation-upper-bound"] input').fill('10');
    
    await page.click('[data-testid="calculate-summation-button"]');
    
    // Sum of 1 to 10 = 55
    const result = page.locator('[data-testid="summation-result"]');
    await expect(result).toBeVisible();
    const text = await result.textContent();
    expect(parseFloat(text || '0')).toBe(55);
  });

  test('should calculate summation with expression', async ({ page }) => {
    await page.click('[data-testid="summation-button"]');
    
    await page.locator('[data-testid="summation-expression"] input').fill('i^2');
    await page.locator('[data-testid="summation-index"] input').fill('i');
    await page.locator('[data-testid="summation-lower-bound"] input').fill('1');
    await page.locator('[data-testid="summation-upper-bound"] input').fill('5');
    
    await page.click('[data-testid="calculate-summation-button"]');
    
    // Sum of 1^2 + 2^2 + 3^2 + 4^2 + 5^2 = 1 + 4 + 9 + 16 + 25 = 55
    const result = page.locator('[data-testid="summation-result"]');
    await expect(result).toBeVisible();
    const text = await result.textContent();
    expect(parseFloat(text || '0')).toBe(55);
  });

  test('should show error for invalid bounds', async ({ page }) => {
    await page.click('[data-testid="summation-button"]');
    
    await page.locator('[data-testid="summation-expression"] input').fill('i');
    await page.locator('[data-testid="summation-index"] input').fill('i');
    await page.locator('[data-testid="summation-lower-bound"] input').fill('10');
    await page.locator('[data-testid="summation-upper-bound"] input').fill('1');
    
    await page.click('[data-testid="calculate-summation-button"]');
    
    await expect(page.locator('[data-testid="summation-error"]')).toBeVisible();
  });

  test('should close dialog when cancel is clicked', async ({ page }) => {
    await page.click('[data-testid="summation-button"]');
    await expect(page.locator('[data-testid="summation-dialog"]')).toBeVisible();
    
    await page.click('[data-testid="cancel-summation-button"]');
    await expect(page.locator('[data-testid="summation-dialog"]')).not.toBeVisible();
  });

  test('should insert result into calculator when use result is clicked', async ({ page }) => {
    await page.click('[data-testid="summation-button"]');
    
    await page.locator('[data-testid="summation-expression"] input').fill('i');
    await page.locator('[data-testid="summation-index"] input').fill('i');
    await page.locator('[data-testid="summation-lower-bound"] input').fill('1');
    await page.locator('[data-testid="summation-upper-bound"] input').fill('10');
    
    await page.click('[data-testid="calculate-summation-button"]');
    await page.click('[data-testid="use-summation-result-button"]');
    
    // Dialog should close and result should be in display
    await expect(page.locator('[data-testid="summation-dialog"]')).not.toBeVisible();
    await expect(page.locator('[data-testid="display"]')).toContainText('55');
  });
});
