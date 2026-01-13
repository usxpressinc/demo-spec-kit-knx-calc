import { test, expect } from '@playwright/test';

test.describe('2D Function Graphing', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.click('[data-testid="mode-toggle"] button:has-text("Graphing")');
    await expect(page.locator('[data-testid="graphing-calculator"]')).toBeVisible();
  });

  test('should display the graph canvas', async ({ page }) => {
    await expect(page.locator('[data-testid="graph-canvas"]')).toBeVisible();
  });

  test('should display function input field', async ({ page }) => {
    await expect(page.locator('[data-testid="function-input"]')).toBeVisible();
  });

  test('should add a function when entered', async ({ page }) => {
    const input = page.locator('[data-testid="function-input"] input');
    await input.fill('x^2');
    await input.press('Enter');
    await expect(page.locator('[data-testid="function-list"]')).toContainText('x^2');
  });

  test('should render a parabola for y=x^2', async ({ page }) => {
    const input = page.locator('[data-testid="function-input"] input');
    await input.fill('x^2');
    await input.press('Enter');
    // Canvas should be rendered (we can't easily verify the actual drawing)
    await expect(page.locator('[data-testid="graph-canvas"] canvas')).toBeVisible();
  });

  test('should support multiple functions', async ({ page }) => {
    const input = page.locator('[data-testid="function-input"] input');
    
    await input.fill('x^2');
    await input.press('Enter');
    
    await input.fill('sin(x)');
    await input.press('Enter');
    
    const functionList = page.locator('[data-testid="function-list"]');
    await expect(functionList).toContainText('x^2');
    await expect(functionList).toContainText('sin(x)');
  });

  test('should support up to 5 functions', async ({ page }) => {
    const input = page.locator('[data-testid="function-input"] input');
    const functions = ['x', 'x^2', 'x^3', 'sin(x)', 'cos(x)'];
    
    for (const fn of functions) {
      await input.fill(fn);
      await input.press('Enter');
    }
    
    const functionItems = page.locator('[data-testid="function-list"] [data-testid^="function-item"]');
    await expect(functionItems).toHaveCount(5);
  });

  test('should show error for invalid function', async ({ page }) => {
    const input = page.locator('[data-testid="function-input"] input');
    await input.fill('2 + * 3');
    await input.press('Enter');
    await expect(page.locator('[data-testid="function-error"]')).toBeVisible();
  });

  test('should remove a function when delete is clicked', async ({ page }) => {
    const input = page.locator('[data-testid="function-input"] input');
    await input.fill('x^2');
    await input.press('Enter');
    
    await expect(page.locator('[data-testid="function-list"]')).toContainText('x^2');
    
    await page.click('[data-testid="function-item-0"] [data-testid="delete-function"]');
    await expect(page.locator('[data-testid="function-list"]')).not.toContainText('x^2');
  });

  test('should toggle function visibility', async ({ page }) => {
    const input = page.locator('[data-testid="function-input"] input');
    await input.fill('x^2');
    await input.press('Enter');
    
    const visibilityToggle = page.locator('[data-testid="function-item-0"] [data-testid="toggle-visibility"]');
    await visibilityToggle.click();
    // Function should still be in list but marked as hidden
    await expect(page.locator('[data-testid="function-item-0"]')).toHaveAttribute('data-visible', 'false');
  });
});
