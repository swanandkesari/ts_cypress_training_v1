# Fixture Configuration

## Overview

Fixtures and configurations in Cypress provide reusable test setup and data. In this project, we centralize base URLs using Cypress environment configuration and manage test data using JSON files in the `cypress/fixtures/` directory.

## Base URL Configuration

### Location
`cypress.config.ts`

### Current Configuration

```typescript
import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'https://demoqa.com',
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
```

### Using in Tests

```typescript
import { DEMOQA_BASE_URL, STAGING_URL } from './fixtures';

test('should work on DemoQA', async ({ page }) => {
  await page.goto(DEMOQA_BASE_URL + '/text-box');
});

test('should work on Staging', async ({ page }) => {
  await page.goto(STAGING_URL + '/form');
});
```

## Test Data Fixture

### Location
`data/test-data.ts`

### Current Configuration

```typescript
export const userData = {
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@example.com',
  mobile: '1234567890',
  address: '123 Main Street, City, State 12345'
};

export const formOptions = {
  gender: 'Male',
  hobbies: ['Sports', 'Music'],
  subjects: ['Maths', 'English'],
  state: 'NCR',
  city: 'Delhi'
};
```

### Adding More Test Data

```typescript
export const invalidData = {
  email: 'invalid-email',
  mobile: '123', // Too short
  address: ''     // Empty
};

export const edgeCaseData = {
  longName: 'A'.repeat(500),
  specialChars: '!@#$%^&*()',
  unicode: '你好世界🌍'
};
```

### Using Test Data

```typescript
import { userData } from '../data/test-data';

test('should fill form with valid data', async ({ page }) => {
  await page.fill('#firstName', userData.firstName);
  await page.fill('#lastName', userData.lastName);
  await page.fill('#email', userData.email);
});
```

## Playwright Built-in Fixtures

### Page Fixture
The `page` object passed to every test:

```typescript
test('example', async ({ page }) => {
  // Browser context isolated per test
  await page.goto('https://example.com');
  await page.click('#button');
});
```

### Browser Fixture
Access underlying browser:

```typescript
test('multiple pages', async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  // ...
  await context.close();
});
```

### Context Fixture
Browser context (cookies, storage):

```typescript
test('with local storage', async ({ context }) => {
  // Storage persists within context
  await context.addInitScript(() => {
    localStorage.setItem('key', 'value');
  });
});
```

## Custom Fixture Pattern

### Create Custom Fixture

```typescript
// test/fixtures.ts
import { test as base } from '@playwright/test';

type TestFixtures = {
  loggedInPage: Page;
};

export const test = base.extend<TestFixtures>({
  loggedInPage: async ({ page }, use) => {
    // Setup: Log in before test
    await page.goto(BASE_URL + '/login');
    await page.fill('#email', 'user@example.com');
    await page.fill('#password', 'password123');
    await page.click('#loginButton');
    await page.waitForNavigation();
    
    // Use fixture in test
    await use(page);
    
    // Cleanup: Log out after test
    await page.click('#logoutButton');
  },
});

export { expect } from '@playwright/test';
```

### Use Custom Fixture

```typescript
import { test, expect } from '../fixtures';

test('should access user dashboard', async ({ loggedInPage }) => {
  await loggedInPage.goto(BASE_URL + '/dashboard');
  await expect(loggedInPage.locator('h1')).toContainText('Dashboard');
});
```

## Best Practices

1. **Centralize URLs**: Keep all base URLs in one place for easy updates
2. **Use named exports**: Makes imports clear and discoverable
3. **Separate concerns**: Keep URLs and test data in different files
4. **Document fixtures**: Add comments explaining what each constant does
5. **Test data organization**: Group related data together
6. **Use TypeScript**: Add types for test data for better IDE support

```typescript
export interface User {
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  address: string;
}

export const userData: User = {
  firstName: 'John',
  // ...
};
```

## Common Patterns

### Multiple Test Environments

```typescript
export const URLs = {
  development: 'http://localhost:3000',
  staging: 'https://staging.app.com',
  production: 'https://app.com'
};

const env = process.env.TEST_ENV || 'development';
export const BASE_URL = URLs[env as keyof typeof URLs];
```

### Environment Variables

```typescript
// .env
TEST_ENV=staging
TEST_USER_EMAIL=test@example.com

// test/fixtures.ts
export const BASE_URL = process.env.BASE_URL || 'https://demoqa.com';
export const TEST_EMAIL = process.env.TEST_USER_EMAIL || 'default@test.com';
```
