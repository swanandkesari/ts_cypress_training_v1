# Cypress Testing Framework

This document serves as a comprehensive guide to the Cypress automation skills, patterns, and best practices implemented in this project. It covers core concepts, advanced techniques, and specific examples from the DemoQA website, designed to aid in learning and maintaining consistent test development.

## Quick Start

To quickly get started with Cypress in this project:

1.  **Ensure Dependencies**: Run `npm install` to install all required Cypress packages and plugins.
2.  **Open Cypress**: Run `npm run cy:open` to launch the Cypress Test Runner.
3.  **Run Tests**: Select an E2E spec file (e.g., `products_api.cy.ts`) to run the tests in your browser.

## Project Structure

This project follows a well-defined structure to organize Cypress tests, page objects, fixtures, and support files.

```text
.
├── cypress.config.ts             # Main Cypress configuration (baseUrl, public config)
├── cypress.env.json              # Git-ignored file for sensitive data (passwords, API keys).
├── cypress/
│   ├── e2e/                      # Test files (*.cy.ts)
│   ├── pages/                    # Page Object Models (POMs) for UI testing
│   ├── services/                 # Service Object Models for API testing
│   ├── fixtures/                 # Static test data (e.g., user profiles, product data).
│   └── support/                  # Global configurations and custom commands
│       ├── commands.ts           # Custom Cypress commands (e.g., login)
│       └── e2e.ts                # Entry point for global support files
└── README.md                     # This documentation file.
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

## Automation Design Patterns

To ensure our tests are clean, maintainable, and scalable, we apply several key software design patterns. This section is divided into patterns for UI testing and API testing.

### UI Testing Design Patterns (DemoQA & OrangeHRM)

#### 1. Page Object Model (POM)
The POM is the core of our UI testing strategy. It separates test logic from UI interaction logic, making tests more readable and easier to maintain.

-   **Implementation**: `DemoQAPracticeFormPage.ts`, `DemoQACheckboxPage.ts`, etc., in the `cypress/pages/` directory.
-   **Thought Process**: Each class represents a single page or a major component. It holds all the element locators and the methods to interact with them. If a button's ID changes, we only have to update it in one place: the Page Object.
-   **Benefit**: Our test files (`demoQA.cy.ts`) read like a user story (`demoQAPracticeFormPage.typeFirstName('John');`) instead of a series of technical commands (`cy.get('#firstName').type('John');`).

#### 2. Custom Commands for UI Workflows
For common sequences of UI actions that are repeated across many tests (like logging in), we create custom commands.

-   **Implementation**: The `cy.orangeHRMLogin()` command in `cypress/support/commands.ts`.
-   **Thought Process**: Logging into OrangeHRM involves typing a username, typing a password, and clicking a button. Instead of repeating these three steps in every test, we abstract them into a single, descriptive command.
-   **Benefit**: Drastically reduces code duplication and makes tests for authenticated pages much cleaner.
    ```typescript
    // Before: Multiple steps in every test
    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    // After: One clean, reusable command
    cy.orangeHRMLogin('Admin', 'admin123');
    ```

#### 3. Fixtures for UI Test Data
Just like with API testing, we use fixtures to separate our test data from our UI test logic.

-   **Implementation**: `user.json` (for OrangeHRM login) and `userData.json` (for DemoQA forms).
-   **Thought Process**: Instead of hardcoding `"Admin"` and `"admin123"` in our tests, we load them from a fixture. This allows us to easily test with different user roles (e.g., `admin_user.json`, `guest_user.json`) without changing the test code.
-   **Benefit**: Promotes data-driven testing and makes it easy to manage test credentials and form data.

### API Testing Design Patterns

#### 1. The Service Object Pattern (API Page Object Model)
This is the API equivalent of the Page Object Model. Instead of a class representing a UI page, we create a class to represent a specific API resource or endpoint (e.g., `/products`).

-   **Implementation**: `ProductsAPIService.ts`, `BrandsAPIService.ts` in the `cypress/support/` directory.
-   **Thought Process**: This pattern encapsulates the technical details of an API call (the endpoint URL, HTTP method, headers, and body structure) into a readable method (e.g., `productsService.createProduct(data, token)`).
-   **Benefit**: It abstracts away the `cy.request()` boilerplate, making the tests cleaner and easier to maintain. If an endpoint URL changes, you only update it in one place.

#### 2. The Facade Pattern
The Service Object acts as a "Facade" – a simplified, clean interface that hides the more complex underlying code.

-   **Thought Process**: Instead of constructing a noisy `cy.request({ method: 'POST', ... })` object in every test, the test simply calls a descriptive method like `deleteBrand()`.
-   **Benefit**: Improves test readability and reduces the cognitive load on the developer writing the test.

#### 3. Cross-Cutting Concerns via Custom Commands
Some functionality, like authentication, is needed by almost every API test. These are called "cross-cutting concerns."

-   **Implementation**: The `cy.getAuthToken()` custom command in `cypress/support/commands.ts`.
-   **Thought Process**: Instead of duplicating the login logic in every API Service class, we create a single, global utility. This makes it a reusable tool for any test that needs an auth token.
-   **Benefit**: Promotes code reuse and centralizes logic for functionalities that span multiple parts of the test suite.

#### 4. Data-Driven Testing (DTOs) via Fixtures
We use fixture files to define the payloads (the body) for our `POST` and `PUT` requests. In software engineering, these payload objects are often called Data Transfer Objects (DTOs).

-   **Implementation**: `product.json`, `brand.json`, `category.json`.
-   **Thought Process**: This separates the *data* (the JSON payload) from the *behavior* (the test logic). It makes the test code cleaner and allows you to easily create multiple test scenarios (e.g., `valid-product.json`, `product-missing-name.json`) without changing the test itself.
-   **Benefit**: Enhances readability and makes it simple to run the same test logic with different data sets.

### Summary: The Separation of Concerns

By combining these patterns across both UI and API testing, our framework achieves a clear separation of concerns:

-   **Fixtures (`*.json`)**: Manage the **Data**.
-   **Custom Commands (`commands.ts`)**: Manage **Global Utilities** (like Auth and common UI workflows).
-   **Page/Service Objects (`/pages` & `/support`)**: Manage the **Interaction Mechanics** (UI locators and API requests).
-   **Test Specs (`*.cy.ts`)**: Manage the **Business Logic** and **Assertions**.