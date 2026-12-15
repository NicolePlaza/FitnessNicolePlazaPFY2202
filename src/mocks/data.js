// Conjunto de datos de entrenamientos usado por los mocks de REST y GraphQL.
// El resumen (titulo, duracion, categoria) lo entrega la API REST.
// El detalle (ejercicios, repeticiones, calorias) lo entrega la API GraphQL.

export const workouts = [
  {
    id: '1',
    title: 'Cardio HIIT intenso',
    duration: 30,
    category: 'cardio',
    caloriesBurned: 350,
    exercises: [
      { name: 'Burpees', reps: 15 },
      { name: 'Mountain climbers', reps: 40 },
      { name: 'Jumping jacks', reps: 50 },
    ],
  },
  {
    id: '2',
    title: 'Fuerza tren superior',
    duration: 45,
    category: 'fuerza',
    caloriesBurned: 280,
    exercises: [
      { name: 'Press de banca', reps: 12 },
      { name: 'Dominadas', reps: 8 },
      { name: 'Fondos en paralelas', reps: 10 },
    ],
  },
  {
    id: '3',
    title: 'Piernas y gluteos',
    duration: 50,
    category: 'fuerza',
    caloriesBurned: 400,
    exercises: [
      { name: 'Sentadillas', reps: 20 },
      { name: 'Peso muerto', reps: 12 },
      { name: 'Zancadas', reps: 16 },
    ],
  },
  {
    id: '4',
    title: 'Trote continuo',
    duration: 40,
    category: 'cardio',
    caloriesBurned: 420,
    exercises: [
      { name: 'Trote suave', reps: 1 },
      { name: 'Sprints', reps: 6 },
    ],
  },
  {
    id: '5',
    title: 'Yoga y movilidad',
    duration: 35,
    category: 'flexibilidad',
    caloriesBurned: 150,
    exercises: [
      { name: 'Saludo al sol', reps: 5 },
      { name: 'Postura del perro', reps: 8 },
      { name: 'Estiramiento de isquiotibiales', reps: 10 },
    ],
  },
  {
    id: '6',
    title: 'Core y abdominales',
    duration: 25,
    category: 'fuerza',
    caloriesBurned: 200,
    exercises: [
      { name: 'Plancha', reps: 3 },
      { name: 'Crunch', reps: 30 },
      { name: 'Elevacion de piernas', reps: 20 },
    ],
  },
]

// Vista resumida que expone la API REST.
export const getWorkoutSummaries = () =>
  workouts.map(({ id, title, duration, category }) => ({
    id,
    title,
    duration,
    category,
  }))

// Detalle individual que expone la API GraphQL.
export const getWorkoutDetail = (id) => {
  const w = workouts.find((item) => item.id === id)
  if (!w) return null
  return {
    id: w.id,
    title: w.title,
    caloriesBurned: w.caloriesBurned,
    exercises: w.exercises,
  }
}
