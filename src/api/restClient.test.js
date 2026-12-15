import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import { fetchWorkouts } from './restClient.js'

describe('fetchWorkouts (API REST mock)', () => {
  it('devuelve el listado de entrenamientos con sus campos', async () => {
    const workouts = await fetchWorkouts()
    expect(workouts.length).toBeGreaterThan(0)
    expect(workouts[0]).toHaveProperty('title')
    expect(workouts[0]).toHaveProperty('duration')
    expect(workouts[0]).toHaveProperty('category')
  })

  it('lanza error cuando la API responde con fallo', async () => {
    server.use(
      http.get('*/api/workouts', () =>
        HttpResponse.json({ message: 'error' }, { status: 500 })
      )
    )
    await expect(fetchWorkouts()).rejects.toThrow(
      'No se pudo obtener el listado de entrenamientos'
    )
  })
})
