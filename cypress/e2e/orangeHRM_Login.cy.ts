describe('OrangeHRM Login with Cypress', () => {
  beforeEach(() => {
    // Load the data fixture
    cy.fixture('user').as('userData');
    cy.visit('https://opensource-demo.orangehrmlive.com/');
  });

  it('should login successfully', function () {
    // Use the custom command specifically designed for OrangeHRM
    cy.orangeHRMLogin(this.userData.username, this.userData.password);

    cy.url().should('include', '/dashboard');
    cy.get('.oxd-topbar-header-title').should('have.text', 'Dashboard');
  });
});