export class DemoQADragAndDropPage {
    // Locators
    private readonly draggableSelector = '#draggable';
    private readonly droppableSelector = '#droppable';

    private get draggable() { return cy.get(this.draggableSelector); }
    private get droppable() { return cy.get(this.droppableSelector); }

    // Navigation
    visit() {
        // This now relies on the `baseUrl` set in cypress.config.ts
        cy.visit('/droppable');
    }

   // Actions
    dragToTarget() {
        this.draggable.drag(this.droppableSelector, { force: true });
    }

    // Assertions
    verifyDropSuccess() {
        this.droppable.should('contain', 'Dropped!')
            .and('have.css', 'background-color', 'rgb(70, 130, 180)'); // SteelBlue
    }
}

export const demoQADragAndDropPage = new DemoQADragAndDropPage();