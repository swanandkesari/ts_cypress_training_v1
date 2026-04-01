export class DemoQAAlertsPage {
    // Locators
    private get alertButton() { return cy.get('#alertButton'); }
    private get timerAlertButton() { return cy.get('#timerAlertButton'); }
    private get confirmButton() { return cy.get('#confirmButton'); }
    private get confirmResult() { return cy.get('#confirmResult'); }
    
    // Note: DemoQA has a typo in their HTML ID for the prompt button ("promtButton")
    private get promptButton() { return cy.get('#promtButton'); } 
    private get promptResult() { return cy.get('#promptResult'); }

    // Navigation
    visit() {
        // This now relies on the `baseUrl` set in cypress.config.ts
        cy.visit('/alerts');
    }

    // Actions
    clickAlertButton() {
        this.alertButton.click();
    }

    clickTimerAlertButton() {
        this.timerAlertButton.click();
    }

    clickConfirmButton() {
        this.confirmButton.click();
    }

    clickPromptButton() {
        this.promptButton.click();
    }

    // Assertions
    verifyConfirmResult(expectedText: string) {
        this.confirmResult.should('have.text', expectedText);
    }

    verifyPromptResult(expectedText: string) {
        this.promptResult.should('have.text', expectedText);
    }
}

export const demoQAAlertsPage = new DemoQAAlertsPage();