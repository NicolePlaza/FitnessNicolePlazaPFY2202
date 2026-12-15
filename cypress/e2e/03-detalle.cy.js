// Prueba E2E 3: el usuario abre el detalle de un entrenamiento (API GraphQL).
describe('Detalle de un entrenamiento', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.esperarListado()
  })

  it('muestra el mensaje inicial cuando no hay seleccion', () => {
    cy.contains('Selecciona un entrenamiento para ver su detalle.').should(
      'be.visible'
    )
  })

  it('al seleccionar un entrenamiento muestra sus ejercicios y calorias', () => {
    cy.contains('.workout-card', 'Cardio HIIT intenso').click()

    cy.get('.workout-details').within(() => {
      cy.contains('h2', 'Cardio HIIT intenso').should('be.visible')
      cy.contains('calorias quemadas').should('be.visible')
      cy.contains('.exercise-item', 'Burpees').should('be.visible')
      cy.contains('.exercise-item', '15 reps').should('be.visible')
    })
  })
})
