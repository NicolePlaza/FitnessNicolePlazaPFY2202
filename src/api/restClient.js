// Cliente de la API REST (mock) que entrega el listado de entrenamientos.

const REST_ENDPOINT = '/api/workouts'

export async function fetchWorkouts() {
  const response = await fetch(REST_ENDPOINT)
  if (!response.ok) {
    throw new Error('No se pudo obtener el listado de entrenamientos')
  }
  return response.json()
}
