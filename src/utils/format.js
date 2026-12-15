// Funciones utilitarias puras, faciles de cubrir con pruebas unitarias.

// Devuelve la duracion en formato legible, por ejemplo: 90 -> "1h 30min".
export function formatDuration(minutes) {
  if (minutes == null || Number.isNaN(Number(minutes))) return '--'
  const total = Number(minutes)
  if (total < 60) return `${total}min`
  const hours = Math.floor(total / 60)
  const rest = total % 60
  return rest === 0 ? `${hours}h` : `${hours}h ${rest}min`
}

// Traduce la categoria interna a una etiqueta visible en espanol.
export function categoryLabel(category) {
  const labels = {
    cardio: 'Cardio',
    fuerza: 'Fuerza',
    flexibilidad: 'Flexibilidad',
  }
  return labels[category] || 'Otra'
}

// Obtiene las categorias unicas presentes en una lista de entrenamientos.
export function uniqueCategories(workouts) {
  if (!Array.isArray(workouts)) return []
  const set = new Set(workouts.map((w) => w.category))
  return Array.from(set)
}

// Filtra entrenamientos por categoria. "todas" devuelve la lista completa.
export function filterByCategory(workouts, category) {
  if (!Array.isArray(workouts)) return []
  if (!category || category === 'todas') return workouts
  return workouts.filter((w) => w.category === category)
}

// Suma el total de calorias de una lista de ejercicios con calorias por ejercicio.
export function totalCalories(workouts) {
  if (!Array.isArray(workouts)) return 0
  return workouts.reduce((acc, w) => acc + (Number(w.caloriesBurned) || 0), 0)
}
