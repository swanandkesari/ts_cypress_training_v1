---
name: cypress-testing
description: "Write, debug, and maintain Cypress end-to-end tests. Use when: creating test cases, fixing test failures, setting up page objects, configuring fixtures, or organizing test data for DemoQA or other web applications."
argument-hint: "Describe the test you want to write or fix"
user-invocable: true
---

# Cypress Testing

Professional end-to-end testing framework setup and test writing for web applications.

## When to Use

- **Create new tests** for form interactions, checkboxes, dropdowns, buttons, links, tables
- **Debug failing tests** with selector issues or timing problems
- **Organize test suites** using page objects, fixtures, and test data
- **Configure test environments** for multiple URLs or test sites
- **Review test structure** following best practices

## Project Structure

```
.
├── playwright.config.ts          # Playwright configuration
├── test/                         # Test files (*.spec.ts)
├── page/                         # Page object models
├── fixtures/                     # Test fixtures and shared setup
├── data/                         # Test data (JSON, constants)
├── utils/                        # Helper functions
└── config/                       # Environment configuration
```

## Quick Reference

### Common Test Patterns

#### Form Filling and Submission

Use specific selectors and verify outputs with unique element IDs:
- Fill inputs: `await page.fill('#fieldId', 'value')`
- Click buttons: `await page.click('#buttonId')`
- Verify results: `await expect(page.locator('#outputId')).toContainText('expected')`

#### Checkbox and Radio Selection

- Check: `await page.check('label[for="checkboxId"]')`
- Verify checked: `await expect(locator).toBeChecked()`
- Uncheck: `await page.uncheck('label[for="checkboxId"]')`

#### Dropdown Selection

- Select: `await page.selectOption('#selectId', 'value')`
- Custom dropdowns: `await page.click('#dropdown'); await page.getByText('Option').click();`

#### User Interactions

- Double click: `await page.dblclick('#elementId')`
- Right click: `await page.click('#elementId', { button: 'right' })`
- Keyboard: `await page.keyboard.press('Enter')`

### Best Practices

1. **Use specific selectors**: Prefer IDs over generic selectors
2. **Target output sections**: When verifying forms, use `#output #elementId` to target result display areas
3. **Centralize URLs**: Store base URLs in `fixtures.ts` for easy switching between test sites
4. **Wait for elements**: Use `page.waitForSelector()` for dynamically loaded content
5. **Use page objects**: Extract complex interactions into reusable page object models in `page/`
6. **Isolate test data**: Store test data in `data/` directory as constants or JSON files

## Step-by-Step Procedures

### Create a New Test File

1. Create file: `test/feature-name.spec.ts`
2. Import test utilities: `import { test, expect } from '@playwright/test'`
3. Import base URL: `import { DEMOQA_BASE_URL } from './fixtures'`
4. Write test with descriptive names and clear assertions
5. Run test: `npx playwright test test/feature-name.spec.ts`

### Fix a Failing Test

1. Check error message for selector or timing issues
2. Verify selectors using browser DevTools or page inspection
3. Use wait statements for dynamic content: `await page.waitForSelector('.element-class')`
4. Use `nth()` for multiple elements: `await page.locator('button').nth(2).click()`
5. Verify output containers have unique IDs (e.g., `#output` wrapper)

### Create a Page Object Model

1. Create file: `page/PageName.ts`
2. Define class with selectors as constants
3. Create methods for user actions (fill, click, verify)
4. Export methods for test reuse
5. Import and use in test files

### Configure for Multiple Sites

1. Edit `fixtures.ts` to add URL constants
2. Import different URLs in tests
3. Use: `await page.goto(API_BASE_URL + '/endpoint')`

## References

- [Test Writing Best Practices](./references/test-best-practices.md)
- [Selector Strategies](./references/selectors.md)
- [Fixture Configuration](./references/fixtures.md)
- [Common Errors & Solutions](./references/troubleshooting.md)

## Scripts

- [Generate Page Object Template](./scripts/generate-page-object.js)
- [Run Test Suite](./scripts/run-tests.sh)

## Key Files

- `test/fixtures.ts` - Base URLs and constants
- `test/text-box.spec.ts` - Example form filling test
- `cypress.config.js` - Test runner configuration
