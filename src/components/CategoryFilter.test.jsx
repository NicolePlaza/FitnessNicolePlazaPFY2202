import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CategoryFilter from './CategoryFilter.jsx'

describe('CategoryFilter', () => {
  it('renderiza "Todas" mas un boton por categoria', () => {
    render(
      <CategoryFilter
        categories={['cardio', 'fuerza']}
        selected="todas"
        onSelect={() => {}}
      />
    )
    expect(screen.getByRole('button', { name: 'Todas' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Cardio' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Fuerza' })).toBeInTheDocument()
  })

  it('marca como presionado el boton seleccionado', () => {
    render(
      <CategoryFilter
        categories={['cardio']}
        selected="cardio"
        onSelect={() => {}}
      />
    )
    const btn = screen.getByRole('button', { name: 'Cardio' })
    expect(btn).toHaveAttribute('aria-pressed', 'true')
  })

  it('llama onSelect con la categoria al hacer clic', async () => {
    const onSelect = jest.fn()
    const user = userEvent.setup()
    render(
      <CategoryFilter
        categories={['cardio', 'fuerza']}
        selected="todas"
        onSelect={onSelect}
      />
    )
    await user.click(screen.getByRole('button', { name: 'Fuerza' }))
    expect(onSelect).toHaveBeenCalledWith('fuerza')
  })
})
