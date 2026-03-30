# Test Writing Best Practices

## Core Principles

### 1. Test Isolation
Each test should be independent and not rely on other tests. Use `test.beforeEach()` for setup and cleanup.

```typescript
test.beforeEach(async ({ page }) => {
  await page.goto(BASE_URL + '/page');
});

test.afterEach(async ({ page }) => {
  // Cleanup if needed
});
```

### 2. Descriptive Test Names
Use clear, specific test names that describe what you're testing.

❌ Bad: `test('form works')`
✅ Good: `test('should fill and submit practice form with all required fields')`

### 3. Arrange-Act-Assert Pattern
Organize tests in three distinct parts:

```typescript
test('should update user profile', async ({ page }) => {
  // Arrange: Navigate and prepare
  await page.goto(BASE_URL + '/profile');
  
  // Act: Perform the action
  await page.fill('#nameInput', 'John Doe');
  await page.click('#saveButton');
  
  // Assert: Verify the result
  await expect(page.locator('.success-message')).toBeVisible();
});
```

### 4. Use Specific Selectors
Prioritize selector robustness in this order:
1. IDs: `#userId`
2. Data attributes: `[data-testid="submit-btn"]`
3. Labels/ARIA: `getByRole('button', { name: 'Submit' })`
4. Class names (last resort): `.form-submit`

### 5. Wait Strategically
Use appropriate wait strategies:

```typescript
// Wait for selector to appear
await page.waitForSelector('#successMessage');

// Wait with custom timeout
await page.waitForSelector('#dialog', { timeout: 5000 });

// Wait for navigation
await Promise.all([
  page.waitForNavigation(),
  page.click('#submitButton')
]);
```

### 6. Group Related Tests
Use `test.describe()` to organize related tests:

```typescript
test.describe('Form Validation', () => {
  test('should reject empty email', async ({ page }) => {});
  test('should reject invalid email format', async ({ page }) => {});
  test('should accept valid email', async ({ page }) => {});
});
```

## Anti-Patterns to Avoid

❌ **Hard-coded waits** (except specific cases):
```typescript
await page.waitForTimeout(2000); // Flaky!
```

✅ **Instead, wait for elements**:
```typescript
await page.waitForSelector('#result');
```

❌ **Testing implementation details**:
```typescript
test('button has class "btn-primary"', async ({ page }) => {});
```

✅ **Test user-visible behavior**:
```typescript
test('clicking button submits the form', async ({ page }) => {});
```

❌ **Over-asserting**:
```typescript
await expect(field).toBeVisible();
await expect(field).toHaveAttribute('type', 'text');
await expect(field).toHaveCSS('color', 'rgb(0, 0, 0)');
```

✅ **Assert user-relevant outcomes**:
```typescript
await expect(field).toBeVisible();
await expect(page.locator('#success')).toContainText('Form submitted');
```

## Debugging Tips

1. **Use `page.pause()`** to stop execution and inspect state
2. **Use `--headed` mode** to see browser: `npx playwright test --headed`
3. **Check screenshots** in `test-results/` folder
4. **Use `--debug` mode** for step-by-step execution: `npx playwright test --debug`
5. **Check traces** for detailed timeline: `npx playwright show-report`
