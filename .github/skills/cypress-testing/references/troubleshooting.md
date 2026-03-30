# Troubleshooting Guide

## Common Test Failures

### Timeout Errors

**Error**: `Error: Test timeout of 30000ms exceeded`

**Causes**:
- Element not found on page
- Network request taking too long
- Page not loading properly

**Solutions**:

```typescript
// Increase timeout for this test
test('slow operation', async ({ page }) => {
  test.setTimeout(60000); // 60 seconds
  await page.goto(URL);
});

// Increase globally in playwright.config.ts
export default defineConfig({
  timeout: 60000, // 60 seconds
});

// Wait for specific element
await page.waitForSelector('#expectedElement', { timeout: 10000 });

// Check if element exists before interacting
const element = await page.locator('#myElement').isVisible();
if (element) {
  await page.click('#myElement');
}
```

### Selector Resolution Failures

**Error**: `strict mode violation: locator resolved to 2 elements`

**Cause**: Your selector matches multiple elements

**Solutions**:

```typescript
// Make selector more specific
// ❌ Bad
await page.locator('.button').click(); // Matches multiple

// ✅ Good
await page.locator('#submitButton').click(); // ID is unique
await page.locator('button[data-testid="submit"]').click(); // Specific attribute

// Use nth() to target specific element
await page.locator('button').nth(0).click(); // First button

// Use parent scope
await page.locator('.form >> button').click(); // Button within form
```

### Element Not Clickable

**Error**: `Error: Element is not clickable - pointer events are disabled`

**Causes**:
- Element is hidden/overlapped
- Element hasn't loaded yet
- Element is disabled

**Solutions**:

```typescript
// Wait for element to be visible and enabled
await page.locator('#button').waitFor({ state: 'visible' });
await page.click('#button');

// Force click (use sparingly)
await page.click('#button', { force: true });

// Check if element is visible
const isVisible = await page.locator('#button').isVisible();
console.log('Is visible:', isVisible);

// Scroll element into view
await page.locator('#button').scrollIntoViewIfNeeded();
await page.click('#button');
```

### Navigation Failures

**Error**: `Timeout waiting for navigation to "https://..."`

**Causes**:
- Form validation preventing submission
- JavaScript errors on page
- Network issues

**Solutions**:

```typescript
// Wait for both navigation AND specific element
await Promise.all([
  page.waitForNavigation(),
  page.click('#submitButton')
]);

// Use waitForURL instead
await page.click('#link');
await page.waitForURL('**/success');

// Check for errors in console
page.on('console', msg => {
  if (msg.type() === 'error') {
    console.log('Console error:', msg.text());
  }
});
```

### Assertion Failures

**Error**: `Expected substring "expected text" not found`

**Causes**:
- Text case mismatch
- Extra whitespace
- Element not updated yet

**Solutions**:

```typescript
// Use case-insensitive matching
await expect(locator).toContainText('expected', { ignoreCase: true });

// Use regex for flexible matching
await expect(locator).toContainText(/expected text/i);

// Wait for text to appear
await page.waitForSelector('text=Success message');

// Get actual text for debugging
const text = await page.locator('#result').textContent();
console.log('Actual text:', text);
```

## Performance Issues

### Slow Tests

**Problem**: Tests are taking too long

**Solutions**:

```typescript
// Run tests in parallel (in playwright.config.ts)
export default defineConfig({
  fullyParallel: true,
  workers: 4, // Number of parallel workers
});

// Use multiple browsers selectively
export default defineConfig({
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // Only test critical browsers
  ],
});

// Profile individual steps
test('check performance', async ({ page }) => {
  const start = Date.now();
  await page.goto(URL);
  console.log(`Goto took ${Date.now() - start}ms`);
  
  const formStart = Date.now();
  await page.fill('#input', 'text');
  console.log(`Form fill took ${Date.now() - formStart}ms`);
});
```

## Debugging Techniques

### Enable Debug Mode

```bash
# Run with debugging UI
npx playwright test --debug

# Show browser window
npx playwright test --headed

# Run single test
npx playwright test test/mytest.spec.ts --headed
```

### Pause Execution

```typescript
test('debug test', async ({ page }) => {
  await page.goto(URL);
  await page.pause(); // Execution pauses here, inspect state
  await page.click('#button');
  await page.pause(); // Inspect again
});
```

### Capture Screenshots & Videos

```typescript
test('with screenshot', async ({ page }) => {
  await page.goto(URL);
  await page.screenshot({ path: 'screenshot.png' });
});

// In playwright.config.ts
export default defineConfig({
  use: {
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },
});
```

### View Generated Reports

```bash
# Generate and open HTML report
npx playwright test --reporter=html
npx playwright show-report

# View detailed trace
npx playwright show-trace test-results/trace.zip
```

## Network Issues

### Handle Network Errors

```typescript
// Wait for request to complete
await page.waitForLoadState('networkidle');

// Intercept network request
page.on('response', response => {
  console.log('Response:', response.url(), response.status());
});

// Check request
page.on('request', request => {
  console.log('Request:', request.url(), request.postData());
});

// Mock network failure
await page.route('**/*', (route) => {
  if (route.request().url().includes('api')) {
    route.abort();
  } else {
    route.continue();
  }
});
```

## Environment-Specific Issues

### Handle Multiple Environments

```typescript
const BASE_URL = process.env.BASE_URL || 'https://demoqa.com';

test('works across environments', async ({ page }) => {
  await page.goto(`${BASE_URL}/page`);
  // Test code
});
```

## Getting Help

1. Check browser console for JavaScript errors
2. Take screenshots at failure point
3. Review trace file for step-by-step execution
4. Check Playwright documentation: https://playwright.dev
5. Enable debug logs: `DEBUG=pw:api npx playwright test`
