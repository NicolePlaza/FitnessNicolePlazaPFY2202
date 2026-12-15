import { render, screen } from '@testing-library/react'
import { graphql, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import WorkoutDetails from './WorkoutDetails.jsx'

describe('WorkoutDetails', () => {
  it('muestra un mensaje cuando no hay entrenamiento seleccionado', () => {
    render(<WorkoutDetails workoutId={null} />)
    expect(
      screen.getByText('Selecciona un entrenamiento para ver su detalle.')
    ).toBeInTheDocument()
  })

  it('muestra el detalle obtenido desde GraphQL', async () => {
    render(<WorkoutDetails workoutId="1" />)
    expect(await screen.findByText('Cardio HIIT intenso')).toBeInTheDocument()
    expect(screen.getByText(/calorias quemadas/i)).toBeInTheDocument()
    expect(screen.getByText('Burpees')).toBeInTheDocument()
    expect(screen.getByText('15 reps')).toBeInTheDocument()
  })

  it('muestra un error cuando la consulta GraphQL falla', async () => {
    server.use(
      graphql.query('WorkoutDetails', () =>
        HttpResponse.json({ data: null }, { status: 500 })
      )
    )
    render(<WorkoutDetails workoutId="1" />)
    expect(
      await screen.findByText('No se pudo cargar el detalle del entrenamiento.')
    ).toBeInTheDocument()
  })
})
