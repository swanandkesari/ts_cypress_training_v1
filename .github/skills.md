# Cypress Automation Skills

This document outlines the testing skills and techniques learned, implemented, and documented in this project. Keeping this updated helps maintain context and consistency for future test development.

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
'''typescript

Cypress.on('uncaught:exception', (err, runnable) => {
  // returning false here prevents Cypress from
  // failing the test
  return false
})
'''
