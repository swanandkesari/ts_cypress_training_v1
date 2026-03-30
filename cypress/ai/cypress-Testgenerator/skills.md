# Cypress Automation Skills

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
1. **Use specific selectors**: Prefer data-attributes (`data-cy`) or IDs over generic selectors.
2. **Target output sections**: When verifying forms, use `.within()` or an `#output` wrapper to target result display areas.
3. **Centralize URLs**: Store base URLs in `cypress.config.ts` or `cypress.env.json` for easy switching between environments.
4. **Wait for elements**: Cypress automatically waits and retries, but use `cy.intercept()` and `cy.wait()` to wait for dynamic network content.
5. **Use page objects or custom commands**: Extract complex interactions into reusable page object models in `cypress/pages/` or custom commands.
6. **Isolate test data**: Store test data in the `cypress/fixtures/` directory as JSON files.