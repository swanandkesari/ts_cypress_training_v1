# Cypress Testing Skill

This document serves as a comprehensive guide to the Cypress automation skills, patterns, and best practices implemented in this project. It covers core concepts, advanced techniques, and specific examples from the DemoQA website, designed to aid in learning and maintaining consistent test development.

## Quick Start

To quickly get started with Cypress in this project:

1.  **Ensure Dependencies**: Run `npm install` to install all required Cypress packages and plugins.
2.  **Open Cypress**: Run `npx cypress open` to launch the Cypress Test Runner.
3.  **Run Tests**: Select an E2E spec file (e.g., `demoQA_interaction.cy.ts`) to run the tests in your browser.

## Project Structure

This project follows a well-defined structure to organize Cypress tests, page objects, fixtures, and support files.

```text
.
├── cypress.config.js             # Cypress configuration (e.g., baseUrl, supportFile)
├── cypress/e2e/                  # Test files (*.cy.ts) - Contains the actual test scenarios.
├── cypress/pages/                # Page Object Models (POMs) - Encapsulates page-specific locators and actions.
├── cypress/fixtures/             # Test Fixtures - Stores reusable test data (JSON, CSV, etc.).
├── cypress/support/              # Support Files - Global configurations, custom commands, and utility functions.
│   ├── commands.ts               # Custom Cypress commands (e.g., login, data setup).
│   └── e2e.ts                    # Entry point for global support files.
└── skills.md                     # Overall skill reference and guidelines (project root).
```

## Key Concepts Explained

### Fixtures: Managing Test Data and Configuration

Fixtures are essential for managing reusable test data and configurations, promoting data-driven testing and easy environment switching.

**Usage in this Project:**
-   **`cypress/fixtures/urls.json`**: Stores base URLs for different environments (e.g., DemoQA, staging). This allows tests to dynamically select the target application URL.
    ```json
    {
      "demoqa": "https://demoqa.com",
      "staging": "https://staging.demoqa.com"
    }
    ```
-   **`cypress/fixtures/userData.json`**: Contains sample user data for form filling and other interactions.
    ```json
    {
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@example.com",
      "mobile": "1234567890",
      "address": "123 Main Street, City, State 12345"
    }
    ```

**How they are used:**
Fixtures are loaded using `cy.fixture('filename').as('aliasName')`. This makes the data available via `this.aliasName` within `function ()` test blocks.

**Example (`cypress/support/commands.ts`):**
```typescript
// Define the custom command to load fixtures
Cypress.Commands.add('setupTextBoxData', () => {
    cy.fixture('urls').as('urls');
    cy.fixture('userData').as('userData');
});
```
**Example (`cypress/e2e/demoQA_interaction.cy.ts`):**
```typescript
// In beforeEach hook
beforeEach(() => {
  cy.setupTextBoxData(); // Loads this.urls and this.userData
});

// In a test
it('should use fixture data', function () {
  demoQACheckboxPage.visit(this.urls.demoqa); // Accessing URL from fixture
  // ...
});
```

### Custom Commands: Reusability and Abstraction

Custom commands extend Cypress's API, allowing you to encapsulate repetitive actions or complex workflows into single, readable commands. This improves test readability and reduces duplication.

**Usage in this Project:**
-   **`cy.setupTextBoxData()`**: Defined in `cypress/support/commands.ts`, this command loads common fixture data (`urls.json`, `userData.json`) and aliases them for use across tests.
    ```typescript
    // cypress/support/commands.ts
    Cypress.Commands.add('setupTextBoxData', () => {
        cy.fixture('urls').as('urls');
        cy.fixture('userData').as('userData');
    });
    ```
-   **Global Availability**: Custom commands are made globally available by importing `cypress/support/commands.ts` into `cypress/support/e2e.ts`, which is then configured in `cypress.config.js` as the `supportFile`.
    ```typescript
    // cypress/support/e2e.ts
    import './commands';
    ```

### Page Object Model (POM): Maintainability and Readability

The Page Object Model is a design pattern that enhances test maintenance and reduces code duplication by separating test logic from UI element locators and interactions. Each web page (or significant component) in the application has a corresponding Page Object class.

**Structure of a Page Object:**
Each Page Object class (e.g., `DemoQACheckboxPage`) typically includes:
1.  **Locators**: Private getters for Cypress elements (`cy.get()`) that represent UI components on the page.
2.  **Actions**: Public methods that perform user interactions (e.g., `typeFirstName()`, `clickConfirmButton()`).
3.  **Assertions**: Public methods that verify the state or content of the page (e.g., `verifyOfficeIsChecked()`, `assertConfirmResultText()`).

