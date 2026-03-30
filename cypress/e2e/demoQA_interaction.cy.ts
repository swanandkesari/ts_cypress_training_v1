// cypress/e2e/interactions.cy.ts
import '@4tw/cypress-drag-drop';
import { demoQACheckboxPage } from '../pages/DemoQACheckboxPage';
import { demoQADropdownPage } from '../pages/DemoQADropdownPage';
import { demoQADragAndDropPage } from '../pages/DemoQADragAndDropPage';

describe('Demo QA: Advanced Interactions', () => {

  beforeEach(() => {
    Cypress.on('uncaught:exception', () => false); // Essential for Demo QA
    cy.setupTextBoxData(); // Loads our base URLs and data aliases
  });

  it('1. Checkboxes: Handling Hidden Inputs', function () {
    demoQACheckboxPage.visit(this.urls.demoqa);
    
    // Safely drill down the tree using the Page Object
    demoQACheckboxPage.expandHomeNode();
    demoQACheckboxPage.checkHome();
    
    demoQACheckboxPage.expandDocumentsNode();
    demoQACheckboxPage.checkDocuments();
    demoQACheckboxPage.checkOffice();

    // Verification
    demoQACheckboxPage.verifyResultContains('office');
    demoQACheckboxPage.verifyOfficeIsChecked();
  });

  it('2. Dropdowns: Interacting with React-Select', function () {
    demoQADropdownPage.visit(this.urls.demoqa);

    // Scenario: Selecting 'Blue' from the "Old Style" native select
    demoQADropdownPage.selectOldStyleColor('Blue');
    demoQADropdownPage.verifyOldStyleColorValue('1');

    // Scenario: Selecting from the Custom "Select Value" dropdown
    demoQADropdownPage.openCustomSelect();
    demoQADropdownPage.chooseCustomOption('Group 2, option 1');
    demoQADropdownPage.verifyCustomSelectContains('Group 2, option 1');
  });
  /*
  it('3. Drag and Drop: The Simple Way', function () {
    demoQADragAndDropPage.visit(this.urls.demoqa);

    demoQADragAndDropPage.dragToTarget();
    demoQADragAndDropPage.verifyDropSuccess();
  });
  */
});