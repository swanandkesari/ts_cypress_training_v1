export class TextBoxPage {
    // Locators
    private get userNameInput() { return cy.get('#userName'); }
    private get userEmailInput() { return cy.get('#userEmail'); }
    private get currentAddressInput() { return cy.get('#currentAddress'); }
    private get permanentAddressInput() { return cy.get('#permanentAddress'); }
    private get submitBtn() { return cy.get('#submit'); }
    private get outputArea() { return cy.get('#output'); }

    // Navigation using dynamic baseUrl passed from tests
    visit() {
        // This now relies on the `baseUrl` set in cypress.config.ts
        cy.visit('/text-box');
    }

    // Actions
    fillName(name: string) {
        this.userNameInput.type(name);
    }

    fillEmail(email: string) {
        this.userEmailInput.type(email);
    }

    fillCurrentAddress(address: string) {
        this.currentAddressInput.type(address);
    }

    submit() {
        this.submitBtn.click();
    }

    // Assertions
    verifyOutput(expectedName: string, expectedEmail: string) {
        this.outputArea.should('be.visible')
            .and('contain.text', expectedName)
            .and('contain.text', expectedEmail);
    }
}

// Export an instance of the class so we don't have to instantiate it in every test
export const textBoxPage = new TextBoxPage();