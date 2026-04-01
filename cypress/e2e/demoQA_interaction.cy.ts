// cypress/e2e/interactions.cy.ts
import '@4tw/cypress-drag-drop';
import { demoQACheckboxPage } from '../pages/DemoQACheckboxPage';
import { demoQADropdownPage } from '../pages/DemoQADropdownPage';
import { demoQADragAndDropPage } from '../pages/DemoQADragAndDropPage';

describe('Demo QA: Advanced Interactions', () => {
  beforeEach(() => {
    Cypress.on('uncaught:exception', () => false); // Essential for Demo QA
  });

  it('1. Checkboxes: Handling Hidden Inputs', () => {
    // The visit method on the Page Object now uses the configured `baseUrl`.
    demoQACheckboxPage.visit();
    
    // Safely drill down the tree using the Page Object
    // This is a more realistic user flow: expand nodes, then select a specific item.
    demoQACheckboxPage.expandHomeNode();
    demoQACheckboxPage.expandDocumentsNode();
    demoQACheckboxPage.checkOffice();

    // Verification
    demoQACheckboxPage.verifyResultContains('office');
    demoQACheckboxPage.verifyOfficeIsChecked();
    // This assertion now correctly passes because only 'Office' and its parents are checked.
    demoQACheckboxPage.verifyResultContains('public');
  });

  it('2. Dropdowns: Interacting with React-Select', () => {
    // Use the updated Page Object visit method
    demoQADropdownPage.visit();

    // Scenario: Selecting 'Blue' from the "Old Style" native select
    demoQADropdownPage.selectOldStyleColor('Blue');
    demoQADropdownPage.verifyOldStyleColorValue('1');

    // Scenario: Selecting from the Custom "Select Value" dropdown
    demoQADropdownPage.openCustomSelect();
    demoQADropdownPage.chooseCustomOption('Group 2, option 1');
    demoQADropdownPage.verifyCustomSelectContains('Group 2, option 1');
  });
  /*
  it('3. Drag and Drop: The Simple Way', () => {
    // Use the updated Page Object visit method
    demoQADragAndDropPage.visit();

    demoQADragAndDropPage.dragToTarget();
    demoQADragAndDropPage.verifyDropSuccess();
  });
  */
});