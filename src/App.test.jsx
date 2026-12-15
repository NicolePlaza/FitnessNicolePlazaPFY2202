import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App.jsx'

describe('App (integracion REST + GraphQL)', () => {
  it('renderiza el encabezado de la aplicacion', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'FitTrack' })).toBeInTheDocument()
  })

  it('flujo completo: lista entrenamientos y muestra el detalle al seleccionar', async () => {
    const user = userEvent.setup()
    render(<App />)

    // El listado viene de la API REST mock.
    const item = await screen.findByText('Fuerza tren superior')

    // Antes de seleccionar, el panel de detalle esta vacio.
    expect(
      screen.getByText('Selecciona un entrenamiento para ver su detalle.')
    ).toBeInTheDocument()

    // Al seleccionar, el detalle viene de la API GraphQL mock.
    await user.click(item)
    expect(await screen.findByText('Press de banca')).toBeInTheDocument()
    expect(screen.getByText('12 reps')).toBeInTheDocument()
  })
})
