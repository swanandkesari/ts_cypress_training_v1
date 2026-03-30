// cypress/e2e/demo_qa_master.cy.ts
import { demoQAPracticeFormPage } from '../pages/DemoQAPracticeFormPage';
import { demoQAWebTablesPage } from '../pages/DemoQAWebTablesPage';
import { demoQABrowserWindowsPage } from '../pages/DemoQABrowserWindowsPage';

describe('Demo QA: Comprehensive Method Coverage', () => {
  beforeEach(() => {
    Cypress.on('uncaught:exception', () => false); // Required for DemoQA
  });

  context('Form Interation & Complex Locators', () => {

    it('should fill the form using various input types', () => {
      demoQAPracticeFormPage.visit();

      // Use page object methods for cleaner actions
      demoQAPracticeFormPage.typeFirstName('John');
      demoQAPracticeFormPage.typeLastName('Doe');
      demoQAPracticeFormPage.selectMaleRadio();
      demoQAPracticeFormPage.typeSubjects(['Maths', 'Physics']);
      demoQAPracticeFormPage.selectHobbiesCheckbox1();
      demoQAPracticeFormPage.selectState('NCR');

      // Assertions: Checking CSS
      demoQAPracticeFormPage.assertSubmitButtonBackgroundColor('rgb(13, 110, 253)');
    });
  });

   context('Web Tables & Traversing', () => {
    it('should navigate the table and edit a specific user', () => {
      demoQAWebTablesPage.visit();

      //Define and guard the table
      demoQAWebTablesPage.getTable().should('be.visible')
      //Edit
      demoQAWebTablesPage.findAndEditUser('Cierra', 'UpdatedName')

      // We search for the NEW name
      demoQAWebTablesPage.verifyUpdatedName('UpdatedName')
    });
  });

  context('Browser Windows & Alerts', () => {

    it('should handle JS Alerts (Cypress auto-accepts)', () => {
      demoQABrowserWindowsPage.visitAlerts();

      // Use the custom command to set up the listener and assertion
      cy.assertAndAcceptConfirm('Do you confirm action?');
      demoQABrowserWindowsPage.clickConfirmButton();
      demoQABrowserWindowsPage.assertConfirmResultText('Ok');
    });

    it('should assert a new tab is requested without opening it', () => {
      demoQABrowserWindowsPage.visitBrowserWindows();

      // 1. Access the window object and "Stub" the 'open' function
      // We give it an alias '@windowOpen' so we can reference it later
      cy.window().then((win) => {
        cy.stub(win, 'open').as('windowOpen');
      });

      // Click the button that would normally open a new tab
      cy.get('#tabButton').click();

      // Assert that the 'open' function was called with the correct URL
      cy.get('@windowOpen').should('be.calledWith', '/sample');
    });
  

    it('should handle multiple tabs by navigating in the same tab', () => {
      demoQABrowserWindowsPage.visitBrowserWindows();

      // TRICK: Cypress cannot switch tabs. We force it to open in the SAME tab.
      demoQABrowserWindowsPage.clickTabButton();

      cy.get('#sampleHeading')
        .should('be.visible')
        .and('have.text', 'This is a sample page');
      cy.url().should('include', '/sample');
    });
   });
 });
