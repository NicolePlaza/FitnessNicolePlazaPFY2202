// Comandos personalizados de Cypress.

// Espera a que el listado de entrenamientos (API REST mock) termine de cargar.
Cypress.Commands.add('esperarListado', () => {
  cy.contains('Cargando entrenamientos...').should('not.exist')
  cy.get('.workout-card').should('have.length.greaterThan', 0)
})
