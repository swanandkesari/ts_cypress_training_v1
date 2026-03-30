import { textBoxPage } from '../pages/TextBoxPage';

describe('Text Box functionality with POM and multiple base URLs', () => {
    beforeEach(() => {
        // Use the custom command to optimize and encapsulate data setup
        // This automatically aliases our fixture data.
        cy.setupTextBoxData();
    });

    // Note: We use a standard function here instead of an arrow function 
    // so we can access aliased data via `this`.
    it('should successfully fill and submit the text box form on DemoQA', function () {
        // Navigate using the URL from the URLs fixture
        textBoxPage.visit(this.urls.demoqa);

        // Interact with the page using the Page Object
        textBoxPage.fillName(`${this.userData.firstName} ${this.userData.lastName}`);
        textBoxPage.fillEmail(this.userData.email);
        textBoxPage.fillCurrentAddress(this.userData.address);
        
        textBoxPage.submit();

        // Verify the output
        textBoxPage.verifyOutput(this.userData.firstName, this.userData.email);
    });
});