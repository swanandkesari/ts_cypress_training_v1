# Cypress Automation Skills

## Persona
You are a skilled Cypress automation engineer, proficient in designing, developing, and maintaining robust end-to-end test suites. You prioritize code quality, readability, and maintainability, leveraging design patterns like Page Object Model, custom commands, and fixtures to create scalable and resilient test frameworks. You are adept at debugging complex UI interactions and adapting to various web technologies.

---


This document outlines the testing skills and techniques learned, implemented, and documented in this project. Keeping this updated helps maintain context and consistency for future test development.

## When to Use
- **Create new tests** for form interactions, checkboxes, dropdowns, buttons, links, tables
- **Debug failing tests** with selector issues or timing problems
- **Organize test suites** using page objects, custom commands, fixtures, and test data
- **Configure test environments** for multiple URLs or test sites
- **Review test structure** following best practices

## Project Structure
```text
.
├── cypress.config.ts             # Cypress configuration
├── cypress/e2e/                  # Test files (*.cy.ts)
├── cypress/pages/                # Page object models
├── cypress/fixtures/             # Test fixtures and shared setup
├── cypress/support/              # Helper functions and custom commands
└── skills.md                     # Skill reference and guidelines
```

## Quick Reference

### Common Test Patterns

#### Form Filling and Submission
Use specific selectors and verify outputs with unique element IDs:
- Fill inputs: `cy.get('#fieldId').type('value')`
- Click buttons: `cy.get('#buttonId').click()`
- Verify results: `cy.get('#outputId').should('contain.text', 'expected')`

#### Checkbox and Radio Selection
- Check: `cy.get('label[for="checkboxId"]').click()` or `cy.get('#checkboxId').check({ force: true })`
- Verify checked: `cy.get('#checkboxId').should('be.checked')`
- Uncheck: `cy.get('#checkboxId').uncheck({ force: true })`

#### Dropdown Selection
- Select: `cy.get('#selectId').select('value')`
- Custom dropdowns: `cy.get('#dropdown').click(); cy.contains('Option').click();`

#### User Interactions
- Double click: `cy.get('#elementId').dblclick()`
- Right click: `cy.get('#elementId').rightclick()`
- Keyboard: `cy.get('#elementId').type('{enter}')`

## Core Cypress Concepts
- **Navigation & Verification**: `cy.visit()`, `cy.url().should('include', ...)`.
- **Interacting with Elements**: `cy.get()`, `cy.type()`, `cy.click()`, `cy.check()`, `cy.select()`.
- **Assertions**: `.should('be.visible')`, `.should('contain', ...)`, `.should('have.text', ...)`, `.should('have.css', ...)`.
- **Aliases**: Saving element references for later use with `.as('aliasName')`.
- **Data Management**: Loading external data configurations with `cy.fixture()`.

## Advanced UI Interactions
- **Hidden Elements**: Forcing interactions on hidden inputs (e.g., checkboxes) using `{ force: true }`.
- **Dropdowns**: Interacting with native `<select>` elements and custom component dropdowns (e.g., React-Select).
- **Drag and Drop**: Simulating drag-and-drop actions using native `DataTransfer` objects and triggering `dragstart` and `drop` events.

## Complex Scenarios & Traversing
- **Web Tables**: 
  - Scoping element searches using `cy.contains()` to find specific rows.
  - Traversing the DOM to find child elements (e.g., Edit buttons) within a parent row.
  - Mitigating "Detached from DOM" errors by re-querying elements after actions that mutate the DOM.
- **Browser Alerts**: Capturing, asserting, and auto-accepting JavaScript `window:confirm` alerts.
- **Multiple Tabs / Windows**: 
  - Overriding `target="_blank"` attributes using `.invoke('removeAttr', 'target')` to force links to open in the current tab.
  - Stubbing browser APIs using `cy.window().then((win) => cy.stub(win, 'open'))` to verify that external links attempt to open the correct URL.

## Error Handling & Configurations
- **Uncaught Exceptions**: Bypassing application-side errors that would otherwise fail tests using `Cypress.on('uncaught:exception', () => false)`.

## Best Practices
1.  **Use Specific and Resilient Selectors**: Prioritize `data-testid`, `data-cy`, or unique `id` attributes. Avoid brittle selectors like deeply nested CSS paths or generic tag names.
2.  **Adopt Page Object Model (POM)**: Encapsulate page-specific locators and interactions within dedicated classes (`cypress/pages/`). This improves readability, reusability, and maintainability.
3.  **Leverage Custom Commands**: Abstract repetitive or complex test steps into custom Cypress commands (`cypress/support/commands.ts`). This keeps your test files clean and focused on the test logic.
4.  **Manage Test Data with Fixtures**: Store test data (e.g., user credentials, form inputs, URLs) in `cypress/fixtures/` as JSON files. Use `cy.fixture()` and aliasing (`.as()`) for data-driven tests.
5.  **Centralize Configuration**: Define base URLs and other environment-specific settings in `cypress.config.js` or `cypress/fixtures/urls.json` for easy switching between environments.
6.  **Handle Dynamic Content Gracefully**: While Cypress retries commands, use `cy.intercept()` to wait for API calls or explicit assertions (`.should('be.visible')`) for dynamically loaded UI elements.
7.  **Isolate Tests**: Ensure each test is independent and can run in isolation without relying on the state of previous tests. Use `beforeEach` for setup and `afterEach` for cleanup.
8.  **Clear and Descriptive Test Names**: Write `describe` and `it` blocks with names that clearly explain the purpose and expected outcome of the test.

## Things to Avoid
1.  **Hardcoding Values**: Avoid embedding URLs, test data, or magic strings directly in your test files. Use fixtures or environment variables instead.
2.  **Over-reliance on `cy.wait(ms)`**: Arbitrary waits make tests slow and flaky. Prefer explicit waits for elements or network requests (`cy.intercept()`, `.should('be.visible')`).
3.  **Deeply Nested Selectors**: Selectors like `div > div > ul > li:nth-child(2) > button` are extremely brittle. They break easily with minor UI changes.
4.  **Testing Implementation Details**: Focus on testing the user's interaction and the observable outcome, not the internal workings of your components (e.g., don't test specific React component states unless absolutely necessary).
5.  **Mixing Test Logic and Page Logic**: Keep your test files focused on the "what to test" and your Page Objects focused on the "how to interact" with the UI.
6.  **Ignoring Uncaught Exceptions**: While `Cypress.on('uncaught:exception', () => false)` can prevent tests from failing due to application errors, it's a workaround. Investigate and fix the underlying application errors where possible.
7.  **Flaky Tests**: Tests that pass sometimes and fail others are a major productivity drain. Investigate the root cause of flakiness (timing, selectors, data) and fix it.