import { test, expect } from '@playwright/test';
import { DEMOQA_BASE_URL } from './fixtures';

/**
 * Test Suite Template
 * Copy this file and customize for your feature
 */

test.describe('Feature Name', () => {
  // Optional: Setup before each test
  test.beforeEach(async ({ page }) => {
    // Common setup code
    // Example: await page.goto(DEMOQA_BASE_URL + '/page');
  });

  // Optional: Cleanup after each test
  test.afterEach(async ({ page }) => {
    // Cleanup code if needed
    // Example: await page.close();
  });

  test('should perform primary action', async ({ page }) => {
    // Arrange: Setup test state
    await page.goto(DEMOQA_BASE_URL + '/some-page');
    
    // Act: Perform user action
    await page.fill('#inputId', 'test value');
    await page.click('#submitButton');
    
    // Assert: Verify outcome
    await expect(page.locator('#result')).toContainText('expected text');
  });

  test('should handle error case', async ({ page }) => {
    // Arrange
    await page.goto(DEMOQA_BASE_URL + '/some-page');
    
    // Act: Trigger error condition
    await page.click('#submitButton'); // Submit without filling required field
    
    // Assert: Verify error handling
    await expect(page.locator('.error-message')).toBeVisible();
    await expect(page.locator('.error-message')).toContainText('Required field');
  });

  test('should validate input format', async ({ page }) => {
    // Arrange
    await page.goto(DEMOQA_BASE_URL + '/some-page');
    
    // Act: Enter invalid data
    await page.fill('#emailInput', 'invalid-email');
    await page.click('#submitButton');
    
    // Assert: Verify validation
    await expect(page.locator('.validation-error')).toContainText('Invalid email');
  });

  test.describe('Nested Test Group', () => {
    test('should handle nested case 1', async ({ page }) => {
      // Organize related tests in groups
      await page.goto(DEMOQA_BASE_URL + '/some-page');
      // Test implementation
    });

    test('should handle nested case 2', async ({ page }) => {
      await page.goto(DEMOQA_BASE_URL + '/some-page');
      // Test implementation
    });
  });
});

/**
 * Best Practices Used:
 * ✓ Descriptive test names
 * ✓ Arrange-Act-Assert pattern
 * ✓ Group related tests
 * ✓ Use fixtures for base URL
 * ✓ Clear assertions
 * ✓ Setup/teardown when needed
 * ✓ Avoid hard-coded waits
 * ✓ Semantic selectors preferred
 */
