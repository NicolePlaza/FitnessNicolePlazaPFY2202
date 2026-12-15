import {
  formatDuration,
  categoryLabel,
  uniqueCategories,
  filterByCategory,
  totalCalories,
} from './format.js'

describe('formatDuration', () => {
  it('muestra solo minutos cuando es menor a una hora', () => {
    expect(formatDuration(45)).toBe('45min')
  })

  it('muestra horas exactas sin minutos', () => {
    expect(formatDuration(120)).toBe('2h')
  })

  it('muestra horas y minutos combinados', () => {
    expect(formatDuration(90)).toBe('1h 30min')
  })

  it('devuelve "--" para valores invalidos', () => {
    expect(formatDuration(null)).toBe('--')
    expect(formatDuration('abc')).toBe('--')
  })
})

describe('categoryLabel', () => {
  it('traduce categorias conocidas', () => {
    expect(categoryLabel('cardio')).toBe('Cardio')
    expect(categoryLabel('fuerza')).toBe('Fuerza')
    expect(categoryLabel('flexibilidad')).toBe('Flexibilidad')
  })

  it('devuelve "Otra" para categorias desconocidas', () => {
    expect(categoryLabel('x')).toBe('Otra')
  })
})

describe('uniqueCategories', () => {
  it('obtiene las categorias unicas', () => {
    const data = [
      { category: 'cardio' },
      { category: 'fuerza' },
      { category: 'cardio' },
    ]
    expect(uniqueCategories(data)).toEqual(['cardio', 'fuerza'])
  })

  it('devuelve arreglo vacio si el argumento no es arreglo', () => {
    expect(uniqueCategories(undefined)).toEqual([])
  })
})

describe('filterByCategory', () => {
  const data = [
    { id: '1', category: 'cardio' },
    { id: '2', category: 'fuerza' },
  ]

  it('devuelve todo con "todas"', () => {
    expect(filterByCategory(data, 'todas')).toHaveLength(2)
  })

  it('devuelve todo cuando no se pasa categoria', () => {
    expect(filterByCategory(data)).toHaveLength(2)
  })

  it('filtra por la categoria indicada', () => {
    expect(filterByCategory(data, 'cardio')).toEqual([
      { id: '1', category: 'cardio' },
    ])
  })

  it('devuelve arreglo vacio si el argumento no es arreglo', () => {
    expect(filterByCategory(null, 'cardio')).toEqual([])
  })
})

describe('totalCalories', () => {
  it('suma las calorias de la lista', () => {
    expect(
      totalCalories([{ caloriesBurned: 100 }, { caloriesBurned: 250 }])
    ).toBe(350)
  })

  it('ignora valores no numericos', () => {
    expect(totalCalories([{ caloriesBurned: 'x' }, {}])).toBe(0)
  })

  it('devuelve 0 si el argumento no es arreglo', () => {
    expect(totalCalories('no')).toBe(0)
  })
})
