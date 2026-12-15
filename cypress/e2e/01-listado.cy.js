// Prueba E2E 1: la aplicacion carga y muestra el listado de entrenamientos.
describe('Listado de entrenamientos', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('muestra el encabezado y la lista de entrenamientos desde la API REST', () => {
    cy.contains('h1', 'FitTrack').should('be.visible')
    cy.esperarListado()
    cy.contains('.workout-card', 'Cardio HIIT intenso').should('be.visible')
    cy.contains('.workout-card', 'Fuerza tren superior').should('be.visible')
  })
})
