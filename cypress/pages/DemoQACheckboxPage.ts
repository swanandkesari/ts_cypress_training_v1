export class DemoQACheckboxPage {
    // Locators
    private get homeCheckbox() { return cy.get('.rc-tree-checkbox[aria-label="Select Home"]'); }
    private get documentsNodeExpander() { return cy.get('[role="treeitem"]:nth-child(3) .rc-tree-switcher'); }
    private get homeNodeExpander() { return cy.get('[role="treeitem"]:nth-child(1) .rc-tree-switcher'); }
    private get documentsCheckbox() { return cy.get('.rc-tree-checkbox[aria-label="Select Documents"]'); }
    private get officeCheckbox() { return cy.get('.rc-tree-checkbox[aria-label="Select Office"]'); }
    private get resultOutput() { return cy.get('#result'); }

    // Navigation
    visit(baseUrl: string) {
        cy.visit(`${baseUrl}/checkbox`);
    }

    // Actions
   checkHome() {
        this.homeCheckbox.click();
    }

    expandDocumentsNode() {
        this.documentsNodeExpander.click();
    }
    expandHomeNode(){
        this.homeNodeExpander.click();
    }

    checkDocuments() {
        this.documentsCheckbox.click();
    }

   checkOffice() {
        this.officeCheckbox.click().as('officeCheckbox');
    }

    // Assertions
    verifyResultContains(text: string) {
        this.resultOutput.should('contain', text);
    }


    verifyOfficeIsChecked() {
        cy.get('@officeCheckbox').should('have.class', 'rc-tree-checkbox-checked');
    }
}

export const demoQACheckboxPage = new DemoQACheckboxPage();