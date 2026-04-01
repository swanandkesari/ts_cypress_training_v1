class DemoQAWebTablesPage {
    // Locators
    private get webTablesLink() { return cy.get('a[href*="/webtables"]'); }
    private get table() { return cy.get('table.table-striped'); }
    private get tableRows() { return this.table.find('tbody tr'); }
    private get editButton() { return cy.get('[title="Edit"]'); }
    private get modalContent() { return cy.get('.modal-content'); }
    private get firstNameInput() { return cy.get('#firstName'); }
    private get submitButton() { return cy.get('#submit'); }

    // Actions
    visit() {
        // This now relies on the `baseUrl` set in cypress.config.ts
        cy.visit('/webtables');
    }

    //Navigate the table
    getTable() {
        return this.table
    }

    // Edit a Specific User
    findAndEditUser(userName: string, newName: string) {
        this.table.contains('tr', userName).as('targetRow')
        cy.get('@targetRow').find('[title="Edit"]').click({ force: true })

        this.modalContent.should('be.visible')
        this.firstNameInput.clear().type(newName)
        this.submitButton.click()
    }
    
    //Verify Updated Table
    verifyUpdatedName(name: string){
         this.table.contains('tr', name).should('be.visible')
    }
}

export const demoQAWebTablesPage = new DemoQAWebTablesPage();