class DemoQAPracticeFormPage {
    // Locators
    private get firstNameInput() { return cy.get('#firstName'); }
    private get lastNameInput() { return cy.get('#lastName'); }
    private get maleRadio() { return cy.get('input[value="Male"]'); }
    private get subjectsInput() { return cy.get('#subjectsInput'); }
    private get hobbiesCheckbox1() { return cy.get('#hobbies-checkbox-1'); }
    private get stateDropdown() { return cy.get('#state'); }
    private getStateOption(state: string) { return cy.contains('#state', state); }
    private get submitButton() { return cy.get('#submit'); }

    // Actions
    visit() {
        cy.visit('https://demoqa.com/automation-practice-form');
    }

    typeFirstName(firstName: string) {
        this.firstNameInput.type(firstName);
    }

    typeLastName(lastName: string) {
        this.lastNameInput.type(lastName);
    }

    selectMaleRadio() {
        this.maleRadio.check({ force: true });
    }

    typeSubjects(subjects: string[]) {
        subjects.forEach(subject => {
            this.subjectsInput.type(`${subject}{enter}`);
        });
    }

    selectHobbiesCheckbox1() {
        this.hobbiesCheckbox1.check({ force: true });
    }

    selectState(state: string) {
        this.stateDropdown.click();
        this.getStateOption(state).click();
    }

    submitForm() {
        this.submitButton.click();
    }

    // Assertions
    assertSubmitButtonBackgroundColor(color: string) {
        this.submitButton.should('have.css', 'background-color', color);
    }
}

export const demoQAPracticeFormPage = new DemoQAPracticeFormPage();