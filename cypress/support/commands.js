Cypress.Commands.add('pressTAB', () => {
  cy.press(Cypress.Keyboard.Keys.TAB)
})

Cypress.Commands.add('pressSPACE', () => {
  cy.press(Cypress.Keyboard.Keys.SPACE)
})
