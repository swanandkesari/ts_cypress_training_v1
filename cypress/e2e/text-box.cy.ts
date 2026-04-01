import { textBoxPage } from '../pages/TextBoxPage';

describe('Text Box functionality with POM and multiple base URLs', () => {
    beforeEach(() => {
        // Load the user data fixture for this test suite.
        cy.fixture('userData').as('userData');
    });

    it('should successfully fill and submit the text box form on DemoQA', function() {
        // The visit method now uses the `baseUrl` from the config.
        textBoxPage.visit();

        // Interact with the page using the Page Object
        textBoxPage.fillName(`${this.userData.firstName} ${this.userData.lastName}`);
        textBoxPage.fillEmail(this.userData.email);
        textBoxPage.fillCurrentAddress(this.userData.address);

        textBoxPage.submit();

        // Verify the output
        textBoxPage.verifyOutput(this.userData.firstName, this.userData.email);
    });
});