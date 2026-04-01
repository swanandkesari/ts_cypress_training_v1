// Import the drag-and-drop plugin so the .drag() command is available globally
import '@4tw/cypress-drag-drop';

console.log('Loading cypress/support/commands.ts and registering custom commands');
// Define the custom command
/**
 * A reusable command to log into the OrangeHRM application.
 * @param username The username to use for login.
 * @param password The password to use for login.
 */
Cypress.Commands.add('orangeHRMLogin', () => {
    // Access sensitive values asynchronously using cy.env()
    cy.env('orangeHrmUsername').then(username => {
        cy.env('orangeHrmPassword').then(password => {
            cy.get('input[name="username"]').type(username, { log: false });
            cy.get('input[name="password"]').type(password, { log: false });
            cy.get('button[type="submit"]').click();
        });
    });
});

/**
 * A reusable command to handle a window:confirm alert, assert its text, and accept it.
 * @param expectedText The text expected to be in the confirm dialog.
 */
Cypress.Commands.add('assertAndAcceptConfirm', (expectedText) => {
    cy.on('window:confirm', (str) => {
        expect(str).to.equal(expectedText);
    });
});

/**
 * A reusable command to get a bearer token from the Practice Software Testing API.
 * It logs in and returns the access token.
 * @param {string} email - The user's email.
 * @param {string} password - The user's password.
 * @returns {Chainable<string>} - Yields the bearer token.
 */
Cypress.Commands.add('getAuthToken', (email, password) => {
    return cy.request({
        method: 'POST',
        // Use Cypress.config() for public configuration values
        url: `${Cypress.config('practiceApi')}/auth/login`,
        body: { email, password }
    }).its('body.access_token');
});