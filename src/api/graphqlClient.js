// Cliente de la API GraphQL (mock) que entrega el detalle de un entrenamiento.

const GRAPHQL_ENDPOINT = '/graphql'

const WORKOUT_DETAILS_QUERY = `
  query WorkoutDetails($id: ID!) {
    workoutDetails(id: $id) {
      id
      title
      caloriesBurned
      exercises {
        name
        reps
      }
    }
  }
`

export async function fetchWorkoutDetails(id) {
  const response = await fetch(GRAPHQL_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: WORKOUT_DETAILS_QUERY,
      variables: { id },
    }),
  })

  if (!response.ok) {
    throw new Error('No se pudo obtener el detalle del entrenamiento')
  }

  const result = await response.json()
  if (result.errors && result.errors.length > 0) {
    throw new Error(result.errors[0].message)
  }
  return result.data.workoutDetails
}