**Example (`cypress/pages/DemoQACheckboxPage.ts`):**
```typescript
export class DemoQACheckboxPage {
    // Locators
    private get homeCheckbox() { return cy.get('.rc-tree-checkbox[aria-label="Select Home"]'); }
    private get documentsNodeExpander() { return cy.get('[role="treeitem"]:nth-child(3) .rc-tree-switcher'); }
    // ... other locators

    // Navigation
    visit(baseUrl: string) {
        cy.visit(`${baseUrl}/checkbox`);
    }

    // Actions
    checkHome() {
        this.homeCheckbox.click();
    }
    expandDocumentsNode() {
        this.documentsNodeExpander.click();
    }
    // ... other actions

    // Assertions
    verifyOfficeIsChecked() {
        cy.get('@officeCheckbox').should('have.class', 'rc-tree-checkbox-checked');
    }
}
export const demoQACheckboxPage = new DemoQACheckboxPage();
```

**Usage in Tests (`cypress/e2e/demoQA_interaction.cy.ts`):**
```typescript
import { demoQACheckboxPage } from '../pages/demoQACheckboxPage';

it('1. Checkboxes: Handling Hidden Inputs', function () {
  demoQACheckboxPage.visit(this.urls.demoqa); // Navigate using POM
  demoQACheckboxPage.expandHomeNode();
  demoQACheckboxPage.checkHome();
  // ... more actions
  demoQACheckboxPage.verifyOfficeIsChecked(); // Assert using POM
});
```

### Locator Strategies and Best Practices

Choosing robust and maintainable locators is crucial for stable Cypress tests. Here's a hierarchy of preferred strategies and common tricks:

**Hierarchy of Stability (Most to Least Preferred):**
1.  **`data-cy` / `data-test` / `data-testid` attributes**: Explicitly added for testing, these are the most stable as they are unlikely to change due to UI refactors.
    *   Example: `cy.get('[data-cy="submit-button"]')`
2.  **`role` attributes & Accessibility Selectors**: Using `cy.findByRole()` (requires `@testing-library/cypress`) or `cy.get('[role="button"]')` aligns with accessibility standards and user perception.
    *   Example: `cy.findByRole('button', { name: /submit/i })`
3.  **Unique `id` attributes**: Stable if the ID is truly unique and not dynamically generated.
    *   Example: `cy.get('#firstName')`
4.  **Meaningful `class` names**: Can be stable if the class is specific and not prone to frequent changes. Avoid generic utility classes.
    *   Example: `cy.get('.product-card')`
5.  **`cy.contains()` (by text content)**: Excellent for user-facing text, but can be brittle if text changes. Use with a specific selector to narrow the scope.
    *   Example: `cy.contains('button', 'Login')`
6.  **HTML tag names**: Too generic, use only when combined with other, more specific attributes or within a tightly scoped context.
    *   Example: `cy.get('input')`
7.  **XPath**: Generally avoided in Cypress due to performance and readability, but can be used with a plugin if absolutely necessary.

**Tricks and Common Scenarios:**

-   **Handling Hidden Inputs (e.g., Checkboxes)**:
    *   **Problem**: Modern UIs often hide native `<input type="checkbox">` elements for styling. Directly using `.check()` on a hidden input will fail.
    *   **Solution 1 (Preferred)**: Click the visible `<label>` or wrapper element associated with the input. This simulates user interaction and correctly triggers UI framework events.
        ```typescript
        // Instead of cy.get('#hiddenCheckbox').check({ force: true });
        cy.contains('.rct-title', 'Office').click(); // Clicks the visible label
        ```
    *   **Solution 2 (Fallback)**: Use `{ force: true }` with `.check()` if clicking the label is not feasible, but be aware this bypasses UI event listeners and might not trigger all application logic.
        ```typescript
        cy.get('#tree-node-office').check({ force: true });
        ```
-   **React-Select Dropdowns (Floating Menus)**:
    *   **Problem**: React-Select (and similar libraries) often render their dropdown options directly into the `<body>` element, detached from the original dropdown component.
    *   **Solution**: After clicking to open the dropdown, use a global `cy.contains()` to select the option, as it will search the entire DOM.
        ```typescript
        cy.get('#withOptGroup').click(); // Opens the dropdown
        cy.contains('Group 2, option 1').click(); // Finds the option anywhere in the DOM
        ```
