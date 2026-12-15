import { useEffect, useState } from 'react'
import { fetchWorkouts } from '../api/restClient.js'
import { uniqueCategories, filterByCategory } from '../utils/format.js'
import CategoryFilter from './CategoryFilter.jsx'
import WorkoutCard from './WorkoutCard.jsx'
import './WorkoutList.css'

// Listado de entrenamientos obtenido desde la API REST mock.
// Permite filtrar por categoria y seleccionar un entrenamiento.
export default function WorkoutList({ selectedId, onSelect }) {
  const [workouts, setWorkouts] = useState([])
  const [status, setStatus] = useState('loading') // loading | success | error
  const [category, setCategory] = useState('todas')

  useEffect(() => {
    let active = true
    setStatus('loading')
    fetchWorkouts()
      .then((data) => {
        if (!active) return
        setWorkouts(data)
        setStatus('success')
      })
      .catch(() => {
        if (active) setStatus('error')
      })
    return () => {
      active = false
    }
  }, [])

  if (status === 'loading') {
    return <p className="state-msg" role="status">Cargando entrenamientos...</p>
  }

  if (status === 'error') {
    return (
      <p className="state-msg error" role="alert">
        Ocurrio un error al cargar los entrenamientos.
      </p>
    )
  }

  const categories = uniqueCategories(workouts)
  const visibles = filterByCategory(workouts, category)

  return (
    <section className="workout-list" aria-label="Listado de entrenamientos">
      <CategoryFilter
        categories={categories}
        selected={category}
        onSelect={setCategory}
      />

      {visibles.length === 0 ? (
        <p className="state-msg">No hay entrenamientos en esta categoria.</p>
      ) : (
        <ul className="cards-grid">
          {visibles.map((w) => (
            <WorkoutCard
              key={w.id}
              workout={w}
              isSelected={w.id === selectedId}
              onSelect={onSelect}
            />
          ))}
        </ul>
      )}
    </section>
  )
}
