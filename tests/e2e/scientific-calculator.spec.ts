import { test, expect } from '@playwright/test';

test.describe('Scientific Calculator', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display the scientific calculator keypad', async ({ page }) => {
    await expect(page.locator('[data-testid="scientific-keypad"]')).toBeVisible();
  });

  test('should display entered digits', async ({ page }) => {
    await page.click('[data-testid="key-1"]');
    await page.click('[data-testid="key-2"]');
    await page.click('[data-testid="key-3"]');
    await expect(page.locator('[data-testid="display-expression"]')).toContainText('123');
  });

  test('should evaluate basic arithmetic', async ({ page }) => {
    await page.click('[data-testid="key-2"]');
    await page.click('[data-testid="key-plus"]');
    await page.click('[data-testid="key-3"]');
    await page.click('[data-testid="key-equals"]');
    await expect(page.locator('[data-testid="display-result"]')).toContainText('5');
  });

  test('should evaluate trigonometric functions', async ({ page }) => {
    await page.click('[data-testid="key-sin"]');
    await page.click('[data-testid="key-0"]');
    await page.click('[data-testid="key-close-paren"]');
    await page.click('[data-testid="key-equals"]');
    await expect(page.locator('[data-testid="display-result"]')).toContainText('0');
  });

  test('should evaluate exponentiation', async ({ page }) => {
    await page.click('[data-testid="key-2"]');
    await page.click('[data-testid="key-power"]');
    await page.click('[data-testid="key-8"]');
    await page.click('[data-testid="key-equals"]');
    await expect(page.locator('[data-testid="display-result"]')).toContainText('256');
  });

  test('should evaluate factorial', async ({ page }) => {
    await page.click('[data-testid="key-5"]');
    await page.click('[data-testid="key-factorial"]');
    await page.click('[data-testid="key-equals"]');
    await expect(page.locator('[data-testid="display-result"]')).toContainText('120');
  });

  test('should clear the display', async ({ page }) => {
    await page.click('[data-testid="key-1"]');
    await page.click('[data-testid="key-2"]');
    await page.click('[data-testid="key-clear"]');
    await expect(page.locator('[data-testid="display-expression"]')).toContainText('');
  });

  test('should toggle between radians and degrees', async ({ page }) => {
    await expect(page.locator('[data-testid="angle-unit-toggle"]')).toBeVisible();
    await expect(page.locator('[data-testid="angle-unit-toggle"]')).toContainText('RAD');
    await page.click('[data-testid="angle-unit-toggle"]');
    await expect(page.locator('[data-testid="angle-unit-toggle"]')).toContainText('DEG');
  });

  test('should show error for invalid expression', async ({ page }) => {
    await page.click('[data-testid="key-1"]');
    await page.click('[data-testid="key-divide"]');
    await page.click('[data-testid="key-0"]');
    await page.click('[data-testid="key-equals"]');
    await expect(page.locator('[data-testid="display-error"]')).toBeVisible();
  });
});
