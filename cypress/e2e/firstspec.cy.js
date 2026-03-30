describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://example.cypress.io')
  })
  it("Open Google", () => { 
        cy.visit("https://google.com"); 
 
        cy.title().should("include", "Google"); 
    }); 
})