/// <reference types="cypress" />

declare namespace Cypress {
  interface Chainable<Subject = any> {
    orangeHRMLogin(): Chainable<void>;
    assertAndAcceptConfirm(expectedText: string): Chainable<void>;
    getAuthToken(email, password): Chainable<string>;
  }

  // Add the custom public config options to the Cypress config interface
  interface ConfigOptions {
    stagingUrl: string;
    practiceApi: string;
    orangeHrm: string;
  }
}

declare global {
  namespace Mocha {
    interface Context {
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