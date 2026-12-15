// Prueba E2E 4: el usuario cambia de un entrenamiento a otro y el detalle se actualiza.
describe('Cambio de entrenamiento seleccionado', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.esperarListado()
  })

  it('actualiza el panel de detalle al elegir otro entrenamiento', () => {
    cy.contains('.workout-card', 'Cardio HIIT intenso').click()
    cy.get('.workout-details').contains('h2', 'Cardio HIIT intenso').should('be.visible')

    cy.contains('.workout-card', 'Fuerza tren superior').click()
    cy.get('.workout-details').within(() => {
      cy.contains('h2', 'Fuerza tren superior').should('be.visible')
      cy.contains('.exercise-item', 'Press de banca').should('be.visible')
    })

    // El detalle anterior ya no debe estar visible.
    cy.get('.workout-details').contains('Burpees').should('not.exist')
  })
})
