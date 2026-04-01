export class DemoQADropdownPage {
    // Locators
    private get oldStyleSelect() { return cy.get('#oldSelectMenu'); }
    private get customSelectContainer() { return cy.get('#withOptGroup'); }

    // Navigation
    visit() {
        // This now relies on the `baseUrl` set in cypress.config.ts
        cy.visit('/select-menu');
    }

   // Actions
    selectOldStyleColor(color: string) {
        this.oldStyleSelect.select(color);
    }

    openCustomSelect() {
        this.customSelectContainer.click();
    }

    chooseCustomOption(optionText: string) {
        cy.contains(optionText).click();
    }

    // Assertions
    verifyOldStyleColorValue(expectedValue: string) {
        this.oldStyleSelect.should('have.value', expectedValue);
    }

    verifyCustomSelectContains(expectedText: string) {
        this.customSelectContainer.should('contain', expectedText);
    }
}

export const demoQADropdownPage = new DemoQADropdownPage();