import { useEffect, useState } from 'react'
import { fetchWorkoutDetails } from '../api/graphqlClient.js'
import './WorkoutDetails.css'

// Detalle de un entrenamiento obtenido desde la API GraphQL mock.
// Muestra los ejercicios, repeticiones y calorias quemadas.
export default function WorkoutDetails({ workoutId }) {
  const [detail, setDetail] = useState(null)
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  useEffect(() => {
    if (!workoutId) {
      setStatus('idle')
      setDetail(null)
      return
    }
    let active = true
    setStatus('loading')
    fetchWorkoutDetails(workoutId)
      .then((data) => {
        if (!active) return
        setDetail(data)
        setStatus('success')
      })
      .catch(() => {
        if (active) setStatus('error')
      })
    return () => {
      active = false
    }
  }, [workoutId])

  if (status === 'idle') {
    return (
      <aside className="workout-details empty" aria-label="Detalle del entrenamiento">
        <p className="state-msg">Selecciona un entrenamiento para ver su detalle.</p>
      </aside>
    )
  }

  if (status === 'loading') {
    return (
      <aside className="workout-details" aria-label="Detalle del entrenamiento">
        <p className="state-msg" role="status">Cargando detalle...</p>
      </aside>
    )
  }

  if (status === 'error') {
    return (
      <aside className="workout-details" aria-label="Detalle del entrenamiento">
        <p className="state-msg error" role="alert">
          No se pudo cargar el detalle del entrenamiento.
        </p>
      </aside>
    )
  }

  return (
    <aside className="workout-details" aria-label="Detalle del entrenamiento">
      <h2>{detail.title}</h2>
      <p className="calorias">
        <strong>{detail.caloriesBurned}</strong> calorias quemadas
      </p>
      <h3>Ejercicios</h3>
      <ul className="exercise-list">
        {detail.exercises.map((ex) => (
          <li key={ex.name} className="exercise-item">
            <span className="exercise-name">{ex.name}</span>
            <span className="exercise-reps">{ex.reps} reps</span>
          </li>
        ))}
      </ul>
    </aside>
  )
}
