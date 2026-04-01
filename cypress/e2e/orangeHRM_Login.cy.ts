describe('OrangeHRM Login with Cypress', () => {
  beforeEach(() => {
    // Visit the OrangeHRM login page using the URL from cypress.config.ts
    // This makes the test environment-agnostic.
    cy.visit(Cypress.config('orangeHrm'));
  });

  it('should login successfully using credentials from the environment', () => {
    // Use the custom command for login.
    // The command now automatically uses the username and password
    // from cypress.env.json for better security and maintainability.
    cy.orangeHRMLogin();

    cy.url().should('include', '/dashboard');
    cy.get('.oxd-topbar-header-title').should('have.text', 'Dashboard');
  });
});