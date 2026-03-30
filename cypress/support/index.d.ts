/// <reference types="cypress" />

declare namespace Cypress {
  interface Chainable<Subject = any> {
    orangeHRMLogin(username, password): Chainable<void>;
    assertAndAcceptConfirm(expectedText: string): Chainable<void>;
    getAuthToken(email, password): Chainable<string>;
    setupTextBoxData(): Chainable<void>;
  }
}

declare global {
  namespace Mocha {
    interface Context {
      urls: {
        demoqa: string;
        staging: string;
      };
      userData: {
        firstName: string;
        lastName: string;
        email: string;
        mobile: string;
        address: string;
      };
    }
  }
}