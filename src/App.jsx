import { useState } from 'react'
import WorkoutList from './components/WorkoutList.jsx'
import WorkoutDetails from './components/WorkoutDetails.jsx'
import './App.css'

// Componente raiz: coordina la seleccion de un entrenamiento entre el
// listado (REST) y el panel de detalle (GraphQL).
export default function App() {
  const [selectedId, setSelectedId] = useState(null)

  return (
    <div className="app">
      <header className="app-header">
        <h1>FitTrack</h1>
        <p>Seguimiento de entrenamientos</p>
      </header>

      <main className="app-main">
        <WorkoutList selectedId={selectedId} onSelect={setSelectedId} />
        <WorkoutDetails workoutId={selectedId} />
      </main>

      <footer className="app-footer">
        <p>PFY2202 - Desarrollo Frontend II - Evaluacion Semana 8</p>
      </footer>
    </div>
  )
}