-   **Traversing Complex Structures (e.g., Tables, Trees)**:
    *   Use `cy.contains('text').find('childSelector')` to locate a parent element by its text content and then find a specific child within that scope.
    *   Use `.eq()`, `.first()`, `.last()`, `.next()`, `.prev()`, `.parent()`, `.closest()` to navigate the DOM relative to a found element.
    *   **Example (Checkbox Tree Traversal)**:
        ```typescript
        cy.contains('.rct-text', 'Home').find('button').click(); // Find 'Home' text, then its expand button
        cy.contains('.rct-text', 'Documents').find('button').click(); // Find 'Documents' text, then its expand button
        ```
-   **Aliasing Elements**: Use `.as('aliasName')` to store a reference to an element for later use, preventing re-querying the DOM.
    *   Example: `cy.get('#submit').as('submitButton'); cy.get('@submitButton').click();`

-   **Handling Dialog Popups (Alerts, Confirms, Prompts)**:
    *   **Problem**: Cypress automatically accepts standard `window:alert` and `window:confirm` dialogs, so you cannot interact with them visually.
    *   **Solution (Listeners)**: Use `cy.on()` to catch the event and assert the text. Return `false` to simulate clicking "Cancel" on a confirm box.
        ```typescript
        cy.on('window:alert', (text) => expect(text).to.equal('Expected Alert Text'));
        cy.on('window:confirm', () => false); // Simulates clicking "Cancel"
        ```
    *   **Solution (Stubbing Prompts & Delays)**: Cypress does not natively support typing into `window:prompt`. Use `cy.stub()` on the `window` promise to return a value, or to catch delayed alerts.
        ```typescript
        cy.window().then((win) => {
          cy.stub(win, 'prompt').returns('Injected Text');
          cy.stub(win, 'alert').as('alertStub'); // For asserting delayed alerts
        });
        ```

-   **Handling Multiple Browser Tabs and Windows**:
    *   **Problem**: Cypress runs entirely within a single browser tab. It cannot switch to or interact with newly opened tabs natively.
    *   **Solution 1 (Prevent New Tab)**: Remove the `target="_blank"` attribute from links before clicking them, forcing the navigation to happen in the current tab.
        ```typescript
        cy.get('#tabButton').invoke('removeAttr', 'target').click();
        ```
    *   **Solution 2 (Stub `window.open`)**: If you just need to verify a button attempts to open a specific URL, stub the `window.open` function.
        ```typescript
        cy.window().then((win) => cy.stub(win, 'open').as('windowOpen'));
        cy.get('#tabButton').click();
        cy.get('@windowOpen').should('be.calledWith', '/expected-path');
        ```

-   **Drag and Drop**:
    *   This project utilizes the `@4tw/cypress-drag-drop` plugin to simplify complex drag-and-drop interactions, especially those built on older libraries like jQuery UI.
        ```typescript
        cy.get('#draggable').drag('#droppable', { force: true });
        ```

-   **Handling Uncaught Application Exceptions**:
    *   **Problem**: Cypress automatically fails tests if the application under test throws an unhandled JavaScript error in the console.
    *   **Solution**: For unstable third-party sites (like DemoQA), ignore these cross-origin or scripting errors by returning `false` on the `uncaught:exception` event within a `beforeEach` hook.
        ```typescript
        Cypress.on('uncaught:exception', () => false);
        ```

-   **API Testing**:
    *   **Problem**: Need to test API endpoints directly without interacting with the UI.
    *   **Solution**: Use `cy.request()` to make HTTP requests. This project organizes API tests using "API Service" classes, which act as Page Objects for APIs.
    *   **Authentication**: A custom command like `cy.getAuthToken()` is used to retrieve a bearer token, which is then passed in the `headers` of subsequent requests.
        ```typescript
        // Example of getting a token and using it in a service
        cy.getAuthToken('user@test.com', 'password').then((token) => {
            productsService.createProduct(productData, token).then((response) => {
                expect(response.status).to.eq(201);
            });
        });
        ```
    *   **Lifecycle Testing**: Tests are structured to cover the full CRUD (Create, Read, Update, Delete) lifecycle of a resource, ensuring each step works as expected and state is managed between tests.
        ```typescript
        // A variable is used to pass the ID from the CREATE test to the GET/DELETE tests
        let newProductId: string; 
        // ...
        ```