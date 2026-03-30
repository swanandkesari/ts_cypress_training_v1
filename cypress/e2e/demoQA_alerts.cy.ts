import { demoQAAlertsPage } from '../pages/DemoQAAlertsPage';

describe('Demo QA: Alerts Testing', () => {
  beforeEach(() => {
    // DemoQA frequently throws cross-origin or script errors, so we ignore them to keep tests stable
    Cypress.on('uncaught:exception', () => false);
    demoQAAlertsPage.visit();
  });

  it('1. should handle a standard Alert box', () => {
    // Set up the listener before clicking the button
    cy.on('window:alert', (alertText) => {
      expect(alertText).to.equal('You clicked a button');
    });
    demoQAAlertsPage.clickAlertButton();
  });

  it('2. should handle a delayed Timer Alert box', () => {
    // For delayed events, stubbing the window alert is more robust than cy.on()
    // because we can explicitly wait for the alias to be called with a timeout.
    cy.window().then((win) => {
      cy.stub(win, 'alert').as('alertStub');
    });

    demoQAAlertsPage.clickTimerAlertButton();
    
    // Wait up to 6 seconds for the 5-second timer alert to trigger
    cy.get('@alertStub', { timeout: 6000 }).should('be.calledWith', 'This alert appeared after 5 seconds');
  });

  it('3. should handle a Confirm box (Accept )', () => {
    // Cypress auto-accepts confirms by default (returns true)
    //cy.on('window:confirm', () => true);
    demoQAAlertsPage.clickConfirmButton();
    demoQAAlertsPage.verifyConfirmResult('You selected Ok');

  });
  it('3.1 should handle a Confirm box Dismiss)', () => {
      // To simulate clicking "Cancel", we force the event to return false
    cy.once('window:confirm', () => false);
    demoQAAlertsPage.clickConfirmButton();
    demoQAAlertsPage.verifyConfirmResult('You selected Cancel');
      });

  it('4. should handle a Prompt box by injecting text', () => {
    // Cypress does not natively support typing into a window:prompt via cy.on()
    // We must stub the window.prompt function to return our desired string.
    cy.window().then((win) => {
      cy.stub(win, 'prompt').returns('Cypress Test User');
    });

    demoQAAlertsPage.clickPromptButton();
    demoQAAlertsPage.verifyPromptResult('You entered Cypress Test User');
  });
});