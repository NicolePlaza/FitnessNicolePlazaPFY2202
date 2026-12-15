import { formatDuration, categoryLabel } from '../utils/format.js'
import './WorkoutCard.css'

// Tarjeta resumen de un entrenamiento dentro del listado.
export default function WorkoutCard({ workout, isSelected, onSelect }) {
  return (
    <li>
      <button
        type="button"
        className={`workout-card ${isSelected ? 'selected' : ''}`}
        onClick={() => onSelect(workout.id)}
        aria-pressed={isSelected}
      >
        <span className={`badge badge-${workout.category}`}>
          {categoryLabel(workout.category)}
        </span>
        <h3 className="workout-title">{workout.title}</h3>
        <p className="workout-duration">{formatDuration(workout.duration)}</p>
        <span className="ver-detalle">Ver detalle</span>
      </button>
    </li>
  )
}
