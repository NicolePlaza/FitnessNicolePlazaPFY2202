import { http, HttpResponse, graphql } from 'msw'
import { getWorkoutSummaries, getWorkoutDetail } from './data.js'

// Handlers de MSW: simulan tanto la API REST como la API GraphQL.
// Se reutilizan en desarrollo (service worker) y en las pruebas (setupServer).
export const handlers = [
  // --- API REST: listado de entrenamientos ---
  http.get('*/api/workouts', () => {
    return HttpResponse.json(getWorkoutSummaries())
  }),

  // --- API GraphQL: detalle de un entrenamiento ---
  graphql.query('WorkoutDetails', ({ variables }) => {
    const detail = getWorkoutDetail(variables.id)
    if (!detail) {
      return HttpResponse.json({
        errors: [{ message: 'Entrenamiento no encontrado' }],
      })
    }
    return HttpResponse.json({
      data: { workoutDetails: detail },
    })
  }),
]
