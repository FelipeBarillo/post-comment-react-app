describe('template spec', () => {
  it('passes', () => {
    cy.visit('http://localhost:5174/')
    cy.get('[data-qa="profile-box"]')
    cy.get("[data-qa='comment-input']").first().type('Felipe123')
    cy.get("[data-qa='publish-button']").first().click()
    cy.get("[data-qa='comment-text']").contains('Felipe123')
    cy.get("[data-qa='comment-text']").each(($element) => {
      if($element.text() === 'Felipe123') {
        cy.get($element).siblings('header').children("[data-qa='delete-button']").click()
      }
    })
      
    })  
  })
