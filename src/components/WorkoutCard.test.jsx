import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import WorkoutCard from './WorkoutCard.jsx'

const workout = {
  id: '1',
  title: 'Cardio HIIT intenso',
  duration: 90,
  category: 'cardio',
}

describe('WorkoutCard', () => {
  it('muestra el titulo, la categoria y la duracion formateada', () => {
    render(<WorkoutCard workout={workout} isSelected={false} onSelect={() => {}} />)
    expect(screen.getByText('Cardio HIIT intenso')).toBeInTheDocument()
    expect(screen.getByText('Cardio')).toBeInTheDocument()
    expect(screen.getByText('1h 30min')).toBeInTheDocument()
  })

  it('llama onSelect con el id al hacer clic', async () => {
    const onSelect = jest.fn()
    const user = userEvent.setup()
    render(<WorkoutCard workout={workout} isSelected={false} onSelect={onSelect} />)
    await user.click(screen.getByRole('button'))
    expect(onSelect).toHaveBeenCalledWith('1')
  })

  it('refleja el estado seleccionado con aria-pressed', () => {
    render(<WorkoutCard workout={workout} isSelected onSelect={() => {}} />)
    expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'true')
  })
})
