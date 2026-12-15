import { graphql, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import { fetchWorkoutDetails } from './graphqlClient.js'

describe('fetchWorkoutDetails (API GraphQL mock)', () => {
  it('devuelve el detalle de un entrenamiento existente', async () => {
    const detail = await fetchWorkoutDetails('1')
    expect(detail).toHaveProperty('title')
    expect(detail).toHaveProperty('caloriesBurned')
    expect(Array.isArray(detail.exercises)).toBe(true)
    expect(detail.exercises[0]).toHaveProperty('name')
    expect(detail.exercises[0]).toHaveProperty('reps')
  })

  it('lanza error cuando el entrenamiento no existe', async () => {
    await expect(fetchWorkoutDetails('999')).rejects.toThrow(
      'Entrenamiento no encontrado'
    )
  })

  it('lanza error cuando la respuesta HTTP falla', async () => {
    server.use(
      graphql.query('WorkoutDetails', () =>
        HttpResponse.json({ data: null }, { status: 500 })
      )
    )
    await expect(fetchWorkoutDetails('1')).rejects.toThrow(
      'No se pudo obtener el detalle del entrenamiento'
    )
  })
})
