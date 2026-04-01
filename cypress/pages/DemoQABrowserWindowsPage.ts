class DemoQABrowserWindowsPage {
    // Locators
    private get alertsLink() { return cy.get('a[href*="/alerts"]'); }
    private get browserWindowsLink() { return cy.get('a[href*="/browser-windows"]'); }
    private get confirmButton() { return cy.get('#confirmButton'); }
    private get confirmResult() { return cy.get('#confirmResult'); }
    private get tabButton() { return cy.get('#tabButton'); }
    private get windowOpenStub() { return cy.window().then((win) => { cy.stub(win, 'open').as('windowOpen'); }); }
    private get sampleHeading() { return cy.get('#sampleHeading'); }

    // Actions
    visitAlerts() {
        // This now relies on the `baseUrl` set in cypress.config.ts
        cy.visit('/alerts');
    }

    visitBrowserWindows() {
        // This now relies on the `baseUrl` set in cypress.config.ts
        cy.visit('/browser-windows');
    }
    clickConfirmButton() {
        this.confirmButton.click();
    }

    clickTabButton() {
        this.tabButton.invoke('removeAttr', 'target').click();
    }

    // Assertions
    assertConfirmResultText(expectedText: string) {
        this.confirmResult.should('contain', expectedText);
    }
}

export const demoQABrowserWindowsPage = new DemoQABrowserWindowsPage();