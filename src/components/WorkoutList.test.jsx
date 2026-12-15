import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import WorkoutList from './WorkoutList.jsx'

describe('WorkoutList', () => {
  it('muestra el estado de carga inicialmente', () => {
    render(<WorkoutList selectedId={null} onSelect={() => {}} />)
    expect(screen.getByText('Cargando entrenamientos...')).toBeInTheDocument()
  })

  it('lista los entrenamientos obtenidos desde la API REST', async () => {
    render(<WorkoutList selectedId={null} onSelect={() => {}} />)
    expect(await screen.findByText('Cardio HIIT intenso')).toBeInTheDocument()
    expect(screen.getByText('Fuerza tren superior')).toBeInTheDocument()
  })

  it('filtra la lista al seleccionar una categoria', async () => {
    const user = userEvent.setup()
    render(<WorkoutList selectedId={null} onSelect={() => {}} />)
    await screen.findByText('Cardio HIIT intenso')

    await user.click(screen.getByRole('button', { name: 'Flexibilidad' }))

    expect(screen.getByText('Yoga y movilidad')).toBeInTheDocument()
    expect(screen.queryByText('Cardio HIIT intenso')).not.toBeInTheDocument()
  })

  it('llama onSelect al hacer clic en una tarjeta', async () => {
    const onSelect = jest.fn()
    const user = userEvent.setup()
    render(<WorkoutList selectedId={null} onSelect={onSelect} />)
    await screen.findByText('Cardio HIIT intenso')

    await user.click(screen.getByText('Cardio HIIT intenso'))
    expect(onSelect).toHaveBeenCalledWith('1')
  })

  it('muestra un mensaje de error si la API falla', async () => {
    server.use(
      http.get('*/api/workouts', () =>
        HttpResponse.json({ message: 'error' }, { status: 500 })
      )
    )
    render(<WorkoutList selectedId={null} onSelect={() => {}} />)
    expect(
      await screen.findByText('Ocurrio un error al cargar los entrenamientos.')
    ).toBeInTheDocument()
  })

  it('muestra mensaje cuando no hay entrenamientos disponibles', async () => {
    server.use(
      http.get('*/api/workouts', () => HttpResponse.json([]))
    )
    render(<WorkoutList selectedId={null} onSelect={() => {}} />)
    expect(
      await screen.findByText('No hay entrenamientos en esta categoria.')
    ).toBeInTheDocument()
  })
})
