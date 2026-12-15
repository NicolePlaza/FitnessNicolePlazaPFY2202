import { categoryLabel } from '../utils/format.js'
import './CategoryFilter.css'

// Filtro de categorias. Muestra un boton "Todas" mas un boton por cada categoria.
export default function CategoryFilter({ categories, selected, onSelect }) {
  const options = ['todas', ...categories]

  return (
    <div className="category-filter" role="group" aria-label="Filtrar por categoria">
      {options.map((cat) => (
        <button
          key={cat}
          type="button"
          className={`filter-btn ${selected === cat ? 'active' : ''}`}
          aria-pressed={selected === cat}
          onClick={() => onSelect(cat)}
        >
          {cat === 'todas' ? 'Todas' : categoryLabel(cat)}
        </button>
      ))}
    </div>
  )
}
