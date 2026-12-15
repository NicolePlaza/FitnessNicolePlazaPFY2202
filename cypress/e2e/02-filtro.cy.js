// Prueba E2E 2: el usuario filtra los entrenamientos por categoria.
describe('Filtro por categoria', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.esperarListado()
  })

  it('al filtrar por Flexibilidad solo muestra entrenamientos de esa categoria', () => {
    cy.contains('button', 'Flexibilidad').click()
    cy.contains('.workout-card', 'Yoga y movilidad').should('be.visible')
    cy.contains('.workout-card', 'Cardio HIIT intenso').should('not.exist')
  })

  it('al volver a Todas muestra nuevamente todos los entrenamientos', () => {
    cy.contains('button', 'Cardio').click()
    cy.contains('.workout-card', 'Fuerza tren superior').should('not.exist')
    cy.contains('button', 'Todas').click()
    cy.contains('.workout-card', 'Fuerza tren superior').should('be.visible')
  })
})
